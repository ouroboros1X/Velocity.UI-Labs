'use client';

import { AskDocsFooter } from '@/components/velocity/library/blocks/footers/ask-docs-footer';
import { CareersFooter } from '@/components/velocity/library/blocks/footers/careers-footer';
import { ContactCardFooter } from '@/components/velocity/library/blocks/footers/contact-card-footer';
import { LinkSearchFooter } from '@/components/velocity/library/blocks/footers/link-search-footer';
import { MegaSitemapFooter } from '@/components/velocity/library/blocks/footers/mega-sitemap-footer';
import { MinimalFooter } from '@/components/velocity/library/blocks/footers/minimal-footer';
import { NeuralGridFooter } from '@/components/velocity/library/blocks/footers/neural-grid-footer';
import { NewsletterFooter } from '@/components/velocity/library/blocks/footers/newsletter-footer';
import { PolicyFooter } from '@/components/velocity/library/blocks/footers/policy-footer';
import { RegionPickerFooter } from '@/components/velocity/library/blocks/footers/region-picker-footer';
import { ReleaseFeedFooter } from '@/components/velocity/library/blocks/footers/release-feed-footer';
import { SalesCtaFooter } from '@/components/velocity/library/blocks/footers/sales-cta-footer';
import { ServiceStatusFooter } from '@/components/velocity/library/blocks/footers/service-status-footer';
import { SocialProofFooter } from '@/components/velocity/library/blocks/footers/social-proof-footer';
import { TokenStreamFooter } from '@/components/velocity/library/blocks/footers/token-stream-footer';
import { TrustCenterFooter } from '@/components/velocity/library/blocks/footers/trust-center-footer';
import { WaitlistFooter } from '@/components/velocity/library/blocks/footers/waitlist-footer';
import { WordmarkSpotlightFooter } from '@/components/velocity/library/blocks/footers/wordmark-spotlight-footer';
import { VELOCITY } from '@/components/velocity/library/blocks/footers/footer-kit';
import {
  VELOCITY_ANSWER,
  VELOCITY_CITATIONS,
  VELOCITY_COLUMNS,
  VELOCITY_COMPLIANCE,
  VELOCITY_CONTACT,
  VELOCITY_COOKIES,
  VELOCITY_INCIDENTS,
  VELOCITY_MANIFESTO,
  VELOCITY_META,
  VELOCITY_PROMPTS,
  VELOCITY_REGIONS,
  VELOCITY_RELEASES,
  VELOCITY_ROLES,
  VELOCITY_SERVICES,
  VELOCITY_SITEMAP,
  VELOCITY_STATS,
  VELOCITY_UTILITY,
  VELOCITY_WAITLIST_AVATARS,
} from '@/components/velocity/library/blocks/footers/_fixtures/velocity';

/**
 * Live footer demos, keyed by block slug.
 *
 * Footers are the one block type whose whole point is page width, so these
 * render on a bleed stage rather than the padded one the AI blocks use. `Frame`
 * wraps every demo so the block sits flush against the stage edges while the
 * stage itself stays scroll-safe.
 *
 * Every preview is Velocity UI. The wave shipped with three invented companies
 * and read as three unrelated demos; dogfooding is the stronger showing, and
 * the links go to real routes rather than to `#`.
 */

/** Blocks sit flush to the stage edges; the stage handles the rounded corners. */
function Frame({ children }: { children: React.ReactNode }) {
  return <div className="w-full">{children}</div>;
}

const SHORT_GROUPS = VELOCITY_SITEMAP.slice(0, 4).map((group) => ({
  title: group.title,
  links: group.links.slice(0, 5),
}));

/* ── Mega Sitemap ───────────────────────────────────────── */

