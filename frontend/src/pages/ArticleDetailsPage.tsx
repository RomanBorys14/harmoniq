import { Link, Navigate, useParams } from "react-router-dom";
import { articleDetails } from "../data/mockData";

export const ArticleDetailsPage = () => {
  const { articleId } = useParams();
  const article = articleDetails.find((item) => item.id === articleId);
  const wellbeingArticleId =
    "9-tested-tips-to-improve-your-wellbeing-and-quality-of-life";
  const wellbeingImage1x =
    "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793573355712-0.png";
  const wellbeingImage2x =
    "https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793573355724-1.png";
  const articleImageSrc =
    article?.id === wellbeingArticleId ? wellbeingImage1x : article?.image;
  const articleImageSrcSet =
    article?.id === wellbeingArticleId
      ? `${wellbeingImage1x} 1x, ${wellbeingImage2x} 2x`
      : undefined;

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-extrabold leading-tight">{article.title}</h1>

      <img
        src={articleImageSrc}
        srcSet={articleImageSrcSet}
        alt={article.title}
        className="h-[360px] w-full rounded-[24px] object-cover md:h-[420px]"
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <article className="rounded-[24px] bg-white p-7 leading-7 text-[#1c2e2a] shadow-sm">
          {article.content.map((paragraph, index) => (
            <p key={index} className="mb-4 text-[15px] last:mb-0">
              {paragraph}
            </p>
          ))}
        </article>

        <aside className="space-y-5 rounded-[24px] bg-[#e4eee8] p-6">
          <div className="space-y-2 rounded-[20px] bg-white p-5">
            <p className="text-sm">
              <span className="font-semibold">Author:</span> {article.author}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Publication date:</span>{" "}
              {article.publicationDate}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold">You can also invites</h2>

            {article.recommendations.map((recommendation) => (
              <div
                key={recommendation.id}
                className="flex items-center justify-between rounded-[18px] bg-white px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold leading-snug">
                    {recommendation.title}
                  </p>
                  <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                    {recommendation.author}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Open recommendation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#6f8f87] text-[#1f3533]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 5l8 7-8 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#62877e] text-sm font-semibold text-white transition-colors hover:bg-[#567a72]"
          >
            Save
          </button>

          <Link
            to="/articles"
            className="inline-flex w-full justify-center text-sm font-semibold text-[#24443e] underline underline-offset-2"
          >
            Back to articles
          </Link>
        </aside>
      </div>
    </div>
  );
};
