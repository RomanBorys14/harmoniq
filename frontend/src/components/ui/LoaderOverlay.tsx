type LoaderOverlayProps = {
  open?: boolean;
};

export const LoaderOverlay = ({ open = true }: LoaderOverlayProps) => {
  if (!open) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(248,251,248,0.78)]"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[hsl(var(--border))] border-t-transparent" />
    </div>
  );
};
