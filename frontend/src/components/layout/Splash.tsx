import { Zap } from 'lucide-react';

export default function Splash() {
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-white">
      <div className="grid h-14 w-14 animate-pulse place-items-center rounded-[18px] bg-brand text-white">
        <Zap size={28} fill="currentColor" strokeWidth={0} />
      </div>
    </div>
  );
}
