import Logo from '@/components/ui/Logo';

export default function Splash() {
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-white">
      <Logo size={56} radius={18} className="animate-pulse" />
    </div>
  );
}
