'use client';

import { useState } from 'react';
import { Flame, Clock, Droplets, Scale } from 'lucide-react';

type StylePreset = 'napoli' | 'everyday' | 'sameday' | 'roman';

interface PresetConfig {
  id: StylePreset;
  label: string;
  sub: string;
  balls: number;
  ballWeight: number;
  hydration: number;
  saltPct: number;
  dryYeastPct: number;
  tempTip: string;
  timeline: { step: string; duration: string }[];
}

const PRESETS: PresetConfig[] = [
  {
    id: 'everyday',
    label: 'Hverdag 24t',
    sub: '65% · Stekeovn',
    balls: 4,
    ballWeight: 250,
    hydration: 65,
    saltPct: 2.5,
    dryYeastPct: 0.3,
    tempTip: '250–275 °C på pizzastål (5–7 min)',
    timeline: [
      { step: 'Bland og autolyse', duration: '20 min' },
      { step: 'Elt og romtemperatur', duration: '1 time' },
      { step: 'Kaldheving i kjøleskap (4 °C)', duration: '24 timer' },
      { step: 'Ut av kjøleskapet før steking', duration: '2–3 timer' },
    ],
  },
  {
    id: 'napoli',
    label: 'Napolitansk 48t',
    sub: '62% · Pizzaovn',
    balls: 6,
    ballWeight: 270,
    hydration: 62,
    saltPct: 3.0,
    dryYeastPct: 0.08,
    tempTip: '450–480 °C i pizzaovn (60–90 sek)',
    timeline: [
      { step: 'Bland og elt glatt deig', duration: '15 min' },
      { step: 'Heving i romtemperatur', duration: '2 timer' },
      { step: 'Kaldheving som emner (4 °C)', duration: '48 timer' },
      { step: 'Romtemperatur før utbaking', duration: '3–4 timer' },
    ],
  },
  {
    id: 'sameday',
    label: 'Samme dag 3t',
    sub: '64% · Rask',
    balls: 4,
    ballWeight: 250,
    hydration: 64,
    saltPct: 2.3,
    dryYeastPct: 1.0,
    tempTip: '250–275 °C i vanlig stekeovn (7–9 min)',
    timeline: [
      { step: 'Bland med lunkent vann (30 °C)', duration: '10 min' },
      { step: 'Første heving i bolle', duration: '1 time' },
      { step: 'Form emner og etterhev', duration: '1 time' },
      { step: 'Bak ut og stek', duration: '8 min' },
    ],
  },
  {
    id: 'roman',
    label: 'Romersk 80%',
    sub: '80% · Langpanne',
    balls: 2,
    ballWeight: 450,
    hydration: 80,
    saltPct: 2.5,
    dryYeastPct: 0.6,
    tempTip: '250 °C nederste rille (10 + 4 min)',
    timeline: [
      { step: 'Bland og 3× brettinger (coil folds)', duration: '1 time' },
      { step: 'Kaldheving i kjøleskap (4 °C)', duration: '48 timer' },
      { step: 'Form rektangel og hvil', duration: '2 timer' },
      { step: 'Forstek med saus + topp med ost', duration: '14 min' },
    ],
  },
];

