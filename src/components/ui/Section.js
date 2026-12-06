import Container from "./Container";
import { classNames } from "@/lib/class-names";

// Pass an index for an automatic dark/light rhythm, or explicitly choose a theme.
export default function Section({ theme, index = 0, className, children, ...props }) {
  const resolvedTheme = theme ?? (index % 2 === 0 ? "dark" : "light");
  return (
    <section data-theme={resolvedTheme} className={classNames("section", className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
