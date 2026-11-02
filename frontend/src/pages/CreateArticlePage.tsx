import { FormEvent, useState } from "react";
import { Button } from "../components/ui/Button";
import { SectionTitle } from "../components/ui/SectionTitle";

export const CreateArticlePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please fill in article title and text.");
      return;
    }

    setError("Publishing is pending backend integration per ТЗ.");
  };

  return (
    <div>
      <SectionTitle title="Create an article" />
      <form
        onSubmit={handleSubmit}
        className="card-surface w-full max-w-3xl space-y-4 p-8"
      >
        <input
          type="text"
          placeholder="Article title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
        />
        <textarea
          placeholder="Article text"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="min-h-56 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4 py-3"
        />
        <input
          type="file"
          accept="image/*"
          className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4 pt-3"
        />
        <input
          type="date"
          className="h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-white px-4"
        />
        {error ? (
          <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
        ) : null}
        <Button type="submit">Publish</Button>
      </form>
    </div>
  );
};
