import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../orders/order_detail_screen.dart';

class ReturnsScreen extends StatefulWidget {
  const ReturnsScreen({super.key});

  @override
  State<ReturnsScreen> createState() => _ReturnsScreenState();
}

class _ReturnsScreenState extends State<ReturnsScreen> {
  String _statusTab = 'All';
  String _typeFilter = 'All';
  String _query = '';

  void _openReviewSheet(BuildContext context, ReturnRequestModel req) {
    String selectedStatus = req.status;
    final noteCtrl = TextEditingController(text: req.adminNote);

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setSheetState) => Padding(
          padding: EdgeInsets.fromLTRB(
              20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 24),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('${req.id} • ${req.type}',
                    style: const TextStyle(
                        fontSize: 17, fontWeight: FontWeight.w800)),
                const SizedBox(height: 4),
                Text(
                  '${req.customerName} • Order #${req.orderId}',
                  style: const TextStyle(
                      fontSize: 12, color: AppColors.mutedText),
                ),
                const SizedBox(height: 12),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppColors.warmCream,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: Text(
                    req.replacementSize != null
                        ? '${req.productName}\nSize Swap: ${req.size} → ${req.replacementSize}\nReason: ${req.reason}'
                        : '${req.productName} (Size ${req.size})\nReason: ${req.reason}',
                    style: const TextStyle(
                        fontSize: 12.5,
                        color: AppColors.deepBrown,
                        fontWeight: FontWeight.w600),
                  ),
                ),
                const SizedBox(height: 12),
                BoutiqueDropdown(
                  label: 'Update Status',
                  value: selectedStatus,
                  options: const [
                    'Requested',
                    'Pending',
                    'Approved',
                    'Completed',
                    'Rejected',
                  ],
                  onChanged: (v) => setSheetState(() => selectedStatus = v),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: noteCtrl,
                  maxLines: 2,
                  decoration: const InputDecoration(
                      labelText: 'Internal Resolution Note'),
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () {
                          Navigator.pop(ctx);
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) =>
                                  OrderDetailScreen(orderId: req.orderId),
                            ),
                          );
                        },
                        child: const Text('View Order'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: ElevatedButton(
                        onPressed: () {
                          AdminScope.of(context).updateReturnStatus(
                            req.id,
                            selectedStatus,
                            adminNote: noteCtrl.text.trim(),
                          );
                          Navigator.pop(ctx);
                          showAppSnackBar(
                              context, 'Updated ${req.id} to $selectedStatus');
                        },
                        child: const Text('Save Decision'),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final all = store.returns;
    final pendingCount =
        all.where((r) => r.status == 'Pending' || r.status == 'Requested').length;
    final approvedCount = all.where((r) => r.status == 'Approved').length;
    final completedCount = all.where((r) => r.status == 'Completed').length;

    final q = _query.trim().toLowerCase();
    final items = all.where((r) {
      final matchStatus = _statusTab == 'All'
          ? true
          : _statusTab == 'Pending Review'
              ? (r.status == 'Pending' || r.status == 'Requested')
              : r.status == _statusTab;
      final matchType = _typeFilter == 'All' || r.type == _typeFilter;
      final matchQ = q.isEmpty ||
          r.id.toLowerCase().contains(q) ||
          r.orderId.toLowerCase().contains(q) ||
          r.customerName.toLowerCase().contains(q) ||
          r.productName.toLowerCase().contains(q);
      return matchStatus && matchType && matchQ;
    }).toList();

    return Scaffold(
      appBar: AppBar(title: Text('Returns & Exchanges (${items.length})')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Pending Review',
                    value: '$pendingCount',
                    subtitle: '${all.length} total requests',
                    icon: Icons.hourglass_top,
                    accent: AppColors.festiveGold,
                  ),
                  right: StatKpiCard(
                    title: 'Approved / Done',
                    value: '$approvedCount / $completedCount',
                    subtitle: 'Approved / Completed',
                    icon: Icons.check_circle_outline,
                    accent: AppColors.successGreen,
                  ),
                ),
                const SizedBox(height: 10),
                ResponsiveSearchFilterRow(
                  searchField: TextField(
                    onChanged: (v) => setState(() => _query = v),
                    decoration: const InputDecoration(
                      hintText: 'Search RET-#, Order, customer...',
                      prefixIcon: Icon(Icons.search),
                      isDense: true,
                    ),
                  ),
                  filterField: BoutiqueDropdown(
                    label: 'Type',
                    value: _typeFilter,
                    options: const ['All', 'Exchange', 'Refund'],
                    onChanged: (v) => setState(() => _typeFilter = v),
                  ),
                ),
              ],
            ),
          ),
          HorizontalChipBar(
            items: const [
              'All',
              'Pending Review',
              'Approved',
              'Completed',
              'Rejected',
            ],
            selected: _statusTab,
            onSelected: (f) => setState(() => _statusTab = f),
          ),
          const SizedBox(height: 6),
          Expanded(
            child: items.isEmpty
                ? const Center(
                    child: Text('No matching return or exchange requests.',
                        style: TextStyle(color: AppColors.mutedText)),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                    itemCount: items.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final r = items[i];
                      final isPending =
                          r.status == 'Requested' || r.status == 'Pending';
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
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.spaceBetween,
                                        children: [
                                          Expanded(
                                            child: Text(
                                              '${r.id} • ${r.type}',
                                              maxLines: 1,
                                              overflow: TextOverflow.ellipsis,
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w700,
                                                  fontSize: 13),
                                            ),
                                          ),
                                          const SizedBox(width: 8),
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
                                        '${r.customerName} • #${r.orderId}',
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
                                    ? 'Reason: ${r.reason} • Swap ${r.size} → ${r.replacementSize}'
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
                              runSpacing: 8,
                              children: [
                                if (isPending) ...[
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(
                                      backgroundColor: AppColors.successGreen,
                                      minimumSize: const Size(86, 36),
                                    ),
                                    onPressed: () {
                                      store.updateReturnStatus(
                                          r.id, 'Approved');
                                      showAppSnackBar(
                                          context, '${r.id} approved');
                                    },
                                    child: const Text('Approve'),
                                  ),
                                  OutlinedButton(
                                    style: OutlinedButton.styleFrom(
                                        minimumSize: const Size(78, 36)),
                                    onPressed: () {
                                      store.updateReturnStatus(
                                          r.id, 'Rejected');
                                      showAppSnackBar(
                                          context, '${r.id} rejected');
                                    },
                                    child: const Text('Reject',
                                        style: TextStyle(
                                            color: AppColors.errorRed)),
                                  ),
                                ],
                                if (r.status == 'Approved')
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(
                                        minimumSize: const Size(104, 36)),
                                    onPressed: () {
                                      store.updateReturnStatus(
                                          r.id, 'Completed');
                                      showAppSnackBar(
                                          context, '${r.id} completed');
                                    },
                                    child: const Text('Complete'),
                                  ),
                                OutlinedButton(
                                  style: OutlinedButton.styleFrom(
                                      minimumSize: const Size(84, 36)),
                                  onPressed: () =>
                                      _openReviewSheet(context, r),
                                  child: const Text('Review'),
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
