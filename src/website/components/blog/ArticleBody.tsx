interface ArticleBodyProps {
  lead: string;
  /** Sanitised HTML only: blogService runs every post through sanitizeArticleHtml before it gets here. */
  html: string;
}

/** The article text: a large lead paragraph, then the rich-text body styled by the `article-content` rules. */
export function ArticleBody({ lead, html }: ArticleBodyProps) {
  return (
    <div className="min-w-0 max-w-[760px]">
      <p data-rise-reveal className="text-[clamp(22px,2.2vw,30px)]/[1.4] font-light tracking-[-0.01em] text-ink">
        {lead}
      </p>
      <div className="article-content mt-[clamp(28px,3vw,44px)]" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
