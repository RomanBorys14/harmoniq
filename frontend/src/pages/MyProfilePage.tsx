import { useMemo, useState } from "react";
import { EmptyStateCard } from "../components/ui/EmptyStateCard";
import { mockArticles } from "../data/mockData";

type ProfileTab = "my" | "saved";

export const MyProfilePage = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("my");
  const userName = localStorage.getItem("harmoniq_user_name") || "Naomi";
  const userArticles = useMemo(
    () => mockArticles.filter((article) => article.author === userName),
    [userName],
  );
  const userSaved: typeof mockArticles = [];

  return (
    <section>
      <h1 className="mb-8 text-[64px] font-extrabold leading-none">
        My Profile
      </h1>

      <div className="mb-7 flex items-center gap-5">
        <img
          src="https://i.pravatar.cc/180?img=32"
          alt={userName}
          className="h-[120px] w-[120px] rounded-full object-cover"
        />
        <div>
          <p className="text-[54px] font-extrabold leading-none">{userName}</p>
          <p className="mt-1 text-[40px] font-bold leading-none">
            {userArticles.length} articles
          </p>
        </div>
      </div>

      <div className="mb-6 inline-flex gap-8 border-b border-[hsl(var(--border))]">
        <button
          type="button"
          onClick={() => setActiveTab("my")}
          className={`pb-2 text-2xl font-bold ${
            activeTab === "my"
              ? "border-b-2 border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))]"
          }`}
        >
          My Articles
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("saved")}
          className={`pb-2 text-2xl font-bold ${
            activeTab === "saved"
              ? "border-b-2 border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))]"
          }`}
        >
          Saved Articles
        </button>
      </div>

      {activeTab === "my" && userArticles.length === 0 ? (
        <EmptyStateCard
          title="Nothing found."
          description="Write your first article"
          actionLabel="Create an article"
          actionTo="/create"
        />
      ) : null}

      {activeTab === "saved" && userSaved.length === 0 ? (
        <EmptyStateCard
          title="Nothing found."
          description="Save articles to build your reading list"
          actionLabel="Go to articles"
          actionTo="/articles"
        />
      ) : null}
    </section>
  );
};
