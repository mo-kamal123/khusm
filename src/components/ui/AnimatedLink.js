import Link from "next/link";
import { classNames } from "@/lib/class-names";

export default function AnimatedLink({ href, className, children, ...props }) {
  return <Link href={href} className={classNames("animated-link", className)} {...props}>{children}</Link>;
}
