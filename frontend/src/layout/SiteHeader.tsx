import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Camera, Pencil } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { LinkButton, Button } from "../components/ui/Button";
import { useAuth } from "@/state/auth";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { AddArticleForm } from "@/components/ui/AddArticleForm";
import { apiClient, isApiHttpError, mapApiFieldErrors, type Me } from "@/api";
import { useAsyncAction, useAsyncUi } from "@/state/async-ui";
import { validateRegistrationPhotoFile } from "@/state/registration-flow";
import { runSessionCleanup } from "@/state/session-cleanup";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/articles", label: "Articles" },
  { to: "/creators", label: "Creators" },
];

const DESKTOP_BREAKPOINT = 1440;
const TABLET_BREAKPOINT = 768;

const navClassName = ({ isActive }: { isActive: boolean }) =>
  `px-0.5 py-1 text-xs font-bold transition-colors ${isActive ? "text-[hsl(var(--foreground))] underline underline-offset-4" : "text-[#4c6561] hover:text-[hsl(var(--foreground))]"}`;

const menuLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `text-lg font-bold transition-colors ${isActive ? "text-[hsl(var(--foreground))] underline underline-offset-4" : "text-[#1f3533] hover:text-[#49655f]"}`;

const ExitIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="text-[#1f3533]"
  >
    <path
      d="M15 8L19 12M19 12L15 16M19 12H9M11 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BurgerIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="text-[#1f3533]"
  >
    <path
      d="M5 7H19M5 12H19M5 17H19"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="text-[#1f3533]"
  >
    <path
      d="M6 6L18 18M18 6L6 18"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const getUserInitial = (name: string) => name.trim().slice(0, 1).toUpperCase();

const validateProfileName = (value: string): string => {
  const trimmed = value.trim();

  if (trimmed.length < 2 || trimmed.length > 32) {
    return "Name must be 2 to 32 characters.";
  }

  return "";
};

export const SiteHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    isAuthenticated,
    user,
    clearAuth,
    cancelPendingRequests,
    updateUser,
    runProtected,
  } = useAuth();
  const { pushToast } = useAsyncUi();
  const { run: runUserUpdate, isPending: isUserUpdatePending } =
    useAsyncAction();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  const [isLogoutPending, setIsLogoutPending] = useState(false);
  const [isAddArticleDialogOpen, setIsAddArticleDialogOpen] = useState(false);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [userDraftName, setUserDraftName] = useState("");
  const [userDraftAvatarFile, setUserDraftAvatarFile] = useState<File | null>(
    null,
  );
  const [userDraftPreviewUrl, setUserDraftPreviewUrl] = useState<string | null>(
    null,
  );
  const [userNameError, setUserNameError] = useState("");
  const [userAvatarError, setUserAvatarError] = useState("");
  const [userGeneralError, setUserGeneralError] = useState("");

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousPathRef = useRef(location.pathname);
  const logoutTriggerRef = useRef<HTMLButtonElement | null>(null);
  const logoutConfirmRef = useRef<HTMLButtonElement | null>(null);
  const createArticleTriggerRef = useRef<HTMLButtonElement | null>(null);
  const addArticleCloseRef = useRef<HTMLButtonElement | null>(null);
  const userProfileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const userModalCloseRef = useRef<HTMLButtonElement | null>(null);
  const userPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const userPreviewObjectUrlRef = useRef<string | null>(null);

  const isDesktop = viewportWidth >= DESKTOP_BREAKPOINT;
  const isTabletUp = viewportWidth >= TABLET_BREAKPOINT;
  const userName = user?.name ?? "";
  const userInitial = getUserInitial(userName || "U");
  const normalizedCurrentName = (user?.name ?? "").trim();
  const normalizedDraftName = userDraftName.trim();
  const isNameChanged =
    Boolean(user) && normalizedDraftName !== normalizedCurrentName;
  const isAvatarChanged = Boolean(userDraftAvatarFile);
  const hasUserChanges = isNameChanged || isAvatarChanged;
  const isUserSaveDisabled =
    isUserUpdatePending ||
    Boolean(userNameError) ||
    Boolean(userAvatarError) ||
    !hasUserChanges;

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsMenuOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => {
        menuButtonRef.current?.focus();
      }, 0);
    }
  }, []);

  const openExitDialog = useCallback((trigger: HTMLButtonElement | null) => {
    logoutTriggerRef.current = trigger;
    setIsExitDialogOpen(true);
  }, []);

  const closeExitDialog = useCallback(() => {
    if (isLogoutPending) {
      return;
    }
    setIsExitDialogOpen(false);
  }, [isLogoutPending]);

  const openAddArticleDialog = useCallback(
    (trigger: HTMLButtonElement | null) => {
      if (!isAuthenticated) {
        return;
      }

      createArticleTriggerRef.current = trigger;

      if (isMenuOpen) {
        closeMenu(false);
      }

      setIsAddArticleDialogOpen(true);
    },
    [closeMenu, isAuthenticated, isMenuOpen],
  );

  const closeAddArticleDialog = useCallback(() => {
    setIsAddArticleDialogOpen(false);
  }, []);

  const resetUserDraft = useCallback((nextUser: Me | null) => {
    if (userPreviewObjectUrlRef.current) {
      URL.revokeObjectURL(userPreviewObjectUrlRef.current);
      userPreviewObjectUrlRef.current = null;
    }

    setUserDraftName(nextUser?.name ?? "");
    setUserDraftAvatarFile(null);
    setUserDraftPreviewUrl(nextUser?.avatarUrl ?? null);
    setUserNameError("");
    setUserAvatarError("");
    setUserGeneralError("");
  }, []);

  const openUserDialog = useCallback(
    (trigger: HTMLButtonElement | null) => {
      if (!isAuthenticated || !user) {
        return;
      }

      userProfileTriggerRef.current = trigger;
      resetUserDraft(user);

      if (isMenuOpen) {
        closeMenu(false);
      }

      setIsUserDialogOpen(true);
    },
    [closeMenu, isAuthenticated, isMenuOpen, resetUserDraft, user],
  );

  const closeUserDialog = useCallback(() => {
    if (isUserUpdatePending) {
      return;
    }

    resetUserDraft(user ?? null);
    setIsUserDialogOpen(false);
  }, [isUserUpdatePending, resetUserDraft, user]);

  const handleUserNameChange = useCallback((nextValue: string) => {
    setUserDraftName(nextValue);
    setUserNameError(validateProfileName(nextValue));
    setUserGeneralError("");
  }, []);

  const handleUserAvatarChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null;
      if (!file) {
        return;
      }

      const validationError = validateRegistrationPhotoFile(file);
      if (validationError) {
        setUserAvatarError(validationError);
        event.target.value = "";
        return;
      }

      if (userPreviewObjectUrlRef.current) {
        URL.revokeObjectURL(userPreviewObjectUrlRef.current);
        userPreviewObjectUrlRef.current = null;
      }

      const objectUrl = URL.createObjectURL(file);
      userPreviewObjectUrlRef.current = objectUrl;

      setUserDraftAvatarFile(file);
      setUserDraftPreviewUrl(objectUrl);
      setUserAvatarError("");
      setUserGeneralError("");
      event.target.value = "";
    },
    [],
  );

  const handleSaveUserProfile = useCallback(async () => {
    if (!user || isUserUpdatePending) {
      return;
    }

    const nextName = userDraftName.trim();
    const currentName = user.name.trim();
    const nameChanged = nextName !== currentName;
    const avatarChanged = Boolean(userDraftAvatarFile);

    if (!nameChanged && !avatarChanged) {
      return;
    }

    if (nameChanged) {
      const nextNameError = validateProfileName(nextName);
      if (nextNameError) {
        setUserNameError(nextNameError);
        return;
      }
    }

    const payload = new FormData();
    if (nameChanged) {
      payload.append("name", nextName);
    }
    if (avatarChanged && userDraftAvatarFile) {
      payload.append("avatar", userDraftAvatarFile);
    }

    setUserNameError("");
    setUserAvatarError("");
    setUserGeneralError("");

    try {
      const nextMe = await runUserUpdate(
        () => runProtected(() => apiClient.patch<Me>("/users/me", payload)),
        { successMessage: "Profile updated." },
      );
      updateUser(nextMe);
      resetUserDraft(nextMe);
      setIsUserDialogOpen(false);
    } catch (requestError) {
      if (isApiHttpError(requestError) && requestError.status === 400) {
        const mapped = mapApiFieldErrors(requestError.errors);
        setUserNameError(mapped.name ?? "");
        setUserAvatarError(mapped.avatar ?? "");

        if (!mapped.name && !mapped.avatar) {
          setUserGeneralError(
            requestError.message || "Unable to update profile.",
          );
        }

        return;
      }

      setUserGeneralError(
        isApiHttpError(requestError)
          ? requestError.message
          : "Unable to update profile.",
      );
    }
  }, [
    isUserUpdatePending,
    runProtected,
    runUserUpdate,
    updateUser,
    user,
    userDraftAvatarFile,
    userDraftName,
    resetUserDraft,
  ]);

  const handleArticlePublished = useCallback(
    (articleId: string) => {
      setIsAddArticleDialogOpen(false);
      navigate(`/articles/${articleId}`);
    },
    [navigate],
  );

  const handleConfirmLogout = useCallback(async () => {
    if (isLogoutPending) {
      return;
    }

    setIsLogoutPending(true);

    try {
      await apiClient.post<void>("/auth/logout");
    } catch {
      pushToast("error", "Server did not confirm logout.");
    } finally {
      cancelPendingRequests();
      runSessionCleanup();
      clearAuth();
      setIsExitDialogOpen(false);
      closeMenu(false);
      setIsLogoutPending(false);
      navigate("/login", { replace: true });
    }
  }, [
    cancelPendingRequests,
    clearAuth,
    closeMenu,
    isLogoutPending,
    navigate,
    pushToast,
  ]);

  useEffect(() => {
    return () => {
      if (userPreviewObjectUrlRef.current) {
        URL.revokeObjectURL(userPreviewObjectUrlRef.current);
        userPreviewObjectUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (isDesktop && isMenuOpen) {
      closeMenu(true);
    }
  }, [closeMenu, isDesktop, isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen && !isDesktop) {
      document.body.style.overflow = "hidden";
    } else if (
      !isExitDialogOpen &&
      !isAddArticleDialogOpen &&
      !isUserDialogOpen
    ) {
      document.body.style.overflow = "";
    }

    return () => {
      if (!isExitDialogOpen && !isAddArticleDialogOpen && !isUserDialogOpen) {
        document.body.style.overflow = "";
      }
    };
  }, [
    isAddArticleDialogOpen,
    isDesktop,
    isExitDialogOpen,
    isMenuOpen,
    isUserDialogOpen,
  ]);

  useEffect(() => {
    if (
      !isMenuOpen ||
      isExitDialogOpen ||
      isAddArticleDialogOpen ||
      isUserDialogOpen
    ) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    closeMenu,
    isAddArticleDialogOpen,
    isExitDialogOpen,
    isMenuOpen,
    isUserDialogOpen,
  ]);

  useEffect(() => {
    if (previousPathRef.current !== location.pathname && isMenuOpen) {
      closeMenu(true);
    }
    previousPathRef.current = location.pathname;
  }, [closeMenu, isMenuOpen, location.pathname]);

  return (
    <>
      <header className="sticky top-0 z-[120] border-b border-[#d8e8e1] bg-[#e7f1eb]">
        <div className="app-container flex h-[74px] items-center justify-between gap-3">
          <NavLink
            to="/"
            className="text-[40px] font-extrabold tracking-tight text-[#6f8f87] max-[767px]:text-[28px]"
            aria-label="Harmoniq Home"
          >
            harmoniq
          </NavLink>

          <div className="flex items-center gap-3 min-[768px]:gap-4 min-[1440px]:gap-6">
            <nav aria-label="Global navigation" className="max-[1439px]:hidden">
              <ul className="flex items-center gap-5">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className={navClassName}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                {isAuthenticated ? (
                  <li>
                    <NavLink to="/profile" className={navClassName}>
                      My Profile
                    </NavLink>
                  </li>
                ) : null}
              </ul>
            </nav>

            {isAuthenticated ? (
              <>
                <div className="hidden items-center gap-3 min-[1440px]:flex">
                  <Button
                    type="button"
                    onClick={(event) => {
                      openAddArticleDialog(event.currentTarget);
                    }}
                    className="h-9 px-5 text-xs"
                  >
                    Create an article
                  </Button>
                  <button
                    type="button"
                    onClick={(event) => {
                      openUserDialog(event.currentTarget);
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[hsl(var(--border))] bg-white transition-colors hover:border-[#8aa39a]"
                    aria-label="Open profile settings"
                    title="Profile settings"
                  >
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={userName || "User avatar"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-extrabold">
                        {userInitial}
                      </span>
                    )}
                  </button>
                  <span className="max-w-[180px] truncate text-xs font-semibold">
                    {userName}
                  </span>
                  <Button
                    variant="ghost"
                    onClick={(event) => {
                      openExitDialog(event.currentTarget);
                    }}
                    className="h-9 w-9 px-0"
                    aria-label="Exit"
                    title="Exit"
                  >
                    <ExitIcon />
                    <span className="sr-only">Exit</span>
                  </Button>
                </div>

                <Button
                  type="button"
                  onClick={(event) => {
                    openAddArticleDialog(event.currentTarget);
                  }}
                  className="hidden h-9 px-5 text-xs min-[768px]:min-[0px]:inline-flex min-[1440px]:hidden"
                >
                  Create an article
                </Button>
              </>
            ) : (
              <>
                <div className="hidden items-center gap-4 min-[1440px]:flex">
                  <NavLink
                    to="/login"
                    className="text-xs font-bold text-[#1f3533] transition-colors hover:text-[#49655f]"
                  >
                    Log in
                  </NavLink>
                  <LinkButton
                    to="/register"
                    className="h-9 rounded-full border-[#6f8f87] bg-[#6f8f87] px-6 text-xs font-bold text-white hover:bg-[#5f7f77]"
                  >
                    Join now
                  </LinkButton>
                </div>

                <LinkButton
                  to="/register"
                  className="hidden h-9 rounded-full border-[#6f8f87] bg-[#6f8f87] px-6 text-xs font-bold text-white hover:bg-[#5f7f77] min-[768px]:inline-flex min-[1440px]:hidden"
                >
                  Join now
                </LinkButton>
              </>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setIsMenuOpen((current) => !current);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c8d7cf] bg-transparent transition-colors hover:bg-white/70 min-[1440px]:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-main-menu"
            >
              {isMenuOpen ? <CloseIcon /> : <BurgerIcon />}
            </button>
          </div>
        </div>

        {isMenuOpen && !isDesktop ? (
          <div
            id="mobile-main-menu"
            className="fixed inset-x-0 top-[74px] z-[115] h-[calc(100dvh-74px)] overflow-y-auto border-t border-[#d8e8e1] bg-[#e7f1eb]"
          >
            <div className="app-container flex min-h-full flex-col py-10">
              <nav aria-label="Mobile navigation" className="mx-auto">
                <ul className="flex flex-col items-center gap-8">
                  {navItems.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={menuLinkClassName}
                        onClick={() => {
                          closeMenu(true);
                        }}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                  {isAuthenticated ? (
                    <li>
                      <NavLink
                        to="/profile"
                        className={menuLinkClassName}
                        onClick={() => {
                          closeMenu(true);
                        }}
                      >
                        My Profile
                      </NavLink>
                    </li>
                  ) : null}
                  {!isAuthenticated ? (
                    <li>
                      <NavLink
                        to="/login"
                        className={menuLinkClassName}
                        onClick={() => {
                          closeMenu(true);
                        }}
                      >
                        Log in
                      </NavLink>
                    </li>
                  ) : null}
                </ul>
              </nav>

              {!isTabletUp && !isAuthenticated ? (
                <div className="mx-auto mt-12">
                  <LinkButton
                    to="/register"
                    className="h-11 rounded-full border-[#6f8f87] bg-[#6f8f87] px-8 text-base font-bold text-white hover:bg-[#5f7f77]"
                  >
                    Join now
                  </LinkButton>
                </div>
              ) : null}

              {isAuthenticated ? (
                <>
                  {!isTabletUp ? (
                    <div className="mx-auto mt-12">
                      <Button
                        type="button"
                        onClick={(event) => {
                          openAddArticleDialog(event.currentTarget);
                        }}
                        className="h-11 rounded-full border-[#6f8f87] bg-[#6f8f87] px-8 text-base font-bold text-white hover:bg-[#5f7f77]"
                      >
                        Create an article
                      </Button>
                    </div>
                  ) : null}

                  <div className="mx-auto mt-auto flex items-center gap-3 border-t border-[#c7d7ce] pt-6">
                    <button
                      type="button"
                      onClick={(event) => {
                        openUserDialog(event.currentTarget);
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[hsl(var(--border))] bg-white transition-colors hover:border-[#8aa39a]"
                      aria-label="Open profile settings"
                      title="Profile settings"
                    >
                      {user?.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={userName || "User avatar"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-extrabold">
                          {userInitial}
                        </span>
                      )}
                    </button>
                    <span className="max-w-[160px] truncate text-base font-semibold text-[#1f3533]">
                      {userName}
                    </span>
                    <span
                      className="mx-2 h-8 w-px bg-[#b0c1ba]"
                      aria-hidden="true"
                    />
                    <Button
                      variant="ghost"
                      onClick={(event) => {
                        openExitDialog(event.currentTarget);
                      }}
                      className="h-9 w-9 px-0"
                      aria-label="Exit"
                      title="Exit"
                    >
                      <ExitIcon />
                      <span className="sr-only">Exit</span>
                    </Button>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>

      <ModalDialog
        open={isUserDialogOpen}
        onClose={closeUserDialog}
        labelledBy="user-settings-dialog-title"
        initialFocusRef={userModalCloseRef}
        returnFocusRef={userProfileTriggerRef}
        className="w-[calc(100%-24px)] max-w-[360px] p-5 min-[768px]:w-[calc(100%-64px)] min-[768px]:max-w-[640px] min-[768px]:rounded-[36px] min-[768px]:p-8 min-[1440px]:max-w-[420px]"
      >
        <button
          ref={userModalCloseRef}
          type="button"
          onClick={closeUserDialog}
          aria-label="Close user settings"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#1f3533] transition-colors hover:border-[#c7d7ce]"
        >
          <CloseIcon />
        </button>

        <h2
          id="user-settings-dialog-title"
          className="mt-1 text-center text-[34px] font-extrabold leading-tight text-[#0f1d50] min-[768px]:text-[56px] min-[1440px]:text-[42px]"
        >
          Update profile
        </h2>

        <input
          ref={userPhotoInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={handleUserAvatarChange}
        />

        <div className="mt-4 flex flex-col items-center">
          <button
            type="button"
            onClick={() => {
              userPhotoInputRef.current?.click();
            }}
            className="relative inline-flex h-[148px] w-[148px] items-center justify-center overflow-hidden rounded-full bg-[var(--layout-button)] text-[var(--layout-text)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f8f87]/60 focus-visible:ring-offset-2 min-[768px]:h-[168px] min-[768px]:w-[168px]"
            aria-label={
              userDraftPreviewUrl ? "Replace avatar" : "Upload avatar"
            }
          >
            {userDraftPreviewUrl ? (
              <>
                <img
                  src={userDraftPreviewUrl}
                  alt={userDraftName || userName || "Avatar preview"}
                  className="h-full w-full object-cover"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-black/35"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-white"
                  aria-hidden="true"
                >
                  <Pencil size={58} strokeWidth={2.4} />
                </span>
              </>
            ) : (
              <Camera size={82} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
          <p className="mt-3 text-center text-xs font-medium text-[#1f3533]/80">
            {userDraftPreviewUrl
              ? "Tap or press Enter to replace photo."
              : "JPEG, PNG or WebP up to 1 MB."}
          </p>
          {userAvatarError ? (
            <p className="mt-2 text-center text-xs font-medium text-[hsl(var(--destructive))]">
              {userAvatarError}
            </p>
          ) : null}
        </div>

        <div className="mt-5 min-[768px]:mt-6">
          <label
            htmlFor="user-settings-name-input"
            className="mb-2 block text-sm font-bold text-[#1f3533]"
          >
            Name
          </label>
          <input
            id="user-settings-name-input"
            type="text"
            value={userDraftName}
            onChange={(event) => {
              handleUserNameChange(event.target.value);
            }}
            autoComplete="name"
            className="h-11 w-full rounded-full border border-[#9db4ab] bg-white px-4 text-sm font-semibold text-[#0f1722] outline-none transition focus:border-[#6f8f87] focus:ring-2 focus:ring-[#6f8f87]/25"
          />
          {userNameError ? (
            <p className="mt-2 text-xs font-medium text-[hsl(var(--destructive))]">
              {userNameError}
            </p>
          ) : null}
        </div>

        {userGeneralError ? (
          <p className="mt-3 text-center text-sm font-medium text-[hsl(var(--destructive))]">
            {userGeneralError}
          </p>
        ) : null}

        <Button
          type="button"
          onClick={() => {
            void handleSaveUserProfile();
          }}
          isPending={isUserUpdatePending}
          disabled={isUserSaveDisabled}
          className="mt-6 h-[46px] w-full border border-[#d6e6de] bg-[#bfd8cc] text-2xl font-bold text-[#f8fff8] min-[768px]:mt-8"
        >
          Save
        </Button>
      </ModalDialog>

      <ModalDialog
        open={isAddArticleDialogOpen}
        onClose={closeAddArticleDialog}
        labelledBy="add-article-dialog-title"
        initialFocusRef={addArticleCloseRef}
        returnFocusRef={createArticleTriggerRef}
        className="max-h-[calc(100dvh-16px)] w-[calc(100%-16px)] max-w-[1248px] overflow-hidden p-0 min-[768px]:max-h-[calc(100dvh-32px)] min-[768px]:w-[calc(100%-32px)]"
      >
        <div className="max-h-[calc(100dvh-16px)] overflow-y-auto p-4 min-[768px]:max-h-[calc(100dvh-32px)] min-[768px]:p-6">
          <div className="mb-4 flex items-start justify-between gap-3 min-[768px]:mb-5">
            <h2
              id="add-article-dialog-title"
              className="text-2xl font-extrabold leading-none text-[#0f1722] min-[768px]:text-[40px]"
            >
              Create an article
            </h2>
            <button
              ref={addArticleCloseRef}
              type="button"
              onClick={closeAddArticleDialog}
              aria-label="Close create article form"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-transparent text-[#1f3533] transition-colors hover:border-[#c7d7ce]"
            >
              <CloseIcon />
            </button>
          </div>
          <AddArticleForm onPublished={handleArticlePublished} />
        </div>
      </ModalDialog>

      <ModalDialog
        open={isExitDialogOpen}
        onClose={closeExitDialog}
        labelledBy="logout-dialog-title"
        describedBy="logout-dialog-description"
        initialFocusRef={logoutConfirmRef}
        returnFocusRef={logoutTriggerRef}
      >
        <button
          type="button"
          onClick={closeExitDialog}
          aria-label="Close exit confirmation"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#1f3533] transition-colors hover:border-[#c7d7ce]"
        >
          <CloseIcon />
        </button>

        <h2
          id="logout-dialog-title"
          className="-mt-1 text-center text-[42px] font-extrabold leading-[1.05] text-[#0f1d50] max-[767px]:text-[56px]"
        >
          Are you sure?
        </h2>
        <p
          id="logout-dialog-description"
          className="mt-4 text-center text-[38px] font-medium leading-tight text-[#0f1d50] max-[767px]:text-[40px]"
        >
          We will miss you!
        </p>

        <div className="mt-8 flex flex-col gap-3 min-[768px]:flex-row">
          <Button
            ref={logoutConfirmRef}
            type="button"
            onClick={() => {
              void handleConfirmLogout();
            }}
            isPending={isLogoutPending}
            disabled={isLogoutPending}
            className="h-14 flex-1 rounded-full bg-[#6f8f87] text-[32px] font-bold text-white hover:bg-[#5f7f77] min-[768px]:h-12 min-[768px]:text-[28px]"
          >
            Log out
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={closeExitDialog}
            disabled={isLogoutPending}
            className="h-14 flex-1 rounded-full border-[#0f1d50] bg-transparent text-[32px] font-bold text-[#0f1d50] hover:bg-[#dcebe4] min-[768px]:h-12 min-[768px]:text-[28px]"
          >
            Cancel
          </Button>
        </div>
      </ModalDialog>
    </>
  );
};
