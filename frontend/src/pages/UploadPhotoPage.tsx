import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Camera, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  apiClient,
  isApiHttpError,
  isRequestAborted,
  mapApiFieldErrors,
  type Me,
} from "@/api";
import { Button } from "../components/ui/Button";
import { useAuth } from "@/state/auth";
import { useAsyncUi } from "@/state/async-ui";
import {
  type RegistrationServerFieldErrors,
  useRegistrationFlow,
  validateRegistrationPhotoFile,
} from "@/state/registration-flow";

export const UploadPhotoPage = () => {
  const navigate = useNavigate();
  const fileInputId = useId();
  const submittingRef = useRef(false);
  const { updateUser } = useAuth();
  const { pushToast } = useAsyncUi();
  const {
    draft,
    photoFile,
    savePhotoFile,
    clearDraft,
    setServerFieldErrors,
    clearServerFieldErrors,
  } = useRegistrationFlow();
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!draft) {
      navigate("/register", { replace: true });
    }
  }, [draft, navigate]);

  useEffect(() => {
    if (!photoFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(photoFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [photoFile]);

  if (!draft) {
    return null;
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      return;
    }

    const validationError = validateRegistrationPhotoFile(file);

    if (validationError) {
      setError(validationError);
      event.target.value = "";
      return;
    }

    setError("");
    clearServerFieldErrors(["avatar"]);
    savePhotoFile(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    if (!photoFile) {
      setError("Upload a valid photo to continue.");
      return;
    }

    const validationError = validateRegistrationPhotoFile(photoFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (!draft) {
      navigate("/register", { replace: true });
      return;
    }

    const payload = new FormData();
    payload.append("name", draft.name);
    payload.append("email", draft.email);
    payload.append("password", draft.password);
    payload.append("avatar", photoFile);

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");
    clearServerFieldErrors();

    try {
      const me = await apiClient.post<Me>("/auth/register", payload);

      updateUser(me);
      clearDraft();
      navigate("/", { replace: true });
    } catch (requestError) {
      if (isRequestAborted(requestError)) {
        return;
      }

      if (isApiHttpError(requestError)) {
        if (requestError.status === 409) {
          const message = "This email is already in use.";
          setServerFieldErrors({
            email: requestError.message || message,
          });
          pushToast("error", message);
          navigate("/register");
          return;
        }

        if (requestError.status === 400) {
          const mapped = mapApiFieldErrors(requestError.errors);
          const nextErrors: RegistrationServerFieldErrors = {
            name: mapped.name,
            email: mapped.email,
            password: mapped.password,
            avatar: mapped.avatar,
          };

          if (nextErrors.avatar) {
            const message = "Unable to complete registration.";
            setError(nextErrors.avatar);
            pushToast("error", message);
            return;
          }

          if (nextErrors.name || nextErrors.email || nextErrors.password) {
            const message = "Please check the highlighted fields.";
            setServerFieldErrors(nextErrors);
            pushToast("error", message);
            navigate("/register");
            return;
          }

          const message = "Unable to complete registration.";
          setError(message);
          pushToast("error", message);
          return;
        }

        const message = "Unable to complete registration.";
        setError(message);
        pushToast("error", message);
        return;
      }

      const message = "Unable to complete registration. Please try again.";
      setError(message);
      pushToast("error", message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex w-full flex-1 items-center justify-center py-4 min-[768px]:py-8 min-[1440px]:py-10">
      <section
        className="w-full max-w-[392px] rounded-[28px] bg-[var(--layout-surface)] px-4 py-7 min-[375px]:px-6 min-[768px]:max-w-[522px] min-[768px]:px-8 min-[768px]:py-8 min-[1440px]:max-w-[500px]"
        aria-labelledby="upload-photo-title"
      >
        <div className="flex items-start justify-between gap-4">
          <h1
            id="upload-photo-title"
            className="pt-1 text-[34px] font-extrabold leading-tight text-[var(--layout-text)] min-[768px]:text-[56px] min-[1440px]:text-[50px]"
          >
            Upload your photo
          </h1>
          <button
            type="button"
            onClick={() => {
              navigate("/register");
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--layout-text)] transition hover:bg-[var(--layout-button)]/15"
            aria-label="Back to register"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4">
          <input
            id={fileInputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />

          <label
            htmlFor={fileInputId}
            className="mx-auto flex h-[148px] w-[148px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[var(--layout-button)] transition hover:opacity-90 min-[768px]:h-[168px] min-[768px]:w-[168px]"
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Selected profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <Camera
                size={78}
                strokeWidth={1.8}
                className="text-[var(--layout-text)]"
                aria-hidden="true"
              />
            )}
          </label>

          <p className="mt-3 text-center text-xs font-medium text-[var(--layout-text)]/80">
            {photoFile
              ? "Tap the circle to replace photo."
              : "JPEG, PNG or WebP up to 1 MB."}
          </p>

          {error ? (
            <p className="mt-2 text-center text-xs font-medium text-[hsl(var(--destructive))]">
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            isPending={isSubmitting}
            disabled={!photoFile || Boolean(error) || isSubmitting}
            className="mt-6 h-[44px] w-full border border-[#d6e6de] bg-[#bfd8cc] text-2xl font-bold text-[#f8fff8] min-[768px]:mt-8"
          >
            Save
          </Button>
        </form>
      </section>
    </div>
  );
};
