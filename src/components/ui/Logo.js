import Image from "next/image";
import darkWordmark from "../../../public/images/Khusm-logo.png";
import whiteWordmark from "../../../public/images/logo-white.png";
import { classNames } from "@/lib/class-names";

export default function Logo({ theme = "light", className }) {
  const isDark = theme === "dark";
  return (
    <span className={classNames("logo", isDark && "logo--white", className)}>
      <Image src={isDark ? whiteWordmark : darkWordmark} alt="KHUSM" sizes="180px" className="logo__image" />
    </span>
  );
}
