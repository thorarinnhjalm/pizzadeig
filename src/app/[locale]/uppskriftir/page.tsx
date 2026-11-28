import { Metadata } from 'next';
import { mockRecipes } from '@/lib/mockData';
import { localeAlternates } from '@/lib/seo';
import { RecipesBrowser } from '@/components/recipes/RecipesBrowser';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIs = locale === 'is';

  return {
    alternates: localeAlternates(locale, '/uppskriftir'),
    title: isIs
      ? 'Pizzadeig uppskriftir, sósur og pizzur | Pizzadeig.is'
      : 'Pizza Dough Recipes, Sauces & Classic Pizzas | Pizzadeig.is',
    description: isIs
      ? '24 sannreyndar uppskriftir: napólítanskt pizzadeig, 24 klst. kaldhefun, súrdeig, fljótlegt deig, San Marzano sósa og bestu pizzurnar fyrir heimilsofn og pizzaofn.'
      : '24 tested recipes: Neapolitan pizza dough, 24-hour cold ferment, sourdough, same-day dough, San Marzano sauce, and classic pizzas for home and pizza ovens.',
  };
}

export default async function RecipesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const publishedRecipes = mockRecipes.filter(r => r.published);

  return (
    <RecipesBrowser
      initialRecipes={publishedRecipes}
      locale={locale as 'is' | 'en'}
    />
  );
}
