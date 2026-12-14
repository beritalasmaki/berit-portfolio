// Copy for the design system use case page (`/usecases/design-system`,
// `/fi/tyot/design-system`) and the diagrams on it. The page has its own
// layout, so its words live here rather than in the case-study registry.
// `fi` must have exactly the same shape as `en`: its type is derived from it.
// Token names, code and the fictional brand values are the same in both.

import type { Locale } from "@/i18n/config";

const en = {
  title: "DS by Berit: a Design System",
  description:
    "A token-first design system: a Figma UI kit and a coded component library that stay in sync, with documentation for designers, developers and product owners. This portfolio is built on it.",
  backLabel: "Back to start page",
  opensNewTab: "(opens in a new tab)",
  heroAlt: "The design system's reference site: the start page with its system map, and the Cards and Colors documentation pages.",
  about: "Design systems",
  meta: [
    { label: "Role", items: ["Own project", "Designer and front-end developer"] },
    { label: "My responsibilities", items: ["Design system foundations", "Figma UI kit and components", "Documentation and code"] },
    { label: "Industry", items: ["Design systems", "Product design"] },
    { label: "Application", items: ["Tokens and foundations", "Component library", "Documentation site"] },
  ],
  links: {
    site: "Live site",
    figma: "UI kit in Figma",
    blog: "Blog: How to start design system work",
    thesis: "Thesis (in Finnish)",
  },
  blogSlug: "how-to-start-design-system-work",
  toc: [
    { id: "why", label: "Why I built it" },
    { id: "parts", label: "Parts" },
    { id: "atomic", label: "Atomic Design" },
    { id: "figma", label: "Figma" },
    { id: "code", label: "Code" },
    { id: "sync", label: "Sync" },
    { id: "multi-brand", label: "Multi-brand" },
    { id: "success", label: "Measuring success" },
  ],

  why: {
    title: "Why I built it",
    lead: "A working reference for how I set up a design system",
    intro:
      "A design system is easier to talk about when you can open it. This one shows what the parts are, how they fit together and how the same structure works in Figma and in code. It is in real use: this portfolio runs on it.",
  },

  parts: {
    title: "What a design system is made of",
    lead: "Five parts that feed each other",
    intro:
      "Tokens are the foundation. Guidelines and a UI kit build on them, a coded component library makes them usable, and a reference site shows everything in one place. The applications then use the system.",
    diagram: {
      tokens: { title: "Design tokens", text: "Colours, typography, spacing, radius, shadows and more" },
      guidelines: { title: "Guidelines", text: "Principles, rules and recommendations" },
      uiKit: { title: "UI kit (Figma)", text: "Components, templates and resources" },
      site: { title: "Reference site", text: "Guides, documentation and examples" },
      library: { title: "Component library (code)", text: "Ready-to-use components in code" },
      app1: { title: "Application 1", text: "Mobile, desktop, system and so on" },
      app2: { title: "Application 2", text: "Mobile, desktop, system and so on" },
      website: { title: "Website", text: "Public and internal sites" },
    },
  },

  atomic: {
    title: "Why Atomic Design",
    lead: "Small parts make a system flexible",
    intro:
      "I chose Atomic Design because it held up in the Municipal Education System project, where several teams and vendors built on the same components. Breaking components into sensible pieces kept them easy to change when needs changed, and it gives designers and developers the same words for the same things.",
    outro:
      "This is why I would choose it again: every part is made only once, new views come together quickly from tested parts, it fits on top of existing work, and the system can grow only when there is a real need.",
    example: {
      eyebrow: "One change, everywhere",
      body: "A text field label needed an extra element: an info icon. I added it once, to the Label atom. It then appeared in every component that uses a label, text fields and dropdowns included.",
      atom: "Atom · Label",
      before: "Before",
      after: "After",
      fullName: "Full name *",
      textField: "Molecule · Text field",
      typeHere: "Type here…",
      dropdown: "Molecule · Dropdown",
      country: "Country *",
      choose: "Choose…",
    },
    tiers: [
      { name: "Atoms", short: "The smallest parts", items: "Icons, buttons, tags, form controls" },
      { name: "Molecules", short: "Atoms together", items: "Form fields, links, tabs and breadcrumbs, date picker, notifications, form progress" },
      { name: "Organisms", short: "Larger sections", items: "Navigation, cards, table, forms" },
      { name: "Templates", short: "Page layouts without content", items: "Dashboard, form page" },
    ],
  },

  figma: {
    title: "How it works in Figma",
    lead: "The UI kit mirrors the code",
    intro:
      "The Figma UI kit is the design-side mirror of the coded system. Both use the same token names and the same structure, so designers and developers talk about the same things.",
    cards: [
      { title: "Variables for tokens", body: "Figma variables use the token names from the code, with slashes instead of dots: color/content/primary, space/4, radius/md." },
      { title: "One page per component", body: "Every mode is labelled, with a Light and a Dark theme. Small shared pieces such as the icon button, checkboxes and stepper parts live on the Atoms page." },
      { title: "Organised like the model", body: "Tokens first, then atoms, molecules, organisms and templates. The file is structured the same way as the documentation." },
    ],
    figureAlt: "The page list of the Figma file: tokens as their own section, followed by atoms, molecules, organisms and templates.",
    figureCaption: "The structure of my Figma file: tokens as their own section, followed by atoms, molecules, organisms and templates.",
  },

  code: {
    title: "How it works in code",
    lead: "Tokens first, then components, then documentation",
    intro:
      "The system is a Next.js, React and TypeScript application. Tokens live in two layers, and components use only the semantic ones, so the look can change without breaking how components work.",
    primitive: { title: "Primitive tokens", body: "Raw values: colour, spacing, type, shape, borders, elevation and motion." },
    semantic: { title: "Semantic tokens", body: "Intent: what a value is for. Components consume these." },
    cards: [
      { title: "Documented next to a working example", body: "Every component shows its modes (hover, active, selected, disabled, loading, Light and Dark) and has View, CSS and JavaScript tabs, so behaviour and implementation sit side by side." },
      { title: "Accessible by default", body: "Skip link and visible focus, navigation landmarks, native buttons and links, real table markup with captions and scoped headers, labelled form controls and support for reduced motion." },
      { title: "Guides for each role", body: "Getting started guides for designers, developers and product owners explain how to use the system." },
    ],
    buttonsAlt: "The Buttons page of the documentation site, with usage guidance and the View, CSS and JavaScript tabs.",
    buttonsCaption: "Buttons: usage, variants and modes, with View, CSS and JavaScript tabs",
    colorsAlt: "The Colors page of the documentation site, explaining the two token layers.",
    colorsCaption: "Colours: two layers, semantic roles on top of raw values",
  },

  sync: {
    title: "Keeping Figma and code in sync",
    lead: "Designed in Figma first, then built in code",
    intro:
      "Changes start in Figma. The tokens and components in code are then updated by hand to match, using the same names. It is simple, and it works for a small system.",
    cards: [
      { title: "What I would improve next", body: "Refine the component APIs, add interaction tests, improve the mobile navigation and add more realistic examples." },
      { title: "Connect Figma and code properly", body: "Figma Code Connect would show the React component when a component is inspected in Figma. It needs an Organization or Enterprise plan, so it belongs to the point where the system serves several teams." },
      { title: "A system also needs governance", body: "Components are not enough. A design system needs an owner, rules for contributions and a way to adopt it. My thesis looks at exactly this." },
    ],
  },

  multiBrand: {
    title: "Built for more than one brand",
    lead: "Tokens describe behaviour, not only values",
    intro:
      "A multi-brand system needs one predictable way to resolve theme, brand and context. I follow Dan Mall here: start from shared needs, not from the foundations.",
    cards: [
      { title: "Meaning, not hex codes", body: "Components use meaning, such as the action colour. A brand changes how that meaning looks." },
      { title: "One resolution order", body: "Each property is looked up in the same order: core, brand, theme, context. A later layer wins only if it defines the value." },
      { title: "Brands are not only add-ons", body: "A brand may not need some variants at all, so the system must allow removing, not just swapping." },
    ],
    sharedCore: {
      strong: "Why a shared core?",
      text: " Components and accessibility are built and tested once, a new brand means new values instead of a new system, and people meet the same logic everywhere. When brands differ a lot in structure or behaviour, separate systems can be better. I share what is the same and let each brand decide what looks different.",
    },
    library: {
      strong: "The core can be an existing library",
      text: ", such as Chakra UI. Components and accessibility come ready, and I build the tokens, brand mapping and Figma library on top. If a brand needs something the library does not allow, I climb a short ladder and stop at the first step that works:",
    },
    ladder: ["Tokens and theme", "Variants and props", "Wrap library parts", "Build my own"],
    outro: "Needs show up along the way and cannot be predicted. When they do, I still build from the existing parts if possible.",
    diagram: {
      shared: "Shared by every brand: same names, same components",
      components: "Components",
      semantic: "Semantic tokens",
      pointer: "each brand points the same names at its own raw values",
      ownPrimitives: "Own primitives (raw values)",
      button: "Continue",
      allVariants: "All variants",
      noDestructive: "No destructive variant",
    },
    resolution: {
      note: "Every property is resolved in this same order, the last layer that defines it wins",
      layers: ["Core", "Brand", "Theme", "Context"],
      example:
        "Example, button colour: Core orange → Brand Birch amber.700 → Theme dark lighter amber → Context high contrast stronger. Theme means light or dark. Context means contrast, zoom, viewport and platform. Brands and values are fictional.",
    },
  },

  success: {
    title: "How I would measure success",
    lead: "People succeed, not systems",
    intro: "Efficiency and consistency are the usual promises. Adoption is the signal that ties them together.",
    cards: [
      { title: "Efficiency and consistency", body: "Time from feature to team, fewer bugs, and less redundant CSS, followed with a tool such as CSS Stats." },
      { title: "Agents change the metrics", body: "Whether generated code uses the tokens and components, and how well an agent can read the token files." },
      { title: "OKRs and people", body: "Grade key results 0 to 10 and aim for 6 to 8. Also follow turnover, satisfaction and engagement of the people who use the system." },
    ],
  },

  explore: {
    heading: "Explore the design system",
    site: { title: "Design system example site", sub: "design-system-use-case.vercel.app" },
    figma: { title: "UI kit in Figma", sub: "Design System by Berit" },
    thesis: { title: "My thesis on Theseus", sub: "Governance, contribution model, migration and adoption" },
  },
};

