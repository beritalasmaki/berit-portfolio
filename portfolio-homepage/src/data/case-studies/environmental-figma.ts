import type { CaseFigma, GalleryImage } from "./types";

// The Environmental Data Systems page as designed in Figma ("Use case
// Environmental"). The English text is copied from the design. The Finnish
// reuses the wording of the earlier, already proofread Finnish version of this
// case wherever the content is the same, and is written fresh only where the
// Figma design added something new. Image files and sizes are shared.

type Texts = { alt: string; caption: string };

function img(file: string, width: number, height: number, t: Texts): GalleryImage {
  return { src: `/case/${file}`, width, height, ...t };
}

export const environmentalFigma: CaseFigma = {
  nextSlug: "university-ai-tool",
  lead: "I was the sole designer across several projects at an environmental research institute, rebuilding outdated data systems around how researchers work.",
  meta: [
    { label: "Role", lines: ["Sole UX/UI Designer", "2020–2022"] },
    { label: "My responsibilities", lines: ["UX and interface design", "Lightweight service design", "Discovery with specialists"] },
    { label: "Industry", lines: ["Environmental research", "Monitoring data"] },
    { label: "Application", lines: ["Maps and tables", "Data analytics", "Sample tracking"] },
  ],
  // Only the alt text of the hero is used: the hero is the walkthrough video.
  heroImage: img("syke-water-map.png", 1800, 1205, {
    alt: "Water monitoring prototype with a map of monitoring sites",
    caption: "",
  }),
  heroVideo: {
    src: "/case/video/syke-prototype.mp4",
    poster: "/case/video/syke-prototype-poster.jpg",
    label: "Walkthrough of the water monitoring prototype: map, filters, site details and list view",
    duration: "0:34",
    summary: "Prototype walkthrough: map, filters, site details",
    width: 1440,
    height: 964,
    inLaptop: true,
    browserUrl: "water.monitoring.example",
  },
  glance: [
    { label: "Problem", text: "Researchers managed and analysed critical data with outdated tools and often fell back on Excel just to make sense of it." },
    { label: "My role", text: "The institute's only UX designer. I did the UX and interface design and the discovery work with specialists across several systems." },
    { label: "Solutions", text: "Map and table views in one experience, and analytics views that replace manual Excel work." },
    { label: "Outcome", text: "Several systems rebuilt around how researchers work, with simpler sample tracking and built-in analytics." },
  ],
  situation: {
    heading: "Situation",
    lead: "Researchers relied on outdated tools and fell back on Excel to understand their data",
    text: "An environmental research institute used old systems to manage and analyze critical data. Over several projects between 2020 and 2022 I was brought in as its only UX designer to modernize them, one system at a time.",
    rows: [
      { title: "Outdated tools, Excel as a workaround", body: "Specialists had to turn to Excel to make sense of their data, because the old systems didn't help them see patterns or compare results." },
      { title: "Rebuilding meant rethinking, not copying", body: "Most of the time the old system couldn't simply be given a new interface. I had to rethink how the data and workflows should work and build the new system on that." },
      { title: "Many systems, a small team", body: "A small development team already maintained over 200 different systems, so every project had to be small, clear and quick to put to use." },
    ],
  },
  vision: {
    heading: "Vision",
    lead: "Researchers find, compare and publish results without fighting the interface.",
    cards: [
      { label: "The core problem", text: "Outdated tools made researchers fall back on Excel just to understand their data." },
      { label: "How it should feel", text: "Straightforward. Maps, tables and charts work together, and adding new results feels natural." },
      { label: "User impact", text: "Specialists find, compare and publish results in one place, and spot patterns without exporting data first." },
      { label: "Business impact", text: "Specialists spend less time wrestling with complex processes and workarounds, so their expertise goes to solving the problems that matter. Less manual work lowers operating costs, and several outdated systems have been modernized." },
    ],
  },
  progress: {
    heading: "How the work progressed",
    lead: "I joined as the institute's only UX designer and worked on several separate systems, each with its own specialists.",
    info: [
      { label: "Team", text: "Me as the only designer. The larger projects had a project manager. Smaller ones were ongoing collaboration with the specialists." },
      { label: "Methods", text: "Lightweight discovery, co-design workshops, usability testing, Lean Design" },
    ],
    steps: [
      {
        title: "1. Lean research with the specialists",
        text: "Every system was outdated and needed rebuilding, but rarely as an exact copy. I rethought how the data and workflows should work, starting with a short round of research directly with the system's specialists: gather just enough to start, then learn the rest by building.",
      },
      {
        title: "2. Maps and tables in one view",
        text: "A recurring challenge was combining map and table views into one coherent experience. I worked out how many columns a table could hold before it became hard to use, and gave the map the right features to show different data points clearly without overwhelming the user.",
        figures: [
          {
            images: [
              img("syke-water-map.png", 1800, 1205, { alt: "Water monitoring: map of monitoring sites", caption: "Water monitoring: map" }),
              img("syke-water-list.png", 1800, 1162, { alt: "Water monitoring: list of monitoring sites", caption: "Water monitoring: list" }),
            ],
            caption: "Water monitoring: map and list",
          },
        ],
      },
      {
        title: "3. Designing for data that keeps growing",
        text: "Users added new sampling results directly into the systems, so the data kept growing and changing. I worked closely with the specialists who used the systems daily to make sure the design handled new data without breaking its structure.",
        figures: [
          {
            images: [
              img("syke-zooplankton-map.png", 1800, 1205, { alt: "Zooplankton system: map of sampling sites", caption: "Zooplankton: sampling sites" }),
              img("syke-diatom-map-v2.png", 1800, 1205, { alt: "Diatom system: map of observation sites", caption: "Diatoms: observation sites" }),
              img("syke-redlist.png", 1208, 772, { alt: "Red List of habitat types service", caption: "Red List of habitat types" }),
            ],
            caption: "Zooplankton, diatoms and the Red List of habitat types",
          },
        ],
      },
      {
        title: "4. Analytics instead of Excel",
        text: "In one of the larger projects we went beyond basic interfaces and built analytics views: bar charts, scatter plots and other visualizations. Researchers could spot patterns and understand their data without exporting it first.",
        figures: [
          {
            images: [
              img("syke-graph.png", 1208, 700, { alt: "Observation data analytics: graph view", caption: "Observation data analytics" }),
              img("syke-redlist-mobile.png", 632, 1802, { alt: "Red List of habitat types service on a phone", caption: "Red List service on mobile" }),
            ],
            caption: "Observation data analytics and the Red List service on mobile",
          },
        ],
      },
      {
        title: "5. Working with project structure",
        text: "Projects differed in structure. One had a dedicated project manager who kept the work on track and made sure we were solving the right problems, and I supported that from the design side. Others were smaller and looser, closer to ongoing collaboration with the specialists themselves. Staying close to the people who used the tools day to day made the difference, and designing side by side with them made the work enjoyable too.",
      },
    ],
  },
  outcome: {
    heading: "Outcome",
    lead: "Tools rebuilt around how researchers work",
    text: "These impacts are based on feedback from users during the projects.",
    results: [
      { value: "5+", label: "projects for the same research institute" },
      { value: "3", label: "years of long-term collaboration, 2020–2022" },
    ],
    impact: [
      { title: "Tools rebuilt around how researchers work", body: "We didn't only modernize the look of old systems. Several were rebuilt around how researchers work today, including how they combine map and table data and add new results as their work continues." },
      { title: "Data visualization built into the system", body: "In the largest project, researchers had relied heavily on Excel. Analytics views built into the system let them spot patterns and understand their data faster, without exporting it first." },
      { title: "Easier, clearer sample tracking", body: "The improved interfaces made everyday work easier. Saving new samples and tracking how they changed over time became simpler than in the old systems." },
    ],
  },
  learnings: {
    heading: "Learnings",
    items: [
      { title: "Start design system work earlier", body: "A small development team was already stretched across maintaining over 200 systems, so it was hard to prioritize. I would still push for it earlier, but come with a more realistic starting point: something small and useful enough to prove its value quickly." },
      { title: "A design system also needs capacity and clarity", body: "It isn't only a design decision. It depends on the organization having the capacity and clarity to support it, and much was still unclear, including what level a design system should be for an organization with that many systems." },
    ],
  },
};

