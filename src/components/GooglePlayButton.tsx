import { siteConfig } from '../config/siteConfig';

interface GooglePlayButtonProps {
  className?: string;
  heightClass?: string;
}

export function GooglePlayButton({ className = 'inline-flex', heightClass = 'h-11 sm:h-12' }: GooglePlayButtonProps) {
  return (
    <a
      href={siteConfig.googlePlayUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Customer App on Google Play"
      className={`flex-col items-start gap-1 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#544ec2] ${className}`}
    >
      <span className="font-headline text-xs font-semibold leading-none text-[#46464c]">Customer App</span>
      <img
        src="/google-play-badge.svg"
        alt="Get it on Google Play"
        className={`${heightClass} w-auto object-contain rounded-lg drop-shadow-sm`}
      />
    </a>
  );
}
