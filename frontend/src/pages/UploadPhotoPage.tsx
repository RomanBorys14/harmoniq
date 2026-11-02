import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const UploadPhotoPage = () => {
  const navigate = useNavigate();
  const [hasFile, setHasFile] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasFile) {
      setError("Please upload your photo.");
      return;
    }

    const pendingName =
      localStorage.getItem("harmoniq_pending_name") || "Naomi";
    localStorage.setItem("harmoniq_token", "temp-token");
    localStorage.setItem("harmoniq_user_name", pendingName);
    localStorage.removeItem("harmoniq_pending_name");
    navigate("/");
  };

  return (
    <main className="app-container section-space">
      <div className="card-surface mx-auto w-full max-w-xl p-8">
        <h1 className="text-4xl font-extrabold">Upload your photo</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[hsl(var(--muted-foreground))]">
              Photo
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(event) =>
                setHasFile(Boolean(event.target.files?.length))
              }
              className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4 pt-3"
            />
          </label>
          {error ? (
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          ) : null}
          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </div>
    </main>
  );
};
