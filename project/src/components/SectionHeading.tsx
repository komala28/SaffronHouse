import { cn } from '@/utils/cn';
import { Reveal } from '@/components/Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      <span className={cn('eyebrow', align === 'center' && 'justify-center')}>
        <span className="h-px w-6 bg-gold-500" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          'mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl',
          light ? 'text-cream-50' : 'text-ink-900'
        )}
      >
        {title}
      </h2>
      {align === 'center' && <div className="gold-divider" />}
      {subtitle && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            light ? 'text-cream-100/70' : 'text-ink-600'
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
