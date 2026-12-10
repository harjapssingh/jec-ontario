type PageIntroProps = {
  title: React.ReactNode;
  summary: string;
  className?: string;
  children?: React.ReactNode;
};

export default function PageIntro({ title, summary, className = "", children }: PageIntroProps) {
  const displayTitle = typeof title === "string" && title.length > 0
    ? <><span className="page-intro__initial">{title[0]}</span>{title.slice(1)}</>
    : title;

  return (
    <section className={`page-intro ${className}`}>
      <div className="page-wrap page-intro__inner">
        <h1>{displayTitle}</h1>
        <p>{summary}</p>
        {children}
      </div>
    </section>
  );
}
