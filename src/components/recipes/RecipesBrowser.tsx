'use client';

import { useState, useEffect } from 'react';
import { PlusCircle } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Recipe } from '@/types/recipe';
import { RecipeGrid } from '@/components/recipes/RecipeGrid';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

const CATEGORIES = [
  { key: '', label_is: 'Allt', label_en: 'All' },
  { key: 'deig', label_is: 'Deig', label_en: 'Dough' },
  { key: 'sosur', label_is: 'Sósur', label_en: 'Sauces' },
  { key: 'ostur', label_is: 'Ostur', label_en: 'Cheese' },
  { key: 'alegg', label_is: 'Álegg', label_en: 'Toppings' },
  { key: 'pizzur', label_is: 'Pizzur', label_en: 'Pizzas' },
];

interface RecipesBrowserProps {
  initialRecipes: Recipe[];
  locale: 'is' | 'en';
}

export function RecipesBrowser({ initialRecipes, locale }: RecipesBrowserProps) {
  const isIs = locale === 'is';
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [selected, setSelected] = useState('');

  // Merge any community-submitted published recipes from Firestore on top of SSR recipes
  useEffect(() => {
    let active = true;
    async function loadCommunityRecipes() {
      try {
        const q = query(collection(db, 'recipes'), where('published', '==', true));
        const snap = await getDocs(q);
        if (!active || snap.empty) return;
        const fromDb = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));
        const bySlug = new Map<string, Recipe>();
        for (const r of initialRecipes) bySlug.set(r.slug || r.id, r);
        for (const r of fromDb) {
          // Skip stale seeded docs from Firestore; only append genuine community recipes
          if (r.is_seeded || r.author_uid === 'pizzadeig') continue;
          const key = r.slug || r.id;
          if (!bySlug.has(key)) bySlug.set(key, r);
        }
        setRecipes(Array.from(bySlug.values()));
      } catch {
        // Offline / Firestore unavailable: keep SSR initialRecipes
      }
    }
    loadCommunityRecipes();
    return () => {
      active = false;
    };
  }, [initialRecipes]);

  const filtered = selected
    ? recipes.filter(r => r.category === selected)
    : recipes;

  return (
    <main className="flex-1 w-full bg-background min-h-screen">
      {/* Header */}
      <section className="pt-12 pb-8 container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-(--color-border-light) pb-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-3">
              {isIs ? 'Uppskriftasafn' : 'Pizza Recipes'}
            </h1>
            <p className="text-base md:text-lg text-(--color-text-secondary) leading-relaxed">
              {isIs
                ? 'Sannreyndar pizzadeigsuppskriftir, sósur, ostar og klassískar pizzur — aðlagaðar bæði að heimilsofni og pizzaofni.'
                : 'Tested pizza dough recipes, sauces, cheeses, and classic pies — adapted for both home ovens and pizza ovens.'}
            </p>
          </div>
          <Link
            href="/uppskriftir/ny"
            className="inline-flex items-center gap-2 self-start md:self-auto px-6 py-3 bg-(--color-brand) text-white font-semibold rounded-xl shadow-sm hover:bg-(--color-brand-light) transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            {isIs ? 'Deila uppskrift' : 'Share a recipe'}
          </Link>
        </div>
      </section>

      {/* Category tabs */}
      <section className="pb-8 container mx-auto px-4">
        <div
          role="tablist"
          aria-label={isIs ? 'Flokkar uppskrifta' : 'Recipe categories'}
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-(--color-bg-secondary) border border-(--color-border-light)"
        >
          {CATEGORIES.map(cat => {
            const isActive = selected === cat.key;
            const count = cat.key
              ? recipes.filter(r => r.category === cat.key).length
              : recipes.length;
            return (
              <button
                key={cat.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(cat.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-(--color-text-secondary) hover:text-foreground'
                }`}
              >
                {isIs ? cat.label_is : cat.label_en}{' '}
                <span className="text-xs text-muted-foreground tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recipe grid — SSR-rendered on first paint */}
      <section className="container mx-auto px-4 pb-24">
        <RecipeGrid recipes={filtered} locale={locale} />
      </section>
    </main>
  );
}
