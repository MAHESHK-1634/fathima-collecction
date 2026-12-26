import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../../widgets/invoice_sheet.dart';
import '../orders/order_detail_screen.dart';

class CustomersScreen extends StatefulWidget {
  const CustomersScreen({super.key});

  @override
  State<CustomersScreen> createState() => _CustomersScreenState();
}

class _CustomersScreenState extends State<CustomersScreen> {
  String _query = '';
  String _sortBy = 'Default';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final q = _query.trim().toLowerCase();
    var customers = store.customers.where((c) {
      return q.isEmpty ||
          c.name.toLowerCase().contains(q) ||
          c.email.toLowerCase().contains(q) ||
          c.city.toLowerCase().contains(q) ||
          c.phone.contains(q);
    }).toList();

    if (_sortBy == 'Highest Spend') {
      customers.sort((a, b) => b.totalSpend.compareTo(a.totalSpend));
    } else if (_sortBy == 'Most Orders') {
      customers.sort((a, b) => b.totalOrders.compareTo(a.totalOrders));
    }

    return Scaffold(
      appBar: AppBar(title: Text('Customers (${customers.length})')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: ResponsiveSearchFilterRow(
              searchField: TextField(
                onChanged: (v) => setState(() => _query = v),
                decoration: const InputDecoration(
                  hintText: 'Search name, email, phone...',
                  prefixIcon: Icon(Icons.search),
                  isDense: true,
                ),
              ),
              filterField: BoutiqueDropdown(
                label: 'Sort',
                value: _sortBy,
                options: const ['Default', 'Highest Spend', 'Most Orders'],
                onChanged: (v) => setState(() => _sortBy = v),
              ),
            ),
          ),
          Expanded(
            child: customers.isEmpty
                ? const Center(
                    child: Text('No matching customers.',
                        style: TextStyle(color: AppColors.mutedText)),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                    itemCount: customers.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final c = customers[i];
                      return InkWell(
                        borderRadius: BorderRadius.circular(18),
                        onTap: () => Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) =>
                                CustomerDetailScreen(customerId: c.id),
                          ),
                        ),
                        child: Container(
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(18),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Row(
                            children: [
                              CircleAvatar(
                                backgroundColor: AppColors.softPeach,
                                child: Text(
                                  c.name[0],
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w800,
                                    color: AppColors.deepBrown,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Expanded(
                                          child: Text(c.name,
                                              maxLines: 1,
                                              overflow: TextOverflow.ellipsis,
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w700,
                                                  fontSize: 14)),
                                        ),
                                        StatusBadge(label: c.status),
                                      ],
                                    ),
                                    const SizedBox(height: 2),
                                    Text('${c.city}, ${c.state} • ${c.phone}',
                                        style: const TextStyle(
                                            fontSize: 12,
                                            color: AppColors.mutedText)),
                                    const SizedBox(height: 4),
                                    Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Expanded(
                                          child: Text(
                                            '${c.totalOrders} orders • ${formatInr(c.totalSpend)}',
                                            maxLines: 1,
                                            overflow: TextOverflow.ellipsis,
                                            style: const TextStyle(
                                                fontSize: 12,
                                                fontWeight: FontWeight.w700,
                                                color: AppColors.terracotta),
                                          ),
                                        ),
                                        const SizedBox(width: 6),
                                        Text(
                                          c.loyaltyTier,
                                          style: const TextStyle(
                                              fontSize: 11,
                                              fontWeight: FontWeight.w700,
                                              color: AppColors.deepBrown),
                                        ),
                                      ],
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
      ),
    );
  }
}

/// Complete Customer Account Profile screen matching AdminCustomerDetailsPage on Web:
/// Login ID & handle, Saved Addresses, Tabbed Orders & Invoices, Returns & Reviews.
class CustomerDetailScreen extends StatelessWidget {
  final String customerId;
  const CustomerDetailScreen({super.key, required this.customerId});

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final c = store.customers.firstWhere(
      (x) => x.id == customerId,
      orElse: () => store.customers.first,
    );

