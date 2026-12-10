import type { CaseFigma, GalleryImage } from "./types";

// The Industrial Data Platform page as designed in Figma ("Use case
// Industrial"). English copy is taken from the design. The Finnish reuses the
// wording of the earlier, proofread Finnish version of this case wherever the
// content is the same, and is written fresh only where the design added
// something new.

type Texts = { alt: string; caption: string };

function img(file: string, width: number, height: number, t: Texts): GalleryImage {
  return { src: `/case/${file}`, width, height, ...t };
}

const VIDEO = "/case/video";

export const industrialFigma: CaseFigma = {
  nextSlug: "education-platform",
  lead: "I was the only designer on an international chemical company's data platform. Clearer data helped customers use less chemical, at best under half of what they used before.",
  meta: [
    { label: "Role", lines: ["Sole Designer", "2021–2023"] },
    { label: "My responsibilities", lines: ["UX and interface design", "Design Systems"] },
    { label: "Industry", lines: ["Industrial", "Chemicals", "Water treatment"] },
    { label: "Application", lines: ["Dashboards", "Reporting", "Calculation"] },
  ],
  heroImage: img("ind-dash-cards.webp", 2880, 2240, {
    alt: "The platform's dashboard: visual cards with a KPI, trend plot, gauge and line chart",
    caption: "",
  }),
  heroVideo: {
    src: `${VIDEO}/kem-autosave-demo.mp4`,
    poster: `${VIDEO}/kem-autosave-poster.jpg`,
    label: "Screen recording of dragging, resizing and auto-saving widgets on the dashboard page",
    duration: "0:41",
    summary: "Dashboard: dragging, resizing and auto-save",
    width: 1440,
    height: 900,
    inLaptop: true,
    browserUrl: "platform.example.com",
    phonePrefix: "ind",
  },
  glance: [
    { label: "Problem", text: "Hard-to-read data and slow manual processes left customers unsure how much to dose and order, and the company unsure how to sell more and serve them better." },
    { label: "My role", text: "Sole designer on the platform. I took over from the previous designer and owned the whole experience." },
    { label: "Solutions", text: "Visual cards, a five-step calculation tool, auto-save, an alert system and a design system in Figma." },
    { label: "Outcome", text: "Faster, clearer data, calculations the whole team can run, and no more lost work." },
  ],
  situation: {
    heading: "Situation",
    lead: "Customers couldn't tell how much chemical to dose and order, and the company couldn't see what its customers needed.",
    text: "A chemical company supplies plants and monitors their tanks and dosing equipment remotely. The data was hard to read and the processes around it slow and manual. Customers couldn't be sure how much to dose or order, so chemicals, time and money were wasted. The company, in turn, saw little of what customers needed, which made it harder to sell well and to serve them better.",
    rows: [
      { title: "Dosing and ordering were guesswork", body: "Unclear data meant customers couldn't be sure how much to dose or order, so chemicals and time were wasted and costs grew." },
      { title: "Customer needs were hard to see", body: "The company saw little of what its customers needed, which made it harder to sell well and to serve them better." },
      { title: "The work was complex and costly to get wrong", body: "Experts did demanding calculations by hand, and a missed save or a dropped connection could lose their work." },
    ],
  },
  vision: {
    heading: "Vision",
    lead: "Customers see their process clearly, so they act with confidence and use only what they need.",
    cards: [
      { label: "The core problem", text: "Customers couldn't read their data well enough to trust a dosing or ordering decision." },
      { label: "How it should feel", text: "Clear and calm. The situation is visible at a glance and the next step is obvious." },
      { label: "User impact", text: "Customers know how much to dose and order, experts find what they need at a glance, and no work is lost." },
      { label: "Business impact", text: "Lower costs from less chemical waste and less time spent on routine work. For the company, sales conversations move from the chemical bill to the total cost of the process, with savings shown in data and euros, plus a clearer view of customer needs and higher customer satisfaction." },
    ],
  },
  progress: {
    heading: "How the work progressed",
    lead: "I took over from the previous designer and worked in short cycles with the specialists and factory workers who use the tool every day.",
    info: [
      { label: "Team", text: "Me as the only designer, with a project manager and four developers" },
      { label: "Methods", text: "Co-design with experts, interviews, usability testing, discovery research" },
    ],
    steps: [
      {
        title: "1. Interviews: what different users need",
        text: "I interviewed customers, field service experts and salespeople across Europe and the US. A few interviews were enough to show what got in the way most: work lost to a missed save, and widgets that were hard to browse and compare.",
      },
      {
        title: "2. A clearer dashboard",
        text: "Dashboard panels became visual cards, and each widget gets a preview before it is added. The old list stayed beside the cards, so people could switch at their own pace, and they did.",
        compare: {
          before: img("kem-widgets-before.png", 1800, 1386, { alt: "Before: the Edit dashboard panel lists the widgets only as blue name bars", caption: "Before: widgets as a plain list" }),
          after: img("ind-dash-cards.webp", 2880, 2240, { alt: "After: the widgets as visual cards with a preview, and the list view still available", caption: "After: the dashboard as visual cards" }),
          beforeLabel: "Before: widgets as a plain list",
          afterLabel: "After: the dashboard as visual cards",
          dragLabel: "Drag to compare",
          startAt: 87,
          sliderLabel: "Compare the dashboard before and after",
        },
      },
      {
        title: "3. A calculation tool designed with an expert",
        text: "A calculation expert did the dosing calculations in Excel. We designed a five-step tool together, with a custom formula for the exceptions the standard steps can't cover.",
        figures: [
          {
            images: [
              img("kem-calc-1.png", 2086, 1468, { alt: "Step 1 of the calculation tool: choosing the site, process area, dosing unit and calculation type", caption: "1 Target" }),
              img("kem-calc-2.png", 2086, 1468, { alt: "Step 2: choosing the time range and picking datapoints", caption: "2 Data" }),
              img("kem-calc-3.png", 2086, 1468, { alt: "Step 3: input values filled in from the data", caption: "3 Input values" }),
            ],
            caption: "Step by step (reconstruction)",
            video: { src: `${VIDEO}/kem-calculation-demo.mp4`, width: 1440, height: 900, label: "Screen recording of the five-step calculation tool", caption: "Demo: the five-step calculation tool" },
          },
        ],
      },
      {
        title: "4. Designing the dashboard edit mode",
        text: "The dashboard is a grid, and edit mode needs rules that keep it tidy while people drag widgets around. Every widget has a set size: Trend plot, Cross-correlation, Box plot and Datapoint table take two slots because they need width to be read, while Indicator, KPI box, Distribution and Traffic light take one. A row has five slots, or six when the side navigation is hidden. Empty slots show as pale \"Drop widget here\" placeholders, so users see where a widget fits. When a wide widget is dragged over a slot, the neighbouring slot slides aside and the target widens to two slots. After the drop, the rest of the row stays free for smaller widgets. A widget can also be resized by dragging its edge. It snaps to one or two slots and only grows when the next slot is free. The video is an interactive prototype of this logic.",
        figures: [
          {
            images: [],
            caption: "",
            video: { src: `${VIDEO}/kem-autosave-demo.mp4`, width: 1440, height: 900, label: "Screen recording of dragging widgets onto the dashboard grid, resizing a widget by its edge and turning auto-save on", caption: "Prototype: dragging, resizing and auto-save in the Edit dashboard panel" },
          },
        ],
      },
      {
        title: "5. Auto-save",
        text: "Work was lost when a save was missed or the connection dropped, especially at remote plants. Auto-save is a toggle, so people who like to try changes first can still save by hand.",
        figures: [
          {
            images: [
              img("ind-autosave-history.webp", 2880, 2240, { alt: "Auto-save on, with the version history listing earlier autosaved versions", caption: "Auto-save with version history" }),
              img("ind-share.webp", 2880, 2240, { alt: "The Share dashboard panel with people, their access and a copy link", caption: "Sharing a dashboard" }),
            ],
            caption: "Auto-save with version history, and sharing a dashboard",
          },
        ],
      },
      {
        title: "6. An alert system as a side project",
        text: "A separate project for tank levels and fault situations: a desktop app and a touch-screen version at the plants. Every state has a text label as well as a colour, and the plant screen is built for fingers.",
        figures: [
          {
            images: [
              img("kem-alert-illustration.jpg", 2048, 1274, { alt: "Illustration of a process operator acknowledging an alert on a touchscreen mounted on a dosing unit", caption: "Used at the plant: a quick tap to acknowledge" }),
              img("kem-alert-plant.png", 2560, 1600, { alt: "Plant touch screen: an alert banner with a large acknowledge button, recommendations, three separate cards for base layer, top layer and water circuit with a title and an icon status label, and a large bottom navigation", caption: "Plant touch screen" }),
              img("kem-alert-1.png", 2560, 1560, { alt: "Desktop app status view: risk forecast, recommended actions and colour-coded states with text labels", caption: "Desktop app: status and alert levels" }),
            ],
            caption: "The alert system: plant screen and desktop app (reconstruction)",
          },
        ],
      },
      {
        title: "7. The finished platform",
        text: "Everything shown here was released, on desktop and mobile.",
        figures: [
          {
            images: [
              img("kem-datapoints.png", 1045, 687, { alt: "The datapoints view on desktop", caption: "Datapoints" }),
              img("kem-mob-a2.png", 253, 468, { alt: "The platform on a phone: a list of datapoints", caption: "Mobile" }),
              img("kem-mob-b.png", 269, 495, { alt: "The platform on a phone: navigation", caption: "Mobile navigation" }),
            ],
            caption: "Datapoints on desktop and mobile",
          },
        ],
      },
    ],
  },
  toolShift: {
    heading: "Design system",
    lead: "A design system the whole team could build on",
    paragraphs: [
      "The work lived in three tools: Sketch for design, Abstract for versions and InVision for clickable prototypes. Every change had to be made three times. Developers built their own solutions that the designs never showed, and the library of ready parts was messy to use.",
      "I suggested moving to Figma, where one tool replaced three paid ones. The automatic import broke the components, so I rebuilt them and sorted components and tokens into clear folders. Designers and developers finally worked in the same place, and handovers got faster.",
    ],
    label: "Every change, three times",
    from: ["Sketch", "Abstract", "InVision"],
    to: "Figma",
  },
  outcome: {
    heading: "Outcome",
    lead: "Less manual work, more trust in the tool",
    text: "When the dose is exactly right, costs come down and the process stays under control. The right dose comes from following the process with reliable data, and customers and experts made those decisions in the views I designed.",
    results: [
      { work: "Calculation tool", enabled: "Experts calculated the right dose step by step", value: "55 %", label: "less chemical: under half of what was used before" },
      { work: "Calculation tool", enabled: "The dose matched what the process actually needed", value: "15 %", label: "saved with no loss in cleaning quality" },
      { work: "Dashboards and reports", enabled: "The process was visible around the clock, so staff no longer had to dose by hand", value: "19 %", label: "of the chemical was no longer needed, and routine work dropped" },
    ],
    quote: "Now we know what's happening around the clock. The dashboards are great and the reports precise.",
    quoteSource: "A plant's process expert, on dosing moving from manual to automatic",
    impact: [
      { title: "Faster, clearer data", body: "Specialists no longer read long text lists. Information that took scanning is understood in seconds." },
      { title: "Calculations for more people", body: "The calculation window guides step by step, so more than the most experienced can run them." },
      { title: "Less lost work", body: "Auto-save removed an everyday frustration: a missed save or a dropped connection." },
      { title: "Lighter on the environment", body: "Dosing by what the process needs avoids overdosing, so less chemical residue ends up in the treated water and less sludge has to be hauled away." },
      { title: "Time for foresight, not firefighting", body: "With dosing running automatically and the process visible around the clock, experts spend less time on routine checks and more on spotting problems early and fixing their root causes." },
      { title: "One tool for the team", body: "Designers and developers in one tool made handovers faster and daily work smoother." },
    ],
  },
  learnings: {
    heading: "Learnings",
    items: [
      { title: "Metrics tied to business numbers", body: "The interviews showed what to fix, but not how much it helped. I would tie the work to the company's existing KPIs and follow a few light metrics straight from the system." },
      { title: "Document the process", body: "I have images of the old views, but no sketches or workshop photos. Sketches and workshops are what show how a solution came about, so today I document from day one." },
      { title: "Prototypes you can try", body: "Static images can't be tried. A working prototype built with AI tools would let the expert test the calculation tool with real data before development." },
      { title: "A design system needs an owner", body: "A Storybook library existed, but there was no agreed process. I would agree from the start who decides on new components, how they are documented, and how Figma and Storybook stay in step." },
    ],
  },
};

