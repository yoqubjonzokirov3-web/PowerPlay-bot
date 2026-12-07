interface ErrorBarProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorBar({ message, onRetry }: ErrorBarProps) {
  if (!message) return null;
  return (
    <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-rose-50 px-4 py-3 text-[13.5px] font-medium text-rose-600">
      <span>{message}</span>
      {onRetry && (
        <button onClick={onRetry} className="rounded-lg bg-white px-3 py-1.5 text-[12.5px] font-semibold text-rose-600 ring-1 ring-rose-200">
          Qayta urinish
        </button>
      )}
    </div>
  );
}