export type DsUseCaseCopy = typeof en;

const fi: DsUseCaseCopy = {
  title: "DS by Berit: Design System",
  description:
    "Token-pohjainen Design System: Figman UI Kit ja koodattu komponenttikirjasto, jotka pysyvät keskenään synkronissa, sekä dokumentaatio suunnittelijoille, kehittäjille ja tuoteomistajille. Myös tämä portfolio on tehty sen päälle.",
  backLabel: "Takaisin etusivulle",
  opensNewTab: "(avautuu uuteen välilehteen)",
  heroAlt: "Design Systemin referenssisivusto: etusivu järjestelmäkarttoineen sekä Cards- ja Colors-dokumentaatiosivut.",
  about: "Design Systemit",
  meta: [
    { label: "Rooli", items: ["Oma projekti", "Suunnittelija ja front-end-kehittäjä"] },
    { label: "Vastuualueeni", items: ["Design Systemin perusta", "Figman UI Kit ja komponentit", "Dokumentaatio ja koodi"] },
    { label: "Toimiala", items: ["Design Systemit", "Tuotesuunnittelu"] },
    { label: "Toteutus", items: ["Tokenit ja perusta", "Komponenttikirjasto", "Dokumentaatiosivusto"] },
  ],
  links: {
    site: "Sivusto",
    figma: "UI Kit Figmassa",
    blog: "Blogi: Miten Design System -työ kannattaa aloittaa?",
    thesis: "Opinnäytetyö",
  },
  blogSlug: "miten-design-system-tyo-kannattaa-aloittaa",
  toc: [
    { id: "why", label: "Miksi rakensin sen" },
    { id: "parts", label: "Osat" },
    { id: "atomic", label: "Atomic Design" },
    { id: "figma", label: "Figma" },
    { id: "code", label: "Koodi" },
    { id: "sync", label: "Synkronointi" },
    { id: "multi-brand", label: "Monibrändi" },
    { id: "success", label: "Onnistumisen mittaaminen" },
  ],

  why: {
    title: "Miksi rakensin sen",
    lead: "Toimiva malli siitä, miten rakennan Design Systemin",
    intro:
      "Design Systemistä on helpompi puhua, kun sen voi avata. Tämä näyttää, mistä osista se koostuu, miten osat liittyvät toisiinsa ja miten sama rakenne toimii Figmassa ja koodissa. Se on oikeassa käytössä: tämä portfolio toimii sen päällä.",
  },

  parts: {
    title: "Mistä Design System koostuu",
    lead: "Viisi osaa, jotka tukevat toisiaan",
    intro:
      "Tokenit ovat perusta. Ohjeistus ja UI Kit rakentuvat niiden päälle, koodattu komponenttikirjasto tekee niistä käyttökelpoisia, ja referenssisivusto kokoaa kaiken yhteen paikkaan. Sovellukset käyttävät järjestelmää.",
    diagram: {
      tokens: { title: "Design tokenit", text: "Värit, typografia, välistys, pyöristykset, varjot ja muuta" },
      guidelines: { title: "Ohjeistus", text: "Periaatteet, säännöt ja suositukset" },
      uiKit: { title: "UI Kit (Figma)", text: "Komponentit, sivupohjat ja resurssit" },
      site: { title: "Referenssisivusto", text: "Oppaat, dokumentaatio ja esimerkit" },
      library: { title: "Komponenttikirjasto (koodi)", text: "Käyttövalmiit komponentit koodina" },
      app1: { title: "Sovellus 1", text: "Mobiili, työpöytä, järjestelmä ja niin edelleen" },
      app2: { title: "Sovellus 2", text: "Mobiili, työpöytä, järjestelmä ja niin edelleen" },
      website: { title: "Verkkosivusto", text: "Julkiset ja sisäiset sivustot" },
    },
  },

  atomic: {
    title: "Miksi Atomic Design",
    lead: "Pienet osat tekevät järjestelmästä joustavan",
    intro:
      "Valitsin Atomic Designin, koska se toimi Kuntien opetusjärjestelmä -projektissa, jossa useampi tiimi ja toimittaja rakensi samojen komponenttien päälle. Kun komponentit oli pilkottu järkeviin osiin, niitä oli helppo muuttaa tarpeiden muuttuessa. Lisäksi suunnittelijoilla ja kehittäjillä on samat sanat samoille asioille.",
    outro:
      "Siksi valitsisin sen uudelleen: jokainen osa tehdään vain kerran, uudet näkymät syntyvät nopeasti testatuista osista, malli sopii olemassa olevan työn päälle, ja järjestelmä kasvaa vain silloin, kun siihen on todellinen tarve.",
    example: {
      eyebrow: "Yksi muutos, joka paikkaan",
      body: "Tekstikentän otsikko tarvitsi lisäelementin, info-ikonin. Lisäsin sen kerran, Label-atomiin. Sen jälkeen ikoni näkyi jokaisessa komponentissa, joka käyttää otsikkoa, myös tekstikentissä ja pudotusvalikoissa.",
      atom: "Atomi · Label",
      before: "Ennen",
      after: "Jälkeen",
      fullName: "Koko nimi *",
      textField: "Molekyyli · Tekstikenttä",
      typeHere: "Kirjoita tähän…",
      dropdown: "Molekyyli · Pudotusvalikko",
      country: "Maa *",
      choose: "Valitse…",
    },
    tiers: [
      { name: "Atomit", short: "Pienimmät osat", items: "Ikonit, painikkeet, tagit, lomakekontrollit" },
      { name: "Molekyylit", short: "Atomit yhdessä", items: "Lomakekentät, linkit, välilehdet ja murupolut, päivämäärävalitsin, ilmoitukset, lomakkeen edistyminen" },
      { name: "Organismit", short: "Isommat kokonaisuudet", items: "Navigaatio, kortit, taulukko, lomakkeet" },
      { name: "Sivupohjat", short: "Sivujen asettelut ilman sisältöä", items: "Dashboard, lomakesivu" },
    ],
  },

  figma: {
    title: "Miten se toimii Figmassa",
    lead: "UI Kit peilaa koodia",
    intro:
      "Figman UI Kit on koodatun järjestelmän vastine suunnittelun puolella. Molemmat käyttävät samoja token-nimiä ja samaa rakennetta, joten suunnittelijat ja kehittäjät puhuvat samoista asioista.",
    cards: [
      { title: "Muuttujat tokeneille", body: "Figman muuttujat käyttävät koodin token-nimiä, pisteiden sijaan kauttaviivoin: color/content/primary, space/4, radius/md." },
      { title: "Oma sivu jokaiselle komponentille", body: "Jokainen tila on nimetty, ja mukana on vaalea ja tumma teema. Pienet yhteiset osat, kuten ikonipainike, valintaruudut ja stepperin osat, ovat Atomit-sivulla." },
      { title: "Järjestetty mallin mukaan", body: "Ensin tokenit, sitten atomit, molekyylit, organismit ja sivupohjat. Tiedosto on rakennettu samalla tavalla kuin dokumentaatio." },
    ],
    figureAlt: "Figma-tiedoston sivulista: tokenit omana osionaan, sen jälkeen atomit, molekyylit, organismit ja sivupohjat.",
    figureCaption: "Figma-tiedostoni rakenne: tokenit omana osionaan, sen jälkeen atomit, molekyylit, organismit ja sivupohjat.",
  },

  code: {
    title: "Miten se toimii koodissa",
    lead: "Ensin tokenit, sitten komponentit, sitten dokumentaatio",
    intro:
      "Järjestelmä on Next.js-, React- ja TypeScript-sovellus. Tokenit ovat kahdella tasolla, ja komponentit käyttävät vain semanttisia tokeneita. Siksi ulkoasua voi muuttaa rikkomatta komponenttien toimintaa.",
    primitive: { title: "Primitiivitokenit", body: "Raa'at arvot: väri, välistys, typografia, muoto, reunat, syvyys ja liike." },
    semantic: { title: "Semanttiset tokenit", body: "Tarkoitus: mihin arvoa käytetään. Komponentit käyttävät näitä." },
    cards: [
      { title: "Dokumentoitu toimivan esimerkin viereen", body: "Jokainen komponentti näyttää tilansa (hover, active, selected, disabled, loading, vaalea ja tumma), ja siinä on View-, CSS- ja JavaScript-välilehdet, joten toiminta ja toteutus ovat rinnakkain." },
      { title: "Saavutettava oletuksena", body: "Ohituslinkki ja näkyvä fokus, navigaation maamerkit, natiivit painikkeet ja linkit, oikea taulukkorakenne otsikoineen, nimetyt lomakekentät ja tuki vähennetylle liikkeelle." },
      { title: "Oppaat jokaiselle roolille", body: "Aloitusoppaat suunnittelijoille, kehittäjille ja tuoteomistajille kertovat, miten järjestelmää käytetään." },
    ],
    buttonsAlt: "Dokumentaatiosivuston Buttons-sivu käyttöohjeineen sekä View-, CSS- ja JavaScript-välilehtineen.",
    buttonsCaption: "Painikkeet: käyttö, variantit ja tilat sekä View-, CSS- ja JavaScript-välilehdet",
    colorsAlt: "Dokumentaatiosivuston Colors-sivu, joka selittää tokenien kaksi tasoa.",
    colorsCaption: "Värit: kaksi tasoa, semanttiset roolit raakojen arvojen päällä",
  },

  sync: {
    title: "Figma ja koodi pysyvät synkronissa",
    lead: "Ensin suunnitellaan Figmassa, sitten rakennetaan koodiin",
    intro:
      "Muutokset alkavat Figmasta. Koodin tokenit ja komponentit päivitetään sen jälkeen käsin vastaamaan niitä, samoilla nimillä. Tapa on yksinkertainen, ja se toimii pienessä järjestelmässä.",
    cards: [
      { title: "Mitä parantaisin seuraavaksi", body: "Hioisin komponenttien rajapintoja, lisäisin vuorovaikutustestejä, parantaisin mobiilinavigaatiota ja lisäisin realistisempia esimerkkejä." },
      { title: "Figma ja koodi kunnolla yhteen", body: "Figma Code Connect näyttäisi React-komponentin, kun komponenttia tarkastellaan Figmassa. Se vaatii Organization- tai Enterprise-tilauksen, joten se kuuluu vaiheeseen, jossa järjestelmä palvelee useampaa tiimiä." },
      { title: "Järjestelmä tarvitsee myös hallintamallin", body: "Komponentit eivät riitä. Design System tarvitsee omistajan, säännöt muutosehdotuksille ja tavan ottaa se käyttöön. Opinnäytetyöni käsittelee juuri tätä." },
    ],
  },

  multiBrand: {
    title: "Rakennettu useammalle brändille",
    lead: "Tokenit kuvaavat käyttäytymistä, eivät vain arvoja",
    intro:
      "Monibrändijärjestelmä tarvitsee yhden ennustettavan tavan ratkaista teema, brändi ja konteksti. Tässä seuraan Dan Mallia: aloita yhteisistä tarpeista, älä perustasta.",
    cards: [
      { title: "Merkitys, ei hex-koodit", body: "Komponentit käyttävät merkityksiä, kuten toimintoväriä. Brändi muuttaa sitä, miltä merkitys näyttää." },
      { title: "Yksi ratkaisujärjestys", body: "Jokainen ominaisuus haetaan samassa järjestyksessä: ydin, brändi, teema, konteksti. Myöhempi taso voittaa vain, jos se määrittää arvon." },
      { title: "Brändit eivät ole vain lisäosia", body: "Brändi ei välttämättä tarvitse joitain variantteja lainkaan, joten järjestelmän pitää sallia myös poistaminen, ei vain vaihtaminen." },
    ],
    sharedCore: {
      strong: "Miksi yhteinen ydin?",
      text: " Komponentit ja saavutettavuus rakennetaan ja testataan kerran, uusi brändi tarkoittaa uusia arvoja eikä uutta järjestelmää, ja ihmiset kohtaavat saman logiikan kaikkialla. Kun brändit eroavat paljon rakenteeltaan tai toiminnaltaan, erilliset järjestelmät voivat olla parempi ratkaisu. Jaan sen, mikä on yhteistä, ja annan jokaisen brändin päättää, mikä näyttää erilaiselta.",
    },
    library: {
      strong: "Ydin voi olla valmis kirjasto",
      text: ", kuten Chakra UI. Komponentit ja saavutettavuus tulevat valmiina, ja rakennan tokenit, brändien määritykset ja Figma-kirjaston sen päälle. Jos brändi tarvitsee jotain, mitä kirjasto ei salli, etenen lyhyitä portaita ja pysähdyn ensimmäiseen, joka toimii:",
    },
    ladder: ["Tokenit ja teema", "Variantit ja propsit", "Kirjaston osien kääriminen", "Oma toteutus"],
    outro: "Tarpeita tulee matkan varrella, eikä niitä voi ennustaa. Kun niitä tulee, rakennan silti olemassa olevista osista, jos se on mahdollista.",
    diagram: {
      shared: "Yhteistä kaikille brändeille: samat nimet, samat komponentit",
      components: "Komponentit",
      semantic: "Semanttiset tokenit",
      pointer: "jokainen brändi liittää samat nimet omiin raakoihin arvoihinsa",
      ownPrimitives: "Omat primitiivit (raa'at arvot)",
      button: "Jatka",
      allVariants: "Kaikki variantit",
      noDestructive: "Ei destructive-varianttia",
    },
    resolution: {
      note: "Jokainen ominaisuus ratkaistaan tässä samassa järjestyksessä, ja viimeinen sen määrittävä taso voittaa",
      layers: ["Ydin", "Brändi", "Teema", "Konteksti"],
      example:
        "Esimerkki, painikkeen väri: ydin oranssi → brändi Birch amber.700 → tumma teema vaaleampi amber → korkea kontrasti voimakkaampi. Teema tarkoittaa vaaleaa tai tummaa. Konteksti tarkoittaa kontrastia, zoomausta, näkymän kokoa ja alustaa. Brändit ja arvot ovat kuvitteellisia.",
    },
  },

  success: {
    title: "Miten mittaisin onnistumista",
    lead: "Ihmiset onnistuvat, eivät järjestelmät",
    intro: "Tehokkuus ja johdonmukaisuus ovat tavallisia lupauksia. Käyttöönotto on se mittari, joka sitoo ne yhteen.",
    cards: [
      { title: "Tehokkuus ja johdonmukaisuus", body: "Aika ominaisuudesta tiimin käyttöön, vähemmän bugeja ja vähemmän päällekkäistä CSS:ää, seurattuna esimerkiksi CSS Stats -työkalulla." },
      { title: "Agentit muuttavat mittareita", body: "Käyttääkö generoitu koodi tokeneita ja komponentteja, ja kuinka hyvin agentti pystyy lukemaan token-tiedostoja." },
      { title: "OKR:t ja ihmiset", body: "Avaintulokset arvioidaan asteikolla 0–10, ja tavoite on 6–8. Lisäksi seurataan järjestelmää käyttävien ihmisten vaihtuvuutta, tyytyväisyyttä ja sitoutumista." },
    ],
  },

  explore: {
    heading: "Tutustu Design Systemiin",
    site: { title: "Design Systemin esimerkkisivusto", sub: "design-system-use-case.vercel.app" },
    figma: { title: "UI Kit Figmassa", sub: "Design System by Berit" },
    thesis: { title: "Opinnäytetyöni Theseuksessa", sub: "Design Systemin tuotteistaminen ja johtaminen" },
  },
};

const copy: Record<Locale, DsUseCaseCopy> = { en, fi };

export function getDsUseCaseCopy(locale: Locale): DsUseCaseCopy {
  return copy[locale];
}
