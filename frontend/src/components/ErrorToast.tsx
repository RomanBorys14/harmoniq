import type { ToastMessage } from "@/state/async-ui";

type ErrorToastProps = {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
};

const toastClassByType: Record<ToastMessage["type"], string> = {
  error:
    "border-rose-400/50 bg-[rgb(255,235,233)] text-[hsl(var(--destructive))]",
  success:
    "border-emerald-400/50 bg-[rgb(232,248,239)] text-[hsl(var(--foreground))]",
};

export const ErrorToast = ({ toasts, onClose }: ErrorToastProps) => {
  if (!toasts.length) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[9999] flex justify-center px-3 min-[768px]:top-6 min-[768px]:px-8">
      <div className="pointer-events-auto flex w-full max-w-[974px] flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live={toast.type === "error" ? "assertive" : "polite"}
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-sm min-[768px]:px-5 min-[768px]:py-4 ${toastClassByType[toast.type]}`}
          >
            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px] font-bold">
              {toast.type === "error" ? "!" : "✓"}
            </span>
            <p className="flex-1 text-sm font-semibold leading-relaxed">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => onClose(toast.id)}
              aria-label="Close notification"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/30 text-base transition-colors hover:bg-black/5"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