// TODO(review): Finnish wording reused from the earlier proofread version of
// this case; only the parts new in the Figma design are written fresh.
export const environmentalFigmaFi: CaseFigma = {
  nextSlug: "university-ai-tool",
  lead: "Olin ainoa suunnittelija useassa ympäristötutkimuslaitoksen projektissa ja uudistin vanhentuneita datajärjestelmiä sen mukaan, miten tutkijat työskentelevät.",
  meta: [
    { label: "Rooli", lines: ["Ainoa UX/UI-suunnittelija", "2020–2022"] },
    { label: "Vastuualueeni", lines: ["UX- ja käyttö­liittymä­suunnittelu", "Kevyt palvelumuotoilu", "Kartoitus asiantuntijoiden kanssa"] },
    { label: "Ala", lines: ["Ympäristötutkimus", "Seurantadata"] },
    { label: "Sovellus", lines: ["Kartat ja taulukot", "Data-analytiikka", "Näytteiden seuranta"] },
  ],
  heroImage: img("syke-water-map.png", 1800, 1205, {
    alt: "Vesien seurannan prototyyppi, jossa on kartta seurantapaikoista",
    caption: "",
  }),
  heroVideo: {
    src: "/case/video/syke-prototype.mp4",
    poster: "/case/video/syke-prototype-poster.jpg",
    label: "Esittely vesien seurannan prototyypistä: kartta, suodattimet, seurantapaikan tiedot ja listanäkymä",
    duration: "0:34",
    summary: "Prototyypin esittely: kartta, suodattimet, seurantapaikan tiedot",
    width: 1440,
    height: 964,
    inLaptop: true,
    browserUrl: "water.monitoring.example",
  },
  glance: [
    { label: "Ongelma", text: "Tutkijat hallitsivat ja analysoivat kriittistä dataansa vanhentuneilla työkaluilla ja turvautuivat usein Exceliin, jotta datasta sai edes jotain selvää." },
    { label: "Roolini", text: "Laitoksen ainoa UX-suunnittelija. Vastasin UX- ja käyttöliittymäsuunnittelusta sekä asiantuntijoiden kanssa tehdystä esiselvityksestä usean järjestelmän parissa." },
    { label: "Ratkaisut", text: "Kartta- ja taulukkonäkymät yhtenä kokonaisuutena sekä analytiikkanäkymät, jotka korvaavat käsin tehtyä Excel-työtä." },
    { label: "Lopputulos", text: "Useita järjestelmiä rakennettiin uudelleen sen mukaan, miten tutkijat työskentelevät. Näytteiden seuranta helpottui, ja analytiikka tuli osaksi järjestelmää." },
  ],
  situation: {
    heading: "Lähtötilanne",
    lead: "Tutkijat turvautuivat vanhentuneisiin työkaluihin ja Exceliin ymmärtääkseen dataansa",
    text: "Ympäristötutkimuslaitos hallitsi ja analysoi kriittistä dataansa vanhoilla järjestelmillä. Vuosina 2020–2022 tein laitokselle useita projekteja ainoana UX-suunnittelijana ja uudistin näitä työkaluja yksi järjestelmä kerrallaan.",
    rows: [
      { title: "Vanhentuneet työkalut, Excel apuna", body: "Asiantuntijat joutuivat turvautumaan Exceliin, jotta datasta sai selvää, koska vanhat järjestelmät eivät auttaneet näkemään kuvioita tai vertailemaan tuloksia." },
      { title: "Uudelleenrakentaminen tarkoitti uudelleenajattelua, ei kopiointia", body: "Useimmiten vanhaa järjestelmää ei voinut vain pukea uuteen käyttöliittymään. Piti miettiä uudelleen, miten datan ja työnkulkujen oikeasti kuuluisi toimia, ja rakentaa uusi järjestelmä sen pohjalta." },
      { title: "Monta järjestelmää, pieni tiimi", body: "Pieni kehitystiimi ylläpiti jo yli 200:aa eri järjestelmää, joten jokaisen projektin piti olla pieni, selkeä ja nopeasti käyttöön otettavissa." },
    ],
  },
  vision: {
    heading: "Visio",
    lead: "Tutkijat löytävät, vertailevat ja julkaisevat tuloksia ilman, että käyttöliittymä on jatkuvasti tiellä.",
    cards: [
      { label: "Ydinongelma", text: "Vanhentuneiden työkalujen takia tutkijat turvautuivat Exceliin, jotta datasta sai edes jotain selvää." },
      { label: "Miltä sen pitäisi tuntua", text: "Suoraviivaiselta. Kartat, taulukot ja kuvaajat toimivat yhdessä, ja uusien tulosten lisääminen tuntuu luontevalta." },
      { label: "Vaikutus käyttäjille", text: "Asiantuntijat löytävät, vertailevat ja julkaisevat tuloksia yhdessä paikassa ja huomaavat kuviot ilman, että dataa tarvitsee ensin viedä muualle." },
      { label: "Vaikutus organisaatiolle", text: "Asiantuntijat käyttävät vähemmän aikaa monimutkaisiin prosesseihin ja kiertoteihin, joten heidän osaamisensa riittää niihin ongelmiin, joilla on merkitystä. Vähäisempi käsityö laskee käyttökustannuksia, ja useita vanhentuneita järjestelmiä on uudistettu." },
    ],
  },
  progress: {
    heading: "Työn eteneminen",
    lead: "Tulin laitokselle ainoana UX-suunnittelijana ja työskentelin usean erillisen järjestelmän parissa, joilla kullakin oli omat asiantuntijansa.",
    info: [
      { label: "Tiimi", text: "Minä ainoana suunnittelijana. Isommissa projekteissa oli projektipäällikkö. Pienemmät olivat jatkuvaa yhteistyötä asiantuntijoiden kanssa." },
      { label: "Menetelmät", text: "Kevyt kartoitus, yhteissuunnittelun työpajat, käytettävyystestaus, Lean-suunnittelu" },
    ],
    steps: [
      {
        title: "1. Kevyt tutkimus asiantuntijoiden kanssa",
        text: "Jokainen järjestelmä oli vanhentunut ja piti rakentaa uudelleen, mutta harvoin täsmälleen vanhan kopiona. Mietin uudelleen, miten datan ja työnkulkujen kuuluu toimia, ja aloitin lyhyellä tutkimuskierroksella suoraan järjestelmän asiantuntijoiden kanssa: kerätään vain sen verran, että pääsee liikkeelle, ja opitaan loput rakentamalla.",
      },
      {
        title: "2. Kartta ja taulukko samassa näkymässä",
        text: "Useissa järjestelmissä toistuva haaste oli karttanäkymien ja taulukkonäkymien yhdistäminen yhdeksi johdonmukaiseksi kokonaisuudeksi. Selvitin, kuinka monta saraketta taulukossa voi olla, ennen kuin sitä on vaikea käyttää, ja mitä ominaisuuksia karttanäkymä tarvitsee, jotta eri tyyppiset datapisteet erottuvat selvästi ilman, että käyttäjä hukkuu informaatioon.",
        figures: [
          {
            images: [
              img("syke-water-map.png", 1800, 1205, { alt: "Vesien seuranta: seurantapaikkojen kartta", caption: "Vesien seuranta, kartta" }),
              img("syke-water-list.png", 1800, 1162, { alt: "Vesien seuranta: seurantapaikkojen lista", caption: "Vesien seuranta, lista" }),
            ],
            caption: "Vesien seuranta: kartta ja lista",
          },
        ],
      },
      {
        title: "3. Suunnittelu jatkuvasti kasvavalle datalle",
        text: "Käyttäjät lisäsivät uusia näytteenottotuloksia suoraan järjestelmiin, joten data kasvoi ja muuttui jatkuvasti. Tein tiivistä yhteistyötä järjestelmiä päivittäin käyttävien asiantuntijoiden kanssa, jotta suunnittelu kestäisi uuden datan lisäämisen rikkoutumatta.",
        figures: [
          {
            images: [
              img("syke-zooplankton-map.png", 1800, 1205, { alt: "Eläinplanktonjärjestelmä: näytteenottopaikkojen kartta", caption: "Eläinplankton: näytteenottopaikat" }),
              img("syke-diatom-map-v2.png", 1800, 1205, { alt: "Piilevätietojärjestelmä: havaintopaikkojen kartta", caption: "Piilevät: havaintopaikat" }),
              img("syke-redlist.png", 1208, 772, { alt: "Luontotyyppien uhanalaisuuden palvelu (punainen lista)", caption: "Luontotyyppien punainen lista" }),
            ],
            caption: "Eläinplankton, piilevät ja luontotyyppien punainen lista",
          },
        ],
      },
      {
        title: "4. Analytiikka Excelin tilalle",
        text: "Yhdessä isoimmista projekteista menimme perusnäkymiä pidemmälle ja rakensimme analytiikkanäkymät: pylväs- ja hajontakaaviot sekä muita visualisointeja. Tutkijat huomasivat kuviot ja ymmärsivät datansa ilman, että sitä tarvitsi ensin viedä muualle.",
        figures: [
          {
            images: [
              img("syke-graph.png", 1208, 700, { alt: "Havaintodatan analytiikka: kuvaajanäkymä", caption: "Havaintodatan analytiikka" }),
              img("syke-redlist-mobile.png", 632, 1802, { alt: "Luontotyyppien uhanalaisuuden palvelu puhelimella", caption: "Punaisen listan palvelu mobiilissa" }),
            ],
            caption: "Havaintodatan analytiikka ja punaisen listan palvelu mobiilissa",
          },
        ],
      },
      {
        title: "5. Työskentely projektien erilaisten rakenteiden kanssa",
        text: "Projektien rakenne vaihteli. Yhdessä oli oma projektipäällikkö, joka piti työn raiteillaan ja varmisti, että ratkaisimme oikeita ongelmia, ja tuin häntä suunnittelun puolelta. Muut projektit olivat pienempiä ja väljempiä, lähempänä epävirallista jatkuvaa yhteistyötä asiantuntijoiden kanssa. Ero syntyi siitä, että pysyin lähellä päivittäin työkalua käyttäviä asiantuntijoita. Työ oli vaativaa, ja rinta rinnan heidän kanssaan suunnittelu oli myös hauskaa.",
      },
    ],
  },
  outcome: {
    heading: "Lopputulos",
    lead: "Työkalut rakennettu tutkijoiden työn ympärille",
    text: "Nämä vaikutukset perustuvat palautteeseen, jota keräsimme suoraan käyttäjiltä projektien aikana.",
    results: [
      { value: "5+", label: "projektia samalle tutkimuslaitokselle" },
      { value: "3", label: "vuotta pitkäaikaista yhteistyötä, 2020–2022" },
    ],
    impact: [
      { title: "Työkalut tutkijoiden työn ympärille", body: "Emme uudistaneet pelkästään vanhojen järjestelmien ulkoasua. Rakensimme useita niistä uudelleen sen mukaan, miten tutkijat nykyään työskentelevät: miten he yhdistävät kartta- ja taulukkodataa ja miten he lisäävät uusia tuloksia työn edetessä." },
      { title: "Datavisualisointi osaksi järjestelmää", body: "Näistä projekteista suurimmassa tutkijat olivat turvautuneet paljon Exceliin ymmärtääkseen dataansa. Rakensimme järjestelmään analytiikkanäkymät, joista kuviot ja poikkeamat huomaa nopeammin ilman, että dataa tarvitsee ensin viedä muualle." },
      { title: "Näytteiden seuranta helpompaa ja selkeämpää", body: "Parannetut käyttöliittymät helpottivat asiantuntijoiden arkityötä. Uusien näytteiden tallentaminen ja niiden muutosten seuraaminen ajan mittaan oli paljon yksinkertaisempaa kuin vanhoissa järjestelmissä." },
    ],
  },
  learnings: {
    heading: "Opit",
    items: [
      { title: "Aloita Design System -työ aiemmin", body: "Pieni kehitystiimi ylläpiti jo yli 200:aa eri järjestelmää, joten priorisointi oli vaikeaa. Ajaisin asiaa edelleen aiemmin, mutta lähtisin liikkeelle realistisemmin: pienellä ja riittävän hyödyllisellä kokonaisuudella, joka osoittaa arvonsa nopeasti." },
      { title: "Design System tarvitsee myös kapasiteettia ja selkeyttä", body: "Se ei ole pelkkä suunnittelupäätös. Organisaatiolla pitää olla kapasiteettia ja selkeyttä sen tukemiseen, ja paljon oli vielä epäselvää, esimerkiksi se, millä tasolla Design System kannattaisi rakentaa organisaatiolle, jolla on niin monta järjestelmää." },
    ],
  },
};
