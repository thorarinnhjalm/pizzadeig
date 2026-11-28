import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { DOUGH_GUIDES, getGuideBySlug } from '@/lib/doughGuides';
import { mockRecipes } from '@/lib/mockData';
import { localeAlternates, safeJsonLd, SITE_URL } from '@/lib/seo';
import { Link } from '@/i18n/routing';
import { RecipeCard } from '@/components/recipes/RecipeCard';

export const revalidate = 3600;

export async function generateStaticParams() {
  return DOUGH_GUIDES.map(g => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  const isIs = locale === 'is';

  return {
    alternates: localeAlternates(locale, `/leidbeiningar/${slug}`),
    title: isIs ? guide.seo_title_is : guide.seo_title_en,
    description: isIs ? guide.description_is : guide.description_en,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const isIs = locale === 'is';
  const title = isIs ? guide.title_is : guide.title_en;
  const answerFirst = isIs ? guide.answerFirst_is : guide.answerFirst_en;
  const relatedRecipes = mockRecipes.filter(r => guide.relatedRecipeSlugs.includes(r.slug));
  const otherGuides = DOUGH_GUIDES.filter(g => g.slug !== guide.slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: isIs ? guide.description_is : guide.description_en,
    author: { '@type': 'Organization', name: 'Pizzadeig.is', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Pizzadeig.is', url: SITE_URL },
    inLanguage: isIs ? 'is' : 'en',
    mainEntityOfPage: `${SITE_URL}/${locale}/leidbeiningar/${slug}`,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map(f => ({
      '@type': 'Question',
      name: isIs ? f.q_is : f.q_en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isIs ? f.a_is : f.a_en,
      },
    })),
  };

  return (
    <main className="flex-1 bg-background min-h-screen pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <article className="container mx-auto px-4 pt-10 max-w-4xl">
        <nav className="text-sm text-(--color-text-secondary) mb-6">
          <Link href="/leidbeiningar" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {isIs ? 'Allar leiðbeiningar' : 'All guides'}
          </Link>
        </nav>

        <header className="mb-10">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-5">
            {title}
          </h1>
          {/* Answer-first summary box for readers & AI Overviews */}
          <div className="bg-(--color-bg-secondary) border-l-4 border-primary rounded-r-2xl p-6">
            <p className="text-base md:text-lg text-foreground leading-relaxed">{answerFirst}</p>
          </div>
        </header>

        {/* Body sections */}
        <div className="space-y-10 mb-14 max-w-3xl">
          {guide.sections.map((sec, idx) => (
            <section key={idx}>
              <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                {isIs ? sec.heading_is : sec.heading_en}
              </h2>
              <p className="text-(--color-text-secondary) leading-relaxed whitespace-pre-line">
                {isIs ? sec.body_is : sec.body_en}
              </p>
            </section>
          ))}
        </div>

        {/* FAQ */}
        {guide.faqs.length > 0 && (
          <section className="mb-16 max-w-3xl border-t border-(--color-border-light) pt-10">
            <h2 className="font-display text-2xl font-bold text-foreground mb-5">
              {isIs ? 'Algengar spurningar' : 'Frequently asked questions'}
            </h2>
            <dl className="space-y-4">
              {guide.faqs.map((f, idx) => (
                <div key={idx} className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-xl p-5">
                  <dt className="font-semibold text-foreground mb-1.5">{isIs ? f.q_is : f.q_en}</dt>
                  <dd className="text-sm text-(--color-text-secondary) leading-relaxed">{isIs ? f.a_is : f.a_en}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Related recipes */}
        {relatedRecipes.length > 0 && (
          <section className="mb-16 border-t border-(--color-border-light) pt-10">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              {isIs ? 'Tengdar uppskriftir' : 'Related recipes'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} locale={locale as 'is' | 'en'} />
              ))}
            </div>
          </section>
        )}

        {/* Other guides */}
        <section className="border-t border-(--color-border-light) pt-10">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">
            {isIs ? 'Fleiri leiðbeiningar' : 'More guides'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherGuides.map(g => (
              <Link
                key={g.slug}
                href={`/leidbeiningar/${g.slug}`}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-(--color-bg-secondary) border border-(--color-border-light) text-(--color-text-secondary) hover:text-primary hover:border-primary transition-colors"
              >
                {isIs ? g.title_is : g.title_en}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
