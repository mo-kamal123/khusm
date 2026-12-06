import { classNames } from "@/lib/class-names";

export default function SectionHeading({ as: Tag = "h2", eyebrow, children, description, className, ...props }) {
  return (
    <div className={classNames("section-heading", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="heading" {...props}>{children}</Tag>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}
