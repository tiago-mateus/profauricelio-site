import { ArrowRight } from "lucide-react";

type ArticleCover = {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
};

type FeaturedArticle = {
  path: string;
  title: string;
  intro: string;
  category: string;
  cover: ArticleCover;
};

export function ArticleImage({ cover, sizes, priority = false }: {
  cover: ArticleCover;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <img
      src={cover.src}
      srcSet={cover.srcSet}
      sizes={sizes}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function ArticleFeature({ article, heading: Heading, priority = false }: {
  article: FeaturedArticle;
  heading: "h2" | "h3";
  priority?: boolean;
}) {
  return (
    <article>
      <a className="article-feature" href={article.path} aria-labelledby="article-feature-title">
        <ArticleImage cover={article.cover} sizes="(min-width: 1200px) 660px, (min-width: 761px) 55vw, 94vw" priority={priority} />
        <div className="article-feature-copy">
          <p className="article-category">{article.category}</p>
          <Heading id="article-feature-title">{article.title}</Heading>
          <p className="article-feature-summary">{article.intro}</p>
          <span className="article-feature-action">Ler artigo <ArrowRight size={18} aria-hidden="true" /></span>
        </div>
      </a>
    </article>
  );
}
