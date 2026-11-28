'use client';

import { useState } from 'react';
import { Link } from '@/i18n/routing';
import { Users, Pizza, UtensilsCrossed, ShoppingBag, Calculator, ArrowRight } from 'lucide-react';

interface PartyCalculatorProps {
  locale: 'is' | 'en';
  medianPizzaPriceIsk: number;
}

type Appetite = 'light' | 'normal' | 'hungry';
type PizzaSize = '12' | '14' | '16';
type PartyMode = 'homemade' | 'order';

const SIZE_CONFIG: Record<
  PizzaSize,
  { slices: number; doughGrams: number; cheeseGrams: number; sauceGrams: number; labelIs: string; labelEn: string }
> = {
  '12': {
    slices: 6,
    doughGrams: 250,
    cheeseGrams: 95,
    sauceGrams: 80,
    labelIs: '12" (30 cm · 6 sneiðar)',
    labelEn: '12" (30 cm · 6 slices)',
  },
  '14': {
    slices: 8,
    doughGrams: 310,
    cheeseGrams: 125,
    sauceGrams: 105,
    labelIs: '14" (35 cm · 8 sneiðar)',
    labelEn: '14" (35 cm · 8 slices)',
  },
  '16': {
    slices: 10,
    doughGrams: 400,
    cheeseGrams: 165,
    sauceGrams: 135,
    labelIs: '16" (40 cm · 10 sneiðar)',
    labelEn: '16" (40 cm · 10 slices)',
  },
};

// Slices per person normalized to standard 14" (8-slice) equivalent, then scaled by actual pizza area/slice size
const SLICES_PER_PERSON: Record<Appetite, { adult: number; kid: number }> = {
  light: { adult: 2.5, kid: 1.5 },
  normal: { adult: 3.25, kid: 2.0 },
  hungry: { adult: 4.25, kid: 2.5 },
};

// Relative food volume compared to a 14" pizza
const SIZE_AREA_FACTOR: Record<PizzaSize, number> = {
  '12': (12 * 12) / (14 * 14), // ~0.735
  '14': 1,
  '16': (16 * 16) / (14 * 14), // ~1.306
};

