'use client';

import { useState } from 'react';
import { Flame, Clock, Droplets, Scale } from 'lucide-react';

export type NordicStylePreset = 'napoli' | 'everyday' | 'sameday' | 'roman';

export interface NordicPresetConfig {
  id: NordicStylePreset;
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

export interface NordicCalculatorLabels {
  tablistAria: string;
  pizzasLabel: string;
  ballWeightLabel: string;
  hydrationLabel: string;
  recommendedBakeLabel: string;
  recipeHeading: string;
  totalDoughLabel: string;
  flourLabel: string;
  waterLabel: string;
  saltLabel: string;
  dryYeastLabel: string;
  freshYeastSuffix: string;
  timelineHeading: string;
}

interface NordicDoughCalculatorProps {
  presets: NordicPresetConfig[];
  labels: NordicCalculatorLabels;
}

export function NordicDoughCalculator({ presets, labels }: NordicDoughCalculatorProps) {
  const [presetId, setPresetId] = useState<NordicStylePreset>('everyday');
  const [balls, setBalls] = useState(presets[0].balls);
  const [ballWeight, setBallWeight] = useState(presets[0].ballWeight);
  const [hydration, setHydration] = useState(presets[0].hydration);

  const activePreset = presets.find((p) => p.id === presetId) || presets[0];

  function selectPreset(p: NordicPresetConfig) {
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
        aria-label={labels.tablistAria}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {presets.map((p) => {
          const active = p.id === presetId;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectPreset(p)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                active
                  ? 'border-primary bg-primary text-white shadow-md'
                  : 'border-(--color-border-light) bg-background hover:border-primary/40 text-foreground'
              }`}
            >
              <div className="font-bold text-sm sm:text-base">{p.label}</div>
              <div className={`text-xs mt-0.5 ${active ? 'text-white/85' : 'text-(--color-text-secondary)'}`}>
                {p.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Workbench Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-6 bg-background rounded-3xl border border-(--color-border-light) p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="nordic-balls" className="text-sm font-bold text-foreground">
                {labels.pizzasLabel}
              </label>
              <span className="text-lg font-extrabold text-primary tabular-nums">{balls}</span>
            </div>
            <input
              id="nordic-balls"
              type="range"
              min={1}
              max={12}
              value={balls}
              onChange={(e) => setBalls(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="nordic-weight" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-primary" />
                {labels.ballWeightLabel}
              </label>
              <span className="text-lg font-extrabold text-primary tabular-nums">{ballWeight} g</span>
            </div>
            <input
              id="nordic-weight"
              type="range"
              min={180}
              max={500}
              step={10}
              value={ballWeight}
              onChange={(e) => setBallWeight(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="nordic-hydration" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-primary" />
                {labels.hydrationLabel}
              </label>
              <span className="text-lg font-extrabold text-primary tabular-nums">{hydration}%</span>
            </div>
            <input
              id="nordic-hydration"
              type="range"
              min={55}
              max={85}
              value={hydration}
              onChange={(e) => setHydration(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-secondary/70 border border-(--color-border-light) p-4 flex items-start gap-3">
            <Flame className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-(--color-text-secondary)">
                {labels.recommendedBakeLabel}
              </div>
              <div className="text-sm font-semibold text-foreground mt-0.5">{activePreset.tempTip}</div>
            </div>
          </div>
        </div>

        {/* Right Dark Chalk Output */}
        <div className="lg:col-span-6 bg-(--color-bg-chalk) text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-4">
            <h3 className="font-display text-2xl font-bold text-white">{labels.recipeHeading}</h3>
            <span className="text-xs font-semibold text-amber-300 tabular-nums">
              {labels.totalDoughLabel}: {totalDough} g
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/8 p-4">
              <dt className="text-xs text-white/65">{labels.flourLabel}</dt>
              <dd className="text-2xl font-extrabold tabular-nums text-white mt-1">{flour} g</dd>
            </div>
            <div className="rounded-2xl bg-white/8 p-4">
              <dt className="text-xs text-white/65">
                {labels.waterLabel} ({hydration}%)
              </dt>
              <dd className="text-2xl font-extrabold tabular-nums text-white mt-1">{water} ml</dd>
            </div>
            <div className="rounded-2xl bg-white/8 p-4">
              <dt className="text-xs text-white/65">
                {labels.saltLabel} ({saltPct}%)
              </dt>
              <dd className="text-2xl font-extrabold tabular-nums text-white mt-1">{salt} g</dd>
            </div>
            <div className="rounded-2xl bg-white/8 p-4">
              <dt className="text-xs text-white/65">{labels.dryYeastLabel}</dt>
              <dd className="text-2xl font-extrabold tabular-nums text-amber-300 mt-1">{dryYeast} g</dd>
              <div className="text-[11px] text-white/60 mt-0.5 tabular-nums">
                ({freshYeast} g {labels.freshYeastSuffix})
              </div>
            </div>
          </dl>

          <div className="border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 mb-3">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              {labels.timelineHeading}
            </div>
            <ol className="space-y-2 text-sm">
              {activePreset.timeline.map((t, idx) => (
                <li key={idx} className="flex items-center justify-between gap-4">
                  <span className="text-white/85">
                    <span className="text-amber-300 font-bold mr-2">{idx + 1}.</span>
                    {t.step}
                  </span>
                  <span className="text-xs font-semibold text-white/65 shrink-0 tabular-nums">{t.duration}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
