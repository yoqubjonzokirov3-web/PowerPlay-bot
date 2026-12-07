import AppShell from '@/components/layout/AppShell';
import TelegramProvider from '@/providers/TelegramProvider';

export default function Page() {
  return (
    <TelegramProvider>
      <AppShell />
    </TelegramProvider>
  );
}
