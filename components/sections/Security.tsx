import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { CELL_X, Section } from '@/components/shared/Section';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { AI_SECURITY_PARTS } from '@/lib/constants';
import { cn } from '@/lib/utils';

/** Where each part of the lead service goes for detail. */
const LINKS: Record<(typeof AI_SECURITY_PARTS)[number]['id'], string> = {
  testing: '/services/ai-security#testing',
  review: '/ai-readiness-review',
  governance: '/services/ai-security#governance',
};

/**
 * The lead service: AI security, review, and governance. The home page shows
 * the three parts and links to the page that holds the detail.
 */
export function Security() {
  return (
    <Section id="security" flush tint>
      <div className={cn(CELL_X, 'pb-4 pt-20 sm:pt-24 lg:pt-32')}>
        <SectionHeader
          code="02"
          eyebrow="AI security, review, and governance"
          title={
            <>
              Know what your AI can do <span className="accent-word">before someone else finds out.</span>
            </>
          }
          description="Three kinds of work, used alone or together. We test AI systems the way an attacker would, review how they are set up, and put the rules in place that keep them safe to use."
        />
      </div>

      <ol className="grid border-t border-edge md:grid-cols-3">
        {AI_SECURITY_PARTS.map((part, index) => (
          <li key={part.id} className={cn('border-edge', index > 0 && 'border-t md:border-l md:border-t-0')}>
            <Reveal delay={index * 0.08} className="h-full">
              <article className="spotlight group relative flex h-full flex-col px-5 py-9 sm:px-8 lg:px-10 lg:py-11">
                <div className="flex items-center justify-between">
                  <span className="label text-signal ws:text-fg-3">{part.verb}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-fg-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="display mt-6 text-2xl text-fg">
                  <Link href={LINKS[part.id]} className="after:absolute after:inset-0 after:content-['']">
                    {part.heading}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-fg-2">{part.summary}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-edge pt-5 text-sm text-fg-2">
                  {part.items.map((item) => (
                    <li key={item.title} className="flex items-center gap-3">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {item.title}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        className={cn(
          CELL_X,
          'flex flex-col gap-4 border-t border-edge py-7 lg:flex-row lg:items-center lg:justify-between'
        )}
      >
        <p className="text-fg-2">Not sure where you stand? The free self-check takes two minutes.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/ai-readiness-check" className="btn btn-primary">
            Take the self-check
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/services/cyber-security" className="btn btn-secondary">
            Security foundations
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
