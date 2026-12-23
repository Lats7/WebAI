import type { Metadata } from 'next';
import { Approach } from '@/components/sections/Approach';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Holding } from '@/components/shared/Holding';
import { Implementation } from '@/components/sections/Implementation';
import { Reviews } from '@/components/sections/Reviews';
import { Security } from '@/components/sections/Security';
import { Services } from '@/components/sections/Services';
import { Support } from '@/components/sections/Support';
import { isHolding } from '@/lib/holding';
import { SHARE_BASE } from '@/lib/seo';

const holding = isHolding();

export const metadata: Metadata = holding
  ? { alternates: { canonical: '/' } }
  : {
      alternates: { canonical: '/' },
      // Setting any share detail here replaces the ones in the layout, so name them all.
      openGraph: { ...SHARE_BASE, url: '/' },
    };

export default function Home() {
  // While the holding page is on, this is the only page a visitor can reach. See lib/holding.ts.
  if (holding) return <Holding />;

  return (
    <>
      <Hero />
      <Services />
      <Security />
      <Implementation />
      <Support />
      <Approach />
      <Reviews />
      <Contact />
    </>
  );
}
