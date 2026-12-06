import { BRAND_ASSETS } from '../data/siteConfig';

interface EmblemMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
};

export function EmblemMark({ size = 'md', className = '' }: EmblemMarkProps) {
  return (
    <span
      data-testid="pgpa-emblem"
      data-keep-light="true"
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full bg-white ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      <img
        src={BRAND_ASSETS.emblemPath}
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain pointer-events-none select-none"
      />
    </span>
  );
}
