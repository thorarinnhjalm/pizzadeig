import { Metadata } from 'next';
import { ArrowRight, BookOpen } from 'lucide-react';
import { DOUGH_GUIDES } from '@/lib/doughGuides';
import { localeAlternates } from '@/lib/seo';
import { Link } from '@/i18n/routing';

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIs = locale === 'is';

  return {
    alternates: localeAlternates(locale, '/leidbeiningar'),
    title: isIs
      ? 'Leiðbeiningar um pizzadeig — Frysting, ger, hveiti og heimilsofn | Pizzadeig.is'
      : 'Pizza Dough Guides — Freezing, Yeast Chart, Flour & Home Ovens | Pizzadeig.is',
    description: isIs
      ? 'Skýr, hagnýt svör við algengustu spurningunum um pizzubakstur heima: frysta pizzadeig, germagn, bakstur í 250 °C ofni, hveitival og af hverju deig rífst.'
      : 'Clear, practical answers to the biggest homemade pizza questions: freezing dough, yeast ratios, 250°C home oven baking, flour strength, and fixing tearing dough.',
  };
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIs = locale === 'is';

  return (
    <main className="flex-1 bg-background min-h-screen pb-24">
      <div className="container mx-auto px-4 pt-12 max-w-5xl">
        <header className="mb-12 border-b border-(--color-border-light) pb-8 max-w-3xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-4">
            {isIs ? 'Leiðbeiningar um pizzagerð' : 'Pizza Making Guides'}
          </h1>
          <p className="text-base md:text-lg text-(--color-text-secondary) leading-relaxed">
            {isIs
              ? 'Bein svör og viðmiðunartöflur við algengustu spurningunum í eldhúsinu — frá frystingu og germagni til baksturs í venjulegum 250 °C ofni.'
              : 'Direct answers and reference charts for the most common home pizza questions — from freezing dough and yeast ratios to 250°C home oven baking.'}
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOUGH_GUIDES.map(guide => (
            <Link
              key={guide.slug}
              href={`/leidbeiningar/${guide.slug}`}
              className="group bg-(--color-bg-secondary) border border-(--color-border-light) hover:border-(--color-border) rounded-2xl p-6 flex flex-col card-hover"
            >
              <div className="flex items-center gap-2 text-xs text-(--color-text-tertiary) mb-2">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                <span>{isIs ? guide.readTime_is : guide.readTime_en}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                {isIs ? guide.title_is : guide.title_en}
              </h2>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed mb-5 flex-1">
                {isIs ? guide.description_is : guide.description_en}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {isIs ? 'Lesa leiðbeiningar' : 'Read guide'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
