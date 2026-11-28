export interface GuideSection {
  heading_is: string;
  heading_en: string;
  body_is: string;
  body_en: string;
}

export interface GuideFaq {
  q_is: string;
  a_is: string;
  q_en: string;
  a_en: string;
}

export interface DoughGuide {
  slug: string;
  title_is: string;
  title_en: string;
  seo_title_is: string;
  seo_title_en: string;
  description_is: string;
  description_en: string;
  answerFirst_is: string;
  answerFirst_en: string;
  readTime_is: string;
  readTime_en: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedRecipeSlugs: string[];
}

export const DOUGH_GUIDES: DoughGuide[] = [
  {
    slug: 'frysta-pizzadeig',
    title_is: 'Má frysta pizzadeig? Hvernig á að frysta og þíða rétt',
    title_en: 'Can You Freeze Pizza Dough? How to Freeze & Thaw Properly',
    seo_title_is: 'Má frysta pizzadeig? Leiðbeiningar um frystingu og þíðingu | Pizzadeig.is',
    seo_title_en: 'Can You Freeze Pizza Dough? Step-by-Step Freezing & Thawing Guide | Pizzadeig.is',
    description_is: 'Já, pizzadeig frystist mjög vel í allt að 3 mánuði. Svona frystir þú deigkúlur og þíðir þær rétt án þess að drepa gerið.',
    description_en: 'Yes, pizza dough freezes cleanly for up to 3 months. Learn exactly when to freeze dough balls and how to thaw them without losing oven spring.',
    answerFirst_is:
      'Já — pizzadeig má frysta í allt að 3 mánuði við -18 °C án þess að það tapi gæðum. Besta aðferðin er að láta deigið klára fyrstu hefun, móta einstakar 250–275 g kúlur, pensla þær létt með ólífuolíu og frysta í loftþéttum poka. Þegar á að baka skal þíða kúlurnar rólega í ísskáp í 12–24 klst. og taka þær síðan á eldhúsbekkinn 2–3 klst. fyrir bakstur.',
    answerFirst_en:
      'Yes — homemade pizza dough freezes cleanly for up to 3 months at -18°C. Let the dough complete bulk fermentation, portion into 250-275g balls, coat lightly with olive oil, and freeze in airtight bags. Thaw slowly in the fridge for 12-24 hours, then rest at room temperature 2-3 hours before baking.',
    readTime_is: '3 mín. lestur',
    readTime_en: '3 min read',
    sections: [
      {
        heading_is: 'Hvenær á að frysta pizzadeigið?',
        heading_en: 'When is the best time to freeze pizza dough?',
        body_is:
          'Frystið deigið eftir fyrstu hefun (eða eftir 24 klst. kaldhefun) þegar búið er að skipta því í einstakar kúlur. Ef þú frystir deigið of snemma (óhefað) getur gerið verið lengi í gang eftir þíðingu, en ef það er ofhefað fellur það saman í frystinum.',
        body_en:
          'Freeze right after bulk fermentation (or after 24h cold ferment) once shaped into individual dough balls. Freezing unfermented dough slows yeast recovery, while over-proofed dough collapses in the freezer.',
      },
      {
        heading_is: 'Skref-fyrir-skref frysting',
        heading_en: 'Step-by-step freezing',
        body_is:
          '1) Penslið hverja deigkúlu með ½ tsk. af ólífuolíu svo hún festist ekki. 2) Setjið hverja kúlu í sér rennilásapoka (kreistið allt loft út) eða lítið loftþétt plastbox. 3) Merkið með dagsetningu og frystið flatt. Geymist best í 1–3 mánuði.',
        body_en:
          '1) Coat each ball with ½ tsp olive oil so it releases cleanly. 2) Seal each ball in its own zip-top bag (press all air out) or small airtight container. 3) Label with the date and freeze flat for up to 3 months.',
      },
      {
        heading_is: 'Hvernig á að þíða frosið pizzadeig?',
        heading_en: 'How to thaw frozen pizza dough',
        body_is:
          'Besta leiðin (og öruggasta): færið frosnu kúluna í ísskápinn kvöldið áður (12–24 klst.) í olíuborinni skál með loki. Takið hana síðan út á borð 2–3 klst. fyrir bakstur. Ef þú ert í flýti má þíða við stofuhita í 4–5 klst. undir klút, en forðist örbylgjuofn — hann drepur gerið og eldar yfirborðið.',
        body_en:
          'Best method: move the frozen ball to an oiled covered bowl in the fridge overnight (12-24 hours), then temper on the counter 2-3 hours before stretching. In a hurry, thaw at room temperature for 4-5 hours covered — never microwave, which kills yeast and cooks the edges.',
      },
    ],
    faqs: [
      {
        q_is: 'Deyr gerið þegar pizzadeig er fryst?',
        a_is: 'Nei, meirihluti gersins fer bara í dvala við -18 °C og vaknar aftur við þíðingu. Eftir 3 mánuði dregur þó smám saman úr lyftikraftinum.',
        q_en: 'Does freezing kill the yeast in pizza dough?',
        a_en: 'No — most yeast simply goes dormant at -18°C and reactivates as it thaws, though leavening power slowly fades after 3 months.',
      },
      {
        q_is: 'Má frysta súrdeigspizzadeig?',
        a_is: 'Já, súrdeig má frysta á sama hátt, en gefið því auka 1–2 klst. við stofuhita eftir þíðingu þar sem villiger vaknar hægar en bakarager.',
        q_en: 'Can you freeze sourdough pizza dough?',
        a_en: 'Yes, using the same method — just allow an extra 1-2 hours at room temperature after thawing because wild yeast wakes up slower.',
      },
    ],
    relatedRecipeSlugs: ['24-tima-kaldhefad-pizzadeig', 'sannkallad-napoli-deig', 'new-york-deig'],
  },
  {
    slug: 'ger-i-pizzadeig',
    title_is: 'Hversu mikið ger í pizzadeig? (Tafla: ferskt ger vs. þurrger)',
    title_en: 'How Much Yeast for Pizza Dough? Fresh vs. Dry Yeast Chart',
    seo_title_is: 'Hversu mikið ger í pizzadeig? Ferskt vs. þurrger tafla | Pizzadeig.is',
    seo_title_en: 'How Much Yeast for Pizza Dough? Fresh vs. Instant Dry Yeast Chart | Pizzadeig.is',
    description_is: 'Nákvæm tafla yfir germagn per 1 kg af hveiti fyrir 2 klst., 8 klst., 24 klst. og 48 klst. hefun — og hvernig á að breyta fersku geri í þurrger.',
    description_en: 'Exact yeast chart per 1 kg flour for 2-hour, 8-hour, 24-hour, and 48-hour fermentation — plus the simple fresh-to-dry yeast conversion rule.',
    answerFirst_is:
      'Því lengur sem pizzadeig hefast, því minna ger þarftu. Fyrir 1 kg af hveiti þarf um 10 g þurrger fyrir 2–3 klst. sama-dag deig, 3 g fyrir 24 klst. kaldhefun og aðeins 0,7–1 g þurrger (2–3 g ferskt ger) fyrir 48 klst. napólítanska kaldhefun. Þumalputtareglan: 1 g þurrger jafngildir 3 g af fersku geri.',
    answerFirst_en:
      'The longer your fermentation, the less yeast you need. Per 1 kg of flour, use ~10g instant dry yeast for a 2-3 hour same-day dough, 3g for a 24-hour cold ferment, and just 0.7-1g instant dry yeast (2-3g fresh yeast) for a 48-hour cold ferment. Conversion rule: 1g instant dry yeast = 3g fresh yeast.',
    readTime_is: '3 mín. lestur',
    readTime_en: '3 min read',
    sections: [
      {
        heading_is: 'Germagn per 1.000 g af hveiti (viðmiðunartafla)',
        heading_en: 'Yeast amount per 1,000g flour (reference benchmarks)',
        body_is:
          '• Sama dag (2–3 klst. við 22 °C): 10 g þurrger (1%) eða 30 g ferskt ger.\n• Daglangt (6–8 klst. við 20 °C): 2 g þurrger (0,2%) eða 6 g ferskt ger.\n• 24 klst. kaldhefun (4 °C í ísskáp): 2–3 g þurrger (0,25%) eða 6–8 g ferskt ger.\n• 48 klst. kaldhefun (4 °C í ísskáp): 0,7–1 g þurrger (0,08%) eða 2–3 g ferskt ger.',
        body_en:
          '• Same day (2-3 hrs at 22°C): 10g instant dry (1%) or 30g fresh yeast.\n• Same day slow (6-8 hrs at 20°C): 2g instant dry (0.2%) or 6g fresh yeast.\n• 24h cold ferment (4°C fridge): 2-3g instant dry (0.25%) or 6-8g fresh yeast.\n• 48h cold ferment (4°C fridge): 0.7-1g instant dry (0.08%) or 2-3g fresh yeast.',
      },
      {
        heading_is: 'Af hverju er of mikið ger verra?',
        heading_en: 'Why too much yeast ruins pizza dough',
        body_is:
          'Of mikið ger í kaldhefun veldur því að deigið ofgerjast — það verður súrt á bragðið, erfitt að teygja (rífst auðveldlega), brúnast illa í ofninum því gerið er búið að éta allan sykurinn í hveitinu, og er þyngra í maga.',
        body_en:
          'Excess yeast during long fermentation causes over-proofing: the gluten weakens and tears easily, the crust bakes pale because yeast consumed all available sugars, and the flavor turns harshly alcoholic.',
      },
      {
        heading_is: 'Ferskt ger vs. þurrger vs. gerpúður',
        heading_en: 'Fresh yeast vs. instant dry vs. active dry',
        body_is:
          'Þurrger (instant dry yeast, t.d. í litlum bréfum eða Caputo Lievito) má hræra beint í hveitið og geymist mánuðum saman. Ferskt ger (í kubbum í kæli) þarf þrefalda þyngd og geymist aðeins í 2–3 vikur. Notaðu 0,1 g nákvæma stafræna vog ef þú bakar oft 48 klst. deig.',
        body_en:
          'Instant dry yeast mixes directly into flour and lasts months. Fresh cake yeast requires 3× the weight and keeps 2-3 weeks refrigerated. For 48-hour doughs, a 0.1g jewelers/coffee scale makes measuring effortless.',
      },
    ],
    faqs: [
      {
        q_is: 'Hvað er 1 tsk. af þurrgeri í grömmum?',
        a_is: 'Ein slétt teskeið af þurrgeri er um 3 grömm (eitt venjulegt 11–12 g gerbréf er um 3,5–4 teskeiðar).',
        q_en: 'How many grams is 1 teaspoon of dry yeast?',
        a_en: 'One level teaspoon of instant dry yeast weighs approximately 3 grams.',
      },
      {
        q_is: 'Má nota deigreiknivél til að reikna germagnið nákvæmlega?',
        a_is: 'Já — Deigstýringin okkar á /deigreiknivel reiknar sjálfkrafa út nákvæmt germagn miðað við fjölda pizza, hitastig og hefunartíma.',
        q_en: 'Can I calculate exact yeast automatically?',
        a_en: 'Yes — our Dough Calculator at /deigreiknivel automatically calculates exact grams based on your pizza count, temperature, and schedule.',
      },
    ],
    relatedRecipeSlugs: ['sannkallad-napoli-deig', '24-tima-kaldhefad-pizzadeig', 'fljotlegt-pizzadeig'],
  },
  {
    slug: 'baka-pizzu-i-heimilsofni',
    title_is: 'Hvernig baka ég pizzu í venjulegum 250 °C heimilsofni?',
    title_en: 'How to Bake Restaurant-Quality Pizza in a 250°C Home Oven',
    seo_title_is: 'Baka pizzu í venjulegum ofni (250 °C) — Bakstursstál, grill og hiti | Pizzadeig.is',
    seo_title_en: 'How to Bake Pizza in a Home Oven (250°C Baking Steel & Broiler Method) | Pizzadeig.is',
    description_is: 'Þú þarft ekki 500 °C útipizzaofn til að gera stökka, loftmikla pizzu. Svona nærðu 5 mínútna bakstri í venjulegum heimilsofni.',
    description_en: 'You do not need a 500°C outdoor oven to bake blistered, crisp pizza. Master the 5-minute home oven baking steel and broiler technique.',
    answerFirst_is:
      'Lykillinn að frábærri pizzu í venjulegum 250–275 °C heimilsofni er þrennt: 1) Forhita 6 mm bakstursstál (eða pizzustein) á efstu hillu ofnsins í a.m.k. 45 mínútur við hámarkshita, 2) Kveikja á efri grillhita (broiler) síðustu 5 mínúturnar áður en pizzan fer inn, og 3) Nota 64–66% vatnshlutfall í deiginu svo botninn haldist mjúkur að innan og stökkur að utan á 5–6 mínútum.',
    answerFirst_en:
      'Three rules transform a 250-275°C home oven: 1) Preheat a 6mm baking steel on the top rack for at least 45 minutes at max temperature, 2) Switch on the top broiler for the final 5 minutes before launching, and 3) Use 64-66% dough hydration so the crust stays tender inside and crisp outside in 5-6 minutes.',
    readTime_is: '4 mín. lestur',
    readTime_en: '4 min read',
    sections: [
      {
        heading_is: 'Bakstursstál vs. pizzusteinn vs. bökunarplata',
        heading_en: 'Baking steel vs. pizza stone vs. baking sheet',
        body_is:
          'Bakstursstál (6 mm kolefnisstál) leiðir hita um 18× hraðar en keramik- eða cordierite-steinn. Í 250 °C ofni þýðir það að botninn bakast á 5 mínútum í stað 10–12 mínútna og nær alvöru lyftingu (oven spring). Ef þú átt ekki stál, notaðu þá þykka ofnplötu á hvolfi forhitaða á hæsta hita í 30 mín.',
        body_en:
          'A 6mm baking steel conducts heat ~18× faster than ceramic or cordierite stone. In a 250°C oven, that cuts bake time from 11 minutes down to 5 minutes with dramatic oven spring. Without a steel, preheat a heavy inverted baking sheet at max temp for 30 minutes.',
      },
      {
        heading_is: 'Grill-brellan (Broiler method)',
        heading_en: 'The top-rack broiler trick',
        body_is:
          'Settu bakstursstálið á nest-efstu eða efstu hillu (um 12–15 cm frá grillþráðunum). Forhitaðu á 250–275 °C (undir- og yfirhiti) í 45 mín. Skiptu svo yfir á hámarks grillhita 5 mín. fyrir bakstur — þá nær stálið yfir 300 °C yfirborðshita og glóandi grillþráðurinn brúnar kantinn og ostinn á 4–5 mínútum.',
        body_en:
          'Position your steel 12-15cm beneath the top broiler element. Preheat at 250-275°C conventional heat for 45 minutes, then switch to full broiler 5 minutes before launching so the steel surface exceeds 300°C and the radiant heat blisters the rim in 4-5 minutes.',
      },
      {
        heading_is: 'Réttur ostur og sósa í heimilsofni',
        heading_en: 'Choosing cheese and sauce for home ovens',
        body_is:
          'Lengri bakstur (5–7 mín. vs. 90 sek. í pizzaofni) dregur meira vatn úr ferskum mozzarella. Notaðu 50/50 þurran mozzarella rifinn úr kubbi og vel þurrkaðan fior di latte — og aldrei meira en 70–80 g af tómatsósu á 30 cm pizzu.',
        body_en:
          'Longer 5-7 minute bakes release more moisture from fresh mozzarella. Use a 50/50 blend of block-grated low-moisture mozzarella and well-drained fior di latte, and cap tomato sauce at 70-80g per 12-inch pie.',
      },
    ],
    faqs: [
      {
        q_is: 'Á ég að nota blástur (convection) þegar ég baka pizzu?',
        a_is: 'Blástur þurrkar gjarnan yfirborðið á deiginu of fljótt. Bestur árangur næst með undir- og yfirhita við forhitun og efri grillhita við sjálfan baksturinn.',
        q_en: 'Should I use fan/convection mode for pizza?',
        a_en: 'Convection fans can dry out the crust prematurely. Conventional top/bottom heat for preheating followed by top broiler during baking yields a puffier, more blistered rim.',
      },
      {
        q_is: 'Hvaða pizzustíll er bestur í venjulegum ofni?',
        a_is: 'New York, Detroit pönnupizza og rómversk al taglio eru allir hannaðir fyrir 250–280 °C hita og skila veitingastaðagæðum í hvaða heimilsofni sem er.',
        q_en: 'Which pizza styles work best in a home oven?',
        a_en: 'New York, Detroit pan pizza, and Roman al taglio are all natively designed for 250-280°C ovens and deliver restaurant results at home.',
      },
    ],
    relatedRecipeSlugs: ['24-tima-kaldhefad-pizzadeig', 'new-york-deig', 'detroit-deig', 'romverskt-al-taglio-deig'],
  },
  {
    slug: 'af-hverju-rifst-pizzadeig',
    title_is: 'Af hverju rífst pizzadeigið mitt? 5 algengustu mistökin og lausnir',
    title_en: 'Why Does My Pizza Dough Tear? 5 Common Mistakes & Fixes',
    seo_title_is: 'Af hverju rífst pizzadeigið? 5 algengustu mistök og lausnir | Pizzadeig.is',
    seo_title_en: 'Why Does My Pizza Dough Tear When Stretching? 5 Fixes | Pizzadeig.is',
    description_is: 'Ef pizzadeigið rífst eða dregst alltaf saman þegar þú teygir það, þá er orsökin næstum alltaf ein af þessum fimm. Svona lagar þú það.',
    description_en: 'If your pizza dough tears or snaps back while stretching, the cause is almost always one of these five fixable mistakes.',
    answerFirst_is:
      'Pizzadeig rífst næstum alltaf af einni af fimm ástæðum: 1) Deigið er of kalt (ekki tekið úr kæli 2–4 klst. fyrir bakstur), 2) Hveitið er of próteinlítið (venjulegt kökuhveiti í stað 12%+ brauð- eða Tipo 00 hveitis), 3) Of lítið hnoðað (glútennet ekki myndað), 4) Ofgerjað deig (of mikið ger eða of löng hefun), eða 5) Kúlurnar voru ekki mótaðar þétt og slétt.',
    answerFirst_en:
      'Pizza dough tears for one of five reasons: 1) It is still cold from the fridge (needs 2-4 hours at room temp), 2) Low-protein flour (<11% protein instead of 12%+ Tipo 00 or bread flour), 3) Under-kneaded gluten network, 4) Over-proofed dough whose gluten broke down, or 5) Loose, uneven dough ball shaping.',
    readTime_is: '3 mín. lestur',
    readTime_en: '3 min read',
    sections: [
      {
        heading_is: '1. Deigið er of kalt (algengasta mistakið)',
        heading_en: '1. Cold dough (the #1 culprit)',
        body_is:
          'Kalt glúten er stíft eins og teygja úr frysti — það dregst saman og rifnar ef þú togar í það. Taktu kúlurnar út úr ísskáp 2–4 klst. fyrir bakstur svo kjarnahitinn nái 18–20 °C.',
        body_en:
          'Cold gluten behaves like a frozen rubber band — it resists stretching and snaps. Remove dough balls from the fridge 2-4 hours before baking until they reach 18-20°C.',
      },
      {
        heading_is: '2. Of veikt hveiti (<11% prótein)',
        heading_en: '2. Weak flour (<11% protein)',
        body_is:
          'Venjulegt hveiti (9–10% prótein) ræður illa við 24–48 klst. kaldhefun eða 65%+ vatnshlutfall. Notaðu Tipo 00 pizzahveiti (12,5% prótein) eða blátt Kornax brauðhveiti (13–14% prótein).',
        body_en:
          'Standard all-purpose flour (9-10% protein) cannot hold up to 24-48 hour cold ferments or 65%+ hydration. Switch to 12.5%+ protein Tipo 00 or high-protein bread flour.',
      },
      {
        heading_is: '3. Ófullnægjandi hnoðun eða ofgerjun',
        heading_en: '3. Under-kneading or over-proofing',
        body_is:
          'Hnoðaðu í 10–15 mín. (eða gerðu 3 sett af stretch & fold) þar til deigið stenst gluggaprófið — hægt er að teygja lítinn bita svo ljós skíni í gegn án þess að hann rifni. Ef deigið er hins vegar orðið flatneskjulegt, klístrað og lyktar af áfengi er það ofgerjað (minnkaðu gerið næst!).',
        body_en:
          'Knead 10-15 minutes (or do 3 stretch-and-fold sets) until the dough passes the windowpane test. Conversely, if the ball has flattened out, feels soupy, and smells strongly alcoholic, it is over-proofed — reduce yeast next batch.',
      },
    ],
    faqs: [
      {
        q_is: 'Hvað geri ég ef deigið dregst alltaf saman?',
        a_is: 'Láttu það hvíla á borðinu í 10–15 mínútur undir skál — glútenið slakar strax á og deigið teygist auðveldlega út.',
        q_en: 'What if the dough keeps springing back?',
        a_en: 'Cover it with an inverted bowl and let it rest 10-15 minutes — the gluten relaxes and it will stretch effortlessly.',
      },
    ],
    relatedRecipeSlugs: ['sannkallad-napoli-deig', '24-tima-kaldhefad-pizzadeig', 'poolish-pizzadeig'],
  },
  {
    slug: 'besta-pizzahveitid-a-islandi',
    title_is: 'Besta pizzahveitið á Íslandi: Tipo 00 vs. Kornax brauðhveiti',
    title_en: 'Best Pizza Flour in Iceland: Caputo Tipo 00 vs. Bread Flour',
    seo_title_is: 'Besta pizzahveitið á Íslandi — Tipo 00, W-gildi og brauðhveiti | Pizzadeig.is',
    seo_title_en: 'Best Pizza Flour in Iceland: Tipo 00, W-Value & Bread Flour Guide | Pizzadeig.is',
    description_is: 'Hvaða mjöl á að kaupa í íslenskum matvöruverslunum fyrir napólítanska, New York og Detroit pizzu? Samanburður á Tipo 00, Manitoba og brauðhveiti.',
    description_en: 'Which flour should you buy in Icelandic grocery stores for Neapolitan, New York, or Detroit pizza? Comparing Tipo 00, Manitoba, and Kornax bread flour.',
    answerFirst_is:
      'Fyrir napólítanska pizzu í 450 °C pizzaofni er ítalskt Tipo 00 hveiti með 12–13% próteini (t.d. Caputo Pizzeria, fæst í Krónunni og Hagkaup) besti kosturinn. Fyrir venjulegan 250 °C heimilsofn, New York eða Detroit pizzu er sterkt blátt Kornax brauðhveiti (13–14% prótein) í raun betra — það brúnast fallegar við lægri hita og kostar minna en helming.',
    answerFirst_en:
      'For Neapolitan pizza in a 450°C oven, Italian Tipo 00 with 12-13% protein (such as Caputo Pizzeria, stocked at Krónan and Hagkaup) is ideal. For a standard 250°C home oven, New York, or Detroit style, strong Kornax blue bread flour (13-14% protein) actually browns better at lower heat and costs less than half.',
    readTime_is: '3 mín. lestur',
    readTime_en: '3 min read',
    sections: [
      {
        heading_is: 'Hvað þýðir „Tipo 00“ og W-gildi?',
        heading_en: 'What do “Tipo 00” and W-value mean?',
        body_is:
          '„Tipo 00“ segir til um hversu fínt hveitið er malað (púðurkennt), en **próteininnihald og W-gildi** segja til um styrkinn. Fyrir 24–48 klst. kaldhefun þarftu W 260–300 (~12,5% prótein). Fyrir 72 klst. eða 80% vatnshlutfall (rómversk pizza) þarftu W 300+ (Manitoba eða Caputo Cuoco).',
        body_en:
          '“Tipo 00” describes how finely the wheat is milled (talc-fine), while **protein % and W-value** measure dough strength. For 24-48h cold ferments, look for W 260-300 (~12.5% protein). For 72h ferments or 80% hydration Roman dough, use W 300+ Manitoba or strong bread flour.',
      },
      {
        heading_is: 'Hvað fæst í íslenskum verslunum?',
        heading_en: 'What is available in Icelandic supermarkets?',
        body_is:
          '• **Caputo Pizzeria Tipo 00 (1 kg):** Gullstaðallinn fyrir Napólí — fæst víða í Krónunni og Hagkaup.\n• **Kornax Brauðhveiti (blátt, 2 kg):** 13–14% prótein, frábært í heimilsofn, New York og Detroit.\n• **Kornax / Grön Balance Manitoba (1 kg):** Mjög sterkt hveiti — gott að blanda 20–30% út í venjulegt 00-hveiti fyrir langa súrdeigshefun eða 80% vatnshlutfall.',
        body_en:
          '• **Caputo Pizzeria Tipo 00 (1 kg):** The Neapolitan benchmark — stocked at Krónan and Hagkaup.\n• **Kornax Blue Bread Flour (2 kg):** 13-14% protein, ideal for home ovens, New York, and Detroit styles.\n• **Kornax / Grön Balance Manitoba (1 kg):** Ultra-strong flour — blend 20-30% into Tipo 00 for long sourdough ferments or 80% hydration Roman dough.',
      },
    ],
    faqs: [
      {
        q_is: 'Má blanda Tipo 00 og venjulegu brauðhveiti saman?',
        a_is: 'Já — 50/50 blanda af Caputo Tipo 00 og Kornax brauðhveiti er eitt besta „leynivopnið“ fyrir venjulegan 250 °C heimilsofn: þú færð mýktina úr 00-hveitinu og fallega gullinbrúna skorpu úr brauðhveitinu.',
        q_en: 'Can I blend Tipo 00 and bread flour?',
        a_en: 'Yes — a 50/50 blend of Caputo Tipo 00 and high-protein bread flour is a secret weapon for 250°C home ovens, combining silky extensibility with rich golden browning.',
      },
    ],
    relatedRecipeSlugs: ['sannkallad-napoli-deig', 'new-york-deig', 'romverskt-al-taglio-deig', 'surdeigs-pizza-deig'],
  },
  {
    slug: 'algeng-mistok-pizzadeig',
    title_is: '7 algengustu mistökin við pizzadeig — og hvernig á að laga þau',
    title_en: '7 Common Pizza Dough Mistakes — And How to Fix Them',
    seo_title_is: 'Af hverju rifnar, klístrast eða lyftist pizzadeig ekki? 7 lausnir | Pizzadeig.is',
    seo_title_en: 'Why Does Pizza Dough Tear, Stick, or Fail to Rise? 7 Fixes | Pizzadeig.is',
    description_is: 'Rifnar pizzadeigið, dregst saman, klístrast á spaðann eða verður botninn blautur og linur? Hér eru 7 algengustu mistökin og skýrar lausnir.',
    description_en: 'Does your pizza dough tear, spring back, stick to the peel, or turn out soggy? Here are the 7 most common pizza dough mistakes and exact fixes.',
    answerFirst_is:
      'Flest vandamál við pizzadeig stafa af þremur atriðum: köldu deigi beint úr ísskáp (veldur því að það dregst saman), of miklu vatni miðað við prótein í hveitinu (veldur klístruðu deigi) eða of lágum ofnhita og of mikilli sósu (veldur linum botni). Hér að neðan sérðu nákvæma lausn við hverju vandamáli.',
    answerFirst_en:
      'Most pizza dough problems come down to three causes: stretching cold dough straight from the fridge (causing spring-back), too much water for your flour protein (causing sticky dough), or underheated ovens and heavy sauce (causing soggy crusts). Below is the exact fix for each issue.',
    readTime_is: '4 mín. lestur',
    readTime_en: '4 min read',
    sections: [
      {
        heading_is: '1. Deigið dregst alltaf til baka þegar ég teygi það',
        heading_en: '1. The dough keeps springing back when I stretch it',
        body_is:
          'Glútenið er of kalt eða of spennt. Taktu deigkúlurnar út úr ísskápnum **2–3 klukkustundum** fyrir bakstur (3–4 klst. í köldu eldhúsi) svo þær nái 18–20 °C. Ef deigið streitist enn á móti skaltu leggja klút yfir það í 15 mínútur og halda svo áfram.',
        body_en:
          'The gluten is too cold or too tight. Pull your dough balls out of the fridge **2–3 hours** before baking (3–4 hours in a cool kitchen) until they reach 18–20 °C. If the dough still resists, cover it for 15 minutes to let the gluten relax and try again.',
      },
      {
        heading_is: '2. Deigið rifnar í miðjunni',
        heading_en: '2. The dough tears in the middle',
        body_is:
          'Algengustu orsakirnar eru **of stutt hnoðun** (glútennetið er veikt), **of veik hveititegund** (<11% prótein) eða **ofhefun** (deigið hefur staðið of lengi í hlýju og glútenið brotnað niður). Notaðu hveiti með 12–13% próteini, hnoðaðu í 10–12 mínútur og notaðu minna ger við langa kaldhefun.',
        body_en:
          'Common causes are **under-kneading** (weak gluten network), **low-protein flour** (<11% protein), or **over-proofing** (the dough fermented too long in a warm room and gluten broke down). Use 12–13% protein flour, knead 10–12 minutes, and reduce yeast for long cold ferments.',
      },
      {
        heading_is: '3. Pizzan festist á spaðanum við innsetningu',
        heading_en: '3. The pizza sticks to the peel on launch',
        body_is:
          'Notaðu **tréspaða** (ekki málm) til að bera pizzuna inn, stráðu grófu **semolina-mjöli** undir botninn og hristu spaðann létt áður en þú setur áleggið á — og aftur rétt áður en hún fer í ofninn. Ef hún festist skaltu lyfta brúninni og blása varlega undir hana.',
        body_en:
          'Launch from a **wooden peel** (not metal), dust the peel with coarse **semolina flour**, and give the dough a quick shake before topping — and again right before launching. If a spot sticks, lift the edge and puff a little air underneath.',
      },
      {
        heading_is: '4. Botninn er hvítur og linur (ekki stökkur)',
        heading_en: '4. The crust is pale and soggy instead of crisp',
        body_is:
          'Ofninn er ekki nógu heitur eða of mikil sósa/votur ostur er á pizzunni. Forhitaðu 6 mm bökunarstál við 250–275 °C í 45 mínútur, notaðu aðeins 70–80 g af þykkri tómatsósu á 30 cm pizzu og láttu ferskan mozzarella renna af sér í sigti í 30 mínútur.',
        body_en:
          'Either the baking surface is underheated or the toppings are too wet. Preheat a 6 mm baking steel at 250–275 °C for 45 minutes, keep tomato sauce to 70–80 g per 12-inch pizza, and drain fresh mozzarella in a sieve for 30 minutes.',
      },
    ],
    faqs: [
      {
        q_is: 'Af hverju lyftist pizzadeigið mitt alls ekki?',
        a_is: 'Yfirleitt er gerið útrunnið, vatnið var of heitt (yfir 45 °C drepur ger) eða saltið var sett beint ofan á gerið. Prófaðu gerið í volgu vatni (30 °C) með klípu af sykri — það á að freyða innan 10 mínútna.',
        q_en: 'Why did my pizza dough not rise at all?',
        a_en: 'Usually the yeast is expired, the water was too hot (above 45 °C kills yeast), or salt touched the yeast directly. Proof your yeast in 30 °C water with a pinch of sugar — it should foam within 10 minutes.',
      },
      {
        q_is: 'Hvað geri ég ef deigið er allt of blautt og klístrað?',
        a_is: 'Ekki bæta strax við miklu hveiti! Leyfðu deiginu að hvíla í 20 mínútur (autolyse) og gerðu 2–3 sett af „stretch and fold“ brotum með rökum höndum á 15 mínútna fresti — það herðir glútenið og dregur úr klístrinu.',
        q_en: 'What if my dough is way too wet and sticky?',
        a_en: 'Resist dumping in extra flour right away. Let the dough rest 20 minutes (autolyse) and perform 2–3 sets of stretch-and-folds with wet hands every 15 minutes to build tension and eliminate stickiness.',
      },
    ],
    relatedRecipeSlugs: ['24-tima-kaldhefad-pizzadeig', 'sannkallad-napoli-deig', 'fljotlegt-pizzadeig'],
  },
  {
    slug: 'pizzasosa-leidbeiningar',
    title_is: 'Fullkomin pizzasósa — hrá vs. soðin, San Marzano og krydd',
    title_en: 'Perfect Pizza Sauce Guide — Raw vs. Cooked, San Marzano & Seasoning',
    seo_title_is: 'Besta pizzasósan — hrá vs. soðin, San Marzano tómatar og hlutföll | Pizzadeig.is',
    seo_title_en: 'Best Homemade Pizza Sauce Guide: Raw vs. Cooked & San Marzano Tomatoes | Pizzadeig.is',
    description_is: 'Á að sjóða pizzasósu eða nota hana hráa? Lærðu muninn á napólítanskri San Marzano sósu og New York sósu, nákvæmt salthlutfall og hversu mikil sósa fer á hverja pizzu.',
    description_en: 'Should you cook pizza sauce or keep it raw? Learn the difference between Neapolitan San Marzano sauce and New York sauce, exact salt ratios, and how much sauce to use.',
    answerFirst_is:
      'Í ekta napólítanska pizzu á **aldrei að sjóða sósuna** — þú kreistir heila San Marzano tómata í höndunum (eða maukar stutt) með 1% sjávarsalti (4 g á 400 g dós) og ferskri basilíku; sósan eldast inni í ofninum. Fyrir New York eða Detroit pizzu í heimilisofni hentar hins vegar þykkari, léttsoðin sósa með hvítlauk, óreganó og ólífuolíu.',
    answerFirst_en:
      'For authentic Neapolitan pizza, **never cook the sauce** — hand-crush whole San Marzano tomatoes with 1% fine sea salt (4 g per 400 g can) and fresh basil; the oven cooks it in 90 seconds. For New York or Detroit pizza in a home oven, a thicker, briefly simmered sauce with garlic, oregano, and olive oil works best.',
    readTime_is: '3 mín. lestur',
    readTime_en: '3 min read',
    sections: [
      {
        heading_is: 'Hrá sósa vs. soðin sósa — hvora á ég að velja?',
        heading_en: 'Raw sauce vs. cooked sauce — which should I choose?',
        body_is:
          '• **Hrá sósa (Napólí & 24 klst. heimabakstur):** Skilar fersku, björtu tómatabragði án þess að verða súr eða brennd. Aðeins heilir plómutómatar, 1% salt og örlítil basilíka.\n• **Léttsoðin sósa (New York & Detroit):** Þegar þú vilt dýpri, sætari og þykkari sósu sem lekur ekki niður í deigið. Láttu malla við vægan hita í 15–20 mínútur með hvítlauk, óreganó og smá ólífuolíu.',
        body_en:
          '• **Raw sauce (Neapolitan & 24h home bakes):** Delivers bright, fresh tomato flavor that never tastes metallic or over-reduced. Just whole plum tomatoes, 1% sea salt, and fresh basil.\n• **Simmered sauce (New York & Detroit):** Ideal when you want a thicker, richer sauce that will not soak the crust. Simmer gently for 15–20 minutes with garlic, oregano, and olive oil.',
      },
      {
        heading_is: 'Aldrei ofmauka tómatafræin',
        heading_en: 'Never over-blend the tomato seeds',
        body_is:
          'Ef þú notar töfrasprota á fullum hraða brotna fræin í tómötunum og gefa beiskt, appelsínugult bragð. Kreistu tómatana frekar í höndunum, notaðu kartöflustappara eða láttu töfrasprotann aðeins ganga í 2–3 stutta kippi.',
        body_en:
          'Running an immersion blender at full speed shatters tomato seeds, turning the sauce bitter and orange. Crush whole tomatoes by hand, use a potato masher, or pulse just 2–3 times.',
      },
      {
        heading_is: 'Hversu mikil sósa fer á eina pizzu?',
        heading_en: 'How much sauce goes on one pizza?',
        body_is:
          'Minna er meira! Á 12 tommu (30 cm) pizzu duga **70–85 g** (ein lítil ausa). Á 14 tommu pizzu **95–110 g**. Ein 400 g dós af San Marzano tómötum dugar því nákvæmlega á 4–5 pizzur.',
        body_en:
          'Less is more! A 12-inch (30 cm) pizza only needs **70–85 g** (one small ladle), and a 14-inch pizza needs **95–110 g**. One 400 g can of San Marzano tomatoes cleanly tops 4–5 pizzas.',
      },
    ],
    faqs: [
      {
        q_is: 'Þarf sykur í pizzasósu?',
        a_is: 'Ekki ef þú notar góða ítalska plómutómata (eins og Mutti eða San Marzano DOP). Þeir eru náttúrulega sætir. Ef tómatarnir eru súrir dugar ¼ tsk. af sykri eða ögn af góðri ólífuolíu á hverja dós.',
        q_en: 'Do I need sugar in pizza sauce?',
        a_en: 'Not if you use quality Italian plum tomatoes (such as Mutti or San Marzano DOP), which are naturally sweet. If your tomatoes taste sharp, ¼ tsp of sugar or a drizzle of olive oil per can balances the acidity.',
      },
    ],
    relatedRecipeSlugs: ['san-marzano-sosa', 'hvit-sosa', 'sannkallad-napoli-deig'],
  },
];

export function getGuideBySlug(slug: string): DoughGuide | undefined {
  return DOUGH_GUIDES.find(g => g.slug === slug);
}
