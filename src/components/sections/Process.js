import Container from "@/components/ui/Container";
import ProcessMotion from "@/components/animations/ProcessMotion";
import { processContent } from "@/constants/process";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Process() {
  const total = String(processContent.items.length).padStart(2, "0");
  return (
    <ProcessMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      {processContent.items.map((step, index) => (
        <span key={step.id} id={`process-${step.id}`} className="process__anchor" style={{ "--step": index }} tabIndex={-1} aria-label={step.title} />
      ))}
      <div className="process__viewport">
        <Container className="process__inner">
          <header className="process__heading">
            <p className="process__eyebrow">{processContent.eyebrow}</p>
            <h2 id="process-title">{processContent.title}</h2>
          </header>
          <div className="process__story">
            <nav className="process__navigation" aria-label="Development process stages">
              <ol>{processContent.items.map((step, index) => (
                <li key={step.id}><a href={`#process-${step.id}`} className="process__step-link"><span className="process__step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="process__step-name">{step.title}</span><span className="process__step-arrow" aria-hidden="true">↗</span></a></li>
              ))}</ol>
            </nav>
            <div className="process__chapters">
              {processContent.items.map((step, index) => (
                <article key={step.id} className="process__chapter" aria-labelledby={`process-${step.id}-title`}>
                  <p className="process__chapter-number"><span>{String(index + 1).padStart(2, "0")}</span><span>/ {total}</span></p>
                  <h3 id={`process-${step.id}-title`}>{step.title}</h3>
                  <p className="process__description">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="process__progress" aria-hidden="true"><span /></div>
        </Container>
      </div>
    </ProcessMotion>
  );
}
