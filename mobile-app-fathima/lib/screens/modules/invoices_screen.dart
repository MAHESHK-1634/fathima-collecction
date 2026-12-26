import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../../widgets/invoice_sheet.dart';
import '../orders/order_detail_screen.dart';

class InvoicesScreen extends StatefulWidget {
  const InvoicesScreen({super.key});

  @override
  State<InvoicesScreen> createState() => _InvoicesScreenState();
}

class _InvoicesScreenState extends State<InvoicesScreen> {
  String _query = '';
  String _methodFilter = 'All';
  String _payStatusFilter = 'All';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final orders = store.orders;

    final totalBilled = orders.fold<int>(0, (s, o) => s + o.total);
    final totalDiscounts = orders.fold<int>(0, (s, o) => s + o.discount);
    final paidOrders = orders.where((o) => o.paymentStatus == 'Paid').toList();
    final paidAmt = paidOrders.fold<int>(0, (s, o) => s + o.total);
    final pendingAmt = totalBilled - paidAmt;

    final q = _query.trim().toLowerCase();
    final filtered = orders.where((o) {
      final isCod = o.paymentMethod == 'Cash on Delivery';
      final matchMethod = _methodFilter == 'All'
          ? true
          : _methodFilter == 'COD'
              ? isCod
              : !isCod;
      final matchPay = _payStatusFilter == 'All'
          ? true
          : _payStatusFilter == 'Paid'
              ? o.paymentStatus == 'Paid'
              : o.paymentStatus != 'Paid';
      final matchQ = q.isEmpty ||
          o.invoiceNumber.toLowerCase().contains(q) ||
          o.id.toLowerCase().contains(q) ||
          o.customerName.toLowerCase().contains(q) ||
          o.customerPhone.contains(q);
      return matchMethod && matchPay && matchQ;
    }).toList();

    return Scaffold(
      appBar: AppBar(title: Text('Invoices & Billing (${filtered.length})')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Net Invoiced',
                    value: formatInr(totalBilled),
                    subtitle: '${orders.length} invoices',
                    icon: Icons.receipt_long_outlined,
                    accent: AppColors.terracotta,
                  ),
                  right: StatKpiCard(
                    title: 'Discounts',
                    value: formatInr(totalDiscounts),
                    subtitle: 'Special offer savings',
                    icon: Icons.local_offer_outlined,
                    accent: AppColors.deepBrown,
                  ),
                ),
                const SizedBox(height: 8),
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Paid / Settled',
                    value: formatInr(paidAmt),
                    subtitle: '${paidOrders.length} settled',
                    icon: Icons.check_circle_outline,
                    accent: AppColors.successGreen,
                  ),
                  right: StatKpiCard(
                    title: 'Pending',
                    value: formatInr(pendingAmt),
                    subtitle: '${orders.length - paidOrders.length} pending',
                    icon: Icons.schedule,
                    accent: AppColors.festiveGold,
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  onChanged: (v) => setState(() => _query = v),
                  decoration: const InputDecoration(
                    hintText: 'Search INV-#, Order ID, customer, mobile...',
                    prefixIcon: Icon(Icons.search),
                    isDense: true,
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Method',
                        value: _methodFilter,
                        options: const ['All', 'Online', 'COD'],
                        onChanged: (v) => setState(() => _methodFilter = v),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Pay Status',
                        value: _payStatusFilter,
                        options: const ['All', 'Paid', 'Pending'],
                        onChanged: (v) => setState(() => _payStatusFilter = v),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Expanded(
            child: filtered.isEmpty
                ? const Center(
                    child: Text('No matching invoices found.',
                        style: TextStyle(color: AppColors.mutedText)),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                    itemCount: filtered.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final o = filtered[i];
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
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Expanded(
                                  child: InkWell(
                                    onTap: () => Navigator.push(
                                      context,
                                      MaterialPageRoute(
                                        builder: (_) =>
                                            OrderDetailScreen(orderId: o.id),
                                      ),
                                    ),
                                    child: Text(
                                      o.invoiceNumber,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        color: AppColors.terracotta,
                                        fontSize: 13.5,
                                      ),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                GestureDetector(
                                  onTap: () {
                                    store.toggleOrderPaymentStatus(o.id);
                                    showAppSnackBar(
                                        context, 'Toggled payment status for #${o.id}');
                                  },
                                  child: StatusBadge(label: o.paymentStatus),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            Text(
                              '${o.customerName} • ${o.paymentMethod}',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                  fontWeight: FontWeight.w600, fontSize: 13),
                            ),
                            Text(
                              '${o.date} • Taxable ${formatInr(o.taxableValue)} + GST ${formatInr(o.totalGst)}',
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                  fontSize: 11.5, color: AppColors.mutedText),
                            ),
                            const SizedBox(height: 8),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        'Subtotal ${formatInr(o.subtotal)} • Ship ${o.shipping > 0 ? formatInr(o.shipping) : 'Free'}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontSize: 11,
                                            color: AppColors.mutedText),
                                      ),
                                      if (o.discount > 0)
                                        Text(
                                          'Discount -${formatInr(o.discount)}',
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: const TextStyle(
                                            fontSize: 11.5,
                                            fontWeight: FontWeight.w700,
                                            color: AppColors.successGreen,
                                          ),
                                        ),
                                    ],
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  formatInr(o.total),
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w800,
                                      fontSize: 16),
                                ),
                              ],
                            ),
                            const Divider(height: 18),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                OutlinedButton.icon(
                                  style: OutlinedButton.styleFrom(
                                      minimumSize: const Size(100, 36)),
                                  onPressed: () =>
                                      showOrderInvoiceSheet(context, o),
                                  icon: const Icon(Icons.receipt_outlined,
                                      size: 16, color: AppColors.terracotta),
                                  label: const Text('View / PDF'),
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