    final custOrders = store.orders.where((o) {
      return o.customerId == c.id ||
          o.customerEmail.toLowerCase() == c.email.toLowerCase() ||
          o.customerName.toLowerCase() == c.name.toLowerCase();
    }).toList();

    final custReturns = store.returns.where((r) {
      return r.customerName.toLowerCase() == c.name.toLowerCase() ||
          custOrders.any((o) => o.id == r.orderId);
    }).toList();

    final custReviews = store.reviews.where((rev) {
      final first = c.name.split(' ').first.toLowerCase();
      final revName = rev.customerName.toLowerCase();
      return revName == c.name.toLowerCase() || revName.startsWith(first);
    }).toList();

    return DefaultTabController(
      length: 3,
      child: Scaffold(
        appBar: AppBar(
          title: Text(c.name),
          actions: [
            TextButton(
              onPressed: () {
                store.toggleCustomerStatus(c.id);
                showAppSnackBar(
                  context,
                  c.status == 'Active'
                      ? 'Customer deactivated'
                      : 'Customer activated',
                );
              },
              child: Text(
                c.status == 'Active' ? 'Deactivate' : 'Activate',
                style: const TextStyle(
                  color: AppColors.terracotta,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
          ],
        ),
        body: NestedScrollView(
          headerSliverBuilder: (_, __) => [
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                child: Column(
                  children: [
                    // Login & Account Profile Card
                    Container(
                      padding: const EdgeInsets.all(16),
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
                              CircleAvatar(
                                radius: 22,
                                backgroundColor: AppColors.softPeach,
                                child: Text(
                                  c.name[0],
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w800,
                                    fontSize: 18,
                                    color: AppColors.deepBrown,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      children: [
                                        Expanded(
                                          child: Text(c.name,
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w800,
                                                  fontSize: 16)),
                                        ),
                                        StatusBadge(label: c.status),
                                      ],
                                    ),
                                    Text(
                                      '${c.id.toUpperCase()} • ${c.loginHandle} • ${c.loyaltyTier}',
                                      style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.terracotta,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const Divider(height: 20),
                          _detailRow('Login Email ID', c.email),
                          _detailRow('Registered Mobile', c.phone),
                          _detailRow('Joined & City', '${c.joined} • ${c.city}, ${c.state}'),
                          const SizedBox(height: 8),
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: AppColors.warmCream,
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: Text(
                              'Saved Address: ${c.savedAddress}',
                              style: const TextStyle(
                                  fontSize: 12, color: AppColors.deepBrown),
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 10),
                    KpiPairRow(
                      left: StatKpiCard(
                        title: 'Total Orders',
                        value: '${c.totalOrders}',
                        subtitle: '${custOrders.length} active/archived',
                        icon: Icons.shopping_bag_outlined,
                      ),
                      right: StatKpiCard(
                        title: 'Lifetime Spend',
                        value: formatInr(c.totalSpend),
                        subtitle: 'Avg ${formatInr(c.avgOrderValue)}',
                        icon: Icons.currency_rupee,
                        accent: AppColors.successGreen,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            SliverPersistentHeader(
              pinned: true,
              delegate: _TabHeaderDelegate(
                TabBar(
                  labelColor: AppColors.terracotta,
                  indicatorColor: AppColors.terracotta,
                  tabs: [
                    Tab(text: 'Orders (${custOrders.length})'),
                    Tab(text: 'Returns (${custReturns.length})'),
                    Tab(text: 'Reviews (${custReviews.length})'),
                  ],
                ),
              ),
            ),
          ],
          body: TabBarView(
            children: [
              // Orders & Invoices
              custOrders.isEmpty
                  ? const Center(
                      child: Text('No orders recorded for this customer.',
                          style: TextStyle(color: AppColors.mutedText)),
                    )
                  : ListView.separated(
                      padding: const EdgeInsets.all(16),
                      itemCount: custOrders.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 10),
                      itemBuilder: (_, i) {
                        final ord = custOrders[i];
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
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Expanded(
                                    child: Text('#${ord.id} • ${ord.invoiceNumber}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w800,
                                            color: AppColors.terracotta,
                                            fontSize: 12.5)),
                                  ),
                                  const SizedBox(width: 8),
                                  StatusBadge(label: ord.status),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text('${ord.date} • ${ord.paymentMethod}',
                                  style: const TextStyle(
                                      fontSize: 11.5,
                                      color: AppColors.mutedText)),
                              const SizedBox(height: 8),
                              ...ord.items.map((it) => Padding(
                                    padding: const EdgeInsets.only(bottom: 4),
                                    child: Text(
                                      '• ${it.name} (${it.size}) x${it.qty} = ${formatInr(it.unitPrice * it.qty)}',
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(fontSize: 12),
                                    ),
                                  )),
                              const Divider(height: 16),
                              SizedBox(
                                width: double.infinity,
                                child: Wrap(
                                  alignment: WrapAlignment.spaceBetween,
                                  crossAxisAlignment: WrapCrossAlignment.center,
                                  spacing: 8,
                                  runSpacing: 6,
                                  children: [
                                    Text(
                                      'Total ${formatInr(ord.total)}',
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w800,
                                          fontSize: 14),
                                    ),
                                    Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        TextButton(
                                          onPressed: () =>
                                              showOrderInvoiceSheet(context, ord),
                                          child: const Text('Invoice'),
                                        ),
                                        OutlinedButton(
                                          style: OutlinedButton.styleFrom(
                                              minimumSize: const Size(64, 34)),
                                          onPressed: () => Navigator.push(
                                            context,
                                            MaterialPageRoute(
                                              builder: (_) => OrderDetailScreen(
                                                  orderId: ord.id),
                                            ),
                                          ),
                                          child: const Text('Order'),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        );
                      },
                    ),
              // Returns
              custReturns.isEmpty
                  ? const Center(
                      child: Text('No return or exchange requests.',
                          style: TextStyle(color: AppColors.mutedText)),
                    )
                  : ListView.separated(
                      padding: const EdgeInsets.all(16),
                      itemCount: custReturns.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 10),
                      itemBuilder: (_, i) {
                        final r = custReturns[i];
                        return Container(
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Expanded(
                                    child: Text('${r.id} • ${r.type}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w700)),
                                  ),
                                  const SizedBox(width: 8),
                                  StatusBadge(label: r.status),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text('${r.productName} (#${r.orderId})',
                                  style: const TextStyle(fontSize: 12.5)),
                              Text(r.reason,
                                  style: const TextStyle(
                                      fontSize: 11.5,
                                      color: AppColors.mutedText)),
                            ],
                          ),
                        );
                      },
                    ),
              // Reviews
              custReviews.isEmpty
                  ? const Center(
                      child: Text('No product reviews submitted yet.',
                          style: TextStyle(color: AppColors.mutedText)),
                    )
                  : ListView.separated(
                      padding: const EdgeInsets.all(16),
                      itemCount: custReviews.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 10),
                      itemBuilder: (_, i) {
                        final rv = custReviews[i];
                        return Container(
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Expanded(
                                    child: Text('${'★' * rv.rating} ${rv.title}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w700,
                                            fontSize: 13)),
                                  ),
                                  const SizedBox(width: 8),
                                  StatusBadge(label: rv.status),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(rv.comment,
                                  style: const TextStyle(
                                      fontSize: 12, color: AppColors.mutedText)),
                            ],
                          ),
                        );
                      },
                    ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _detailRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 5),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label,
              style: const TextStyle(fontSize: 12, color: AppColors.mutedText)),
          Flexible(
            child: Text(
              value,
              textAlign: TextAlign.right,
              style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600),
            ),
          ),
        ],
      ),
    );
  }
}

class _TabHeaderDelegate extends SliverPersistentHeaderDelegate {
  final TabBar tabBar;
  _TabHeaderDelegate(this.tabBar);

  @override
  double get minExtent => tabBar.preferredSize.height;
  @override
  double get maxExtent => tabBar.preferredSize.height;

  @override
  Widget build(
      BuildContext context, double shrinkOffset, bool overlapsContent) {
    return Container(
      color: AppColors.white,
      child: tabBar,
    );
  }

  @override
  bool shouldRebuild(covariant _TabHeaderDelegate oldDelegate) => false;
}
