import { notFound } from 'next/navigation';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { Restaurant, MenuItem } from '@/types/restaurant';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { MapPin, Phone, Globe, Clock, Pizza, BadgeCheck, ChevronRight } from 'lucide-react';
import { Map } from '@/components/restaurants/Map';
import { mockRestaurants, mockMenuItems } from '@/lib/mockData';
import { restaurantJsonLd, localeAlternates, safeJsonLd, decodeSlug, SITE_URL } from '@/lib/seo';
import { ICELAND_CITIES, matchesCity } from '@/lib/icelandCities';
import { ReviewList } from '@/components/community/ReviewList';
import { ReviewForm } from '@/components/community/ReviewForm';

export const dynamic = 'force-dynamic';

const MONTHS_IS = ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// '2026-10-22' -> '22. október 2026' / 'October 22, 2026'
function formatMenuDate(iso: string, isIs: boolean) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const day = Number(m[3]);
  const month = Number(m[2]) - 1;
  return isIs ? `${day}. ${MONTHS_IS[month]} ${m[1]}` : `${MONTHS_EN[month]} ${day}, ${m[1]}`;
}

// menu_source_label is stored in Icelandic; these are the English wordings
const SOURCE_LABEL_EN: Record<string, string> = {
  'vef staðarins': "the restaurant's website",
  'pöntunarsíðu staðarins': "the restaurant's order page",
  'matseðli staðarins (PDF)': "the restaurant's menu (PDF)",
};

