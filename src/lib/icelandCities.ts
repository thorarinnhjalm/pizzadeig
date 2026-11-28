export interface IcelandCity {
  slug: string;
  name: string;
  inPhrase_is: string;
  matchers: string[];
}

export const ICELAND_CITIES: IcelandCity[] = [
  { slug: 'reykjavik', name: 'Reykjavík', inPhrase_is: 'í Reykjavík', matchers: ['reykjavík', 'reykjavik'] },
  { slug: 'akureyri', name: 'Akureyri', inPhrase_is: 'á Akureyri', matchers: ['akureyri'] },
  { slug: 'selfoss', name: 'Selfoss', inPhrase_is: 'á Selfossi', matchers: ['selfoss'] },
  { slug: 'hafnarfjordur', name: 'Hafnarfjörður', inPhrase_is: 'í Hafnarfirði', matchers: ['hafnarfjörður', 'hafnarfjordur', 'hafnarfirði'] },
  { slug: 'kopavogur', name: 'Kópavogur', inPhrase_is: 'í Kópavogi', matchers: ['kópavogur', 'kopavogur', 'kópavogi'] },
  { slug: 'gardabaer', name: 'Garðabær', inPhrase_is: 'í Garðabæ', matchers: ['garðabær', 'gardabaer', 'garðabæ'] },
  { slug: 'keflavik', name: 'Keflavík', inPhrase_is: 'í Keflavík', matchers: ['keflavík', 'keflavik', 'reykjanesbær', 'reykjanesbaer'] },
  { slug: 'vestmannaeyjar', name: 'Vestmannaeyjar', inPhrase_is: 'í Vestmannaeyjum', matchers: ['vestmannaeyjar', 'vestmannaeyjum'] },
  { slug: 'isafjordur', name: 'Ísafjörður', inPhrase_is: 'á Ísafirði', matchers: ['ísafjörður', 'isafjordur', 'ísafirði'] },
  { slug: 'egilsstadir', name: 'Egilsstaðir', inPhrase_is: 'á Egilsstöðum', matchers: ['egilsstaðir', 'egilsstadir', 'egilsstöðum'] },
  { slug: 'hofn', name: 'Höfn', inPhrase_is: 'á Höfn', matchers: ['höfn', 'hofn', 'höfn í hornafirði'] },
  { slug: 'husavik', name: 'Húsavík', inPhrase_is: 'á Húsavík', matchers: ['húsavík', 'husavik'] },
];

export function getCityBySlug(slug: string): IcelandCity | undefined {
  return ICELAND_CITIES.find(c => c.slug === slug.toLowerCase());
}

export function matchesCity(restaurantCity: string | undefined, city: IcelandCity): boolean {
  if (!restaurantCity) return false;
  const normalized = restaurantCity.trim().toLowerCase();
  return city.matchers.some(m => normalized === m || normalized.includes(m));
}
