import { Link } from "react-router-dom";
import { mockArticles, mockCreators } from "../data/mockData";
import { SectionTitle } from "../components/ui/SectionTitle";
import { ArticleCard } from "../components/ui/ArticleCard";
import { LinkButton } from "../components/ui/Button";

export const HomePage = () => {
  return (
    <div className="space-y-16">
      <section
        id="home"
        className="-mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,1.26fr)] items-start gap-9"
      >
        <div className="space-y-8 pt-2">
          <h1 className="max-w-[560px] text-[76px] font-extrabold leading-[0.9] tracking-[-0.045em] text-[#1f3a37]">
            Find your
            <br />
            <span className="font-black italic">harmony</span> in
            <br />
            community
          </h1>
          <div className="flex items-center gap-4 pt-1">
            <LinkButton
              to="/articles"
              className="h-12 rounded-full border-[#6f8f87] bg-[#6f8f87] px-9 text-[17px] font-bold text-white hover:bg-[#5f7f77]"
            >
              Go to Articles
            </LinkButton>
            <LinkButton
              to="/register"
              variant="outline"
              className="h-12 rounded-full border-[#6f8f87] bg-transparent px-9 text-[17px] font-bold text-[#1f3533] hover:bg-[#ecf3ef]"
            >
              Register
            </LinkButton>
          </div>
        </div>

        <div className="relative h-[390px]">
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <clipPath
                id="hero-stepped-mask"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M 0.43 0 H 0.955 C 0.982 0 1 0.024 1 0.058 V 0.31 C 1 0.345 0.982 0.368 0.945 0.368 H 0.925 C 0.895 0.368 0.88 0.392 0.88 0.425 V 0.72 C 0.88 0.76 0.855 0.785 0.82 0.785 H 0.765 C 0.725 0.785 0.705 0.812 0.705 0.845 V 0.942 C 0.705 0.978 0.683 1 0.65 1 H 0.045 C 0.015 1 0 0.978 0 0.942 V 0.645 C 0 0.608 0.02 0.585 0.055 0.585 H 0.075 C 0.105 0.585 0.12 0.56 0.12 0.525 V 0.368 C 0.12 0.333 0.143 0.308 0.18 0.308 H 0.31 C 0.348 0.308 0.37 0.283 0.37 0.248 V 0.058 C 0.37 0.024 0.393 0 0.43 0 Z" />
              </clipPath>
            </defs>
          </svg>

          <div
            className="h-full w-full overflow-hidden"
            style={{
              clipPath: "url(#hero-stepped-mask)",
              WebkitClipPath: "url(#hero-stepped-mask)",
            }}
          >
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793224228647-0.png"
              alt="Person sitting and looking at mountains"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-12 grid grid-cols-[496px_704px] gap-5">
          <article className="h-[326px] rounded-[28px] bg-[#e5f0ea] p-8">
            <h2 className="text-[44px] font-black leading-[1] tracking-tight text-[#0f2b33]">
              About us
            </h2>
            <p className="mt-5 max-w-[390px] text-[15px] leading-[1.45] text-[#1f3533]">
              Harmoniq is a mindful publishing platform dedicated to mental
              health and well-being. We bring together writers, thinkers, and
              readers who believe that open, thoughtful stories can heal,
              inspire, and connect. Whether you are here to share your journey,
              learn from others, or simply find a quiet moment in your day, this
              is your space to slow down, reflect, and grow.
            </p>
          </article>

          <div className="h-[326px] overflow-hidden rounded-[28px]">
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793227481751-0.jpeg"
              alt="Lotus flower in blue light"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-[808px_392px] gap-5">
          <div className="overflow-hidden rounded-[28px]">
            <img
              src="https://c.animaapp.com/Uk6cbQIRHFsVY8H_oiQeag/img/uploaded-asset-1793227948507-0.jpeg"
              alt="Friends standing together at sunset"
              className="h-[398px] w-full object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80"
              alt="Meditation at sunset"
              className="h-[398px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="articles">
        <SectionTitle
          title="Popular Articles"
          action={
            <Link
              to="/articles"
              className="text-sm font-bold text-[#1f3533] underline underline-offset-4"
            >
              Go to all Articles
            </Link>
          }
        />
        <div className="grid grid-cols-3 gap-6">
          {mockArticles
            .filter((article) => article.popular)
            .slice(0, 3)
            .map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
        </div>
      </section>

      <section id="creators">
        <SectionTitle
          title="Top Creators"
          action={
            <Link
              to="/creators"
              className="text-sm font-bold text-[#1f3533] underline underline-offset-4"
            >
              Go to all Creators
            </Link>
          }
        />
        <ul className="grid grid-cols-6 gap-6">
          {mockCreators.slice(0, 6).map((creator) => (
            <li key={creator.id} className="text-center">
              <Link
                to={`/authors/${creator.id}`}
                className="inline-flex flex-col items-center gap-3"
              >
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="h-28 w-28 rounded-full object-cover"
                />
                <span className="text-3xl font-bold text-[#0f2b33]">
                  {creator.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
