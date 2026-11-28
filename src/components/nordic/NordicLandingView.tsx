import Link from 'next/link';
import Image from 'next/image';
import { Pizza, Flame, Clock, Droplets } from 'lucide-react';
import { safeJsonLd } from '@/lib/seo';
import {
  NordicDoughCalculator,
  type NordicPresetConfig,
  type NordicCalculatorLabels,
} from './NordicDoughCalculator';

export interface NordicRecipeCard {
  title: string;
  subtitle: string;
  image: string;
  hydration: string;
  time: string;
  yield: string;
  ingredients: string[];
  steps: string[];
}

export interface NordicPageContent {
  lang: 'sv' | 'da';
  heroBadge: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  heroCtaCalc: string;
  heroCtaRecipes: string;
  navCalc: string;
  navRecipes: string;
  navOven: string;
  navFaq: string;
  calcSectionEyebrow: string;
  calcSectionTitle: string;
  calcSectionSubtitle: string;
  recipesEyebrow: string;
  recipesTitle: string;
  ingredientsHeading: string;
  methodHeading: string;
  ovenEyebrow: string;
  ovenTitle: string;
  homeOvenTitle: string;
  homeOvenTemp: string;
  homeOvenPoints: string[];
  pizzaOvenTitle: string;
  pizzaOvenTemp: string;
  pizzaOvenPoints: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  recipes: NordicRecipeCard[];
  presets: NordicPresetConfig[];
  calcLabels: NordicCalculatorLabels;
  recipeJsonLdName: string;
  recipeJsonLdDescription: string;
  recipeJsonLdYield: string;
  footerNote: string;
}

