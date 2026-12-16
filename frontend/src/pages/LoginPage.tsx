import { FormEvent, useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { apiClient, isApiHttpError, isRequestAborted, type Me } from "@/api";
import { Button } from "../components/ui/Button";
import { useAuth } from "@/state/auth";
import { useAsyncUi } from "@/state/async-ui";

type LoginFieldErrors = {
  email?: string;
  password?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const { pushToast, dismissToast, toasts } = useAsyncUi();
  const submittingRef = useRef(false);
  const loginErrorToastIdRef = useRef<string | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState("");

  const validate = (): {
    email: string;
    errors: LoginFieldErrors;
  } => {
    const trimmedEmail = email.trim();
    const errors: LoginFieldErrors = {};

    if (!trimmedEmail) {
      errors.email = "Enter your email address.";
    } else if (trimmedEmail.length > 64) {
      errors.email = "Email must be no longer than 64 characters.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (password.length < 8) {
      errors.password = "Password must contain at least 8 characters.";
    } else if (password.length > 64) {
      errors.password = "Password must be no longer than 64 characters.";
    }

    return { email: trimmedEmail, errors };
  };

  useEffect(() => {
    const toastId = loginErrorToastIdRef.current;
    if (!toastId) {
      return;
    }

    const isToastStillVisible = toasts.some((toast) => toast.id === toastId);
    if (!isToastStillVisible) {
      loginErrorToastIdRef.current = null;
    }
  }, [toasts]);

  const replaceLoginErrorToast = (message: string) => {
    const previousToastId = loginErrorToastIdRef.current;
    if (previousToastId) {
      dismissToast(previousToastId);
      loginErrorToastIdRef.current = null;
    }

    loginErrorToastIdRef.current = pushToast("error", message);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const validation = validate();
    setFieldErrors(validation.errors);
    setFormError("");

    if (Object.keys(validation.errors).length > 0) {
      return;
    }

    submittingRef.current = true;
    setIsPending(true);

    try {
      const me = await apiClient.post<Me>("/auth/login", {
        email: validation.email,
        password,
      });

      const previousToastId = loginErrorToastIdRef.current;
      if (previousToastId) {
        dismissToast(previousToastId);
        loginErrorToastIdRef.current = null;
      }

      updateUser(me);
      navigate("/", { replace: true });
    } catch (error) {
      if (isRequestAborted(error)) {
        return;
      }

      if (isApiHttpError(error) && error.status === 401) {
        const message = "Incorrect email or password.";
        setFormError(message);
        replaceLoginErrorToast(message);
      } else {
        const message = "Unable to log in. Please try again.";
        setFormError(message);
        replaceLoginErrorToast(message);
      }
    } finally {
      submittingRef.current = false;
      setIsPending(false);
    }
  };

  return (
    <div className="flex w-full flex-1 items-center justify-center py-4 min-[768px]:py-8 min-[1440px]:py-10">
      <section
        className="w-full max-w-[330px] rounded-[28px] bg-[var(--layout-surface)] px-8 py-12 min-[768px]:max-w-[522px] min-[768px]:px-8 min-[768px]:py-12 min-[1440px]:max-w-[392px] min-[1440px]:px-8 min-[1440px]:py-12"
        aria-labelledby="login-title"
      >
        <h1
          id="login-title"
          className="text-center text-[32px] font-extrabold leading-tight text-[var(--layout-text)]"
        >
          Login
        </h1>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Enter your email address
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={65}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((current) => ({
                    ...current,
                    email: undefined,
                  }));
                }
                if (formError) {
                  setFormError("");
                }
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "login-email-error" : undefined
              }
              className="h-[42px] w-full rounded-[9px] border border-[#81948b] bg-[#f8fffb] px-3 text-base outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/25"
              placeholder="email@gmail.com"
            />
            {fieldErrors.email ? (
              <p
                id="login-email-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Enter a password
            </label>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="current-password"
                maxLength={65}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((current) => ({
                      ...current,
                      password: undefined,
                    }));
                  }
                  if (formError) {
                    setFormError("");
                  }
                }}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? "login-password-error" : undefined
                }
                className="h-[42px] w-full rounded-[9px] border border-[#81948b] bg-[#f8fffb] px-3 pr-11 text-base outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/25"
                placeholder="********"
              />
              <button
                type="button"
                onClick={() => {
                  setIsPasswordVisible((current) => !current);
                }}
                className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center text-[var(--layout-text)]"
                aria-label={
                  isPasswordVisible ? "Hide password" : "Show password"
                }
                aria-pressed={isPasswordVisible}
              >
                {isPasswordVisible ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.password ? (
              <p
                id="login-password-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.password}
              </p>
            ) : null}
          </div>

          {formError ? (
            <p
              role="alert"
              className="text-sm font-medium text-[hsl(var(--destructive))]"
            >
              {formError}
            </p>
          ) : null}

          <Button
            type="submit"
            isPending={isPending}
            disabled={isPending}
            className="mt-2 h-[39px] w-full bg-[var(--layout-button)]"
          >
            Login
          </Button>
        </form>

        <p className="mt-5 text-center text-base text-[var(--layout-text)]">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-bold underline underline-offset-2"
          >
            Register
          </Link>
        </p>
      </section>
    </div>
  );
};
