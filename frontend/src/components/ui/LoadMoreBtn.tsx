import { Button } from "./Button";

type LoadMoreBtnProps = {
  visible: boolean;
  isPending: boolean;
  onClick: () => void;
  label?: string;
};

export const LoadMoreBtn = ({
  visible,
  isPending,
  onClick,
  label = "Load more",
}: LoadMoreBtnProps) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="mt-8 flex justify-center min-[768px]:mt-10">
      <Button
        type="button"
        variant="outline"
        isPending={isPending}
        onClick={onClick}
        className="h-[44px] w-full max-w-[280px] min-[768px]:w-auto"
      >
        {label}
      </Button>
    </div>
  );
};
