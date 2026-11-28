'use client';

import { useState } from 'react';

export function NorwegianDoughCalculator() {
  const [balls, setBalls] = useState(4);
  const [ballWeight, setBallWeight] = useState(260);
  const [hydration, setHydration] = useState(65);
  const [ferment, setFerment] = useState<'same-day' | '24h' | '48h'>('24h');

  const saltPct = 2.5;
  const totalDough = balls * ballWeight;
  const flour = Math.round(totalDough / (1 + hydration / 100 + saltPct / 100));
  const water = Math.round(flour * (hydration / 100));
  const salt = Math.round(flour * (saltPct / 100) * 10) / 10;

  const dryYeastPct = ferment === 'same-day' ? 1.0 : ferment === '24h' ? 0.3 : 0.1;
  const dryYeast = Math.max(0.5, Math.round(flour * (dryYeastPct / 100) * 10) / 10);
  const freshYeast = Math.round(dryYeast * 3 * 10) / 10;

  return (
    <div className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm font-medium mb-1.5">
              <label htmlFor="no-balls">Antall pizzaer</label>
              <span className="font-bold tabular-nums">{balls} stk</span>
            </div>
            <input
              id="no-balls"
              type="range"
              min={1}
              max={12}
              value={balls}
              onChange={e => setBalls(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium mb-1.5">
              <label htmlFor="no-weight">Vekt per deigemne</label>
              <span className="font-bold tabular-nums">{ballWeight} g</span>
            </div>
            <input
              id="no-weight"
              type="range"
              min={200}
              max={350}
              step={10}
              value={ballWeight}
              onChange={e => setBallWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium mb-1.5">
              <label htmlFor="no-hydration">Hydrering (vannmengde)</label>
              <span className="font-bold tabular-nums">{hydration}%</span>
            </div>
            <input
              id="no-hydration"
              type="range"
              min={58}
              max={75}
              value={hydration}
              onChange={e => setHydration(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Hevetid</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'same-day' as const, label: 'Samme dag (3t)' },
                { key: '24h' as const, label: '24 timer kjøl' },
                { key: '48h' as const, label: '48 timer kjøl' },
              ].map(opt => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFerment(opt.key)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                    ferment === opt.key
                      ? 'bg-primary text-white border-primary'
                      : 'bg-background text-(--color-text-secondary) border-(--color-border-light) hover:border-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-background border border-(--color-border-light) rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-foreground not-italic mb-4">
              Ingredienser ({totalDough} g deig)
            </h3>
            <dl className="divide-y divide-(--color-border-light) text-sm tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-(--color-text-secondary)">Tipo 00-hvetemel</dt>
                <dd className="font-bold text-foreground">{flour} g</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-(--color-text-secondary)">Kaldt vann ({hydration}%)</dt>
                <dd className="font-bold text-foreground">{water} ml</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-(--color-text-secondary)">Fint havsalt (2,5%)</dt>
                <dd className="font-bold text-foreground">{salt} g</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-(--color-text-secondary)">Tørrgjær (eller fersk gjær)</dt>
                <dd className="font-bold text-foreground">
                  {dryYeast} g <span className="text-(--color-text-tertiary) font-normal">({freshYeast} g fersk)</span>
                </dd>
              </div>
            </dl>
          </div>
          <p className="text-xs text-(--color-text-tertiary) mt-4">
            Ta deigemnene ut av kjøleskapet 2–3 timer før steking slik at de når romtemperatur.
          </p>
        </div>
      </div>
    </div>
  );
}
