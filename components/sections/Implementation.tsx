import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ItemGrid } from '@/components/shared/ItemGrid';
import { Reveal } from '@/components/shared/Reveal';
import { CELL_X, Section } from '@/components/shared/Section';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { AgentExplorer } from '@/components/sections/AgentExplorer';
import { AUTOMATION_FIRST } from '@/lib/constants';
import { cn } from '@/lib/utils';

/** AI implementation and support: the automation-first strategy, the patterns we build, and support after launch. */
export function Implementation() {
  return (
    <Section id="implementation" flush>
      <div className={cn(CELL_X, 'pb-4 pt-20 sm:pt-24 lg:pt-32')}>
        <SectionHeader
          code="03"
          eyebrow="AI implementation and support"
          title={
            <>
              Automation first, <span className="accent-word">AI where it earns its place.</span>
            </>
          }
          description="Most of the work that wastes a team's time follows fixed steps, and fixed steps do not need AI. We automate those first, add an agent only where the job needs reading or judgement, and stay on to run what we build."
        />
      </div>

      {/* The strategy, in order */}
      <ItemGrid items={AUTOMATION_FIRST} numbered />

      <div className={cn(CELL_X, 'border-t border-edge py-12 lg:py-16')}>
        <Reveal>
          <p className="statement max-w-3xl text-[clamp(1.5rem,2.8vw,2.25rem)]">
            Four patterns we build most often.{' '}
            <span className="muted">Pick one to see what it can reach, where it stops, and who approves it.</span>
          </p>
        </Reveal>
      </div>

      <Reveal>
        <AgentExplorer />
      </Reveal>

      {/* Support after launch */}
      <div className={cn(CELL_X, 'border-t border-edge py-14 lg:py-20')}>
        <Reveal>
          <h3 className="statement max-w-4xl text-[clamp(1.5rem,2.8vw,2.25rem)]">
            We stay on after launch.{' '}
            <span className="muted">
              Monitoring, evaluation, and tuning as your data, your staff, and the models change. Or a clean
              handover, if you would rather run it yourself.
            </span>
          </h3>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services/ai-implementation-support" className="btn btn-primary">
              How we implement and support AI
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/tools/automation-savings-calculator" className="btn btn-secondary">
              Savings calculator
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
