interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait before fading in. */
  delay?: number;
}

/** Fades content in with CSS alone, so it shows without waiting for JavaScript. */
const BlurFade = ({ children, className = "", delay = 0 }: BlurFadeProps) => (
  <div className={`animate-blur-fade ${className}`} style={{ animationDelay: `${delay}s` }}>
    {children}
  </div>
);

export default BlurFade;