export function NorwegianDoughCalculator() {
  const [presetId, setPresetId] = useState<StylePreset>('everyday');
  const [balls, setBalls] = useState(4);
  const [ballWeight, setBallWeight] = useState(250);
  const [hydration, setHydration] = useState(65);

  const activePreset = PRESETS.find(p => p.id === presetId) || PRESETS[0];

  function selectPreset(p: PresetConfig) {
    setPresetId(p.id);
    setBalls(p.balls);
    setBallWeight(p.ballWeight);
    setHydration(p.hydration);
  }

  const saltPct = activePreset.saltPct;
  const totalDough = balls * ballWeight;
  const flour = Math.round(totalDough / (1 + hydration / 100 + saltPct / 100));
  const water = Math.round(flour * (hydration / 100));
  const salt = Math.round(flour * (saltPct / 100) * 10) / 10;
  const dryYeast = Math.max(0.5, Math.round(flour * (activePreset.dryYeastPct / 100) * 10) / 10);
  const freshYeast = Math.round(dryYeast * 3 * 10) / 10;

  return (
    <div className="space-y-6">
      {/* Style preset selector */}
      <div
        role="tablist"
        aria-label="Velg pizzastil"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
      >
        {PRESETS.map(p => {
          const isActive = presetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectPreset(p)}
              className={`text-left p-4 rounded-2xl border transition-colors ${
                isActive
                  ? 'bg-(--color-bg-chalk) text-white border-(--color-bg-chalk) shadow-md'
                  : 'bg-(--color-bg-secondary) text-foreground border-(--color-border-light) hover:border-primary'
              }`}
            >
              <p className="font-display font-bold text-base leading-tight">{p.label}</p>
              <p className={`text-xs mt-1 tabular-nums ${isActive ? 'text-white/75' : 'text-(--color-text-tertiary)'}`}>
                {p.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main workbench: Controls left + Dark Chalk Baker's Scale right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Controls */}
        <div className="lg:col-span-6 bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <label htmlFor="no-balls" className="text-foreground">Antall pizzaer</label>
                <span className="text-lg font-bold text-primary tabular-nums">{balls} stk</span>
              </div>
              <input
                id="no-balls"
                type="range"
                min={1}
                max={12}
                value={balls}
                onChange={e => setBalls(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-xs text-(--color-text-tertiary) mt-1 tabular-nums">
                <span>1</span>
                <span>6</span>
                <span>12</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <label htmlFor="no-weight" className="text-foreground">Vekt per deigemne</label>
                <span className="text-lg font-bold text-primary tabular-nums">{ballWeight} g</span>
              </div>
              <input
                id="no-weight"
                type="range"
                min={200}
                max={500}
                step={10}
                value={ballWeight}
                onChange={e => setBallWeight(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-xs text-(--color-text-tertiary) mt-1 tabular-nums">
                <span>200 g (liten)</span>
                <span>260 g (30 cm)</span>
                <span>500 g (langpanne)</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold mb-2">
                <label htmlFor="no-hydration" className="text-foreground">Hydrering (vannmengde)</label>
                <span className="text-lg font-bold text-primary tabular-nums">{hydration}%</span>
              </div>
              <input
                id="no-hydration"
                type="range"
                min={58}
                max={82}
                value={hydration}
                onChange={e => setHydration(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-xs text-(--color-text-tertiary) mt-1">
                <span>58% (fast)</span>
                <span>65% (allround)</span>
                <span>82% (luftig)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-(--color-border-light) flex items-center gap-2.5 text-sm text-(--color-text-secondary)">
            <Flame className="w-4 h-4 text-primary shrink-0" />
            <span>{activePreset.tempTip}</span>
          </div>
        </div>

        {/* Dark Espresso / Chalk Baker's Scale */}
        <div className="lg:col-span-6 bg-(--color-bg-chalk) text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-(--color-gold-light)" />
                <h3 className="font-display text-2xl font-bold text-white not-italic">
                  Oppskrift i gram
                </h3>
              </div>
              <span className="text-sm font-semibold text-white/75 tabular-nums">
                Totalt {totalDough.toLocaleString('nb-NO')} g
              </span>
            </div>

            <dl className="divide-y divide-white/10 tabular-nums">
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-white/80 text-sm">Tipo 00-hvetemel</dt>
                <dd className="text-2xl font-bold text-white">{flour} g</dd>
              </div>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-white/80 text-sm flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-(--color-gold-light)" />
                  Kaldt vann ({hydration}%)
                </dt>
                <dd className="text-2xl font-bold text-white">{water} ml</dd>
              </div>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-white/80 text-sm">Fint havsalt ({saltPct}%)</dt>
                <dd className="text-xl font-bold text-white">{salt} g</dd>
              </div>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-white/80 text-sm">Tørrgjær (eller fersk)</dt>
                <dd className="text-xl font-bold text-(--color-gold-light)">
                  {dryYeast} g{' '}
                  <span className="text-sm font-normal text-white/65">({freshYeast} g fersk)</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Mini timeline */}
          <div className="mt-6 pt-5 border-t border-white/15">
            <p className="text-xs font-semibold text-white/70 mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-(--color-gold-light)" />
              Tidsplan for {activePreset.label.toLowerCase()}
            </p>
            <ol className="grid grid-cols-2 gap-2.5 text-xs">
              {activePreset.timeline.map((t, idx) => (
                <li key={idx} className="bg-white/6 rounded-xl px-3 py-2 border border-white/10">
                  <span className="text-(--color-gold-light) font-bold tabular-nums">{t.duration}</span>
                  <p className="text-white/85 mt-0.5 leading-snug">{t.step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
