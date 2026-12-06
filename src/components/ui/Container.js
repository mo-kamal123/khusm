import { classNames } from "@/lib/class-names";

export default function Container({ as: Tag = "div", size = "wide", className, children, ...props }) {
  return <Tag className={classNames("container", `container--${size}`, className)} {...props}>{children}</Tag>;
}
