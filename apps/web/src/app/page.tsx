import { RepositorySupport } from '../components/RepositorySupport';
import React from 'react';
import { pageMetadata } from '../lib/discovery';
import Link from 'next/link';
import { FrameworkRail } from '../components/FrameworkRail';
import { HeroTransformationStage } from '../components/HeroTransformationStage';
import { ProtocolSection } from '../components/ProtocolSection';
import { TaxonomyLedger } from '../components/TaxonomyLedger';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return (
    <div>
      <HeroTransformationStage />
      <FrameworkRail />

      {/* Section 3: Concise 7-Step Protocol Index */}
      <ProtocolSection />

      {/* Section 4: 72 Rules Across 8 Domains */}
      <TaxonomyLedger />

      {/* Section 5: Clean Minimal Closing Action Band */}
      <section className="closing-panel py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8 hairline-t">
        <div className="scroll-sheet flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3 max-w-xl">

            <h2 className="font-display text-[var(--text-main)]">
              How do you de-slop an AI-generated frontend?
            </h2>
            <p>Start with the decision your visitor needs to make. Replace placeholder copy with real product details, group the controls around that decision, and try the main action on a phone. Whether you wrote the components yourself or started with a component from 21st.dev, Chaff helps your coding agent review the finished screen.</p>
            <p><Link href="/rules" className="ink-link">Explore the frontend design rules</Link> or <Link href="/gallery" className="ink-link">see the redesign examples</Link>.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/install" className="btn primary font-mono text-xs">
              Chat Prompt &amp; Setup &rarr;
            </Link>
            <Link href="/playground" className="btn font-mono text-xs">
              Playground
            </Link>
            <RepositorySupport />
          </div>
        </div>
      </section>
    </div>
  );
}
