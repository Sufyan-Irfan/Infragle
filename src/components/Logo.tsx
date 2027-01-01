import { InfragleIcon, InfragleLogo } from "./InfragleLogo";

type Props = {
  className?: string;
  showWord?: boolean;
  tone?: "light" | "dark";
};

export default function Logo({ className = "", showWord = true, tone = "light" }: Props) {
  if (!showWord) {
    return <InfragleIcon variant={tone} className={`h-8 w-8 ${className}`} />;
  }
  return <InfragleLogo variant={tone} className={`h-6 w-auto sm:h-7 ${className}`} />;
}
