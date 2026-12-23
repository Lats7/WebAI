import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PipelineFigure, SupportFigure } from '@/components/shared/Figures';
import { ItemGrid } from '@/components/shared/ItemGrid';
import { Reveal } from '@/components/shared/Reveal';
import { CELL_X, Section } from '@/components/shared/Section';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { SERVICES, SUPPORT_WAYS } from '@/lib/constants';
import { cn } from '@/lib/utils';

const FIGURES: Record<string, typeof SupportFigure> = {
  'it-support': SupportFigure,
  'crm-support': PipelineFigure,
};

/** IT support and CRM support: the systems AI and automation sit on. */
export function Support() {
  const services = SERVICES.filter((service) => service.tier === 'support');

  return (
    <Section id="support" flush tint>
      <div className={cn(CELL_X, 'pb-4 pt-20 sm:pt-24 lg:pt-32')}>
        <SectionHeader
          code="04"
          eyebrow="IT and CRM support"
          title={
            <>
              The systems underneath, <span className="accent-word">kept in order.</span>
            </>
          }
          description="AI is only as good as the accounts, permissions, and data it sits on. We look after Microsoft 365 and Google Workspace, your CRM, and general IT, as a monthly plan or one job at a time."
        />
      </div>

      <div className="grid border-t border-edge lg:grid-cols-2">
        {services.map((service, index) => {
          const Figure = FIGURES[service.slug];
          return (
            <Reveal
              key={service.slug}
              delay={index * 0.08}
              className={cn('border-edge', index > 0 && 'border-t lg:border-l lg:border-t-0')}
            >
              <article className="spotlight group relative flex h-full flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:px-8 lg:px-12 lg:py-11">
                {Figure && <Figure className="h-36 w-full max-w-[12rem] shrink-0 text-fg sm:h-40" />}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="display text-2xl text-fg">
                      <Link href={service.href} className="after:absolute after:inset-0 after:content-['']">
                        {service.title}
                      </Link>
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-fg-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 leading-relaxed text-fg-2">{service.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="chip">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <ItemGrid items={SUPPORT_WAYS} />
    </Section>
  );
}
