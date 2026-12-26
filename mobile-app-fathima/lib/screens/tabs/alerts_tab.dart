import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../modules/marketing_screen.dart';
import '../modules/returns_screen.dart';
import '../orders/order_detail_screen.dart';

class AlertsTab extends StatefulWidget {
  const AlertsTab({super.key});

  @override
  State<AlertsTab> createState() => _AlertsTabState();
}

class _AlertsTabState extends State<AlertsTab> {
  bool _unreadOnly = false;

  IconData _iconFor(String type) {
    switch (type) {
      case 'order':
        return Icons.shopping_bag_outlined;
      case 'return':
        return Icons.assignment_return_outlined;
      case 'stock':
        return Icons.warning_amber_rounded;
      case 'review':
        return Icons.star_outline_rounded;
      default:
        return Icons.payments_outlined;
    }
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final items = _unreadOnly
        ? store.notifications.where((n) => !n.read).toList()
        : store.notifications;

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 6),
          child: SizedBox(
            width: double.infinity,
            child: Wrap(
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 8,
              runSpacing: 6,
              children: [
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: [
                    ChoiceChip(
                      label: const Text('All'),
                      selected: !_unreadOnly,
                      selectedColor: AppColors.terracotta,
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      labelStyle: TextStyle(
                        color: !_unreadOnly
                            ? AppColors.white
                            : AppColors.charcoal,
                        fontWeight: FontWeight.w600,
                        fontSize: 12.5,
                      ),
                      onSelected: (_) => setState(() => _unreadOnly = false),
                    ),
                    ChoiceChip(
                      label:
                          Text('Unread (${store.unreadNotificationsCount})'),
                      selected: _unreadOnly,
                      selectedColor: AppColors.terracotta,
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      labelStyle: TextStyle(
                        color:
                            _unreadOnly ? AppColors.white : AppColors.charcoal,
                        fontWeight: FontWeight.w600,
                        fontSize: 12.5,
                      ),
                      onSelected: (_) => setState(() => _unreadOnly = true),
                    ),
                  ],
                ),
                TextButton(
                  style: TextButton.styleFrom(
                    minimumSize: const Size(0, 36),
                    tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                  ),
                  onPressed: store.unreadNotificationsCount > 0
                      ? store.markAllNotificationsRead
                      : null,
                  child: const Text('Mark all read'),
                ),
              ],
            ),
          ),
        ),
        Expanded(
          child: items.isEmpty
              ? const Center(
                  child: Text('No notifications to display.',
                      style: TextStyle(color: AppColors.mutedText)),
                )
              : ListView.separated(
                  padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                  itemCount: items.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 10),
                  itemBuilder: (_, i) {
                    final n = items[i];
                    return InkWell(
                      borderRadius: BorderRadius.circular(18),
                      onTap: () {
                        store.markNotificationRead(n.id);
                        if (n.targetRoute == 'orders' && n.targetId != null) {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) =>
                                  OrderDetailScreen(orderId: n.targetId!),
                            ),
                          );
                        } else if (n.targetRoute == 'returns') {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                                builder: (_) => const ReturnsScreen()),
                          );
                        } else if (n.targetRoute == 'stock') {
                          store.setTab(2);
                        } else if (n.targetRoute == 'reviews') {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) =>
                                  const MarketingScreen(initialTab: 1),
                            ),
                          );
                        }
                      },
                      child: Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: n.read ? AppColors.white : AppColors.warmCream,
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(
                            color: n.read
                                ? AppColors.cardBorder
                                : AppColors.terracotta.withAlpha(110),
                          ),
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: AppColors.terracotta.withAlpha(30),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Icon(_iconFor(n.type),
                                  color: AppColors.terracotta, size: 20),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Expanded(
                                        child: Text(
                                          n.title,
                                          style: const TextStyle(
                                            fontWeight: FontWeight.w700,
                                            fontSize: 13.5,
                                          ),
                                        ),
                                      ),
                                      if (!n.read)
                                        const CircleAvatar(
                                          radius: 4.5,
                                          backgroundColor: AppColors.terracotta,
                                        ),
                                    ],
                                  ),
                                  const SizedBox(height: 3),
                                  Text(
                                    n.detail,
                                    style: const TextStyle(
                                        fontSize: 12.5,
                                        color: AppColors.mutedText),
                                  ),
                                  const SizedBox(height: 6),
                                  Text(
                                    n.timestamp,
                                    style: const TextStyle(
                                        fontSize: 11,
                                        color: AppColors.deepBrown,
                                        fontWeight: FontWeight.w600),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
