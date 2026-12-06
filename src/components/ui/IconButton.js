import Button from "./Button";
import { classNames } from "@/lib/class-names";

export default function IconButton({ label, children, className, variant = "secondary", ...props }) {
  return (
    <Button {...props} variant={variant} className={classNames("icon-button", className)} aria-label={label}>
      <span aria-hidden="true">{children}</span>
    </Button>
  );
}
