import { useMemo, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { useAuth } from "@/state/auth";
import { useAsyncUi } from "@/state/async-ui";
import { isApiHttpError } from "@/api";

type ButtonAddToBookmarksProps = {
  articleId: string;
  variant?: "icon" | "full";
  className?: string;
};

const closeButtonClassName =
  "absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0f2b33] transition-colors hover:bg-[#d9e8e1] min-[375px]:right-4 min-[375px]:top-4 min-[768px]:right-5 min-[768px]:top-5";

const loginButtonClassName =
  "inline-flex h-11 w-full items-center justify-center rounded-full border border-[#1f3533] bg-transparent px-5 text-[24px] font-bold leading-none text-[#111111] transition-colors hover:bg-[#dfeae4] min-[375px]:text-[26px] min-[768px]:h-12 min-[768px]:text-[22px]";

const registerButtonClassName =
  "inline-flex h-11 w-full items-center justify-center rounded-full border border-[#6f8f87] bg-[#6f8f87] px-5 text-[24px] font-bold leading-none text-white transition-colors hover:bg-[#5f7f77] min-[375px]:text-[26px] min-[768px]:h-12 min-[768px]:text-[22px]";

export const ButtonAddToBookmarks = ({
  articleId,
  variant = "icon",
  className = "",
}: ButtonAddToBookmarksProps) => {
  const { isAuthenticated, user, isArticleSavePending, toggleSavedArticle } =
    useAuth();
  const { pushToast } = useAsyncUi();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const loginRef = useRef<HTMLAnchorElement | null>(null);

  const isPending = isArticleSavePending(articleId);
  const isSaved = useMemo(
    () => Boolean(user?.savedArticles.includes(articleId)),
    [articleId, user?.savedArticles],
  );

  const handleClick = async () => {
    if (isPending) {
      return;
    }

    if (!isAuthenticated) {
      setIsDialogOpen(true);
      return;
    }

    try {
      await toggleSavedArticle(articleId);
    } catch (error) {
      pushToast(
        "error",
        isApiHttpError(error)
          ? error.message
          : "Unable to update saved articles. Please try again.",
      );
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          void handleClick();
        }}
        disabled={isPending}
        aria-label="Save article"
        aria-busy={isPending}
        aria-pressed={isSaved}
        className={
          variant === "full"
            ? `inline-flex h-11 w-full items-center justify-center rounded-full bg-[#62877e] text-sm font-semibold text-white transition-colors hover:bg-[#567a72] disabled:cursor-not-allowed disabled:opacity-60 ${className}`
            : `inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                isSaved
                  ? "border-[#6f8f87] bg-[#6f8f87] text-white hover:bg-[#5f7f77]"
                  : "border-[#6f8f87] text-[#1f3533] hover:bg-[#e9f1ed]"
              } ${className}`
        }
      >
        {isPending ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : variant === "full" ? (
          isSaved ? (
            "Saved"
          ) : (
            "Save"
          )
        ) : (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 4.5h12a1 1 0 0 1 1 1V21l-7-4-7 4V5.5a1 1 0 0 1 1-1Z" />
          </svg>
        )}
      </button>

      <ModalDialog
        open={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
        }}
        labelledBy="save-error-title"
        describedBy="save-error-description"
        initialFocusRef={loginRef as RefObject<HTMLElement | null>}
        returnFocusRef={triggerRef as RefObject<HTMLElement | null>}
        className="relative w-[calc(100%-12px)] max-w-[744px] max-h-[calc(100dvh-12px)] overflow-y-auto overscroll-contain rounded-[22px] bg-[#e7f1eb] px-3 pb-4 pt-10 min-[375px]:w-[calc(100%-24px)] min-[375px]:rounded-[26px] min-[375px]:px-5 min-[375px]:pb-6 min-[375px]:pt-11 min-[768px]:max-h-[calc(100dvh-32px)] min-[768px]:px-10 min-[768px]:pb-9 min-[768px]:pt-14"
      >
        <button
          type="button"
          onClick={() => {
            setIsDialogOpen(false);
          }}
          className={closeButtonClassName}
          aria-label="Close dialog"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 min-[375px]:h-6 min-[375px]:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6l-12 12" />
          </svg>
        </button>

        <h2
          id="save-error-title"
          className="text-center text-[44px] font-black leading-[1.02] tracking-[-0.03em] text-[#070721] min-[375px]:text-[48px] min-[768px]:text-[56px] min-[1440px]:text-[60px]"
        >
          Error while saving
        </h2>

        <p
          id="save-error-description"
          className="mx-auto mt-3 max-w-[520px] text-center text-[24px] font-medium leading-[1.22] text-[#070721] min-[375px]:mt-4 min-[375px]:text-[28px] min-[768px]:mt-6 min-[768px]:text-[44px]"
        >
          To save this article, you need to authorize first
        </p>

        <div className="mt-4 flex flex-col gap-2.5 min-[375px]:mt-5 min-[768px]:mt-8 min-[768px]:flex-row min-[768px]:gap-4">
          <Link
            ref={loginRef}
            to="/login"
            onClick={() => {
              setIsDialogOpen(false);
            }}
            className={loginButtonClassName}
          >
            Login
          </Link>
          <Link
            to="/register"
            onClick={() => {
              setIsDialogOpen(false);
            }}
            className={registerButtonClassName}
          >
            Register
          </Link>
        </div>
      </ModalDialog>
    </>
  );
};
