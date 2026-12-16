import {
  type ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

export type RegistrationDraft = {
  name: string;
  email: string;
  password: string;
};

export type RegistrationServerFieldErrors = {
  name?: string;
  email?: string;
  password?: string;
  avatar?: string;
};

const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const MAX_PHOTO_SIZE_BYTES = 1_048_576;

export const validateRegistrationPhotoFile = (file: File): string | null => {
  if (
    !ALLOWED_PHOTO_TYPES.includes(
      file.type as (typeof ALLOWED_PHOTO_TYPES)[number],
    )
  ) {
    return "Use JPEG, PNG or WebP image format.";
  }

  if (file.size > MAX_PHOTO_SIZE_BYTES) {
    return "File size must be up to 1 MB.";
  }

  return null;
};

type RegistrationFlowContextValue = {
  draft: RegistrationDraft | null;
  photoFile: File | null;
  serverFieldErrors: RegistrationServerFieldErrors;
  saveDraft: (nextDraft: RegistrationDraft) => void;
  savePhotoFile: (file: File | null) => void;
  setServerFieldErrors: (next: RegistrationServerFieldErrors) => void;
  clearServerFieldErrors: (
    fields?: Array<keyof RegistrationServerFieldErrors>,
  ) => void;
  clearDraft: () => void;
};

const RegistrationFlowContext =
  createContext<RegistrationFlowContextValue | null>(null);

export const RegistrationFlowProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [draft, setDraft] = useState<RegistrationDraft | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [serverFieldErrors, setServerFieldErrorsState] =
    useState<RegistrationServerFieldErrors>({});

  const value = useMemo<RegistrationFlowContextValue>(
    () => ({
      draft,
      photoFile,
      serverFieldErrors,
      saveDraft: (nextDraft) => {
        setDraft(nextDraft);
        setPhotoFile(null);
        setServerFieldErrorsState({});
      },
      savePhotoFile: (file) => {
        setPhotoFile(file);
      },
      setServerFieldErrors: (next) => {
        setServerFieldErrorsState(next);
      },
      clearServerFieldErrors: (fields) => {
        if (!fields?.length) {
          setServerFieldErrorsState({});
          return;
        }

        setServerFieldErrorsState((current) => {
          const next = { ...current };
          fields.forEach((field) => {
            delete next[field];
          });
          return next;
        });
      },
      clearDraft: () => {
        setDraft(null);
        setPhotoFile(null);
        setServerFieldErrorsState({});
      },
    }),
    [draft, photoFile, serverFieldErrors],
  );

  return (
    <RegistrationFlowContext.Provider value={value}>
      {children}
    </RegistrationFlowContext.Provider>
  );
};

export const useRegistrationFlow = () => {
  const context = useContext(RegistrationFlowContext);

  if (!context) {
    throw new Error(
      "useRegistrationFlow must be used within RegistrationFlowProvider.",
    );
  }

  return context;
};