export function PartyCalculator({ locale, medianPizzaPriceIsk }: PartyCalculatorProps) {
  const isIs = locale === 'is';
  const [adults, setAdults] = useState(6);
  const [kids, setKids] = useState(2);
  const [appetite, setAppetite] = useState<Appetite>('normal');
  const [size, setSize] = useState<PizzaSize>('12');
  const [mode, setMode] = useState<PartyMode>('homemade');

  const cfg = SIZE_CONFIG[size];
  const demand14Slices =
    adults * SLICES_PER_PERSON[appetite].adult + kids * SLICES_PER_PERSON[appetite].kid;
  const pizzasExact = demand14Slices / (8 * SIZE_AREA_FACTOR[size]);
  const pizzasNeeded = Math.max(1, Math.ceil(pizzasExact));
  const totalSlices = pizzasNeeded * cfg.slices;
  const totalGuests = adults + kids;

  // Homemade ingredients (65% hydration, 2.8% salt -> flour factor = 1 / 1.678)
  const totalDoughG = pizzasNeeded * cfg.doughGrams;
  const flourG = Math.round(totalDoughG / 1.678);
  const waterMl = Math.round(flourG * 0.65);
  const mozzarellaG = pizzasNeeded * cfg.cheeseGrams;
  const sauceG = pizzasNeeded * cfg.sauceGrams;

  // Ordering out cost estimate (scale median 12"/mid price modestly for 14"/16")
  const sizePriceMultiplier = size === '12' ? 1 : size === '14' ? 1.15 : 1.3;
  const estPerPizza = Math.round((medianPizzaPriceIsk * sizePriceMultiplier) / 50) * 50;
  const estTotalIsk = estPerPizza * pizzasNeeded;
  const estPerGuestIsk = totalGuests > 0 ? Math.round(estTotalIsk / totalGuests / 50) * 50 : estTotalIsk;

  // Suggested flavor split
  const classicCount = Math.max(1, Math.round(pizzasNeeded * 0.4));
  const meatCount = Math.max(0, Math.round(pizzasNeeded * 0.4));
  const veggieCount = Math.max(0, pizzasNeeded - classicCount - meatCount);

  const fmtIsk = (n: number) =>
    isIs ? `${n.toLocaleString('is-IS')} kr.` : `${n.toLocaleString('en-US')} ISK`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Controls */}
      <div className="lg:col-span-7 bg-background rounded-3xl border border-(--color-border-light) p-6 sm:p-8 shadow-sm space-y-7">
        {/* Mode Switch */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-secondary">
          <button
            type="button"
            onClick={() => setMode('homemade')}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
              mode === 'homemade'
                ? 'bg-primary text-white shadow-sm'
                : 'text-(--color-text-secondary) hover:text-foreground'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            {isIs ? 'Heimabakað' : 'Homemade'}
          </button>
          <button
            type="button"
            onClick={() => setMode('order')}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
              mode === 'order'
                ? 'bg-primary text-white shadow-sm'
                : 'text-(--color-text-secondary) hover:text-foreground'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            {isIs ? 'Panta úti' : 'Ordering out'}
          </button>
        </div>

        {/* Adults Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="party-adults" className="text-sm font-bold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              {isIs ? 'Fullorðnir' : 'Adults'}
            </label>
            <span className="text-lg font-extrabold text-primary tabular-nums">{adults}</span>
          </div>
          <input
            id="party-adults"
            type="range"
            min={0}
            max={60}
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0</span>
            <span>30</span>
            <span>60</span>
          </div>
        </div>

        {/* Kids Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="party-kids" className="text-sm font-bold text-foreground">
              {isIs ? 'Börn (yngri en 12 ára)' : 'Kids (under 12)'}
            </label>
            <span className="text-lg font-extrabold text-primary tabular-nums">{kids}</span>
          </div>
          <input
            id="party-kids"
            type="range"
            min={0}
            max={40}
            value={kids}
            onChange={(e) => setKids(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0</span>
            <span>20</span>
            <span>40</span>
          </div>
        </div>

        {/* Appetite */}
        <div>
          <span className="block text-sm font-bold text-foreground mb-2.5">
            {isIs ? 'Matarlyst hópsins' : 'Group appetite'}
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                { id: 'light', is: 'Létt', en: 'Light', subIs: 'Með meðlæti', subEn: 'With sides' },
                { id: 'normal', is: 'Venjuleg', en: 'Average', subIs: 'Algengast', subEn: 'Most common' },
                { id: 'hungry', is: 'Mjög svöng', en: 'Very hungry', subIs: 'Eftir íþróttir/partí', subEn: 'Big eaters' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAppetite(opt.id)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  appetite === opt.id
                    ? 'border-primary bg-primary/8 text-foreground shadow-xs'
                    : 'border-(--color-border-light) bg-secondary/40 text-(--color-text-secondary) hover:border-primary/30'
                }`}
              >
                <div className="text-sm font-bold">{isIs ? opt.is : opt.en}</div>
                <div className="text-[11px] opacity-75 mt-0.5">{isIs ? opt.subIs : opt.subEn}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Pizza Size */}
        <div>
          <span className="block text-sm font-bold text-foreground mb-2.5">
            {isIs ? 'Stærð pizzu' : 'Pizza size'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(['12', '14', '16'] as PizzaSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSize(sz)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  size === sz
                    ? 'border-primary bg-primary/8 text-foreground shadow-xs'
                    : 'border-(--color-border-light) bg-secondary/40 text-(--color-text-secondary) hover:border-primary/30'
                }`}
              >
                <div className="text-sm font-bold">{sz}&quot;</div>
                <div className="text-[11px] opacity-80 mt-0.5">
                  {isIs ? SIZE_CONFIG[sz].labelIs.replace(`${sz}" `, '') : SIZE_CONFIG[sz].labelEn.replace(`${sz}" `, '')}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Dark Chalk Output Card */}
      <div className="lg:col-span-5 bg-(--color-bg-chalk) text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-start justify-between border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300/90 mb-1">
              {isIs ? 'Þú þarft' : 'You need'}
            </p>
            <div className="flex items-baseline gap-2.5">
              <span className="text-5xl sm:text-6xl font-extrabold tabular-nums text-white">
                {pizzasNeeded}
              </span>
              <span className="text-xl font-bold text-white/85">
                {isIs ? (pizzasNeeded === 1 ? 'pizzu' : 'pizzur') : pizzasNeeded === 1 ? 'pizza' : 'pizzas'}
              </span>
            </div>
            <p className="text-xs text-white/70 mt-2">
              {isIs
                ? `Samtals ${totalSlices} sneiðar fyrir ${totalGuests} ${totalGuests === 1 ? 'gest' : 'gesti'} (${size}" pizzur)`
                : `Total ${totalSlices} slices for ${totalGuests} ${totalGuests === 1 ? 'guest' : 'guests'} (${size}" pizzas)`}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary/25 text-amber-300 flex items-center justify-center shrink-0">
            <Pizza className="w-6 h-6" />
          </div>
        </div>

        {/* Mode-specific breakdown */}
        {mode === 'homemade' ? (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70">
              {isIs ? 'Áætluð innkaup fyrir heimabakstur' : 'Estimated homemade shopping list'}
            </h3>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white/8 p-3">
                <dt className="text-white/65 text-xs">{isIs ? 'Deigkúlur' : 'Dough balls'}</dt>
                <dd className="font-bold tabular-nums text-base mt-0.5">
                  {pizzasNeeded} × {cfg.doughGrams} g
                </dd>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <dt className="text-white/65 text-xs">{isIs ? 'Hveiti (65% vökvi)' : 'Flour (65% hydration)'}</dt>
                <dd className="font-bold tabular-nums text-base mt-0.5">
                  {flourG.toLocaleString('is-IS')} g
                </dd>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <dt className="text-white/65 text-xs">{isIs ? 'Vatn' : 'Water'}</dt>
                <dd className="font-bold tabular-nums text-base mt-0.5">
                  {waterMl.toLocaleString('is-IS')} ml
                </dd>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <dt className="text-white/65 text-xs">{isIs ? 'Mozzarella ostur' : 'Mozzarella cheese'}</dt>
                <dd className="font-bold tabular-nums text-base mt-0.5">
                  {mozzarellaG.toLocaleString('is-IS')} g
                </dd>
              </div>
            </dl>
            <p className="text-xs text-white/65">
              {isIs
                ? `Tómatsósa: u.þ.b. ${sauceG.toLocaleString('is-IS')} g (${Math.ceil(sauceG / 400)} dósir af heilum San Marzano tómötum).`
                : `Tomato sauce: approx. ${sauceG.toLocaleString('en-US')} g (${Math.ceil(sauceG / 400)} cans of whole San Marzano tomatoes).`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70">
              {isIs ? 'Áætlaður kostnaður miðað við íslenskt miðgildisverð' : 'Estimated cost based on Icelandic median menu price'}
            </h3>
            <div className="rounded-2xl bg-white/8 p-4 flex items-baseline justify-between">
              <span className="text-sm text-white/75">{isIs ? 'Samtals áætlað' : 'Estimated total'}</span>
              <span className="text-2xl font-extrabold tabular-nums text-amber-300">
                {fmtIsk(estTotalIsk)}
              </span>
            </div>
            <p className="text-xs text-white/70">
              {isIs
                ? `U.þ.b. ${fmtIsk(estPerGuestIsk)} á gest (miðað við ~${fmtIsk(estPerPizza)} á pizzu af stærð ${size}").`
                : `Approx. ${fmtIsk(estPerGuestIsk)} per guest (based on ~${fmtIsk(estPerPizza)} per ${size}" pizza).`}
            </p>
          </div>
        )}

        {/* Suggested Topping Split */}
        <div className="border-t border-white/15 pt-5 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/70">
            {isIs ? 'Tillaga að áleggsskiptingu' : 'Suggested topping mix'}
          </h3>
          <ul className="text-sm space-y-1 text-white/85">
            <li>
              • <strong>{classicCount}</strong> {isIs ? 'Margherita / osta-pizza' : 'Margherita / cheese'}
            </li>
            {meatCount > 0 && (
              <li>
                • <strong>{meatCount}</strong> {isIs ? 'Pepperoni / kjötálegg' : 'Pepperoni / meat'}
              </li>
            )}
            {veggieCount > 0 && (
              <li>
                • <strong>{veggieCount}</strong> {isIs ? 'Grænmetis- eða sérpizza' : 'Veggie or specialty'}
              </li>
            )}
          </ul>
        </div>

        {/* Action CTA */}
        <div className="pt-2">
          {mode === 'homemade' ? (
            <Link
              href="/deigreiknivel"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-sm transition-colors"
            >
              <Calculator className="w-4 h-4" />
              {isIs ? 'Reikna nákvæma deiguppskrift' : 'Calculate exact dough recipe'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href="/pizzuverd"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-sm transition-colors"
            >
              {isIs ? 'Skoða pizzuverð á Íslandi' : 'Compare pizza prices in Iceland'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
