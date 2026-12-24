type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="page-intro-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p className="intro-description">{description}</p>
      </div>
      <span className="intro-stamp" aria-hidden="true">C<br />28</span>
    </section>
  );
}
