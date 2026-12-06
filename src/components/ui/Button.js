import Link from "next/link";
import { classNames } from "@/lib/class-names";

export default function Button({ href, variant = "primary", size = "md", className, children, disabled = false, type = "button", ...props }) {
  const classes = classNames("button", `button--${variant}`, `button--${size}`, className);
  if (href) {
    if (disabled) return <span className={classes} aria-disabled="true">{children}</span>;
    return <Link href={href} className={classes} {...props}>{children}</Link>;
  }
  return <button type={type} disabled={disabled} className={classes} {...props}>{children}</button>;
}
