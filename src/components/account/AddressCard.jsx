import { MapPin, Pencil, Trash2, CheckCircle2 } from 'lucide-react';

export default function AddressCard({
  address,
  selected = false,
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
}) {
  return (
    <div
      onClick={onSelect ? () => onSelect(address) : undefined}
      className={`rounded-[20px] border p-4 sm:p-5 transition-all ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        selected
          ? 'bg-[#FDF3EA] border-[#D2622A] shadow-sm'
          : 'bg-white border-[#EFE2D5] hover:border-[#7A4A22]/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F6DCC6] text-[#7A4A22] text-[11px] font-semibold uppercase tracking-wide">
            <MapPin className="w-3 h-3 text-[#D2622A]" />
            {address.label || 'Home'}
          </span>
          {address.isDefault && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E9E5B]">
              <CheckCircle2 className="w-3.5 h-3.5" /> Default
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(address)}
              aria-label="Edit address"
              className="p-2 rounded-full hover:bg-[#FDF3EA] text-[#7A4A22]"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(address.id)}
              aria-label="Delete address"
              className="p-2 rounded-full hover:bg-[#D64545]/10 text-[#D64545]"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <p className="font-semibold text-[#1C1C1C]">{address.fullName}</p>
        <p className="text-xs text-[#7A4A22] leading-relaxed">
          {address.house}, {address.street}, {address.area}
          {address.landmark ? `, ${address.landmark}` : ''}
        </p>
        <p className="text-xs text-[#7A4A22]">
          {address.city}, {address.state} — <strong className="text-[#1C1C1C]">{address.pinCode}</strong>
        </p>
        <p className="text-xs font-medium text-[#1C1C1C] pt-1">Mobile: +91 {address.mobile}</p>
      </div>

      {!address.isDefault && onSetDefault && (
        <div className="mt-3 pt-3 border-t border-[#EFE2D5]" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => onSetDefault(address.id)}
            className="text-xs font-semibold text-[#D2622A] hover:underline"
          >
            Set as Default Address
          </button>
        </div>
      )}
    </div>
  );
}