// Size labels are stored in Icelandic; the English page translates the leading size word and keeps the rest
// ('Lítil', 'Miðstærð 12"', 'Mið.', 'MIÐ (12")', 'STÓR (15")' ...)
const SIZE_WORD_EN: Record<string, string> = { 'lítil': 'Small', 'miðstærð': 'Medium', 'mið': 'Medium', 'mið.': 'Medium', 'stór': 'Large' };
const SIZE_LABEL_RE = /^(lítil|miðstærð|mið\.?|stór)(?=$|[\s(])(.*)$/i;
const sizeLabel = (label: string, isIs: boolean) => {
  if (isIs) return label;
  const m = SIZE_LABEL_RE.exec(label);
  return m ? `${SIZE_WORD_EN[m[1].toLowerCase()]}${m[2]}` : label;
};

// For restaurants that exist in code, the menu and its source info are code-owned (generated from
// seo/matsedlar by scripts/build-menu-data.mjs), so both always come from the code together and the
// source line can never sit above a different (older) Firestore menu. The list of branches of a chain
// is code-owned in the same way (it comes from the same collection round), and so is the remark under the opening hours.
function withMenuSource(restaurant: Restaurant, local: Restaurant | undefined): Restaurant {
  if (!local) return restaurant;
  return {
    ...restaurant,
    menu_source_url: local.menu_source_url,
    menu_source_label: local.menu_source_label,
    menu_verified_at: local.menu_verified_at,
    menu_price_basis: local.menu_price_basis,
    branches: local.branches,
    opening_hours_note_is: local.opening_hours_note_is,
    opening_hours_note_en: local.opening_hours_note_en,
  };
}

async function getRestaurant(slug: string): Promise<Restaurant | null> {
  const local = mockRestaurants.find(r => r.slug === slug);
  try {
    const q = query(collection(db, 'restaurants'), where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) return withMenuSource({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Restaurant, local);
  } catch {
    console.warn('Firebase offline fallback active');
  }
  return local || null;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug: rawSlug } = await params;
  const slug = decodeSlug(rawSlug);
  const restaurant = await getRestaurant(slug);
  if (!restaurant) return {};

  const menuItems = await getMenu(restaurant.id, slug);
  const pizzaItems = menuItems.filter(
    m => typeof m.price === 'number' && m.price > 0 && m.category !== 'Brauð' && m.category !== 'Eftirréttir'
  );
  const minPrice = pizzaItems.length > 0 ? Math.min(...pizzaItems.map(m => m.price)) : null;
  const formattedMin = minPrice ? minPrice.toLocaleString('is-IS') : null;

  const isIs = locale === 'is';
  const namePlace = [restaurant.name, restaurant.city].filter(Boolean).join(' ');
  const menuYear = restaurant.menu_verified_at?.slice(0, 4) || '2026';
  const title = isIs
    ? formattedMin
      ? `${namePlace} — Matseðill & verð ${menuYear} (frá ${formattedMin} kr.) | Pizzadeig.is`
      : `${namePlace} — Matseðill, verð & opnunartímar ${menuYear} | Pizzadeig.is`
    : formattedMin
      ? `${namePlace} — Menu & Prices ${menuYear} (from ${formattedMin} ISK) | Pizzadeig.is`
      : `${namePlace} — Menu, Prices & Opening Hours ${menuYear} | Pizzadeig.is`;
  const description = formattedMin
    ? isIs
      ? `${restaurant.name}, ${restaurant.address}, ${restaurant.city}. Uppfærður matseðill með ${pizzaItems.length} pizzum frá ${formattedMin} kr. — opnunartímar og staðsetning.`
      : `${restaurant.name}, ${restaurant.address}, ${restaurant.city}. Updated menu with ${pizzaItems.length} pizzas from ${formattedMin} ISK — opening hours and map.`
    : (isIs ? restaurant.description_is : restaurant.description_en)
      || (isIs
        ? `${restaurant.name}, ${restaurant.address}, ${restaurant.city}. Matseðill, verð og opnunartímar.`
        : `${restaurant.name}, ${restaurant.address}, ${restaurant.city}. Menu, prices and opening hours.`);

  return {
    title,
    description,
    alternates: localeAlternates(locale, `/stadir/${encodeURIComponent(slug)}`),
    openGraph: {
      title,
      description,
      images: restaurant.image_urls?.[0] ? [restaurant.image_urls[0]] : [],
      siteName: 'Pizzadeig.is',
      locale: isIs ? 'is_IS' : 'en_US',
      type: 'website',
    },
  };
}

async function getMenu(restaurantId: string, slug: string): Promise<MenuItem[]> {
  const local = mockRestaurants.find(r => r.slug === slug);
  if (local) {
    return mockMenuItems
      .filter(m => m.restaurant_id === local.id)
      .sort((a, b) => a.sort_order - b.sort_order);
  }
  // Restaurants added only in Firestore keep their Firestore menu
  try {
    const q = query(
      collection(db, 'menu_items'),
      where('restaurant_id', '==', restaurantId),
      orderBy('sort_order', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MenuItem));
  } catch (err) {
    console.error(`Menu query failed for ${restaurantId}:`, err);
  }
  return [];
}

export default async function RestaurantDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug: rawSlug } = await params;
  const isIslandic = locale === 'is';
  
  const slug = decodeSlug(rawSlug);
  const restaurant = await getRestaurant(slug);
  if (!restaurant) notFound();

  const menuItems = await getMenu(restaurant.id, slug);
  const pizzaItems = menuItems.filter(
    m => typeof m.price === 'number' && m.price > 0 && m.category !== 'Brauð' && m.category !== 'Eftirréttir'
  );
  const minPrice = pizzaItems.length > 0 ? Math.min(...pizzaItems.map(m => m.price)) : null;
  const maxPrice = pizzaItems.length > 0 ? Math.max(...pizzaItems.map(m => m.price)) : null;
  const matchedCity = ICELAND_CITIES.find(c => matchesCity(restaurant.city, c));

  const jsonLd = restaurantJsonLd(restaurant, locale, menuItems);

  const breadcrumbItems = [
    { name: isIslandic ? 'Heim' : 'Home', url: `${SITE_URL}/${locale}` },
    { name: isIslandic ? 'Pizzustaðir' : 'Pizza Restaurants', url: `${SITE_URL}/${locale}/stadir` },
    ...(matchedCity
      ? [{ name: matchedCity.name, url: `${SITE_URL}/${locale}/stadir/svaedi/${matchedCity.slug}` }]
      : []),
    { name: restaurant.name, url: `${SITE_URL}/${locale}/stadir/${encodeURIComponent(slug)}` },
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  const placeFaqs: { q: string; a: string }[] = [];
  if (minPrice && maxPrice) {
    const fMin = minPrice.toLocaleString('is-IS');
    const fMax = maxPrice.toLocaleString('is-IS');
    placeFaqs.push({
      q: isIslandic
        ? `Hvað kostar pizza hjá ${restaurant.name}?`
        : `What does a pizza cost at ${restaurant.name}?`,
      a: isIslandic
        ? `Pizzur á matseðli ${restaurant.name} kosta frá ${fMin} kr. og upp í ${fMax} kr. (${pizzaItems.length} pizzur skráðar).`
        : `Pizzas on the ${restaurant.name} menu start at ${fMin} ISK and go up to ${fMax} ISK (${pizzaItems.length} pizzas listed).`,
    });
  }
  if (restaurant.address) {
    placeFaqs.push({
      q: isIslandic
        ? `Hvar er ${restaurant.name} staðsett?`
        : `Where is ${restaurant.name} located?`,
      a: isIslandic
        ? `${restaurant.name} er staðsett á ${restaurant.address}, ${[restaurant.postal_code, restaurant.city].filter(Boolean).join(' ')}.`
        : `${restaurant.name} is located at ${restaurant.address}, ${[restaurant.postal_code, restaurant.city].filter(Boolean).join(' ')}.`,
    });
  }

  const faqJsonLd = placeFaqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: placeFaqs.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  return (
    <main className="flex-1 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
        />
      )}
      {/* Cover Image */}
      <div className="relative w-full h-[50vh] min-h-[400px]">
        <Image 
          src={restaurant.image_urls?.[0] || 'https://images.unsplash.com/photo-1542834369-f81dc3ed3fd7'} 
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12 z-10">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                    {'$'.repeat(restaurant.price_level || 2)}
                  </span>
                  {restaurant.is_verified && (
                    <span className="flex items-center text-(--color-green) bg-white px-2 py-1 rounded-full text-xs font-bold shadow-md">
                      <BadgeCheck className="w-4 h-4 mr-1" /> {isIslandic ? 'Vottaður' : 'Verified'}
                    </span>
                  )}
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-md">
                  {restaurant.name}
                </h1>
                <p className="text-xl text-gray-200 max-w-2xl drop-shadow-sm font-medium">
                  {isIslandic ? restaurant.description_is : restaurant.description_en}
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex flex-col gap-3">
                 <div className="flex items-center text-white gap-2">
                   <Pizza className="w-7 h-7 text-primary fill-primary" />
                   <span className="text-3xl font-bold">{restaurant.rating_avg?.toFixed(1) || 'N/A'}</span>
                   <span className="text-xs text-gray-400 ml-1">Pizzadeig.is<br/>{restaurant.rating_count} umsagnir</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Breadcrumb bar */}
      <div className="border-b border-(--color-border-light) bg-secondary/40">
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-1.5 text-xs text-(--color-text-secondary)">
          <Link href="/" className="hover:text-primary transition-colors">
            {isIslandic ? 'Heim' : 'Home'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <Link href="/stadir" className="hover:text-primary transition-colors">
            {isIslandic ? 'Pizzustaðir' : 'Pizza Restaurants'}
          </Link>
          {matchedCity && (
            <>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <Link href={`/stadir/svaedi/${matchedCity.slug}`} className="hover:text-primary transition-colors">
                {matchedCity.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-foreground font-medium">{restaurant.name}</span>
        </nav>
      </div>

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-16">
           <section>
              <h2 className="text-3xl font-bold text-foreground mb-8 border-b pb-4">
                 {isIslandic ? 'Matseðill' : 'Menu'}
              </h2>
              {menuItems.length > 0 ? (
                <div className="text-sm text-(--color-text-tertiary) mb-8 -mt-4 space-y-1">
                  {restaurant.menu_price_basis === 'owner_supplied' && restaurant.menu_verified_at ? (
                    <p>
                      {isIslandic ? 'Matseðill skráður af Pizzadeig.is ' : 'Menu recorded by Pizzadeig.is on '}
                      {formatMenuDate(restaurant.menu_verified_at, isIslandic)}
                    </p>
                  ) : restaurant.menu_source_label && restaurant.menu_verified_at ? (
                    <p>
                      {isIslandic ? 'Matseðill sóttur af ' : 'Menu taken from '}
                      {restaurant.menu_source_url ? (
                        <a
                          href={restaurant.menu_source_url}
                          target="_blank"
                          rel="nofollow noopener"
                          className="underline underline-offset-2 hover:text-primary"
                        >
                          {isIslandic ? restaurant.menu_source_label : (SOURCE_LABEL_EN[restaurant.menu_source_label] || restaurant.menu_source_label)}
                        </a>
                      ) : (
                        isIslandic ? restaurant.menu_source_label : (SOURCE_LABEL_EN[restaurant.menu_source_label] || restaurant.menu_source_label)
                      )}
                      {isIslandic ? ' ' : ' on '}
                      {formatMenuDate(restaurant.menu_verified_at, isIslandic)}
                      {restaurant.menu_price_basis === 'delivery_platform' && (
                        isIslandic ? ' · verð af pöntunarsíðu, geta verið hærri en á staðnum' : ' · delivery-platform prices, may be higher than in-house'
                      )}
                      {restaurant.menu_price_basis === 'mixed' && (
                        isIslandic ? ' · hluti verðanna er af pöntunarsíðu og getur verið hærri en á staðnum' : ' · some prices are from a delivery platform and may be higher than in-house'
                      )}
                    </p>
                  ) : null}
                  <p className="italic">
                    {isIslandic ? '*Birt með fyrirvara um verð' : '*Prices subject to change'}
                  </p>
                </div>
              ) : null}
              {menuItems.length > 0 ? (
                <div className="space-y-6">
                  {menuItems.map(item => (
                    <div key={item.id} className="border-b border-(--color-border-light) pb-6 group">
                       <div className="flex justify-between items-start">
                         <div>
                           <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {isIslandic ? item.name_is : (item.name_en || item.name_is)}
                           </h3>
                           {(isIslandic ? (item.description_is || item.description_en) : (item.description_en || item.description_is)) && (
                             <p className="text-(--color-text-secondary) mt-2">
                                {isIslandic ? (item.description_is || item.description_en) : (item.description_en || item.description_is)}
                             </p>
                           )}
                         </div>
                         <div className="text-xl font-bold text-foreground ml-4 shrink-0 text-right">
                           {item.price_large ? (
                             <div className="flex flex-col items-end gap-0.5">
                               <span className="text-base">
                                 {sizeLabel(item.size_small_label || '12"', isIslandic)} {item.price.toLocaleString('is-IS')} kr.
                               </span>
                               <span className="text-base">
                                 {sizeLabel(item.size_large_label || '16"', isIslandic)} {item.price_large.toLocaleString('is-IS')} kr.
                               </span>
                             </div>
                           ) : (
                             <>
                               {item.size_small_label && ![item.name_is, item.name_en].some((n) => n?.includes(item.size_small_label as string)) && (
                                 <span className="text-base font-normal text-(--color-text-secondary) mr-1">{sizeLabel(item.size_small_label, isIslandic)}</span>
                               )}
                               {item.price.toLocaleString('is-IS')} kr.
                             </>
                           )}
                         </div>
                       </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-(--color-text-secondary) italic">
                  {restaurant.menu_price_basis === 'none'
                    ? (isIslandic
                        ? `Matseðill er ekki aðgengilegur á netinu${restaurant.menu_verified_at ? ` (athugað ${formatMenuDate(restaurant.menu_verified_at, true)})` : ''}.`
                        : `The menu is not available online${restaurant.menu_verified_at ? ` (checked ${formatMenuDate(restaurant.menu_verified_at, false)})` : ''}.`)
                    : (isIslandic ? 'Enginn matseðill skráður' : 'No menu listed')}
                </p>
              )}
           </section>
           
           {restaurant.branches && restaurant.branches.length > 0 && (
             <section>
               <h2 className="text-3xl font-bold text-foreground mb-8 border-b pb-4">
                 {isIslandic ? 'Útibú' : 'Locations'}
               </h2>
               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {restaurant.branches.map(branch => (
                   <li key={branch.name} className="bg-card p-5 rounded-2xl border border-border shadow-sm">
                     <h3 className="font-bold text-foreground mb-2">{branch.name}</h3>
                     <ul className="space-y-1.5 text-sm text-muted-foreground">
                       <li className="flex items-start">
                         <MapPin className="w-4 h-4 text-primary mr-2 shrink-0 mt-0.5" />
                         <span>{branch.address}, {[branch.postal_code, branch.city].filter(Boolean).join(' ')}</span>
                       </li>
                       {branch.phone && (
                         <li className="flex items-start">
                           <Phone className="w-4 h-4 text-primary mr-2 shrink-0 mt-0.5" />
                           <span>{branch.phone}</span>
                         </li>
                       )}
                       {(isIslandic ? branch.opening_hours_note : (branch.opening_hours_note_en || branch.opening_hours_note)) && (
                         <li className="flex items-start">
                           <Clock className="w-4 h-4 text-primary mr-2 shrink-0 mt-0.5" />
                           <span>{isIslandic ? branch.opening_hours_note : (branch.opening_hours_note_en || branch.opening_hours_note)}</span>
                         </li>
                       )}
                     </ul>
                   </li>
                 ))}
               </ul>
             </section>
           )}

           {placeFaqs.length > 0 && (
             <section>
               <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-4">
                 {isIslandic ? `Spurt og svarað um ${restaurant.name}` : `FAQ about ${restaurant.name}`}
               </h2>
               <div className="space-y-4">
                 {placeFaqs.map(item => (
                   <div key={item.q} className="p-5 rounded-2xl bg-secondary/50 border border-(--color-border-light)">
                     <h3 className="font-bold text-foreground mb-1.5">{item.q}</h3>
                     <p className="text-sm text-(--color-text-secondary) leading-relaxed">{item.a}</p>
                   </div>
                 ))}
               </div>
               <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                 <Link href="/pizzuverd" className="text-primary hover:underline">
                   {isIslandic ? 'Berðu saman pizzuverð á Íslandi →' : 'Compare pizza prices across Iceland →'}
                 </Link>
                 {matchedCity && (
                   <Link href={`/stadir/svaedi/${matchedCity.slug}`} className="text-primary hover:underline">
                     {isIslandic ? `Fleiri pizzustaðir ${matchedCity.inPhrase_is} →` : `More pizza places in ${matchedCity.name} →`}
                   </Link>
                 )}
               </div>
             </section>
           )}

           <section>
              <h2 className="text-3xl font-bold text-foreground mb-8 border-b pb-4">
                 {isIslandic ? 'Umsagnir' : 'Reviews'}
              </h2>
              <ReviewForm targetId={restaurant.id} targetType="restaurant" locale={locale as 'is' | 'en'} />
              <div className="mt-12">
                <ReviewList targetId={restaurant.id} targetType="restaurant" locale={locale as 'is' | 'en'} />
              </div>
           </section>
        </div>
        
        <div className="space-y-8">
           <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
             <h3 className="text-xl font-bold mb-6 text-foreground">{isIslandic ? 'Upplýsingar' : 'Information'}</h3>
             <ul className="space-y-4 text-muted-foreground">
               <li className="flex items-start">
                 <MapPin className="w-5 h-5 text-primary mr-3 shrink-0 mt-0.5" />
                 <span>{restaurant.address}, {restaurant.postal_code} {restaurant.city}</span>
               </li>
               {restaurant.phone && (
                 <li className="flex items-center">
                   <Phone className="w-5 h-5 text-primary mr-3 shrink-0" />
                   <span>{restaurant.phone}</span>
                 </li>
               )}
               {restaurant.website && (
                 <li className="flex items-center">
                   <Globe className="w-5 h-5 text-primary mr-3 shrink-0" />
                   <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{isIslandic ? 'Vefsíða' : 'Website'}</a>
                 </li>
               )}
               <li className="flex items-start">
                 <Clock className="w-5 h-5 text-primary mr-3 shrink-0 mt-0.5" />
                 <div>
                    {(!restaurant.opening_hours || Object.keys(restaurant.opening_hours).length === 0) && (
                      <span className="text-muted-foreground">
                        {isIslandic ? 'Opnunartímar óstaðfestir' : 'Opening hours unconfirmed'}
                      </span>
                    )}
                    {restaurant.opening_hours && Object.entries(restaurant.opening_hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between w-48 mb-1">
                        <span className="capitalize text-muted-foreground">{day}:</span>
                        <span className="font-medium">{hours as string}</span>
                      </div>
                    ))}
                    {(isIslandic ? restaurant.opening_hours_note_is : (restaurant.opening_hours_note_en || restaurant.opening_hours_note_is)) && (
                      <p className="text-xs italic text-muted-foreground mt-2 max-w-64">
                        {isIslandic ? restaurant.opening_hours_note_is : (restaurant.opening_hours_note_en || restaurant.opening_hours_note_is)}
                      </p>
                    )}
                 </div>
               </li>
             </ul>
           </div>

           <div className="rounded-2xl overflow-hidden shadow-md h-64 border border-(--color-border)">
             <Map restaurants={[restaurant]} focusedRestaurantId={restaurant.id} />
           </div>
        </div>
      </div>
    </main>
  );
}
