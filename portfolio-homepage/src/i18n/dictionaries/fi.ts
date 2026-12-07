// Suomenkielinen sisältö kaikelle muulle paitsi tapaustutkimuksille ja
// blogikirjoituksille (ne ovat kansiossa `src/data`). Kirjoitettu suomi-finnish-skillin
// ohjeilla; uudet merkkijonot on merkitty `TODO(review)`. Rakenteen on oltava
// täsmälleen sama kuin `en.ts`:ssä; tyyppi johdetaan sieltä.
//
// Tekstin sävy: asiantunteva mutta lämmin, sinuttelu, puhekielisyyttä
// välttäen ("minä" vain silloin, kun se on luontevaa).

import type { Dictionary } from "./en";
import type { PartnerGroup } from "@/data/partner-companies";

export const fi: Dictionary = {
  site: {
    name: "Berit Alasmäki",
    role: "UX-suunnittelija",
    // Nimi on 152 px leveä normaalilla kirjainvälillä; 16 merkin roolirivi
    // venytetään saman levyiseksi (ks. Logo.tsx).
    nameTracking: "0em",
    roleTracking: "0.26em",
    homeLabel: "Berit Alasmäki — etusivu",
  },

  meta: {
    titleSuffix: "Berit Alasmäki",
    home: {
      title: "Berit Alasmäki | UX- ja tuotesuunnittelija, Design Systems",
      description:
        "Senior UX- ja tuotesuunnittelija: monimutkaisia digitaalisia palveluita Figmasta tuotantovalmiiseen koodiin. Design Systems ja DesignOps. Tutustu töihin.",
    },
    blog: {
      title: "Blogi",
      description:
        "Kirjoituksia UX-suunnittelusta, tuotesuunnittelusta ja tekoälyn tuomisesta organisaatioihin: ajatuksia kymmenen vuoden suunnittelutyöstä.",
    },
    jsonLd: {
      jobTitle: "Senior UX- ja tuotesuunnittelija",
      description:
        "Senior UX- ja tuotesuunnittelija, joka suunnittelee monimutkaisia digitaalisia palveluita Figmasta tuotantovalmiiseen koodiin. Erikoisalueina Design Systems ja DesignOps.",
      knowsAbout: [
        "UX-suunnittelu",
        "UI-suunnittelu",
        "Tuotesuunnittelu",
        "Palvelumuotoilu",
        "Design Systems",
        "DesignOps",
        "Käyttäjätutkimus",
        "Käytettävyystestaus",
        "Tietoarkkitehtuuri",
        "Saavutettavuus",
        "Tekoälyavusteinen suunnittelu ja prototypointi",
      ],
      blogName: "Berit Alasmäki — Blogi",
    },
  },

  common: {
    backToTop: "Takaisin ylös",
    primaryNav: "Päävalikko",
    otherLanguage: { code: "EN", name: "English", aria: "Switch to English", lang: "en" },
  },

  header: {
    nav: {
      caseStudies: { label: "Valitut työt", short: "Työt" },
      about: "Minusta",
      process: "Prosessini",
      blog: "Blogi",
    },
    backToWork: "Takaisin töihin",
    backToBlog: "Takaisin blogiin",
    linkedin: "Ota yhteyttä LinkedInissä",
    github: "Katso GitHub-profiilini",
    linkedinShort: "LinkedIn",
    githubShort: "GitHub",
    contact: "Ota yhteyttä",
    openMenu: "Avaa valikko",
    closeMenu: "Sulje valikko",
    // TODO(review): new FI strings
    work: "Työt",
    menu: "Valikko",
    menuClose: "Sulje",
    home: "Berit Alasmäki, etusivu",
    role: "UX-suunnittelija", // TODO(review): shorter than EN so the phone header fits
  },

  hero: {
    photoAlt: "Berit Alasmäki",
    // TODO(review): new FI strings
    greeting: "Moi! Olen Berit.",
    headline: "Tuon selkeyttä monimutkaisiin tuotteisiin ja sujuvuutta tiimien arkeen.",
    lead: "Suunnittelen monimutkaisia digitaalisia tuotteita kymmenen vuoden kokemuksella B2B-, teollisuus-, koulutus- ja ympäristöaloilta. Vahvuuteni on tuoda selkeyttä alkuvaiheen tuotekehitykseen, rakentaa tiimien arjessa toimivia Design Systemejä ja varmistaa yli tiimirajojen, että muotoilu ja tekninen toteutus tukevat toisiaan alusta loppuun.",
    links: {
      label: "Löydät minut verkosta",
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Sähköposti",
      opensNewTab: "(avautuu uuteen välilehteen)",
    },
    animation: {
      alt: "Viivapiirros, jossa Berit kirjoittaa vihkoonsa, nostaa katseensa ja keksii idean.",
      pause: "Pysäytä animaatio",
      play: "Toista animaatio",
    },
    servicesLabel: "Mitä teen",
    services: [
      { eyebrow: "", title: "Uudet tuotteet", body: "Kirkastan suunnan ja rajaan kokonaisuuden ensimmäiseksi julkaistavaksi versioksi, joka ratkaisee käyttäjän ja liiketoiminnan kannalta tärkeimmän ongelman." },
      { eyebrow: "", title: "Design Systemit", body: "Rakennan olemassa olevan pohjan päälle käytännöllisiä Design Systemejä, jotka tuovat yhtenäisyyttä ja nopeutta usean tiimin arkeen." },
      { eyebrow: "", title: "DesignOps", body: "Yhtenäistän työkalut, työtavat ja suunnittelun ja kehityksen välisen yhteistyön, jotta tiimit pystyvät viemään ratkaisut sujuvasti tuotantoon." },
    ],
    statsLabel: "Kokemus numeroina",
    stats: [
      { value: "10", label: "vuotta suunnittelussa" },
      { value: "10", label: "asiakasta" },
      { value: "25+", label: "projektia" },
    ],
  },

  intro: {
    label: "Intro",
    videoLabel: "Viivapiirros, jossa Berit kirjoittaa, miettii ja saa idean.",
    line1: "Moi! Olen Berit.",
    line2: "Näytän, miten työskentelen.", // TODO(review)
    // TODO(review): new FI strings
    skip: "Ohita intro",
  },

  clients: {
    heading: "Organisaatioita, joiden kanssa olen työskennellyt",
  },


  caseStudies: {
    heading: "Tarkempi katsaus projekteihini.",
    tagsLabel: "Projektin avainsanat",
    projectOne: "projekti",
    projectMany: "projektia",
    designSystem: {
      label: "Design System · Työnäyte",
      headline: "DS by Berit",
      tags: ["Design System", "DesignOps"],
      description:
        "Rakensin tämän Design Systemin osoittaakseni, että osaan luoda, rakentaa, kehittää ja hallinnoida sellaista. Siihen kuuluvat tokenit, saavutettavat komponentit ja dokumentaatio koodina sekä vastaava UI Kit Figmassa. Muutokset suunnitellaan ensin Figmassa, ja koodi päivitetään niiden mukaan.",
      logoAlt: "DS by Beritin logo",
      uiKitCaption: "UI Kit Figmassa",
      uiKitAlt: "Figman UI Kitin Button-sivu, jolla kaikki painikkeen tilat näkyvät vaaleassa ja tummassa teemassa.",
      libraryCaption: "Julkaistu komponenttikirjastosivu",
      libraryAlt: "Julkaistun Design System -sivuston Buttons-sivu navigaatioineen ja sivun sisällysluettelo.",
      siteLabel: "Avaa Design System",
      figmaLabel: "Avaa Figman UI Kit",
      useCaseLabel: "Katso asiakasprojekti",
      repoLabel: "Katso koodi GitHubissa",
      opensNewTab: " (avautuu uuteen välilehteen)",
    },
  },






  partners: {
    heading: "Yhteistyökumppanit",
    // "{name}" is the person's first name.
    linkedin: "{name} LinkedInissä",
    newTab: "(aukeaa uuteen välilehteen)",
    // Subtitle of a one-person card that belongs to an organization.
    // Link to the organization's own site (expanded panel).
    orgSite: "Siirry sivustolle {org}",
    roleAtOrg: "{role}, {org}",
    // One entry per card: Anna and Michelle each get their own, side by side.
    // Put several people in one group to share a card. Add a group per new
    // collaborator; organizations live in src/data/partner-companies.ts.
    groups: [
      {
        company: "empact",
        people: [
          {
            name: "Anna Pyyluoma",
            role: "Strategic Design Lead & Co-founder",
            photo: "/empact/anna.png",
            linkedinUrl: "https://www.linkedin.com/in/annapyyluoma/",
            bio: "Olen palvelumuotoilija, joka tukee organisaatioita tekemään työtään tehokkaammin ja hahmottelemaan kuinka muuttuvan maailman synnyttämät tarpeet tulisi huomioida toiminnassa. Olen erikoistunut strategiseen suunnitteluun, palvelumuotoiluun ja muutosjohtamiseen. Olen näppärä työyhteisöjen fasilitaattori ja kehittäjä, ja innostun sosiaalisten innovaatioiden parissa työskentelystä. Unelmaprojektini olisi osallistaa erityisryhmiä voimauttavaan tulevaisuusvisioinnin hankkeeseen, joka auttaisi organisaatioita mukauttamaan toimintaansa kohtaamaan erityisryhmät paremmin. Haluan hyödyntää muotoiluosaamistani kestävän tulevaisuuden ja inklusiivisuuden edistämiseen.",
          },
        ],
      },
      {
        company: "empact",
        people: [
          {
            name: "Michelle Sahal Estimé",
            role: "Inclusive Design Lead & Co-founder",
            photo: "/empact/michelle.png",
            linkedinUrl: "https://www.linkedin.com/in/michelle-sahalestime/",
            bio: "Olen palvelumuotoilija, joka haluaa tehdä niin digitaalisesta kuin fyysisestä yhteiskunnasta tasa-arvoisemman ja meitä kaikkia palvelevan. Olen työskennellyt yhdenvertaisuuteen liittyvien haasteiden parissa jo 14 vuoden ajan, järjestöissä, YK:lla, akatemiassa ja konsulttifirmassa. Vuodesta 2016 ihmiskeskeinen suunnittelu on ollut olennainen osa työtäni. Terveys- ja viestintäalan taustani kolmannelta sektorilta antaa minulle vahvan pohjan auttaa järjestöjä, liittoja ja pienyrityksiä kehittämään vaikuttavia ja saavutettavia palveluita. Minua innostavat erityisesti projektit, joissa voin olla konkreettisesti mukana osallistamassa vähemmistöjä muotoiluprosessiin, ja näin ollen tuottaa yhdenvertaisia organisaatioita ja palveluja.",
          },
        ],
      },
    ] as PartnerGroup[],
  },

  approach: {
    label: "Toimintatapani", // TODO(review)
    title: "Visiosta MVP:hen", // TODO(review)
    steps: [
      { title: "Tavoitetila (visio)", body: "Tarkastelen ongelmaa aluksi ilman nykyjärjestelmien rajoja. Selkeä visio näyttää pidemmän aikavälin suunnan ja antaa tiimille yhteisen tavoitteen." }, // TODO(review)
      { title: "Realistinen parannus", body: "Sovitan vision nykyisiin reunaehtoihin niin, että ratkaisu kestää myös tulevaisuudessa. Etsimme yhdessä kohdan, jossa pienimmällä työmäärällä saadaan suurin hyöty." }, // TODO(review)
      { title: "Ensimmäinen julkaisu (MVP)", body: "Rajaan kokonaisuuden yhdessä kehittäjien ja tuoteomistajan kanssa ensimmäiseksi julkaisuksi, joka ratkaisee käyttäjän ja liiketoiminnan kannalta kriittisimmän ongelman." }, // TODO(review)
    ],
    loopAlt: "Oppimissykli, jossa on viisi vaihetta: tutkiminen, määrittely, ideointi, kokeilu ja oppiminen. Vaiheet kiertävät käyttäjän, liiketoiminnan ja kehityksen yhteistä aluetta.", // TODO(review)
    loopStages: ["Tutki", "Määrittele", "Ideoi", "Kokeile", "Opi"], // TODO(review)
    loopCircles: ["Käyttäjä", "Liiketoiminta", "Kehitys"], // TODO(review)
    loopHint: "Valitse vaihe ja lue lisää.", // TODO(review)
    loopPause: "Pysäytä animaatio", // TODO(review)
    loopPlay: "Käynnistä animaatio", // TODO(review)
    loopNotes: [
      "Keskustele käyttäjien kanssa, tutustu toimintaympäristöön ja selvitä, mitä oikeasti pitää ratkaista.", // TODO(review)
      "Valitse ongelma, jonka ratkaiseminen kannattaa, ja sovi, mistä onnistumisen tunnistaa.", // TODO(review)
      "Keksi vaihtoehtoja yhdessä kehittäjien ja liiketoiminnan kanssa, ennen kuin valitset yhden.", // TODO(review)
      "Tee pienin mahdollinen versio, jota voi testata, ja anna se oikeiden ihmisten käyttöön.", // TODO(review)
      "Katso, mikä toimi ja mikä ei, ja päätä, mitä kokeillaan seuraavaksi.", // TODO(review)
    ],
    loopTitle: "Tuotekehitys ei etene suorana viivana, vaan oppimissykleinä.", // TODO(review)
    loopBody: "Jokainen kierros auttaa tiimiä suuntaamaan seuraavaa askelta – ja ratkaisu toimii vasta, kun kolme näkökulmaa kohtaavat:", // TODO(review)
    lenses: [
      { label: "Käyttäjä", question: "Ratkaistaanko todellinen ongelma?" }, // TODO(review)
      { label: "Kehitys", question: "Voidaanko tuote rakentaa ja ylläpitää kestävästi?" }, // TODO(review)
      { label: "Liiketoiminta", question: "Tuottaako ratkaisu mitattavaa arvoa?" }, // TODO(review)
    ],
  },
  contactHome: {
    heading: ["Rakennatko jotain uutta?", ""], // TODO(review)
    lead: "Olitpa käynnistämässä uutta tuotetta tai kehittämässä Design Systemiä ja tiimisi työtapoja, laita viestiä. Jutellaan.", // TODO(review)
    email: "Lähetä sähköpostia", // TODO(review)
    linkedin: "LinkedIn",
    opensNewTab: "(avautuu uuteen välilehteen)", // TODO(review)
    copyright: "© {year} Berit Alasmäki",
  },

  aboutPage: {
    meta: {
      title: "Minusta | Berit Alasmäki, senior UX- ja tuotesuunnittelija", // TODO(review)
      description:
        "Tuotesuunnittelija, jolla on yli kymmenen vuoden kokemus monimutkaisista digitaalisista tuotteista ja niiden pohjana olevista järjestelmistä. Kokemus, koulutus, osaaminen ja työtapani.", // TODO(review)
    },
    title: "Minusta", // TODO(review)
    portraitAlt: "Berit Alasmäen muotokuva oranssia seinää vasten.", // TODO(review)
    lead: "Olen tuotesuunnittelija ja suunnitellut yli kymmenen vuoden ajan monimutkaisia digitaalisia tuotteita ja niiden pohjana olevia järjestelmiä.", // TODO(review)
    paragraphs: [
      "Suurin osa töistäni on ollut teollisuuden, julkisen sektorin, koulutuksen ja ympäristödatan parissa. Olen usein ollut projektin ainoa suunnittelija ja vastannut tuotteen suunnasta, UX-rakenteesta ja siitä, että suunnitelmat siirtyvät kehitykseen. Epäselvät tilanteetkin ovat tuttuja: selvitän asiantuntijoiden ja kehittäjien kanssa, mitä oikeasti pitää rakentaa, ja teen tekoälytyökaluilla toimivia koodiprototyyppejä, joilla ideat pääsee kokeilemaan jo ennen kehitystä.", // TODO(review)
      "Yksittäisiä ominaisuuksia enemmän minua kiinnostaa perusta, jonka varaan tuotteet kasvavat: Design Systemit, tiimien välinen yhteistyö ja yhteiset käytännöt, jotka pitävät suunnittelun ja kehityksen samalla linjalla tuotteen monimutkaistuessa.", // TODO(review)
    ],
    facts: {
      location: { label: "Sijainti", lines: ["Etänä: mistä tahansa", "Paikan päällä: Helsinki"] }, // TODO(review)
      languages: { label: "Kielet", lines: ["Suomi: äidinkieli", "Englanti: erinomainen", "Ruotsi: perustaso"] }, // TODO(review)
      contact: { label: "Yhteystiedot", email: "Sähköposti", linkedin: "LinkedIn", github: "GitHub" }, // TODO(review)
    },
    experience: {
      title: "Yli 10 vuoden kokemus", // TODO(review)
      jobs: [
        {
          company: "Gofore Oyj",
          years: "2018–2026",
          role: "Senior UX -suunnittelija / tuotesuunnittelija, konsultti", // TODO(review)
          summary: "Suunnittelin käyttöliittymiä ja käyttökokemuksia yli 25 digitaalisessa palveluhankkeessa, laajensin Design Systemejä ja otin tekoälytyökalut osaksi suunnittelutyötä.", // TODO(review)
        },
        {
          company: "Leadin",
          years: "2017",
          role: "Front-end-kehittäjä / UX-suunnittelija, konsultti", // TODO(review)
          summary: "Yhdistin käyttöliittymäsuunnittelun ja front-end-toteutuksen ja opin työskentelemään kehittäjien kanssa koodi mielessä.", // TODO(review)
        },
        {
          company: "Xoop Oy",
          years: "2012–2016",
          role: "Suunnittelu, markkinointi ja tuotekehitys", // TODO(review)
          summary: "Käyttöliittymäsuunnittelua, brändäystä ja digitaalista markkinointia nopeasti kasvavassa startup-yrityksessä. Sain pohjan nopeaan prototypointiin ja tuotteiden viemiseen valmiiksi alusta loppuun.", // TODO(review)
        },
      ],
    },
    education: {
      title: "Koulutus", // TODO(review)
      degrees: [
        { name: "Tradenomi (YAMK), digitalisaation johtaminen ja kehittäminen", school: "Vaasan ammattikorkeakoulu · 2026" }, // TODO(review)
        { name: "Tradenomi (AMK), tietojenkäsittely", school: "Vaasan ammattikorkeakoulu · 2018" }, // TODO(review)
      ],
      thesisLabel: "Opinnäytetyö", // TODO(review)
      thesisTitle: "Design Systemin tuotteistaminen ja johtaminen: palvelumallin kehittäminen julkisen sektorin digitalisaatiohankkeisiin", // TODO(review)
      thesisLink: "Lue opinnäytetyö Theseuksessa", // TODO(review)
      thesisUrl: "https://www.theseus.fi/items/f6a21835-ccc6-496c-b6a3-341a814a798c",
      opensNewTab: "(avautuu uuteen välilehteen)", // TODO(review)
    },
    skills: {
      title: "Osaaminen ja työkalut", // TODO(review)
      skillsLabel: "Osaaminen", // TODO(review)
      skills: [
        "Design systemit",
        "DesignOps",
        "UI/UX-suunnittelu", // TODO(review)
        "Palvelumuotoilu / strateginen muotoilu", // TODO(review)
        "Suunnittelu ja koodi (front-end-kehitys)", // TODO(review)
        "Saavutettavuus / WCAG",
        "Tekoälyavusteinen suunnittelu", // TODO(review)
      ],
      toolsLabel: "Työkalut", // TODO(review)
      tools: ["Figma", "Claude Design", "Miro / Mural", "Adobe Illustrator", "VSCode", "Claude Code"],
    },
    /** Vain puhelimessa: pidempi tarina intron alla. */
    aboutMe: {
      title: "Lisää minusta", // TODO(review)
      paragraphs: [
        "Tulen alun perin pieneltä paikkakunnalta Satakunnasta enkä koskaan ajatellut päätyväni teknologia-alalle, saati suunnittelijaksi. Opiskelin aikoinaan tietojenkäsittelyä ja sovelluskehitystä, mutta polkuni alalle alkoi lukioaikana, kun eräs kaverini pyysi mukaan hänen startup-yritykseensä. Olin mukana nelisen vuotta, minkä aikana sain vankan kokemuksen sekä koodaus- että suunnittelutyökaluista. Siitä lähtien muotoilu ja koodaus ovat pitäneet otteessaan.",
        "Olen työskennellyt suunnittelijana kymmenen vuotta, joista yhdeksän konsulttina. Taustani julkisen sektorin alustoista, teollisuuden työkaluista ja ympäristödatasta on opettanut mutkattomaan liikkumiseen eri toimialojen välillä. Yli 25 projektia on opettanut ottamaan työn jäljestä täyden vastuun, tein töitä sitten yksin tai tiimissä.",
        "Minulle on tärkeää, että töissä on selkeä suunta, tiimissä hyvä henki ja että hommat tehdään kunnolla ja huolella.",
      ],
      linkedin: "Ota yhteyttä LinkedInissä", // TODO(review)
    },
    /** Vain puhelimessa: kaksi uusinta kirjoitusta pyöreinä linkkeinä. */
    think: {
      title: "Näin ajattelen", // TODO(review)
      subtitle: "Kirjoituksia Design Systemeistä, tekoälystä ja siitä, miten tiimit rakentavat tuotteita.", // TODO(review)
      allPosts: "Kaikki kirjoitukset", // TODO(review)
    },
    working: {
      title: "Yhteistyö kanssani", // TODO(review)
      subtitle: "Millaista kanssani on työskennellä.", // TODO(review)
      rows: [
        { title: "Haastan ajatuksia, en ihmisiä.", body: "Jos jokin ei toimi käyttäjille tai kehittäjille, sanon sen ajoissa. Perustelen aina syyn enkä vain kerro mielipidettäni." },
        { title: "Keitän kahvit ja huolehdin hyvästä tekemisen meiningistä.", body: "Hyvä työ syntyy hyvässä mielentilassa. Pidän ilmapiirin kevyenä silloinkin, kun kiire on kovimmillaan." },
        { title: "Huomaan yksityiskohdat, joilla on merkitystä.", body: "Kaikkiin yksityiskohtiin ei tarvitse tarttua, mutta luottamukseen ja käytettävyyteen vaikuttavat saavat aina huomioni." },
        { title: "Pyydän palautetta heti alussa, en vasta lopussa.", body: "Näytän mieluummin keskeneräisen version ajoissa kuin viimeistellyn liian myöhään, kun mitään ei enää voi muuttaa." },
        { title: "Ymmärrän sekä käyttäjän tarpeita että kehittäjän arkea.", body: "Hyvän suunnittelun täytyy toimia sekä sen käyttäjälle että toteuttajalle. Yritän olla unohtamatta kumpaakaan." },
      ],
    },
  },


  caseStudy: {
    fig: {
      atGlance: "Lyhyesti",
      openAll: "Avaa kaikki",
      closeAll: "Sulje kaikki",
      nextUseCase: "Seuraava asiakasprojekti",
      nextPrefix: "Seuraava:",
      viewUseCase: "Katso asiakasprojekti",
      sectionsShort: "Osiot",
      videoLabel: "VIDEO",
      playDemo: "Toista esittely",
      pageNav: "Tällä sivulla",
      nav: ["Lähtötilanne", "Visio", "Eteneminen", "Design System", "Saavutettavuus", "Lopputulos", "Opit"],
    },
    backLink: "Takaisin töihin",
    breadcrumbEyebrow: "Asiakasprojekti",
    liveProject: "Katso toimiva projekti ↗",
    role: "Rooli:",
    focus: "Painopiste:",
    readingTime: "~{min} min lukuaika",
    startingPointEyebrow: "Toimeksianto",
    watchVideo: "Katso esittely",
    startingPoint: "Lähtötilanne",
    aboutProject: "Tietoa projektista",
    screensToc: "Esimerkkejä käyttöliittymänäkymistä",
    selectedScreens: "Valittuja näkymiä",
    screensNote: "Työpöytä ja mobiili, yksi alusta",
    screensHeading: "Esimerkkejä käyttöliittymänäkymistä",
    prevScreenshot: "Edellinen kuvakaappaus",
    nextScreenshot: "Seuraava kuvakaappaus",
    zoomIn: "Lähennä",
    zoomOut: "Loitonna",
    close: "Sulje ✕",
    swipeHint: "‹ pyyhkäise nähdäksesi lisää ›",
    story: {
      tldr: "Lyhyesti",
      background: "Tausta",
      problem: "Haaste",
      constraints: "Mikä teki siitä vaikeaa",
      process: "Prosessi",
      shipped: "Mitä julkaistiin",
      impact: "Vaikutus",
      reflections: "Opit",
      enlarge: "Avaa suurempana: {caption}",
    },
    impactEyebrow: "Tulokset",
    impact: "Vaikutus",
    startedEyebrow: "Tausta",
    started: "Näin kaikki alkoi",
    challengesEyebrow: "Vaikeat kohdat",
    challenges: "Haasteet ja ongelmanratkaisu",
    differentlyEyebrow: "Jälkiviisaana",
    differently: "Mitä tekisin toisin",
    otherEyebrow: "Lue lisää",
    other: "Muut asiakasprojektit",
    viewCaseStudy: "Lue asiakasprojekti →",
    backToMain: "Takaisin etusivulle",
    glance: { eyebrow: "Lyhyesti", heading: "Tiivistettynä", problem: "Ongelma", role: "Roolini", decisions: "Ratkaisu ja toteutus", outcome: "Lopputulos" },
    onThisPage: "Tällä sivulla",
    navigateTo: "Siirry kohtaan...",
    showMore: "Näytä lisää",
    showLess: "Näytä vähemmän",
  },

  blog: {
    eyebrow: "Blogi",
    heading: ["Ajatuksia suunnittelusta ja ", "muutoksesta"],
    intro:
      "Kirjoituksia UX-suunnittelusta, tuotesuunnittelusta ja tekoälyn tuomisesta organisaatioihin, tekemieni projektien pohjalta.",
    postsLabel: "Kirjoitukset",
    filterLabel: "Rajaa kirjoituksia aiheen mukaan",
    allPosts: "Kaikki kirjoitukset",
    countAll: "{count} kirjoitusta",
    countTopic: "{count} kirjoitusta aiheesta {topic}",
    noPosts: "Kirjoituksia ei vielä ole — palaa pian uudelleen.",
    topics: "Aiheet",
    readPost: "Lue kirjoitus",
    seriesPart: "Osa {part}",
    seriesPartOf: "Osa {part}/{total}",
    readingTime: "~{min} min lukuaika",
    updated: "Päivitetty",
    series: "Sarja",
    youAreHere: "(olet tässä)",
    intro_toc: "Johdanto",
    keepReading: "Lue lisää",
    moreFromBlog: "Lisää blogista",
    backToAll: "Takaisin kaikkiin kirjoituksiin",
    share: "Jaa",
    opensNewTab: " (avautuu uuteen välilehteen)",
    copyLink: "Kopioi linkki",
    linkCopied: "Linkki kopioitu",
    copyFailed: "Kopiointi ei onnistunut — kopioi osoite selaimen osoiterivistä",
    more: "Lisää…",
    diagram: "Kaavio",
    ladderRung: "porras",
    okr: {
      objective: "Tavoite",
      objectiveQuestion: "Mihin olemme menossa?",
      measuredBy: "mitataan avaintuloksilla",
      keyResults: "Avaintulokset",
      keyResultsQuestion: "Mistä tiedämme päässeemme perille?",
      keyResultsHint: "Luku, jonka voi tarkistaa",
      achievedThrough: "saavutetaan toimenpiteillä",
      initiatives: "Toimenpiteet",
      initiativesQuestion: "Mitä teemme sen eteen?",
      initiativesHint: "Voivat muuttua matkan varrella",
    },
  },
};