function MegaSitemapDemo({ variant }: { variant: 'Expanded' | 'Compact' }) {
  return (
    <Frame>
      <MegaSitemapFooter
        brand={VELOCITY.name}
        tagline={`${VELOCITY.tagline} Components and blocks, installed with the Velocity CLI or copied straight out of the page.`}
        columns={VELOCITY_COLUMNS}
        legal={VELOCITY_UTILITY}
        regions={VELOCITY_REGIONS.map((region) => region.name)}
        languages={['English (US)', 'Deutsch', '日本語', 'Português']}
        newsletter={{
          eyebrow: 'The Velocity brief',
          blurb: 'New blocks, breaking changes and the occasional teardown. Once a month.',
          cta: 'Subscribe',
        }}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Trust Center ───────────────────────────────────────── */

function TrustCenterDemo({ variant }: { variant: 'Badges' | 'Detailed' }) {
  return (
    <Frame>
      <TrustCenterFooter
        brand={VELOCITY.name}
        badges={VELOCITY_COMPLIANCE}
        groups={SHORT_GROUPS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Region Picker ──────────────────────────────────────── */

function RegionPickerDemo({ variant }: { variant: 'Popover' | 'Inline' }) {
  return (
    <Frame>
      <RegionPickerFooter
        brand={VELOCITY.name}
        regions={VELOCITY_REGIONS}
        groups={SHORT_GROUPS}
        note="Docs and registry are served from the edge in every region. Nothing you install leaves your machine."
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Service Status ─────────────────────────────────────── */

function ServiceStatusDemo({ variant }: { variant: 'Grid' | 'Bar' }) {
  return (
    <Frame>
      <ServiceStatusFooter
        brand={VELOCITY.name}
        services={VELOCITY_SERVICES}
        incidents={VELOCITY_INCIDENTS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Sales CTA ──────────────────────────────────────────── */

function SalesCtaDemo({ variant }: { variant: 'Split' | 'Stacked' }) {
  return (
    <Frame>
      <SalesCtaFooter
        brand={VELOCITY.name}
        headline="Priced per seat until it should not be."
        blurb="Move the slider for an indicative annual figure. Anything above four hundred seats is quoted, not listed."
        groups={SHORT_GROUPS.slice(0, 3)}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Link Search ────────────────────────────────────────── */

function LinkSearchDemo({ variant }: { variant: 'Search' | 'Browse' }) {
  return (
    <Frame>
      <LinkSearchFooter
        brand={VELOCITY.name}
        groups={VELOCITY_SITEMAP}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Careers ────────────────────────────────────────────── */

function CareersDemo({ variant }: { variant: 'Ticker' | 'List' }) {
  return (
    <Frame>
      <CareersFooter
        brand={VELOCITY.name}
        headline="We are hiring design engineers who read the source."
        roles={VELOCITY_ROLES}
        groups={SHORT_GROUPS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Policy ─────────────────────────────────────────────── */

function PolicyDemo({ variant }: { variant: 'Bar' | 'Panel' }) {
  return (
    <Frame>
      <PolicyFooter
        brand={VELOCITY.name}
        legalName={VELOCITY.name}
        categories={VELOCITY_COOKIES.map((category) => ({
          id: category.id,
          label: category.label,
          description: category.blurb,
          locked: category.required,
        }))}
        legal={VELOCITY_UTILITY}
        entities={['Velocity UI', 'velocityui.dev', 'Registry CDN']}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Ask the docs ───────────────────────────────────────── */

function AskDocsDemo({ variant }: { variant: 'Inline' | 'Expanded' }) {
  return (
    <Frame>
      <AskDocsFooter
        brand={VELOCITY.name}
        headline="Ask the docs anything."
        placeholder="How do I install a block?"
        suggestions={VELOCITY_PROMPTS}
        groups={SHORT_GROUPS}
        answer={VELOCITY_ANSWER}
        citations={VELOCITY_CITATIONS.map((citation, index) => ({
          index: index + 1,
          title: citation.label,
          href: citation.href,
        }))}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Wordmark Spotlight ─────────────────────────────────── */

function WordmarkSpotlightDemo({ variant }: { variant: 'Spotlight' | 'Static' }) {
  return (
    <Frame>
      <WordmarkSpotlightFooter
        wordmark="VELOCITY"
        tagline={VELOCITY.tagline}
        groups={SHORT_GROUPS}
        legal={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Token Stream ───────────────────────────────────────── */

function TokenStreamDemo({ variant }: { variant: 'Stream' | 'Instant' }) {
  return (
    <Frame>
      <TokenStreamFooter
        brand={VELOCITY.name}
        manifesto={VELOCITY_MANIFESTO}
        meta={VELOCITY_META}
        groups={SHORT_GROUPS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Neural Grid ────────────────────────────────────────── */

function NeuralGridDemo({ variant }: { variant: 'Lattice' | 'Constellation' }) {
  return (
    <Frame>
      <NeuralGridFooter
        brand={VELOCITY.name}
        headline="Every component readable, every animation in CSS."
        groups={SHORT_GROUPS}
        legal={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Release Feed ───────────────────────────────────────── */

function ReleaseFeedDemo({ variant }: { variant: 'Feed' | 'Compact' }) {
  return (
    <Frame>
      <ReleaseFeedFooter
        brand={VELOCITY.name}
        releases={VELOCITY_RELEASES}
        changelogHref="/changelog"
        groups={SHORT_GROUPS.slice(0, 3)}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Newsletter ─────────────────────────────────────────── */

function NewsletterDemo({ variant }: { variant: 'Panel' | 'Inline' }) {
  return (
    <Frame>
      <NewsletterFooter
        brand={VELOCITY.name}
        headline="One short email when something worth copying ships."
        blurb="New blocks, breaking changes and the occasional teardown. No drip sequence."
        cadence="Roughly monthly · 2,400 readers"
        readers={VELOCITY_WAITLIST_AVATARS}
        groups={SHORT_GROUPS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Contact Card ───────────────────────────────────────── */

function ContactCardDemo({ variant }: { variant: 'Card' | 'Row' }) {
  return (
    <Frame>
      <ContactCardFooter
        brand={VELOCITY.name}
        blurb="Real people answer. Usually within a working day."
        email={VELOCITY_CONTACT.email}
        phone={VELOCITY_CONTACT.phone}
        address={VELOCITY_CONTACT.address}
        hours={VELOCITY_CONTACT.hours}
        utcOffset={VELOCITY_CONTACT.utcOffset}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Logo Wall ──────────────────────────────────────────── */

function SocialProofDemo({ variant }: { variant: 'Marquee' | 'Grid' }) {
  return (
    <Frame>
      <SocialProofFooter
        brand={VELOCITY.name}
        stats={VELOCITY_STATS}
        eyebrow="Shipping on Velocity UI"
        groups={SHORT_GROUPS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Minimal ────────────────────────────────────────────── */

function MinimalDemo({ variant }: { variant: 'Bar' | 'Centered' }) {
  return (
    <Frame>
      <MinimalFooter
        brand={VELOCITY.name}
        clusters={SHORT_GROUPS}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

/* ── Waitlist ───────────────────────────────────────────── */

function WaitlistDemo({ variant }: { variant: 'Waitlist' | 'Launched' }) {
  return (
    <Frame>
      <WaitlistFooter
        brand={VELOCITY.name}
        headline="Velocity Pro. Get in before we open the doors."
        blurb="Templates, Figma kits and the private blocks. Invites go out in the order they were requested."
        avatars={VELOCITY_WAITLIST_AVATARS}
        links={VELOCITY_UTILITY}
        copyright={VELOCITY.copyright}
        variant={variant}
      />
    </Frame>
  );
}

export const FOOTER_DEMOS: Record<string, (variant: string) => React.ReactNode> = {
  'mega-sitemap-footer': (variant) => (
    <MegaSitemapDemo variant={variant as 'Expanded' | 'Compact'} />
  ),
  'trust-center-footer': (variant) => (
    <TrustCenterDemo variant={variant as 'Badges' | 'Detailed'} />
  ),
  'region-picker-footer': (variant) => (
    <RegionPickerDemo variant={variant as 'Popover' | 'Inline'} />
  ),
  'service-status-footer': (variant) => <ServiceStatusDemo variant={variant as 'Grid' | 'Bar'} />,
  'sales-cta-footer': (variant) => <SalesCtaDemo variant={variant as 'Split' | 'Stacked'} />,
  'link-search-footer': (variant) => <LinkSearchDemo variant={variant as 'Search' | 'Browse'} />,
  'careers-footer': (variant) => <CareersDemo variant={variant as 'Ticker' | 'List'} />,
  'policy-footer': (variant) => <PolicyDemo variant={variant as 'Bar' | 'Panel'} />,
  'ask-docs-footer': (variant) => <AskDocsDemo variant={variant as 'Inline' | 'Expanded'} />,
  'wordmark-spotlight-footer': (variant) => (
    <WordmarkSpotlightDemo variant={variant as 'Spotlight' | 'Static'} />
  ),
  'token-stream-footer': (variant) => <TokenStreamDemo variant={variant as 'Stream' | 'Instant'} />,
  'neural-grid-footer': (variant) => (
    <NeuralGridDemo variant={variant as 'Lattice' | 'Constellation'} />
  ),
  'release-feed-footer': (variant) => <ReleaseFeedDemo variant={variant as 'Feed' | 'Compact'} />,
  'newsletter-footer': (variant) => <NewsletterDemo variant={variant as 'Panel' | 'Inline'} />,
  'contact-card-footer': (variant) => <ContactCardDemo variant={variant as 'Card' | 'Row'} />,
  'social-proof-footer': (variant) => <SocialProofDemo variant={variant as 'Marquee' | 'Grid'} />,
  'minimal-footer': (variant) => <MinimalDemo variant={variant as 'Bar' | 'Centered'} />,
  'waitlist-footer': (variant) => <WaitlistDemo variant={variant as 'Waitlist' | 'Launched'} />,
};