export function NordicLandingView({ content }: { content: NordicPageContent }) {
  const recipeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: content.recipeJsonLdName,
    description: content.recipeJsonLdDescription,
    inLanguage: content.lang,
    image: ['https://www.pizzadeig.is/images/dough-frontpage.jpg'],
    prepTime: 'PT20M',
    cookTime: 'PT6M',
    totalTime: 'PT1466M',
    recipeYield: content.recipeJsonLdYield,
    recipeCategory: 'Pizza',
    recipeCuisine: 'Italian',
    recipeIngredient: content.recipes[0].ingredients,
    recipeInstructions: content.recipes[0].steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(recipeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/${content.lang}`} className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Pizza className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display text-xl font-bold text-primary">Pizzadeig.is</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-(--color-text-secondary)">
            <a href="#kalkylator" className="hover:text-primary transition-colors">{content.navCalc}</a>
            <a href="#recept" className="hover:text-primary transition-colors">{content.navRecipes}</a>
            <a href="#ugn" className="hover:text-primary transition-colors">{content.navOven}</a>
            <a href="#faq" className="hover:text-primary transition-colors">{content.navFaq}</a>
          </nav>
          <div className="flex items-center gap-2 text-xs font-bold">
            <Link href="/is" className="px-2 py-1 rounded hover:bg-secondary text-(--color-text-secondary)">IS</Link>
            <Link href="/en" className="px-2 py-1 rounded hover:bg-secondary text-(--color-text-secondary)">EN</Link>
            <Link href="/no" className="px-2 py-1 rounded hover:bg-secondary text-(--color-text-secondary)">NO</Link>
            <Link
              href="/sv"
              className={`px-2 py-1 rounded ${content.lang === 'sv' ? 'bg-primary text-white' : 'hover:bg-secondary text-(--color-text-secondary)'}`}
            >
              SV
            </Link>
            <Link
              href="/da"
              className={`px-2 py-1 rounded ${content.lang === 'da' ? 'bg-primary text-white' : 'hover:bg-secondary text-(--color-text-secondary)'}`}
            >
              DA
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Bleed Photographic Hero */}
      <section className="relative min-h-[460px] lg:min-h-[540px] flex items-center">
        <Image
          src="/images/dough-frontpage.jpg"
          alt={content.heroTitle}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/65 to-black/35" />
        <div className="relative z-10 container mx-auto px-4 py-16 max-w-5xl">
          <span className="inline-block py-1.5 px-4 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-widest mb-5 shadow-md">
            {content.heroBadge}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight max-w-2xl mb-5">
            {content.heroTitle}{' '}
            <em className="text-amber-300 font-normal italic">{content.heroAccent}</em>
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed mb-8">
            {content.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#kalkylator"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-sm shadow-lg transition-all"
            >
              {content.heroCtaCalc}
            </a>
            <a
              href="#recept"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold text-sm border border-white/25 transition-all"
            >
              {content.heroCtaRecipes}
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Workbench */}
      <section id="kalkylator" className="py-16 bg-secondary/50 border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {content.calcSectionEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-1 mb-2">
              {content.calcSectionTitle}
            </h2>
            <p className="text-(--color-text-secondary) max-w-2xl">{content.calcSectionSubtitle}</p>
          </div>
          <NordicDoughCalculator presets={content.presets} labels={content.calcLabels} />
        </div>
      </section>

      {/* 3 Photographic Recipe Cards */}
      <section id="recept" className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {content.recipesEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-1">
              {content.recipesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {content.recipes.map((recipe) => (
              <article
                key={recipe.title}
                className="rounded-3xl overflow-hidden bg-secondary/40 border border-(--color-border-light) flex flex-col shadow-sm"
              >
                <div className="relative h-52 w-full">
                  <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 text-white text-xs font-semibold backdrop-blur-xs">
                      <Droplets className="w-3 h-3 text-amber-300" />
                      {recipe.hydration}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 text-white text-xs font-semibold backdrop-blur-xs">
                      <Clock className="w-3 h-3 text-amber-300" />
                      {recipe.time}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 space-y-5">
                  <div>
                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">
                      {recipe.yield}
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">{recipe.title}</h3>
                    <p className="text-sm text-(--color-text-secondary) mt-1">{recipe.subtitle}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      {content.ingredientsHeading}
                    </h4>
                    <ul className="space-y-1 text-sm text-(--color-text-secondary)">
                      {recipe.ingredients.map((ing) => (
                        <li key={ing}>• {ing}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-(--color-border-light)">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                      {content.methodHeading}
                    </h4>
                    <ol className="space-y-2 text-sm text-(--color-text-secondary)">
                      {recipe.steps.map((step, i) => (
                        <li key={i} className="leading-relaxed">
                          <span className="font-bold text-primary mr-1.5">{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Column Oven Comparison */}
      <section id="ugn" className="py-16 bg-(--color-bg-chalk) text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            {content.ovenEyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1 mb-10">
            {content.ovenTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/8 border border-white/15 p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-white">{content.homeOvenTitle}</h3>
                <span className="px-3 py-1 rounded-full bg-amber-300/20 text-amber-300 text-xs font-bold">
                  {content.homeOvenTemp}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-white/85">
                {content.homeOvenPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Flame className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white/8 border border-white/15 p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-white">{content.pizzaOvenTitle}</h3>
                <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">
                  {content.pizzaOvenTemp}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-white/85">
                {content.pizzaOvenPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Flame className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8">{content.faqTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-secondary/50 border border-(--color-border-light)"
              >
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-secondary border-t border-(--color-border-light) text-center text-xs text-(--color-text-secondary)">
        <div className="container mx-auto px-4 space-y-2">
          <p>{content.footerNote}</p>
          <div className="flex justify-center gap-4 font-semibold">
            <Link href="/is" className="hover:text-primary">Íslenska</Link>
            <Link href="/en" className="hover:text-primary">English</Link>
            <Link href="/no" className="hover:text-primary">Norsk</Link>
            <Link href="/sv" className="hover:text-primary">Svenska</Link>
            <Link href="/da" className="hover:text-primary">Dansk</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
