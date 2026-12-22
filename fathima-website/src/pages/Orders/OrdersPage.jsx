import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';
import AccountLayout from '../../components/account/AccountLayout';
import EmptyState from '../../components/common/EmptyState';

const ORDER_FILTERS = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'];

export default function OrdersPage() {
  const { orders } = useAuth();
  const [filter, setFilter] = useState('All');

  const filteredOrders =
    filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <AccountLayout title="My Orders">
      <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-5 sm:space-y-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">My Orders</h1>
          <p className="text-xs text-[#7A4A22] mt-1">
            Track deliveries, download sample invoices, or re-order your favourite styles.
          </p>
        </div>

        {/* Status Filter Pills — horizontally scrollable on narrow mobile */}
        <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {ORDER_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium border transition-colors min-h-[38px] ${
                filter === status
                  ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                  : 'bg-[#FDF3EA] text-[#7A4A22] border-[#EFE2D5] hover:border-[#D2622A]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={Package}
            title={`No ${filter === 'All' ? '' : filter} Orders`}
            description="Orders you place during checkout will appear here immediately."
            actionLabel="Explore Collections"
            actionTo="/products"
          />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <article
                key={order.id}
                className="rounded-2xl border border-[#EFE2D5] p-4 sm:p-5 bg-[#FDF3EA]/45 space-y-3.5 sm:space-y-4"
              >
                {/* Top Header Row */}
                <div className="space-y-2 pb-3 border-b border-[#EFE2D5]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1C1C1C] truncate">
                      Order #{order.id}
                    </span>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold ${
                        order.status === 'Delivered'
                          ? 'bg-[#2E9E5B]/15 text-[#2E9E5B]'
                          : order.status === 'Cancelled'
                          ? 'bg-[#D64545]/15 text-[#D64545]'
                          : 'bg-[#F6DCC6] text-[#D2622A]'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-[#7A4A22]">
                    <span>Placed on {order.date}</span>
                    <span className="text-[#7A4A22]/40">•</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#EFE2D5] text-[#7A4A22]">
                      {order.paymentMethod}
                    </span>
                  </div>
                </div>

                {/* Items & Action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex -space-x-2 shrink-0">
                      {order.items?.slice(0, 3).map((item, idx) => (
                        <img
                          key={idx}
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-16 rounded-xl object-cover object-top border-2 border-white bg-[#F6DCC6] shrink-0"
                        />
                      ))}
                    </div>
                    <div className="text-xs min-w-0 flex-1">
                      <p className="font-medium text-[#1C1C1C]">
                        {order.items?.length} item(s) • Total{' '}
                        <strong className="text-sm">{formatPrice(order.total)}</strong>
                      </p>
                      <p className="text-[#7A4A22] mt-0.5 line-clamp-2 sm:line-clamp-1">
                        {order.items?.map((i) => i.name).join(', ')}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/account/orders/${order.id}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-medium transition-colors min-h-[44px] shrink-0"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
