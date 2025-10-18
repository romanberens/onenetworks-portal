import React from "react";

const ArticleCard = ({ article, onSelect }) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(article);
    }
  };

  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur transition-transform duration-200 focus-within:ring-2 focus-within:ring-cyan-400 hover:-translate-y-1 hover:shadow-xl"
    >
      <button
        type="button"
        onClick={() => onSelect(article)}
        onKeyDown={handleKeyDown}
        aria-label={`Otwórz artykuł ${article.title}`}
        className="flex h-full w-full flex-col text-left focus:outline-none"
      >
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={article.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
          <div className="absolute bottom-3 left-3 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-cyan-200">
            {new Date(article.date).toLocaleDateString("pl-PL", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-cyan-300">
            {article.title}
          </h3>
          <p className="line-clamp-3 text-sm text-slate-300">{article.description}</p>
          <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
            <span>{article.author}</span>
            <span>{article.readTimeLabel}</span>
          </div>
        </div>
      </button>
    </article>
  );
};

export default ArticleCard;
