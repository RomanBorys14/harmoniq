import { useEffect, useRef, type ReactNode, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

type ModalDialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  describedBy?: string;
  children: ReactNode;
  className?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
};

export const ModalDialog = ({
  open,
  onClose,
  labelledBy,
  describedBy,
  children,
  className = "",
  initialFocusRef,
  returnFocusRef,
}: ModalDialogProps) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTarget = () => {
      const explicit = initialFocusRef?.current;
      if (explicit) {
        explicit.focus();
        return;
      }

      const focusable =
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable?.length) {
        focusable[0].focus();
        return;
      }

      panelRef.current?.focus();
    };

    const timeoutId = window.setTimeout(focusTarget, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const panel = panelRef.current;
      if (!panel) {
        return;
      }

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((item) => !item.hasAttribute("disabled"));

      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;

      const returnTarget =
        returnFocusRef?.current ?? previousFocusRef.current ?? null;

      if (returnTarget && typeof returnTarget.focus === "function") {
        window.setTimeout(() => {
          returnTarget.focus();
        }, 0);
      }
    };
  }, [initialFocusRef, onClose, open, returnFocusRef]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[260] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/55"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={`relative z-[1] w-[calc(100%-32px)] max-w-[420px] rounded-[28px] border border-[#d8e8e1] bg-[#e7f1eb] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)] min-[768px]:p-8 ${className}`}
      >
        {children}
      </div>
    </div>
  );
};
