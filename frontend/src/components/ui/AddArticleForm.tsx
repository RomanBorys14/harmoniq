import { FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bold, Camera, Italic, List, ListOrdered } from "lucide-react";
import {
  apiClient,
  isApiHttpError,
  isRequestAborted,
  mapApiFieldErrors,
} from "@/api";
import { useAsyncUi } from "@/state/async-ui";
import { useAuth } from "@/state/auth";
import { Button } from "./Button";
import { ArticleTextContent } from "./ArticleTextContent";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const MAX_IMAGE_SIZE_BYTES = 1_048_576;

type AddArticleFormErrors = {
  title?: string;
  text?: string;
  image?: string;
  date?: string;
};

type CreatedArticleResponse = {
  _id: string;
};

type FormatSelectionResult = {
  nextText: string;
  nextSelectionStart: number;
  nextSelectionEnd: number;
};

const toLocalDateInputValue = (date: Date): string => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const isRealDateInputValue = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(value)) {
    return false;
  }

  const [yearRaw, monthRaw, dayRaw] = value.split("-");
  const year = Number(yearRaw);
  const month = Number(monthRaw);
  const day = Number(dayRaw);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return false;
  }

  const parsed = new Date(year, month - 1, day);

  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
};

const validateImageFile = (file: File | null): string | null => {
  if (!file) {
    return "Please upload an image.";
  }

  if (
    !ALLOWED_IMAGE_TYPES.includes(
      file.type as (typeof ALLOWED_IMAGE_TYPES)[number],
    )
  ) {
    return "Use JPEG, PNG or WebP image format.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "File size must be up to 1 MB.";
  }

  return null;
};

const mapServerFieldToFormField = (
  field: string,
): keyof AddArticleFormErrors | null => {
  const normalized = field.trim().toLowerCase();

  if (normalized === "title") {
    return "title";
  }

  if (normalized === "text") {
    return "text";
  }

  if (normalized === "date") {
    return "date";
  }

  if (
    normalized === "img" ||
    normalized === "image" ||
    normalized === "file" ||
    normalized === "avatar"
  ) {
    return "image";
  }

  return null;
};

const expandSelectionToLines = (
  value: string,
  start: number,
  end: number,
): { start: number; end: number } => {
  const lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
  const lineEndSearch = value.indexOf("\n", end);
  const lineEnd = lineEndSearch === -1 ? value.length : lineEndSearch;

  return { start: lineStart, end: lineEnd };
};

const applyInlineMarkdown = (
  value: string,
  start: number,
  end: number,
  marker: "**" | "*",
): FormatSelectionResult => {
  const selected = value.slice(start, end);

  if (start === end) {
    const inserted = `${marker}${marker}`;
    const nextText = `${value.slice(0, start)}${inserted}${value.slice(end)}`;
    const cursor = start + marker.length;

    return {
      nextText,
      nextSelectionStart: cursor,
      nextSelectionEnd: cursor,
    };
  }

  const wrapped = `${marker}${selected}${marker}`;
  const nextText = `${value.slice(0, start)}${wrapped}${value.slice(end)}`;

  return {
    nextText,
    nextSelectionStart: start + marker.length,
    nextSelectionEnd: start + marker.length + selected.length,
  };
};

const applyListMarkdown = (
  value: string,
  start: number,
  end: number,
  mode: "ul" | "ol",
): FormatSelectionResult => {
  const lineRange = expandSelectionToLines(value, start, end);
  const selected = value.slice(lineRange.start, lineRange.end);
  const lines = selected.split("\n");

  if (mode === "ul") {
    const allHaveUlPrefix = lines.every((line) => {
      if (!line.trim()) {
        return true;
      }

      return /^\s*-\s+/u.test(line);
    });

    const nextLines = lines.map((line) => {
      if (!line.trim()) {
        return line;
      }

      if (allHaveUlPrefix) {
        return line.replace(/^(\s*)-\s+/u, "$1");
      }

      return line.replace(/^(\s*)/u, "$1- ");
    });

    const nextSelected = nextLines.join("\n");
    const nextText = `${value.slice(0, lineRange.start)}${nextSelected}${value.slice(lineRange.end)}`;

    return {
      nextText,
      nextSelectionStart: lineRange.start,
      nextSelectionEnd: lineRange.start + nextSelected.length,
    };
  }

  const allHaveOlPrefix = lines.every((line) => {
    if (!line.trim()) {
      return true;
    }

    return /^\s*\d+\.\s+/u.test(line);
  });

  let order = 1;
  const nextLines = lines.map((line) => {
    if (!line.trim()) {
      return line;
    }

    if (allHaveOlPrefix) {
      return line.replace(/^(\s*)\d+\.\s+/u, "$1");
    }

    const lineContent = line.replace(/^\s*/u, "");
    const lineIndent = line.match(/^\s*/u)?.[0] ?? "";
    const numbered = `${lineIndent}${order}. ${lineContent}`;
    order += 1;
    return numbered;
  });

  const nextSelected = nextLines.join("\n");
  const nextText = `${value.slice(0, lineRange.start)}${nextSelected}${value.slice(lineRange.end)}`;

  return {
    nextText,
    nextSelectionStart: lineRange.start,
    nextSelectionEnd: lineRange.start + nextSelected.length,
  };
};

