import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { ChevronRight, Clock, BarChart3, Calculator, Users, BookOpen, MapPin } from 'lucide-react';
import { BirtingurAdSlot } from '@/components/ads/BirtingurAdSlot';
import { BIRTINGUR_SLOTS } from '@/components/ads/birtingurSlots';
import { Recipe } from '@/types/recipe';
import { localeAlternates, safeJsonLd } from '@/lib/seo';
import { mockRecipes } from '@/lib/mockData';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { alternates: localeAlternates(locale) };
}
import { PriceWatchWidget } from '@/components/home/PriceWatchWidget';

async function getPopularRecipes(): Promise<Recipe[]> {
  return mockRecipes.slice(0, 3);
}

function getDifficultyLabel(d: string, isIs: boolean) {
  if (d === 'audvelt') return isIs ? 'Auðvelt' : 'Easy';
  if (d === 'midlungs') return isIs ? 'Miðlungs' : 'Medium';
  return isIs ? 'Erfitt' : 'Advanced';
}

function getFermentTime(recipe: Recipe, isIs: boolean): string {
  const total = (recipe.rest_time_min || 0);
  if (total >= 60) {
    const h = Math.round(total / 60);
    return `${h} ${isIs ? 'klst. gerjun' : 'h ferment'}`;
  }
  if (total > 0) return `${total} ${isIs ? 'mín. gerjun' : 'm ferment'}`;
  const cook = recipe.prep_time_min + recipe.cook_time_min;
  return `${cook} mín`;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('Index');
  const popularRecipes = await getPopularRecipes();
  const isIs = locale === 'is';

  const homeFaqs = isIs
    ? [
        {
          q: 'Hvað gerir pizzadeig virkilega gott?',
          a: 'Fjögur einföld hráefni — gott próteinríkt hveiti (Tipo 00 eða brauðhveiti), 62–68% vatn, 2,5–3% sjávarsalt og lítið ger — ásamt 24–48 klst. kaldhefun í ísskáp. Kaldhefunin gefur loftkennda skorpu, dýpra bragð og auðveldari meltingu.',
        },
        {
          q: 'Hversu lengi á pizzadeig að hefast?',
          a: 'Fyrir besta bragð og áferð skaltu kaldhefa deigið í ísskáp við 4 °C í 24–72 klukkustundir. Ef tíminn er naumur dugar 2–4 klst. hefun við stofuhita með örlítið meira geri.',
        },
        {
          q: 'Hvaða hveiti er best í pizzadeig?',
          a: 'Tipo 00 hveiti með 12–13% próteini er best í mjög heitan pizzaofn (400–480 °C). Í venjulegum heimilisofni (250–275 °C) skilar sterkt brauðhveiti (12–14% prótein) eða 50/50 blanda af Tipo 00 og brauðhveiti oft betri brúnun og stökkari botni.',
        },
        {
          q: 'Hversu mikið deig þarf í eina pizzu?',
          a: 'Ein 12 tommu (30 cm) napólítönsk pizza notar um 250 g deigkúlu. Fyrir 14 tommu (35 cm) heimilisofnapizzu hentar 280–320 g kúla, og fyrir 16 tommu (40 cm) pizzu 380–420 g.',
        },
      ]
    : [
        {
          q: 'What makes great pizza dough?',
          a: 'Four simple ingredients — high-protein flour (Tipo 00 or bread flour), 62–68% water, 2.5–3% sea salt, and a small amount of yeast — paired with 24–48 hours of cold fermentation in the fridge. Cold fermentation builds an airy crust, deeper flavor, and easier digestion.',
        },
        {
          q: 'How long should pizza dough ferment?',
          a: 'For the best flavor and texture, cold-ferment the dough in the fridge at 4 °C for 24–72 hours. If you are short on time, a 2–4 hour room-temperature rise with slightly more yeast still works well.',
        },
        {
          q: 'Which flour is best for pizza dough?',
          a: 'Tipo 00 flour with 12–13% protein excels in very hot pizza ovens (400–480 °C). In a standard home oven (250–275 °C), strong bread flour (12–14% protein) or a 50/50 blend of Tipo 00 and bread flour often browns better and yields a crisper base.',
        },
        {
          q: 'How much dough do I need per pizza?',
          a: 'A 12-inch (30 cm) Neapolitan pizza uses about a 250 g dough ball. For a 14-inch (35 cm) home-oven pizza use 280–320 g, and for a 16-inch (40 cm) pizza use 380–420 g.',
        },
      ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
  
  return (
    <main className="flex-1 flex flex-col w-full">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Pizzadeig.is',
            url: 'https://www.pizzadeig.is',
            description: isIs
              ? 'Allt um pizzadeig og pizza uppskriftir. Uppskriftir, deigreiknivél og pizzustaðir á Íslandi.'
              : 'Everything about pizza dough and recipes. Recipes, dough calculator, and pizza restaurants in Iceland.',
            inLanguage: isIs ? 'is' : 'en',
            publisher: {
              '@type': 'Organization',
              name: 'Pizzadeig.is',
              url: 'https://www.pizzadeig.is',
            },
          }),
        }}
      />
      {/* ===== HERO SECTION (Stitch: split layout) ===== */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left: Text content */}
            <div className="flex-1 max-w-xl">
              <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                {isIs ? 'Artisan Pizzería Leiðbeiningar' : 'Artisan Pizzeria Guide'}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-6">
                {isIs ? 'Fullkomnaðu þitt' : 'Perfect your'}
                <br />
                <em className="text-primary font-normal italic">
                  {isIs ? 'pizzadeig' : 'pizza dough'}
                </em>
                <br />
                {isIs ? 'og uppskriftir.' : 'and recipes.'}
              </h1>
              <p className="text-lg text-(--color-text-secondary) mb-8 leading-relaxed max-w-md">
                {isIs 
                  ? 'Uppgötvaðu leyndarmál langrar gerjunar, hágæða hráefna og fullkominnar bökunar — heima í þínu eigin eldhúsi.'
                  : 'Discover the secrets of long-fermented dough, high-quality ingredients, and the perfect bake in your own kitchen.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/uppskriftir" className="inline-flex items-center justify-center h-12 px-8 bg-primary text-white font-semibold rounded-full shadow-md hover:bg-destructive hover:-translate-y-0.5 transition-all duration-200">
                  {isIs ? 'Skoða Uppskriftir' : 'Browse Recipes'}
                </Link>
                <Link href="/stilar" className="inline-flex items-center justify-center h-12 px-8 bg-(--color-bg-warm) text-foreground font-semibold rounded-full hover:bg-muted transition-all duration-200">
                  {isIs ? 'Læra Tæknina' : 'Learn Techniques'}
                </Link>
              </div>
            </div>

            {/* Right: Pizza image with floating card */}
            <div className="flex-1 relative max-w-lg w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-4/3">
                <Image 
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1200" 
                  alt={isIs ? "Fullkomin napólítönsk pizza bökuð úr heimagerðu pizzadeigi" : "Perfect Neapolitan pizza baked from homemade pizza dough"} 
                  fill 
                  priority
                  className="object-cover" 
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ===== BIRTINGUR BANNER (desktop billboard + mobile banner) ===== */}
      <div className="w-full bg-background py-6">
        <div className="container mx-auto flex justify-center">
          <div className="hidden md:block">
            <BirtingurAdSlot
              slotId={BIRTINGUR_SLOTS.billboard_980x120}
              width={980}
              height={120}
            />
          </div>
          <div className="block md:hidden">
            <BirtingurAdSlot
              slotId={BIRTINGUR_SLOTS.mobile_320x100}
              width={320}
              height={100}
            />
          </div>
        </div>
      </div>

      {/* ===== PRICE WATCH ===== */}
      <PriceWatchWidget />

      {/* ===== POPULAR RECIPES (Stitch: 3-col cards) ===== */}
      <section className="py-20 bg-(--color-bg-secondary)">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t('popular_title')}</h2>
              <p className="text-(--color-text-secondary)">{t('popular_subtitle')}</p>
            </div>
            <Link href="/uppskriftir" className="mt-4 md:mt-0 inline-flex items-center text-primary font-semibold hover:underline group transition-colors">
              {isIs ? 'Sjá allar uppskriftir' : 'See all recipes'} <ChevronRight className="h-5 w-5 ml-0.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularRecipes.map((recipe) => {
              const title = isIs ? recipe.title_is : recipe.title_en;
              const desc = isIs ? recipe.description_is : recipe.description_en;
              const catLabel = recipe.category?.toUpperCase() || 'PIZZA';
              const pizzaRating = Math.round(recipe.rating_avg || 0);
              
              return (
                <Link href={`/uppskriftir/${recipe.slug}`} key={recipe.id} className="group rounded-2xl overflow-hidden bg-background shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  {/* Image */}
                  <div className="h-56 relative overflow-hidden">
                    {recipe.image_urls?.[0] ? (
                      <Image 
                        src={recipe.image_urls[0]} 
                        alt={title} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                    ) : (
                      <div className="absolute inset-0 bg-(--color-bg-tertiary)" />
                    )}
                    {/* Category badge */}
                    <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-md shadow-md">
                      {catLabel}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Pizza ratings */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-ring">
                        {'🍕'.repeat(pizzaRating)}{'🤍'.repeat(Math.max(0, 5 - pizzaRating))}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({recipe.rating_count || 0} {isIs ? 'umsagnir' : 'reviews'})
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-(--color-text-secondary) leading-relaxed mb-6 line-clamp-2 flex-1">
                      {desc}
                    </p>
                    {/* Footer: ferment time + difficulty */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-(--color-border-light)">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {getFermentTime(recipe, isIs)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5" />
                        {getDifficultyLabel(recipe.difficulty, isIs)}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== TOOLS & GUIDES HUB (internal link equity + utility) ===== */}
      <section className="py-20 bg-background border-t border-(--color-border-light)">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-2">
              {isIs ? 'Verkfæri og ítarefni' : 'Tools & Resources'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              {isIs ? 'Allt sem þú þarft fyrir pizzukvöldið' : 'Everything you need for pizza night'}
            </h2>
            <p className="text-(--color-text-secondary)">
              {isIs
                ? 'Reiknaðu nákvæmt deig í grömmum, áætlaðu fjölda pizza fyrir veisluna eða finndu besta pizzustaðinn á Íslandi.'
                : 'Calculate exact dough weights in grams, plan how many pizzas you need for a party, or find the best pizzerias in Iceland.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/deigreiknivel"
              className="group p-6 rounded-2xl bg-secondary/60 border border-(--color-border-light) hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {isIs ? 'Deigreiknivél' : 'Dough Calculator'}
              </h3>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed flex-1">
                {isIs
                  ? 'Reiknaðu nákvæmlega hveiti, vatn, salt og ger í grömmum fyrir 1 til 12 pizzur.'
                  : 'Calculate exact flour, water, salt, and yeast in grams for 1 to 12 pizzas.'}
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-primary">
                {isIs ? 'Opna reiknivél' : 'Open calculator'} <ChevronRight className="w-4 h-4 ml-0.5" />
              </span>
            </Link>

            <Link
              href="/veislureiknivel"
              className="group p-6 rounded-2xl bg-secondary/60 border border-(--color-border-light) hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {isIs ? 'Veislureiknivél' : 'Pizza Party Calculator'}
              </h3>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed flex-1">
                {isIs
                  ? 'Að halda pizzuveislu? Reiknaðu hversu margar pizzur og deigkúlur þarf miðað við fjölda gesta.'
                  : 'Hosting a pizza night? Calculate how many pizzas and dough balls you need for your guest count.'}
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-primary">
                {isIs ? 'Reikna veislu' : 'Plan your party'} <ChevronRight className="w-4 h-4 ml-0.5" />
              </span>
            </Link>

            <Link
              href="/leidbeiningar"
              className="group p-6 rounded-2xl bg-secondary/60 border border-(--color-border-light) hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {isIs ? 'Leiðbeiningar um deig' : 'Dough Guides'}
              </h3>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed flex-1">
                {isIs
                  ? 'Hveitival (Tipo 00 vs. brauðhveiti), kaldhefun, vökvahlutfall og bökun í heimilisofni.'
                  : 'Flour selection (Tipo 00 vs. bread flour), cold fermentation, hydration, and home-oven baking.'}
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-primary">
                {isIs ? 'Lesa leiðbeiningar' : 'Read guides'} <ChevronRight className="w-4 h-4 ml-0.5" />
              </span>
            </Link>

            <Link
              href="/besta-pizzan-i-reykjavik"
              className="group p-6 rounded-2xl bg-secondary/60 border border-(--color-border-light) hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {isIs ? 'Besta pizzan í Reykjavík' : 'Best Pizza in Reykjavík'}
              </h3>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed flex-1">
                {isIs
                  ? 'Yfirlit yfir bestu pizzustaðina, verðsamanburð og matseðla á höfuðborgarsvæðinu og um allt land.'
                  : 'Curated guide to the best pizzerias, live price comparisons, and menus across Reykjavík and Iceland.'}
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-primary">
                {isIs ? 'Skoða leiðarvísi' : 'Read the guide'} <ChevronRight className="w-4 h-4 ml-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION (targets "pizzadeig" & "pizzadeig uppskrift") ===== */}
      <section className="py-16 bg-(--color-bg-secondary) border-t border-(--color-border-light)">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
        />
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            {isIs ? 'Spurt og svarað um pizzadeig' : 'Frequently Asked Questions about Pizza Dough'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {homeFaqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-background border border-(--color-border-light)"
              >
                <h3 className="font-bold text-foreground mb-2 text-base">{item.q}</h3>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
