import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "div" | "h1" | "p";
}

const BlurFadeText = ({ text, className, delay = 0, as: Tag = "div" }: BlurFadeTextProps) => (
  <Tag className="flex">
    <span
      className={cn("inline-block animate-blur-fade", className)}
      style={{ animationDelay: `${delay}s` }}
    >
      {text}
    </span>
  </Tag>
);

export default BlurFadeText;