type AddArticleFormProps = {
  onPublished?: (articleId: string) => void;
};

export const AddArticleForm = ({ onPublished }: AddArticleFormProps) => {
  const fileInputId = useId();
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const navigate = useNavigate();
  const { pushToast } = useAsyncUi();
  const { updateUser, refreshUser, runProtected } = useAuth();

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [date, setDate] = useState(() => toLocalDateInputValue(new Date()));
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<AddArticleFormErrors>({});
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    if (!imageFile) {
      setImagePreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [imageFile]);

  const titleLength = useMemo(() => title.trim().length, [title]);
  const serializedTextLength = useMemo(() => text.trim().length, [text]);

  const setFieldError = (
    field: keyof AddArticleFormErrors,
    message?: string,
  ) => {
    setErrors((current) => {
      const next = { ...current };
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const applyTextTransform = (
    transform: (
      value: string,
      start: number,
      end: number,
    ) => FormatSelectionResult,
  ) => {
    const area = textAreaRef.current;
    const start = area ? area.selectionStart : text.length;
    const end = area ? area.selectionEnd : text.length;
    const result = transform(text, start, end);

    setText(result.nextText);

    if (errors.text) {
      setFieldError("text");
    }

    requestAnimationFrame(() => {
      const target = textAreaRef.current;
      if (!target) {
        return;
      }

      target.focus();
      target.setSelectionRange(
        result.nextSelectionStart,
        result.nextSelectionEnd,
      );
    });
  };

  const validateAll = (): AddArticleFormErrors => {
    const trimmedTitle = title.trim();
    const trimmedText = text.trim();
    const nextErrors: AddArticleFormErrors = {};

    if (trimmedTitle.length < 3 || trimmedTitle.length > 48) {
      nextErrors.title = "Title must be 3 to 48 characters after trimming.";
    }

    if (trimmedText.length < 100 || trimmedText.length > 4000) {
      nextErrors.text = "Text must be 100 to 4000 characters after trimming.";
    }

    const imageError = validateImageFile(imageFile);
    if (imageError) {
      nextErrors.image = imageError;
    }

    if (!isRealDateInputValue(date)) {
      nextErrors.date = "Use a valid date in YYYY-MM-DD format.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPublishing) {
      return;
    }

    const nextErrors = validateAll();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !imageFile) {
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("text", text.trim());
    formData.append("img", imageFile);
    formData.append("date", date);

    setIsPublishing(true);

    try {
      const response = await runProtected(() =>
        apiClient.post<CreatedArticleResponse>("/articles", formData),
      );

      updateUser((currentUser) => {
        if (!currentUser) {
          return currentUser;
        }

        return {
          ...currentUser,
          articlesCount: Math.max(0, (currentUser.articlesCount ?? 0) + 1),
        };
      });

      void refreshUser().catch(() => {
        // Keep successful publish flow stable even if profile refresh fails.
      });

      pushToast("success", "Article published successfully.");

      if (onPublished) {
        onPublished(response._id);
      } else {
        navigate(`/articles/${response._id}`);
      }
    } catch (error) {
      if (isApiHttpError(error) && error.status === 401) {
        pushToast(
          "error",
          onPublished
            ? "Your session has ended. Please log in at /login and publish again."
            : "Your session has ended. Please log in again.",
        );
      } else if (isApiHttpError(error) && error.status === 400) {
        const mappedErrors = mapApiFieldErrors(error.errors);
        const nextFieldErrors: AddArticleFormErrors = {};

        Object.entries(mappedErrors).forEach(([field, message]) => {
          const formField = mapServerFieldToFormField(field);
          if (formField && !nextFieldErrors[formField]) {
            nextFieldErrors[formField] = message;
          }
        });

        if (Object.keys(nextFieldErrors).length > 0) {
          setErrors((current) => ({
            ...current,
            ...nextFieldErrors,
          }));
        }

        pushToast(
          "error",
          error.message || "Please check the highlighted fields.",
        );
      } else if (!isRequestAborted(error)) {
        pushToast(
          "error",
          isApiHttpError(error)
            ? error.message
            : "Failed to publish article. Please try again.",
        );
      }
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="grid gap-4 min-[768px]:grid-cols-2 min-[768px]:gap-5 min-[1440px]:grid-cols-[minmax(0,809px)_391px]">
        <div className="order-1 min-[1440px]:order-2 min-[1440px]:justify-self-end">
          <input
            id={fileInputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={isPublishing}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;

              if (!file) {
                return;
              }

              const errorMessage = validateImageFile(file);

              if (errorMessage) {
                setFieldError("image", errorMessage);
                event.target.value = "";
                return;
              }

              setImageFile(file);
              setFieldError("image");
            }}
            className="sr-only"
          />
          <label
            htmlFor={fileInputId}
            className="flex h-[208px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[22px] border border-[#a9b7b3] bg-[#b6b6b6] min-[375px]:h-[228px] min-[768px]:h-[219px] min-[1024px]:h-[260px] min-[1440px]:h-[280px] min-[1440px]:w-[391px]"
            aria-label={
              imagePreviewUrl ? "Replace article image" : "Upload article image"
            }
          >
            {imagePreviewUrl ? (
              <img
                src={imagePreviewUrl}
                alt="Selected article preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <Camera
                size={64}
                strokeWidth={1.6}
                className="text-[#1f2b2a] min-[768px]:h-[88px] min-[768px]:w-[88px]"
                aria-hidden="true"
              />
            )}
          </label>
          {errors.image ? (
            <p className="mt-2 text-sm font-medium text-[hsl(var(--destructive))]">
              {errors.image}
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#49625d]">
              JPEG, PNG or WebP up to 1 MB.
            </p>
          )}
        </div>

        <div className="order-2 min-[1440px]:order-1">
          <label className="mb-2 block text-[32px] font-medium leading-none text-[#0f1722] min-[768px]:text-lg min-[1440px]:text-[40px]">
            Article Title
          </label>
          <input
            type="text"
            value={title}
            placeholder="Enter the title"
            maxLength={160}
            disabled={isPublishing}
            onChange={(event) => {
              setTitle(event.target.value);
              if (errors.title) {
                setFieldError("title");
              }
            }}
            onBlur={() => {
              const trimmedLength = title.trim().length;
              if (trimmedLength < 3 || trimmedLength > 48) {
                setFieldError(
                  "title",
                  "Title must be 3 to 48 characters after trimming.",
                );
              } else {
                setFieldError("title");
              }
            }}
            className={`h-[50px] w-full rounded-[14px] border bg-white px-4 text-lg leading-none text-[#0f1722] placeholder:text-[#6f7d81] min-[768px]:h-[48px] min-[768px]:text-lg min-[1440px]:h-[64px] min-[1440px]:text-[40px] ${errors.title ? "border-[hsl(var(--destructive))]" : "border-[#a9b7b3]"}`}
          />
          <div className="mt-2 flex items-center justify-between">
            {errors.title ? (
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {errors.title}
              </p>
            ) : (
              <span />
            )}
            <p className="text-xs text-[#49625d]">{titleLength}/48</p>
          </div>
        </div>

        <div className="order-3 min-[768px]:col-span-2 min-[1440px]:col-span-1">
          <div className="mb-2 flex flex-wrap items-center gap-2 rounded-[12px] border border-[#a9b7b3] bg-[#f5faf7] p-2">
            <button
              type="button"
              aria-label="Bold"
              title="Bold"
              disabled={isPublishing}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => {
                applyTextTransform((value, start, end) =>
                  applyInlineMarkdown(value, start, end, "**"),
                );
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#a9b7b3] bg-white text-[#1f3533] transition hover:bg-[#e4efe9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Bold size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Italic"
              title="Italic"
              disabled={isPublishing}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => {
                applyTextTransform((value, start, end) =>
                  applyInlineMarkdown(value, start, end, "*"),
                );
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#a9b7b3] bg-white text-[#1f3533] transition hover:bg-[#e4efe9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Italic size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Bulleted list"
              title="Bulleted list"
              disabled={isPublishing}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => {
                applyTextTransform((value, start, end) =>
                  applyListMarkdown(value, start, end, "ul"),
                );
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#a9b7b3] bg-white text-[#1f3533] transition hover:bg-[#e4efe9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <List size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Numbered list"
              title="Numbered list"
              disabled={isPublishing}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => {
                applyTextTransform((value, start, end) =>
                  applyListMarkdown(value, start, end, "ol"),
                );
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#a9b7b3] bg-white text-[#1f3533] transition hover:bg-[#e4efe9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ListOrdered size={16} aria-hidden="true" />
            </button>
          </div>

          <textarea
            ref={textAreaRef}
            value={text}
            placeholder="Enter a text"
            disabled={isPublishing}
            onChange={(event) => {
              setText(event.target.value);
              if (errors.text) {
                setFieldError("text");
              }
            }}
            onBlur={() => {
              const trimmedLength = text.trim().length;
              if (trimmedLength < 100 || trimmedLength > 4000) {
                setFieldError(
                  "text",
                  "Text must be 100 to 4000 characters after trimming.",
                );
              } else {
                setFieldError("text");
              }
            }}
            className={`min-h-[220px] w-full resize-none overflow-y-auto whitespace-pre-wrap break-words rounded-[14px] border bg-white px-4 py-3 text-lg leading-tight text-[#0f1722] placeholder:text-[#6f7d81] [overflow-wrap:anywhere] min-[768px]:min-h-[392px] min-[768px]:text-lg min-[1440px]:min-h-[488px] min-[1440px]:text-[40px] ${errors.text ? "border-[hsl(var(--destructive))]" : "border-[#a9b7b3]"}`}
          />

          <div className="mt-2 flex items-center justify-between">
            {errors.text ? (
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {errors.text}
              </p>
            ) : (
              <span />
            )}
            <p className="text-xs text-[#49625d]">
              {serializedTextLength}/4000
            </p>
          </div>

          <div className="mt-3 rounded-[14px] border border-[#a9b7b3] bg-[#f5faf7] p-3 min-[768px]:p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#49625d]">
              Preview
            </p>
            <div className="mt-2 min-w-0 rounded-[10px] border border-[#d5e2dc] bg-white p-3 min-[768px]:p-4">
              <ArticleTextContent
                text={text}
                className="min-w-0 space-y-3 text-sm leading-[1.5] text-[#122523] [overflow-wrap:anywhere] min-[768px]:text-base"
                paragraphClassName="min-w-0 break-words leading-[1.55] [overflow-wrap:anywhere]"
                listClassName="min-w-0 space-y-1 pl-5 [overflow-wrap:anywhere]"
                listItemClassName="min-w-0 break-words leading-[1.5] [overflow-wrap:anywhere]"
                emptyPlaceholder="Start typing to preview formatting."
              />
            </div>
          </div>
        </div>

        <div className="order-4 min-[768px]:col-span-2 min-[1440px]:col-span-1">
          <label className="mb-2 block text-sm font-semibold text-[#0f1722] min-[768px]:text-base">
            Date
          </label>
          <input
            type="date"
            value={date}
            disabled={isPublishing}
            onChange={(event) => {
              setDate(event.target.value);
              if (errors.date) {
                setFieldError("date");
              }
            }}
            onBlur={() => {
              if (!isRealDateInputValue(date)) {
                setFieldError("date", "Use a valid date in YYYY-MM-DD format.");
              } else {
                setFieldError("date");
              }
            }}
            className={`h-[52px] w-full rounded-[14px] border bg-white px-4 text-base text-[#0f1722] min-[768px]:h-[56px] ${errors.date ? "border-[hsl(var(--destructive))]" : "border-[#a9b7b3]"}`}
          />
          {errors.date ? (
            <p className="mt-2 text-sm font-medium text-[hsl(var(--destructive))]">
              {errors.date}
            </p>
          ) : null}
        </div>

        <div className="order-5 min-[768px]:col-span-2 min-[1440px]:col-span-1">
          <Button
            type="submit"
            isPending={isPublishing}
            disabled={isPublishing}
            className="h-[52px] w-full text-xl font-bold leading-none min-[768px]:text-base min-[1440px]:h-[56px] min-[1440px]:text-[40px]"
          >
            Publish
          </Button>
        </div>
      </div>
    </form>
  );
};
