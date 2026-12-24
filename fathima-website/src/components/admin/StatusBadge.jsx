const STATUS_STYLES = {
  Delivered: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Completed: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Paid: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Collected: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Approved: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Active: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  Published: 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',
  'In Stock': 'bg-[#2E9E5B]/12 text-[#2E9E5B] border-[#2E9E5B]/25',

  Processing: 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',
  Pending: 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',
  'Pending Collection': 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',
  Draft: 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',
  'Low Stock': 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',
  Requested: 'bg-[#E8A317]/15 text-[#9A6600] border-[#E8A317]/30',

  Shipped: 'bg-[#FDF3EA] text-[#D2622A] border-[#F6DCC6]',
  'Out for Delivery': 'bg-[#FDF3EA] text-[#D2622A] border-[#F6DCC6]',

  Cancelled: 'bg-[#D64545]/12 text-[#D64545] border-[#D64545]/25',
  Inactive: 'bg-[#D64545]/12 text-[#D64545] border-[#D64545]/25',
  Failed: 'bg-[#D64545]/12 text-[#D64545] border-[#D64545]/25',
  Rejected: 'bg-[#D64545]/12 text-[#D64545] border-[#D64545]/25',
  'Out of Stock': 'bg-[#D64545]/12 text-[#D64545] border-[#D64545]/25',
};

export default function StatusBadge({ status }) {
  const cls =
    STATUS_STYLES[status] || 'bg-[#F7F7F7] text-[#1C1C1C] border-[#EAEAEA]';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${cls}`}
    >
      {status}
    </span>
  );
}