// TODO(review): Finnish wording reused from the earlier proofread version of
// this case; only the parts new in the Figma design are written fresh.
export const industrialFigmaFi: CaseFigma = {
  nextSlug: "education-platform",
  lead: "Olin kansainvälisen kemianteollisuuden yrityksen data-alustan ainoa suunnittelija. Selkeämpi data auttoi asiakkaita käyttämään vähemmän kemikaalia, parhaimmillaan alle puolet entisestä.",
  meta: [
    { label: "Rooli", lines: ["Ainoa suunnittelija", "2021–2023"] },
    { label: "Vastuualueeni", lines: ["UX- ja käyttöliittymäsuunnittelu", "Design System"] },
    { label: "Ala", lines: ["Teollisuus", "Kemikaalit", "Vedenkäsittely"] },
    { label: "Sovellus", lines: ["Dashboardit", "Raportointi", "Laskenta"] },
  ],
  heroImage: img("ind-dash-cards.webp", 2880, 2240, {
    alt: "Alustan dashboard: visuaalisia kortteja, joissa KPI, trendikuvaaja, mittari ja viivakaavio",
    caption: "",
  }),
  heroVideo: {
    src: `${VIDEO}/kem-autosave-demo.mp4`,
    poster: `${VIDEO}/kem-autosave-poster.jpg`,
    label: "Näytön tallenne widgettien raahaamisesta, koon muuttamisesta ja automaattisesta tallennuksesta dashboard-sivulla",
    duration: "0:41",
    summary: "Dashboard: raahaus, koon muutos ja automaattinen tallennus",
    width: 1440,
    height: 900,
    inLaptop: true,
    browserUrl: "platform.example.com",
    phonePrefix: "ind",
  },
  glance: [
    { label: "Ongelma", text: "Data oli vaikealukuista ja työvaiheet hitaita. Asiakkaat eivät tienneet, paljonko kemikaalia kannattaa annostella ja tilata, eikä yritys tiennyt, miten palvella heitä paremmin ja myydä enemmän." },
    { label: "Roolini", text: "Alustan ainoa suunnittelija. Jatkoin edellisen suunnittelijan työtä ja vastasin koko alustasta." },
    { label: "Ratkaisut", text: "Visuaaliset kortit, viisivaiheinen laskentatyökalu, automaattinen tallennus, hälytysjärjestelmä ja Design System Figmassa." },
    { label: "Lopputulos", text: "Data on nopeampaa ja selkeämpää, laskelmia pystyy tekemään koko tiimi, eikä työ enää katoa." },
  ],
  situation: {
    heading: "Lähtötilanne",
    lead: "Asiakkaat eivät tienneet, kuinka paljon kemikaalia annostella ja tilata, eikä yritys nähnyt, mitä asiakkaat tarvitsivat.",
    text: "Kemianteollisuuden yritys toimittaa kemikaaleja tehtaille ja seuraa niiden säiliöitä ja annostelulaitteita etänä. Data oli vaikealukuista, ja sen ympärillä olevat prosessit olivat hitaita ja käsityövaltaisia. Asiakkaat eivät voineet olla varmoja annostelusta tai tilausmääristä, joten kemikaaleja, aikaa ja rahaa meni hukkaan. Yritys puolestaan tiesi vähän siitä, mitä asiakkaat tarvitsivat, ja se vaikeutti sekä myyntiä että palvelua.",
    rows: [
      { title: "Annostelu ja tilaaminen olivat arvailua", body: "Epäselvän datan takia asiakkaat eivät voineet olla varmoja annostelusta tai tilausmäärästä. Kemikaalia ja aikaa meni hukkaan, ja kustannukset nousivat." },
      { title: "Asiakkaiden tarpeet eivät näkyneet yritykselle", body: "Yritys tiesi vähän siitä, mitä asiakkaat tarvitsivat, ja se vaikeutti sekä myyntiä että asiakkaiden palvelemista." },
      { title: "Työ oli monimutkaista ja virheet kalliita", body: "Asiantuntijat tekivät vaativia laskelmia käsin, ja unohtunut tallennus tai katkennut yhteys saattoi hävittää heidän työnsä." },
    ],
  },
  vision: {
    heading: "Visio",
    lead: "Asiakkaat näkevät prosessinsa selvästi, toimivat varmoin mielin ja käyttävät vain sen, mitä tarvitsevat.",
    cards: [
      { label: "Ydinongelma", text: "Asiakkaat eivät osanneet lukea dataansa niin hyvin, että olisivat luottaneet annostelu- tai tilauspäätökseensä." },
      { label: "Miltä sen pitäisi tuntua", text: "Selkeältä ja rauhalliselta. Tilanne näkyy yhdellä silmäyksellä, ja seuraava toimenpide on selvä." },
      { label: "Vaikutus käyttäjille", text: "Asiakkaat tietävät, kuinka paljon annostella ja tilata, asiantuntijat löytävät tarvitsemansa yhdellä silmäyksellä, eikä työ katoa." },
      { label: "Vaikutus organisaatiolle", text: "Kustannukset pienenevät, kun kemikaalia menee vähemmän hukkaan ja rutiinityöhön kuluu vähemmän aikaa. Myyntikeskusteluissa ei puhuta enää pelkästä kemikaalilaskusta vaan koko prosessin kokonaiskustannuksista, ja säästöt osoitetaan datalla ja euroilla. Lisäksi yritys ymmärtää asiakkaiden tarpeet paremmin ja saa tyytyväisempiä asiakkaita." },
    ],
  },
  progress: {
    heading: "Työn eteneminen",
    lead: "Jatkoin edellisen suunnittelijan työtä ja työskentelin lyhyissä jaksoissa työkalua päivittäin käyttävien asiantuntijoiden ja tehdastyöntekijöiden kanssa.",
    info: [
      { label: "Tiimi", text: "Minä ainoana suunnittelijana, projektipäällikkö ja neljä kehittäjää" },
      { label: "Menetelmät", text: "Yhteissuunnittelu asiantuntijoiden kanssa, haastattelut, käytettävyystestaus, esitutkimus" },
    ],
    steps: [
      {
        title: "1. Haastattelut: mitä eri käyttäjät tarvitsevat",
        text: "Haastattelin asiakkaita, kenttähuollon asiantuntijoita ja myyjiä eri puolilla Eurooppaa ja Yhdysvalloissa. Jo muutama haastattelu paljasti suurimmat ongelmat: tallentamatta jäänyt työ katosi, ja widgettejä oli vaikea selata ja vertailla.",
      },
      {
        title: "2. Selkeämpi dashboard",
        text: "Dashboardin paneelit muuttuivat visuaalisiksi korteiksi, ja jokaisesta widgetistä näkee esikatselun ennen lisäämistä. Vanha lista jäi korttien rinnalle, joten käyttäjät saattoivat siirtyä omaan tahtiinsa. He myös siirtyivät.",
        compare: {
          before: img("kem-widgets-before.png", 1800, 1386, { alt: "Ennen: Edit dashboard -paneelissa widgetit näkyvät vain sinisinä nimipalkkeina", caption: "Ennen: widgetit pelkkänä listana" }),
          after: img("ind-dash-cards.webp", 2880, 2240, { alt: "Jälkeen: widgetit visuaalisina kortteina esikatselukuvineen, ja listanäkymä yhä käytössä", caption: "Jälkeen: dashboard visuaalisina kortteina" }),
          beforeLabel: "Ennen: widgetit pelkkänä listana",
          afterLabel: "Jälkeen: dashboard visuaalisina kortteina",
          dragLabel: "Vedä vertaillaksesi",
          startAt: 87,
          sliderLabel: "Vertaa dashboardia ennen ja jälkeen",
        },
      },
      {
        title: "3. Laskentatyökalu yhdessä asiantuntijan kanssa",
        text: "Laskenta-asiantuntija teki annostelulaskelmat Excelissä. Suunnittelimme yhdessä viisivaiheisen työkalun, johon voi kirjoittaa oman kaavan tapauksiin, joita vakiovaiheet eivät kata.",
        figures: [
          {
            images: [
              img("kem-calc-1.png", 2086, 1468, { alt: "Laskentatyökalun vaihe 1: tehtaan, prosessialueen, annostelulaitteen ja laskentatyypin valinta", caption: "1 Kohde" }),
              img("kem-calc-2.png", 2086, 1468, { alt: "Vaihe 2: aikavälin ja datapisteiden valinta", caption: "2 Data" }),
              img("kem-calc-3.png", 2086, 1468, { alt: "Vaihe 3: datasta täytetyt lähtöarvot", caption: "3 Lähtöarvot" }),
            ],
            caption: "Vaihe vaiheelta (rekonstruktio)",
            video: { src: `${VIDEO}/kem-calculation-demo.mp4`, width: 1440, height: 900, label: "Näytön tallenne viisivaiheisesta laskentatyökalusta", caption: "Esittely: viisivaiheinen laskentatyökalu" },
          },
        ],
      },
      {
        title: "4. Dashboardin muokkaustilan suunnittelu",
        text: "Dashboard on ruudukko, ja muokkaustilaan tarvittiin säännöt, jotka pitävät sen siistinä, kun widgettejä raahataan ympäriinsä. Jokaisella widgetillä on vakiokoko: Trend plot, Cross-correlation, Box plot ja Datapoint table vievät kaksi paikkaa, koska ne tarvitsevat leveyttä ollakseen luettavia, ja Indicator, KPI box, Distribution ja Traffic light yhden. Rivillä on viisi paikkaa, tai kuusi, kun sivunavigaatio on piilotettu. Tyhjät paikat näkyvät vaaleina Drop widget here -pohjina, joten käyttäjä näkee, mihin widget mahtuu. Kun leveää widgettiä raahataan paikan päälle, viereinen paikka väistyy sivuun ja kohde levenee kahden paikan levyiseksi. Pudotuksen jälkeen rivin loppuosa jää vapaaksi pienemmille widgeteille. Widgetin kokoa voi myös muuttaa vetämällä reunasta. Se napsahtaa yhden tai kahden paikan kokoon ja kasvaa vain, jos seuraava paikka on vapaa. Video on interaktiivinen prototyyppi tästä logiikasta.",
        figures: [
          {
            images: [],
            caption: "",
            video: { src: `${VIDEO}/kem-autosave-demo.mp4`, width: 1440, height: 900, label: "Näytön tallenne widgettien raahaamisesta dashboardin ruudukkoon, widgetin koon muuttamisesta reunasta ja automaattisen tallennuksen päälle kytkemisestä", caption: "Prototyyppi: raahaus, koon muutos ja automaattinen tallennus Edit dashboard -paneelissa" },
          },
        ],
      },
      {
        title: "5. Automaattinen tallennus",
        text: "Työ katosi, kun tallennus unohtui tai yhteys katkesi, erityisesti etätehtailla. Automaattisen tallennuksen voi kytkeä pois päältä, jolloin muutoksia voi kokeilla ensin ja tallentaa vasta sitten käsin.",
        figures: [
          {
            images: [
              img("ind-autosave-history.webp", 2880, 2240, { alt: "Automaattinen tallennus päällä ja versiohistoria, jossa aiemmat automaattisesti tallennetut versiot", caption: "Automaattinen tallennus ja versiohistoria" }),
              img("ind-share.webp", 2880, 2240, { alt: "Dashboardin jakaminen: henkilöt, heidän oikeutensa ja linkin kopiointi", caption: "Dashboardin jakaminen" }),
            ],
            caption: "Automaattinen tallennus ja versiohistoria sekä dashboardin jakaminen",
          },
        ],
      },
      {
        title: "6. Hälytysjärjestelmä sivuprojektina",
        text: "Erillinen projekti säiliöiden pinnoille ja vikatilanteille: työpöytäsovellus ja kosketusnäytöllinen versio tehtaille. Jokaisella tilalla on värin lisäksi tekstimerkintä, ja tehtaan näyttö on suunniteltu sormella käytettäväksi.",
        figures: [
          {
            images: [
              img("kem-alert-illustration.jpg", 2048, 1274, { alt: "Kuvitus prosessinhoitajasta, joka kuittaa hälytyksen annostelulaitteeseen kiinnitetyltä kosketusnäytöltä", caption: "Käytössä tehtaalla: nopea napautus kuittaa" }),
              img("kem-alert-plant.png", 2560, 1600, { alt: "Tehtaan kosketusnäyttö: hälytyspalkki ja iso kuittauspainike, suositukset sekä perus-, pinta- ja vesikierron omat otsikoidut kortit tilamerkintöineen ja iso alanavigaatio", caption: "Tehtaan kosketusnäyttö" }),
              img("kem-alert-1.png", 2560, 1560, { alt: "Työpöytäsovelluksen tilanäkymä: riskiennuste, suositellut toimenpiteet ja värikoodatut tilat tekstimerkintöineen", caption: "Työpöytäsovellus: tila ja hälytystasot" }),
            ],
            caption: "Hälytysjärjestelmä: tehtaan näyttö ja työpöytäsovellus (rekonstruktio)",
          },
        ],
      },
      {
        title: "7. Valmis alusta",
        text: "Kaikki tässä esitelty julkaistiin sekä työpöytä- että mobiiliversiona.",
        figures: [
          {
            images: [
              img("kem-datapoints.png", 1045, 687, { alt: "Datapisteet-näkymä työpöydällä", caption: "Datapisteet" }),
              img("kem-mob-a2.png", 253, 468, { alt: "Alusta puhelimella: datapisteiden lista", caption: "Mobiili" }),
              img("kem-mob-b.png", 269, 495, { alt: "Alusta puhelimella: navigaatio", caption: "Mobiilinavigaatio" }),
            ],
            caption: "Datapisteet työpöydällä ja mobiilissa",
          },
        ],
      },
    ],
  },
  toolShift: {
    heading: "Design System",
    lead: "Design System, jonka varaan koko tiimi pystyi rakentamaan",
    paragraphs: [
      "Työ jakautui kolmeen työkaluun: Sketch suunnitteluun, Abstract versioihin ja InVision klikattaviin prototyyppeihin. Jokainen muutos piti tehdä kolme kertaa. Kehittäjät rakensivat omia ratkaisujaan, joita suunnitelmissa ei koskaan näkynyt, ja valmiiden osien kirjasto oli sekava.",
      "Ehdotin siirtymistä Figmaan, jossa yksi työkalu korvasi kolme maksullista. Automaattinen tuonti rikkoi komponentit, joten rakensin ne uudelleen ja jaoin komponentit ja tokenit selkeisiin kansioihin. Suunnittelijat ja kehittäjät työskentelivät vihdoin samassa paikassa, ja suunnitelmien siirto kehitykseen nopeutui.",
    ],
    label: "Jokainen muutos kolme kertaa",
    from: ["Sketch", "Abstract", "InVision"],
    to: "Figma",
  },
  outcome: {
    heading: "Lopputulos",
    lead: "Vähemmän käsityötä, enemmän luottamusta työkaluun",
    text: "Kun annostelu on juuri oikea, kustannukset laskevat ja prosessi pysyy hallinnassa. Oikean määrän löytää seuraamalla prosessia luotettavan datan avulla, ja asiakkaat ja asiantuntijat tekivät nämä päätökset niissä näkymissä, jotka suunnittelin.",
    results: [
      { work: "Laskentatyökalu", enabled: "Asiantuntija laski oikean annoksen vaihe vaiheelta", value: "55 %", label: "vähemmän kemikaalia: alle puolet entisestä" },
      { work: "Laskentatyökalu", enabled: "Annostelu vastasi prosessin todellista tarvetta", value: "15 %", label: "säästö ilman, että puhdistustulos heikkeni" },
      { work: "Dashboardit ja raportit", enabled: "Prosessin näki ympäri vuorokauden, joten käsin annostelusta voitiin luopua", value: "19 %", label: "kemikaalista jäi tarpeettomaksi, ja rutiinityö väheni" },
    ],
    quote: "Nyt tiedämme, mitä tapahtuu ympäri vuorokauden. Dashboardit ovat hyviä ja raportit tarkkoja.",
    quoteSource: "Puhdistamon prosessiasiantuntija, kun annostelu siirtyi käsin tehtävästä automaattiseksi",
    impact: [
      { title: "Data selkeänä yhdellä silmäyksellä", body: "Asiantuntijoiden ei enää tarvinnut kahlata pitkiä tekstilistoja. Tiedon, jonka hahmottaminen vei ennen aikaa, ymmärtää nyt sekunneissa." },
      { title: "Laskelmat useammalle", body: "Laskentatyökalu opastaa vaihe vaiheelta, joten laskelmia pystyy tekemään muutkin kuin tiimin kokeneimmat." },
      { title: "Vähemmän menetettyä työtä", body: "Automaattinen tallennus poisti arkisen harmin, jonka unohtunut tallennus tai katkennut yhteys aiheutti." },
      { title: "Pienempi kuorma ympäristölle", body: "Kun annostelu seuraa prosessin tarvetta, ylimääräistä kemikaalia ei anneta. Käsitellyn veden mukana lähtee vähemmän kemikaalijäämiä, ja kuljetettavaa lietettä syntyy vähemmän." },
      { title: "Aikaa ennakointiin, ei palojen sammutteluun", body: "Kun annostelu hoituu automaattisesti ja prosessin näkee ympäri vuorokauden, asiantuntijat käyttävät vähemmän aikaa rutiinitarkastuksiin ja enemmän ongelmien ennakointiin ja juurisyiden ratkaisemiseen." },
      { title: "Yksi työkalu koko tiimille", body: "Kun suunnittelijat ja kehittäjät käyttivät samaa työkalua, suunnitelmien siirto kehitykseen nopeutui ja päivittäinen työ sujui paremmin." },
    ],
  },
  learnings: {
    heading: "Opit",
    items: [
      { title: "Mittarit liiketoiminnan lukuihin sidottuina", body: "Haastattelut kertoivat, mitä pitää korjata, mutta eivät sitä, kuinka paljon muutos auttoi. Sitoisin suunnittelutyön yrityksen olemassa oleviin KPI-mittareihin ja seuraisin muutamaa kevyttä mittaria suoraan järjestelmästä." },
      { title: "Prosessin dokumentointi", body: "Vanhoista näkymistä minulla on kuvia, mutta luonnoksia ja työpajojen kuvia ei ole tallessa. Ne näyttäisivät, miten ratkaisuihin päädyttiin, joten nykyään tallennan prosessin alusta asti." },
      { title: "Toimivat prototyypit", body: "Staattisia kuvia ei voi kokeilla. Tekoälytyökaluilla tehty toimiva prototyyppi antaisi asiantuntijan testata laskentatyökalua oikealla datalla jo ennen toteutusta." },
      { title: "Design Systemille tarvitaan omistaja", body: "Storybook-kirjasto oli olemassa, mutta sovittua prosessia ei ollut. Sopisin heti alussa, kuka päättää uusista komponenteista, miten ne dokumentoidaan ja miten Figma ja Storybook pidetään ajan tasalla keskenään." },
    ],
  },
};
