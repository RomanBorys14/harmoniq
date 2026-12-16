import { FormEvent, useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { useRegistrationFlow } from "@/state/registration-flow";

type RegisterFieldErrors = {
  name?: string;
  email?: string;
  password?: string;
  repeatPassword?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { draft, saveDraft, serverFieldErrors, clearServerFieldErrors } =
    useRegistrationFlow();

  const [name, setName] = useState(draft?.name ?? "");
  const [email, setEmail] = useState(draft?.email ?? "");
  const [password, setPassword] = useState(draft?.password ?? "");
  const [repeatPassword, setRepeatPassword] = useState(draft?.password ?? "");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isRepeatPasswordVisible, setIsRepeatPasswordVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({
    name: serverFieldErrors.name,
    email: serverFieldErrors.email,
    password: serverFieldErrors.password,
  });

  const progressValue = useMemo(() => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const checks = [
      trimmedName.length >= 2 && trimmedName.length <= 32,
      trimmedEmail.length > 0 &&
        trimmedEmail.length <= 64 &&
        EMAIL_PATTERN.test(trimmedEmail),
      password.length >= 8 && password.length <= 64,
      repeatPassword.length > 0 && repeatPassword === password,
    ];

    return Math.round((checks.filter(Boolean).length / checks.length) * 50);
  }, [email, name, password, repeatPassword]);

  const validate = (): {
    normalizedName: string;
    normalizedEmail: string;
    errors: RegisterFieldErrors;
  } => {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim();
    const errors: RegisterFieldErrors = {};

    if (!normalizedName) {
      errors.name = "Enter your name.";
    } else if (normalizedName.length < 2) {
      errors.name = "Name must contain at least 2 characters.";
    } else if (normalizedName.length > 32) {
      errors.name = "Name must be no longer than 32 characters.";
    }

    if (!normalizedEmail) {
      errors.email = "Enter your email address.";
    } else if (normalizedEmail.length > 64) {
      errors.email = "Email must be no longer than 64 characters.";
    } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (password.length < 8) {
      errors.password = "Password must contain at least 8 characters.";
    } else if (password.length > 64) {
      errors.password = "Password must be no longer than 64 characters.";
    }

    if (!repeatPassword) {
      errors.repeatPassword = "Repeat your password.";
    } else if (repeatPassword !== password) {
      errors.repeatPassword = "Passwords must match exactly.";
    }

    return { normalizedName, normalizedEmail, errors };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validate();
    setFieldErrors(validation.errors);

    if (Object.keys(validation.errors).length > 0) {
      return;
    }

    clearServerFieldErrors();

    saveDraft({
      name: validation.normalizedName,
      email: validation.normalizedEmail,
      password,
    });

    navigate("/photo");
  };

  return (
    <div className="flex w-full flex-1 items-center justify-center py-4 min-[768px]:py-8 min-[1440px]:py-10">
      <section
        className="w-full max-w-[392px] rounded-[28px] bg-[var(--layout-surface)] px-7 py-10 min-[768px]:max-w-[522px] min-[768px]:px-8 min-[768px]:py-12 min-[1440px]:max-w-[392px]"
        aria-labelledby="register-title"
      >
        <div className="mb-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#b9cfc3]">
            <div
              className="h-full rounded-full bg-[var(--layout-button)] transition-[width] duration-300"
              style={{ width: `${progressValue}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[var(--layout-forest)]/80">
            <span>Account details</span>
            <span>Photo</span>
          </div>
        </div>

        <h1
          id="register-title"
          className="text-center text-[32px] font-extrabold leading-tight text-[var(--layout-text)]"
        >
          Register
        </h1>
        <p className="mt-3 text-center text-lg leading-snug text-[var(--layout-text)] min-[768px]:text-[24px] min-[1440px]:text-[40px]">
          Join our community of mindfulness and wellbeing!
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="register-name"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Enter your name
            </label>
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={33}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((current) => ({
                    ...current,
                    name: undefined,
                  }));
                }
                clearServerFieldErrors(["name"]);
              }}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? "register-name-error" : undefined
              }
              className="h-[42px] w-full rounded-[9px] border border-[#81948b] bg-[#f8fffb] px-3 text-base outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/25"
              placeholder="Max"
            />
            {fieldErrors.name ? (
              <p
                id="register-name-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Enter your email address
            </label>
            <input
              id="register-email"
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
                clearServerFieldErrors(["email"]);
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "register-email-error" : undefined
              }
              className="h-[42px] w-full rounded-[9px] border border-[#81948b] bg-[#f8fffb] px-3 text-base outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/25"
              placeholder="email@gmail.com"
            />
            {fieldErrors.email ? (
              <p
                id="register-email-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Create a strong password
            </label>
            <div className="relative">
              <input
                id="register-password"
                name="password"
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="new-password"
                maxLength={65}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (fieldErrors.password || fieldErrors.repeatPassword) {
                    setFieldErrors((current) => ({
                      ...current,
                      password: undefined,
                      repeatPassword: undefined,
                    }));
                  }
                  clearServerFieldErrors(["password"]);
                }}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? "register-password-error" : undefined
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
                id="register-password-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.password}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="register-repeat-password"
              className="mb-1 block text-xs font-medium text-[var(--layout-text)]"
            >
              Repeat your password
            </label>
            <div className="relative">
              <input
                id="register-repeat-password"
                name="repeat-password"
                type={isRepeatPasswordVisible ? "text" : "password"}
                autoComplete="new-password"
                maxLength={65}
                value={repeatPassword}
                onChange={(event) => {
                  setRepeatPassword(event.target.value);
                  if (fieldErrors.repeatPassword) {
                    setFieldErrors((current) => ({
                      ...current,
                      repeatPassword: undefined,
                    }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.repeatPassword)}
                aria-describedby={
                  fieldErrors.repeatPassword
                    ? "register-repeat-password-error"
                    : undefined
                }
                className="h-[42px] w-full rounded-[9px] border border-[#81948b] bg-[#f8fffb] px-3 pr-11 text-base outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/25"
                placeholder="********"
              />
              <button
                type="button"
                onClick={() => {
                  setIsRepeatPasswordVisible((current) => !current);
                }}
                className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center text-[var(--layout-text)]"
                aria-label={
                  isRepeatPasswordVisible
                    ? "Hide repeated password"
                    : "Show repeated password"
                }
                aria-pressed={isRepeatPasswordVisible}
              >
                {isRepeatPasswordVisible ? (
                  <EyeOff size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.repeatPassword ? (
              <p
                id="register-repeat-password-error"
                className="mt-1 text-xs font-medium text-[hsl(var(--destructive))]"
              >
                {fieldErrors.repeatPassword}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            className="mt-2 h-[39px] w-full bg-[var(--layout-button)]"
          >
            Create account
          </Button>
        </form>

        <p className="mt-5 text-center text-base text-[var(--layout-text)]">
          Already have an account?{" "}
          <Link to="/login" className="font-bold underline underline-offset-2">
            Log in
          </Link>
        </p>
      </section>
    </div>
  );
};
