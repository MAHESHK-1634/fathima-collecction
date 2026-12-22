import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class ReturnsScreen extends StatefulWidget {
  const ReturnsScreen({super.key});

  @override
  State<ReturnsScreen> createState() => _ReturnsScreenState();
}

class _ReturnsScreenState extends State<ReturnsScreen> {
  String _filter = 'All';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final items = store.returns.where((r) {
      return _filter == 'All' || r.status == _filter;
    }).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Returns & Exchanges')),
      body: Column(
        children: [
          SizedBox(
            height: 46,
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              scrollDirection: Axis.horizontal,
              children: ['All', 'Requested', 'Pending', 'Approved', 'Completed', 'Rejected']
                  .map((f) => Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: ChoiceChip(
                          label: Text(f),
                          selected: _filter == f,
                          selectedColor: AppColors.terracotta,
                          labelStyle: TextStyle(
                            color: _filter == f ? AppColors.white : AppColors.charcoal,
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                          ),
                          onSelected: (_) => setState(() => _filter = f),
                        ),
                      ))
                  .toList(),
            ),
          ),
          Expanded(
            child: items.isEmpty
                ? const Center(child: Text('No return requests here.'))
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
                    itemCount: items.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final r = items[i];
                      return Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: AppColors.white,
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(color: AppColors.cardBorder),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                BoutiqueImage(
                                  assetPath: r.imageAsset,
                                  width: 52,
                                  height: 64,
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                        children: [
                                          Text('${r.id} • ${r.type}',
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w700,
                                                  fontSize: 13)),
                                          StatusBadge(label: r.status),
                                        ],
                                      ),
                                      const SizedBox(height: 3),
                                      Text(r.productName,
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: const TextStyle(
                                              fontWeight: FontWeight.w600,
                                              fontSize: 13)),
                                      const SizedBox(height: 2),
                                      Text(
                                        '${r.customerName} • Order ${r.orderId}',
                                        style: const TextStyle(
                                            fontSize: 11.5,
                                            color: AppColors.mutedText),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 10),
                            Container(
                              width: double.infinity,
                              padding: const EdgeInsets.all(10),
                              decoration: BoxDecoration(
                                color: AppColors.warmCream,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(
                                r.replacementSize != null
                                    ? 'Reason: ${r.reason} • Exchange ${r.size} -> ${r.replacementSize}'
                                    : 'Reason: ${r.reason} • Size ${r.size}',
                                style: const TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w600,
                                    color: AppColors.deepBrown),
                              ),
                            ),
                            const SizedBox(height: 10),
                            Wrap(
                              spacing: 8,
                              children: [
                                if (r.status == 'Requested' || r.status == 'Pending') ...[
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(
                                      backgroundColor: AppColors.successGreen,
                                      minimumSize: const Size(90, 38),
                                    ),
                                    onPressed: () {
                                      store.updateReturnStatus(r.id, 'Approved');
                                      showAppSnackBar(context, '${r.id} approved (Demo)');
                                    },
                                    child: const Text('Approve'),
                                  ),
                                  OutlinedButton(
                                    style: OutlinedButton.styleFrom(
                                      minimumSize: const Size(84, 38),
                                    ),
                                    onPressed: () {
                                      store.updateReturnStatus(r.id, 'Rejected');
                                      showAppSnackBar(context, '${r.id} rejected');
                                    },
                                    child: const Text('Reject',
                                        style: TextStyle(color: AppColors.errorRed)),
                                  ),
                                ],
                                if (r.status == 'Approved')
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(
                                      minimumSize: const Size(120, 38),
                                    ),
                                    onPressed: () {
                                      store.updateReturnStatus(r.id, 'Completed');
                                      showAppSnackBar(context, '${r.id} marked completed');
                                    },
                                    child: const Text('Mark Completed'),
                                  ),
                              ],
                            ),
                          ],
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
