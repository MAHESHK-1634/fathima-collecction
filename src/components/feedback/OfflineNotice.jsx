import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export default function OfflineNotice() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="alert"
      className="bg-[#D64545] text-white text-xs py-2 px-4 flex items-center justify-center gap-2 font-medium"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>You appear to be offline. Some features may be unavailable until reconnected.</span>
    </div>
  );
}
