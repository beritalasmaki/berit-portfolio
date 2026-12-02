// Suomenkielinen sisältö kaikelle muulle paitsi tapaustutkimuksille ja
// blogikirjoituksille (ne ovat kansiossa `src/data`). Rakenteen on oltava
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
    role: "Senior-suunnittelija",
  },

  hero: {
    photoAlt: "Berit Alasmäki",
    // TODO(review): new FI strings
    greeting: "Moi! Olen Berit.",
    headline: "Käytännönläheistä suunnittelua, joka toimii arjessa ja vie tuotetta eteenpäin.",
    lead: "Olen UI/UX-suunnittelija, jolla on 10 vuoden kokemus B2B-, teollisuus- ja julkisen sektorin digitaalisista tuotteista. Vien varhaiset ideat ensimmäiseen julkaisuun, rakennan toimivia design systemejä, joita tiimit oikeasti käyttävät, ja teen tiivistä yhteistyötä kehittäjien kanssa, jotta suunnitelmat toteutuvat siten kuin on ajateltu.",
    links: {
      label: "Löydät minut verkosta",
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Sähköposti",
      opensNewTab: "(avautuu uuteen välilehteen)",
    },
    animation: {
      alt: "Viivapiirros, jossa Berit kirjoittaa vihkoonsa, nostaa katseensa miettimään ja saa idean.",
      pause: "Pysäytä animaatio",
      play: "Toista animaatio",
    },
    servicesLabel: "Mitä teen",
    services: [
      { eyebrow: "Uusien tuotteiden suunnittelu", title: "Varhaisesta ideasta ensimmäiseen julkaisuun", body: "Rajataan olennainen ja viedään idea ensimmäiseen versioon, joka ratkaisee ydinongelman." },
      { eyebrow: "Design systemit", title: "Rakennettu sen päälle, mikä jo toimii", body: "Hyödynnetään olemassa olevaa, jotta eri tiimit tekevät asioita samalla linjalla." },
      { eyebrow: "DesignOps", title: "Suunnittelu ja kehitys samalle viivalle", body: "Selkeät pelisäännöt, työkalut ja yhteiset tavat, joiden varassa tiimi saa työt maaliin." },
    ],
    statsLabel: "Kokemus numeroina",
    stats: [
      { value: "10", label: "Vuotta suunnittelussa" },
      { value: "10", label: "Asiakasta" },
      { value: "25+", label: "Projektia" },
    ],
  },

  intro: {
    label: "Intro",
    videoLabel: "Viivapiirros, jossa Berit kirjoittaa, miettii ja saa idean.",
    // The Finnish intro has one line only (the second stays empty).
    line1: "Moi! Mukavaa, että poikkesit sivuillani. ♥",
    line2: "",
    // TODO(review): new FI strings
    soundOn: "Ääni päällä",
    soundOff: "Ääni pois",
    skip: "Ohita intro",
  },

  clients: {
    heading: "Asiakkaat, joiden kanssa olen työskennellyt",
  },

  mindTabs: {
    heading: "Miten työskentelen?",
    aside: "Kolme kysymystä siitä, miten työskentelen.",
    tablistLabel: "Kysymykset",
    tabs: [
      {
        question: "Miten pidän yhteistyötaidot ajan tasalla?",
        body: "Yhteistyö kehittäjien kanssa on muuttunut muutamassa vuodessa. Pysyn mukana keskustelussa koko toteutuksen ajan sen sijaan, että luovuttaisin valmiin suunnitelman ja katoaisin. Rakennan itse toimivia prototyyppejä esimerkiksi Claude Designilla, ja teen töitä myös suoraan koodissa: rakennan komponentin tai tietyn osan sivustosta ensimmäiseksi versioksi, jonka kehittäjä katselmoi. Näin kehittäjät näkevät oikeita komponentteja ja niiden lataus-, virhe- ja tyhjätilat jo varhain eivätkä vain staattisia kuvia, joita pitäisi tulkita.",
        highlight:
          "Kuntien opetusjärjestelmähankkeessa, jossa oli mukana useita kuntia ja toimittajia, vedin tiimin päivittäiset palaverit ja suunnittelin työpajaprosessin, jonka avulla tiimi eteni tutkimuksesta konkreettisiin konsepteihin.",
        linkLabel: "Lue asiakasprojekti: kuntien opetusjärjestelmä →",
        study: "education-platform",
      },
      {
        question: "Miten lähestyn monimutkaisia ongelmia?",
        body: "Aloitan kartoittamalla ongelman: keitä asia koskee, miten työ tehdään nykyään ja missä se tökkii. Sen jälkeen rakennan varhaisia konsepteja ja testaan niitä oikeiden käyttäjien kanssa. En yritä suunnitella jokaista yksityiskohtaa etukäteen, vaan suunnittelen sen verran, että pääsen liikkeelle, ja mukaudun oppimisen mukana. Pidän tavoitteen ja onnistumisen mittarit näkyvissä, jotta jokainen muutos vie kohti tavoitetta.",
        highlight:
          "Vanhojen ympäristödatajärjestelmien uudistaminen tarkoitti työtä välineillä, joita tutkijat olivat käyttäneet vuosia ilman selkeää rakennetta. Sen sijaan, että olisin odottanut täydellistä ratkaisua, keskityin julkaisemaan nopeasti jotain hyödyllistä ja parantamaan sitä sen mukaan, mitä opimme.",
        linkLabel: "Lue asiakasprojekti: ympäristödatajärjestelmät →",
        study: "environmental-data-tool",
      },
      {
        question: "Mistä tiedän, että suunnitelma on valmis toteutettavaksi?",
        body: "Julkaisen mieluummin jotain, opin todellisesta palautteesta ja parannan sitä sen sijaan, että viilaisin liian pitkään ensimmäistä versiota, jota kukaan ei ole vielä testannut.",
        highlight:
          "Yliopiston digitaalinen portaali julkaistiin ensimmäisenä versiona ja kehittyi sen jälkeen jatkuvasti todellisen käytön perusteella.",
        linkLabel: "Lue asiakasprojekti: yliopiston digitaalinen perehdytys →",
        study: "university-ai-tool",
      },
    ],
  },

  caseStudies: {
    heading: "Tarkempi katsaus projekteihini.",
    projectOne: "projekti",
    projectMany: "projektia",
    designSystem: {
      label: "Design System · Työnäyte",
      headline: "DS by Berit",
      description:
        "Rakensin tämän Design Systemin osoittaakseni, että osaan luoda, rakentaa, kehittää ja hallinnoida sellaista. Siihen kuuluvat tokenit, saavutettavat komponentit ja dokumentaatio koodina sekä vastaava UI Kit Figmassa. Muutokset suunnitellaan ensin Figmassa, ja koodi päivitetään niiden mukaan.",
      logoAlt: "DS by Beritin logo",
      uiKitCaption: "UI Kit Figmassa",
      uiKitAlt: "Figman UI Kitin Button-sivu, jolla kaikki painikkeen tilat näkyvät vaaleassa ja tummassa teemassa.",
      libraryCaption: "Julkaistu komponenttikirjastosivu",
      libraryAlt: "Julkaistun Design System -sivuston Buttons-sivu navigaatioineen ja sivun sisällysluettelo.",
      siteLabel: "Avaa Design System",
      figmaLabel: "Avaa Figman UI Kit",
      useCaseLabel: "Katso käyttötapaus",
      repoLabel: "Katso koodi GitHubissa",
      opensNewTab: " (avautuu uuteen välilehteen)",
    },
  },

  about: {
    heading: "Minusta",
    aside: "Ihminen pikselien takana.",
    closing: "Sovimme yhdessä, miltä onnistuminen näyttää, ennen kuin työ alkaa.",
    greeting: "Moi! Mukavaa, että poikkesit sivuillani. ♥",
    photoAlt: "Berit Alasmäki",
    paragraphs: [
      "Tulen alun perin pieneltä paikkakunnalta Satakunnasta enkä koskaan ajatellut päätyväni teknologia-alalle, saati suunnittelijaksi. Opiskelin aikoinaan tietojenkäsittelyä ja sovelluskehitystä, mutta polkuni alalle alkoi lukioaikana, kun eräs kaverini pyysi mukaan hänen startup-yritykseensä. Olin mukana nelisen vuotta, minkä aikana sain vankan kokemuksen sekä koodaus- että suunnittelutyökaluista. Siitä lähtien muotoilu ja koodaus ovat pitäneet otteessaan.",
      "Olen työskennellyt suunnittelijana kymmenen vuotta, joista yhdeksän konsulttina. Taustani julkisen sektorin alustoista, teollisuuden työkaluista ja ympäristödatasta on opettanut mutkattomaan liikkumiseen eri toimialojen välillä. Yli 25 projektia on opettanut ottamaan työn jäljestä täyden vastuun, tein töitä sitten yksin tai tiimissä.",
      "Minulle on tärkeää, että töissä on selkeä suunta, tiimissä hyvä henki ja että hommat tehdään kunnolla ja huolella.",
    ],
    linkedin: "Ota yhteyttä LinkedInissä",
    musicLabel: "Musiikkia, jota kuuntelen yhä uudestaan",
    musicTitle: "Spotify-soittolista: musiikkia, jota kuuntelen yhä uudestaan",
    workingWithMe: {
      heading: "Yhteistyö kanssani",
      hintHover: "vie hiiri päälle",
      hintPress: "napauta",
      items: [
        {
          statement: "Haastan ajatuksia, en ihmisiä.",
          detail:
            "Jos jokin ei toimi käyttäjille tai kehittäjille, sanon sen ajoissa. Perustelen aina syyn enkä vain kerro mielipidettäni.",
        },
        {
          statement: "Keitän kahvit ja huolehdin hyvästä tekemisen meiningistä.",
          detail: "Hyvä työ syntyy hyvässä mielentilassa. Pidän ilmapiirin kevyenä silloinkin, kun kiire on kovimmillaan.",
        },
        {
          statement: "Huomaan yksityiskohdat, joilla on merkitystä.",
          detail:
            "Kaikkiin yksityiskohtiin ei tarvitse tarttua, mutta luottamukseen ja käytettävyyteen vaikuttavat saavat aina huomioni.",
        },
        {
          statement: "Pyydän palautetta heti alussa, en vasta lopussa.",
          detail: "Näytän mieluummin keskeneräisen version ajoissa kuin viimeistellyn liian myöhään, kun mitään ei enää voi muuttaa.",
        },
        {
          statement: "Ymmärrän sekä käyttäjän tarpeita että kehittäjän arkea.",
          detail:
            "Hyvän suunnittelun täytyy toimia sekä sen käyttäjälle että toteuttajalle. Yritän olla unohtamatta kumpaakaan.",
        },
      ],
    },
  },

  whatIDo: {
    heading: "Mitä teen",
    groups: [
      {
        title: "Käyttäjätutkimus ja arjen ymmärrys",
        body: "Tutkin ja haastattelen käyttäjiä, testaan käytettävyyttä sekä kartoitan asiakaspolkuja ja palvelukaavioita. Haluan ymmärtää, miten työ arjessa todella tehdään, ennen kuin linjataan, mitä lähdetään rakentamaan.",
      },
      {
        title: "UI/UX-suunnittelu- ja kehitystyö (Software Design Engineering)",
        body: "Suunnittelen käyttöliittymiä ja käyttäjäpolkuja sekä luon prosessikaavioita ja prototyyppejä. Koska osaan lukea ja muokata frontend-koodia, teen staattisten kuvien sijaan suoraan koodattuja prototyyppejä tai tuotantoon meneviä sivuja ja komponentteja.",
      },
      {
        title: "Design System ja DesignOps",
        body: "Rakennan Design Systemejä tokeneista komponentteihin niin, että kehittäjät voivat hyödyntää niitä suoraan. DesignOps pitää suunnittelun ja kehityksen samassa tahdissa: yhteiset työkalut, selkeä nimeäminen, dokumentaatio ja työtavat, joiden avulla tiimi toimittaa johdonmukaisesti.",
      },
      {
        title: "Tekoälyavusteinen muotoilu ja kehitys",
        body: "Hyödynnän tekoälytyökaluja protojen ja komponenttien rakentamisessa. En vain hyväksy tekoälyn tuotoksia sellaisenaan, vaan ohjaan sitä: määrittelen pelisäännöt ja tarkastan lopputuloksen kriittisesti. Esimerkiksi oma Design Systemini on syntynyt tällä tavoin.",
      },
      {
        title: "Fasilitointi ja yhteissuunnittelu",
        body: "Fasilitoin työpajoja, joissa käyttäjät, sidosryhmät ja kehittäjät pääsevät samaan pöytään: nykyisten kipupisteiden kartoituksesta tulevan yhteissuunnitteluun.",
      },
      {
        title: "Suunnittelu ja mittaaminen",
        body: "Autan tiimiä priorisoinnissa ja suunnittelussa. Varmistan mittareiden avulla, että tekeminen menee oikeaan suuntaan, ja uskon siihen, että keskeneräinenkin mutta käyttökelpoinen versio kannattaa viedä ihmisten eteen mahdollisimman aikaisin.",
      },
    ],
  },

  process: {
    headingLines: ["Jokainen projekti saa", "tarvitsemansa lähestymistavan."],
    intro:
      "Joskus se tarkoittaa viikkojen tutkimusta ennen kuin mitään piirretään. Joskus prototyyppi on jonkun käsissä jo samana iltapäivänä. Valitse projektityyppi, niin näet, miten kokonaisuus muuttuu.",
    kindQuestion: "Millainen projekti?",
    tablistLabel: "Projektityyppi",
    timelineHeading: "Tyypillinen aikajana",
    weekPrefix: "Vk",
    weekUnit: "vk",
    decimal: ",",
    emptyTitle: "Valitse vaihe, niin näet, miten työskentelen.",
    emptyBody: "Jokaisella vaiheella on syynsä, ja syynsä sille, miksi joskus jätän sen pois.",
    whenLabel: "Milloin käytän tätä",
    skipLabel: "Jätän tämän väliin, kun…",
    categories: {
      research: "Tutkimus",
      design: "Suunnittelu",
      code: "Koodi",
      testing: "Testaus",
      systems: "Järjestelmät",
      ship: "Julkaisu",
    },
    tabs: {
      zeroToOne: { label: "Uusi tuote (0→1)", duration: "~10 viikkoa" },
      prototype: { label: "Nopea prototyyppi", duration: "~2 viikkoa" },
      designSystem: { label: "Design System", duration: "~6 viikkoa" },
      redesign: { label: "Uudistus", duration: "~8 viikkoa" },
    },
    stages: {
      research: {
        name: "Tutkimus",
        block: "Tutkimus",
        when: "Kun työskentelen uudella alalla tai ongelma on hankala. Puhun oikeiden käyttäjien kanssa, katselen ympärilleni ja selvitän, mikä oikeasti kaipaa ratkaisua.",
        skip: "Ongelma on jo hyvin ymmärretty tai meidän on edettävä nopeasti ja opittava oikeasta julkaisusta.",
      },
      discovery: {
        name: "Kartoitus",
        block: "Kartoitus",
        when: "Keskustelen osallisten (sidosryhmien) kanssa, tutustun vastaaviin tuotteisiin (kilpailija-analyysi) ja selvitän, mitkä reunaehdot liiketoiminnalla on.",
        skip: "Kyseessä on pieni henkilökohtainen projekti tai reunaehdot ovat jo selvillä.",
      },
      flows: {
        name: "Käyttäjäpolut ja tietoarkkitehtuuri",
        block: "Polut & rakenne",
        when: "Suurille tuotteille, joissa on monta eri polkua. Piirrän koko matkan (käyttäjäpolut, tietoarkkitehtuuri) ennen kuin suunnittelen yhtään näkymää.",
        skip: "Kyseessä on yksinkertainen työkalu, jossa on käytännössä vain yksi tapa edetä.",
      },
      wireframes: {
        name: "Wireframet",
        block: "Wireframet",
        when: "Kun haluan testata, onko rakenne järkevä, ennen kuin teen siitä kauniin.",
        skip: "Suunta on jo selvä tai on nopeampaa vain rakentaa se.",
      },
      ui: {
        name: "UI-suunnittelu",
        block: "UI-suunnittelu",
        when: "Teen siitä oikean näköisen ja tuntuisen (komponentit, vuorovaikutus, visuaalinen viimeistely).",
        skip: "Teemme nopeita prototyyppejä, joilla halutaan oppia jotain nopeasti eikä tehdä siitä kaunista.",
      },
      testing: {
        name: "Käyttäjätestaus",
        block: "Käyttäjätestaus",
        when: "Ennen isoja päätöksiä tai julkaisuja. Katson, kuinka oikeat käyttäjät käyttävät sitä, ja kuuntelen, mitä he sanovat.",
        skip: "Kyseessä on pieni muutos, jonka vaikutuksen voi tarkistaa jälkikäteen luvuista.",
      },
      iterate: {
        name: "Iterointi",
        block: "Iterointi",
        when: "Jokaisen palautekierroksen jälkeen. Ensimmäinen versio ei ole koskaan lopullinen.",
        skip: "Ei koskaan. Tämä vaihe on aina mukana.",
      },
      handoff: {
        name: "Luovutus kehitykseen",
        block: "Luovutus",
        when: "Kirjaan ylös tarkasti, mitä pitää rakentaa, ja teen tiivistä yhteistyötä kehittäjien kanssa, jotta mikään ei katoa matkalla.",
        skip: "Rakennan sen itse tai työskentelen jo rinnakkain kehittäjän kanssa.",
      },
      ship: {
        name: "Julkaisu",
        block: "Julkaisu",
        when: "Julkaisen sen oikeille käyttäjille ja opin siitä, miten sitä todella käytetään.",
        skip: "Ei koskaan. Julkaisemalla selviää, toimiiko se.",
      },
      aiAssisted: {
        name: "Tekoälyavusteinen työ",
        block: "Tekoäly",
        when: "Käytän tekoälyä ideoiden luonnosteluun, koodin kirjoittamiseen tai vaihtoehtojen kokeilemiseen nopeammin.",
        skip: "Työ vaatii huolellista ajattelua ja aitoa ammattitaitoa, ei nopeutta.",
      },
      buildInCode: {
        name: "Rakentaminen koodilla",
        block: "Koodaus",
        when: "Kun rakentaminen on nopein tapa selvittää, toimiiko se, erityisesti asioissa, jotka käyttäjän täytyy päästä kokemaan ja kokeilemaan itse.",
        skip: "Emme vielä tiedä, mitä olemme rakentamassa.",
      },
      tokens: {
        name: "Tokenit ja järjestelmät",
        block: "Tokenit & järjestelmät",
        when: "Pystytän rakennuspalikat ja säännöt (komponentit ja design tokenit), joita koko tiimi voi käyttää uudelleen, sekä niihin kuuluvan dokumentaation.",
        skip: "Kyseessä on kertaluonteinen projekti, jonka ei tarvitse kasvaa eikä tulla uudelleen käytetyksi.",
      },
    },
  },

  aiProcess: {
    kicker: "Lähtökohta · Ensimmäinen versio",
    heading: "Näin prosessini kulkee tekoälyn kanssa",
    body: "Käytän tekoälyä luonnosteluun ja tarkistamiseen, en päättämiseen. Projektin konteksti kirjoitetaan ensin ylös, jotta tekoäly toimii faktojen eikä arvausten pohjalta, ja oikeat ihmiset testaavat. Asiakasprojekteissa käytän tekoälyä vain silloin, kun asiakas on sen sallinut.",
    linkLabel: "Lue, miten työskentelen tekoälyn kanssa →",
  },

  contact: {
    headingLine1: "Mitä voisimme",
    headingLine2Before: "tehdä ",
    headingAccent: "paremmin?",
    lead: "Kerro, mitä olet rakentamassa, mikä on tiellä ja minne haluat päästä.",
    linkedin: "Ota yhteyttä LinkedInissä",
    statuses: ["Avoin työtarjouksille", "Avoin verkostoitumiselle", "Avoin ideoinnille"],
    statusWidth: "200px",
    statusSrOnly: "Avoin työtarjouksille, verkostoitumiselle ja ideoinnille",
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
      { title: "Tavoitetila (visio)", body: "Tutkitaan ongelmaa ilman nykyhetken rajoitteita. Se näyttää suunnan ja saa tiimin sen taakse." }, // TODO(review)
      { title: "Realistinen parannus", body: "Sopii nykyisiin rajoihin ja toimii myös myöhemmin. Etsitään yhdessä kohta, jossa pieni lisäpanostus tuo eniten arvoa." }, // TODO(review)
      { title: "Ensimmäinen julkaisu (MVP)", body: "Rajataan yhdessä kehittäjien ja tuoteomistajan kanssa. Ratkaisee ydinongelman." }, // TODO(review)
    ],
    loopAlt: "Oppimissykli viidellä vaiheella: tutkimus, määrittely, ideointi, kokeilu ja oppiminen käyttäjän, liiketoiminnan ja kehityksen leikkauskohdan ympärillä.", // TODO(review)
    loopStages: ["Tutki", "Määrittele", "Ideoi", "Kokeile", "Opi"], // TODO(review)
    loopCircles: ["Käyttäjä", "Liiketoiminta", "Kehitys"], // TODO(review)
    loopHint: "Valitse vaihe, niin näet siitä lisää.", // TODO(review)
    loopPause: "Pysäytä animaatio", // TODO(review)
    loopPlay: "Käynnistä animaatio", // TODO(review)
    loopNotes: [
      "Puhu käyttäjien kanssa, tutki asiayhteyttä ja selvitä, mikä oikeasti pitää ratkaista.", // TODO(review)
      "Valitse ongelma, jonka ratkaiseminen kannattaa, ja sovi, miltä onnistuminen näyttää.", // TODO(review)
      "Tutki vaihtoehtoja yhdessä kehittäjien ja liiketoiminnan kanssa, ennen kuin päätät yhden.", // TODO(review)
      "Rakenna pienin testattava asia ja vie se oikeiden ihmisten eteen.", // TODO(review)
      "Katso, mikä toimi ja mikä ei, ja päätä, mitä kokeillaan seuraavaksi.", // TODO(review)
    ],
    loopTitle: "Kehitystyö ei ole suora viiva, jolla on loppu, vaan oppimissykli.", // TODO(review)
    loopBody: "Jokainen kierros opettaa tiimille jotain uutta ja näyttää, mitä kokeilla seuraavaksi. Kierros lasketaan vasta, kun se toimii käyttäjälle, liiketoiminnalle ja kehitykselle yhtä aikaa.", // TODO(review)
    lenses: [
      { label: "Käyttäjä", question: "Ratkaiseeko se oikean ongelman niille, jotka sitä käyttävät?" }, // TODO(review)
      { label: "Kehitys", question: "Voiko sen rakentaa, ylläpitää ja kasvattaa?" }, // TODO(review)
      { label: "Liiketoiminta", question: "Liikuttaako se tuloksia, joilla on merkitystä?" }, // TODO(review)
    ],
  },
  contactHome: {
    heading: ["Rakennatko jotain uutta?", "Puhutaan."], // TODO(review)
    lead: "Aloitatko jotain uutta tai kasvatatko design systemiä ja tiimisi työtapoja? Puhutaan.", // TODO(review)
    email: "Lähetä sähköpostia", // TODO(review)
    linkedin: "LinkedIn",
    opensNewTab: "(avautuu uuteen välilehteen)", // TODO(review)
    copyright: "© {year} Berit Alasmäki",
  },

  aboutPage: {
    meta: {
      title: "Berit Alasmäki | Senior UX- ja tuotesuunnittelija", // TODO(review)
      description:
        "Tuotesuunnittelija, jolla on yli 10 vuoden kokemus monimutkaisten digitaalisten tuotteiden viemisestä nollasta ykköseen ja niiden taustalla olevien järjestelmien skaalaamisesta. Kokemus, koulutus, osaaminen ja työtapani.", // TODO(review)
    },
    title: "Minusta", // TODO(review)
    portraitAlt: "Muotokuva Berit Alasmäestä oranssia seinää vasten.", // TODO(review)
    lead: "Olen tuotesuunnittelija, jolla on yli 10 vuoden kokemus monimutkaisten digitaalisten tuotteiden viemisestä nollasta ykköseen ja niiden taustalla olevien järjestelmien skaalaamisesta.", // TODO(review)
    paragraphs: [
      "Suurin osa työstäni on teollisuuden, julkisen sektorin, koulutuksen ja ympäristödatan aloilla, usein ainoana suunnittelijana, joka vastaa tuotteen suunnasta, UX-arkkitehtuurista ja sillasta kehitykseen. Olen tottunut astumaan epäselviin ongelmiin yhdessä alan asiantuntijoiden ja kehittäjien kanssa, määrittelemään, mitä oikeasti pitää rakentaa, ja toimittamaan toimivaa koodia tiimin rinnalla.", // TODO(review)
      "Yksittäisiä ominaisuuksia enemmän keskityn perustaan, jonka päällä tuotteet skaalautuvat: design systemeihin, tiimien väliseen työskentelyyn ja yhteisiin standardeihin, jotka pitävät suunnittelun ja kehityksen samalla linjalla monimutkaisuuden kasvaessa.", // TODO(review)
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
          years: "2018—2026",
          role: "Senior UX Designer / Product Designer -konsultti", // TODO(review)
          summary: "Suunnittelin käyttöliittymiä ja käyttökokemuksia yli 25 digitaalisessa palveluhankkeessa, skaalasin design systemejä ja toin tekoälytyökalut osaksi suunnittelun työnkulkuja.", // TODO(review)
        },
        {
          company: "Leadin",
          years: "2017",
          role: "Front-end-kehittäjä / UX-suunnittelija, konsultti", // TODO(review)
          summary: "Yhdistin käyttöliittymäsuunnittelun ja front-end-toteutuksen ja rakensin koodia ymmärtävän tavan työskennellä kehittäjien kanssa.", // TODO(review)
        },
        {
          company: "Xoop Oy",
          years: "2012—2016",
          role: "Suunnittelu, markkinointi ja tuotekehitys", // TODO(review)
          summary: "Käyttöliittymäsuunnittelua, brändäystä ja digitaalista markkinointia nopeatempoisessa startupissa. Perusta nopealle prototypoinnille ja tuotteen toimittamiselle alusta loppuun.", // TODO(review)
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
        "Design Systems",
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
    working: {
      title: "Työskentely kanssani", // TODO(review)
      subtitle: "Millaista kanssani on tehdä töitä.", // TODO(review)
      rows: [
        { title: "Vastustan tarvittaessa, kunnioittavasti.", body: "Jos jokin ei toimi käyttäjille tai kehittäjille, sanon sen ajoissa. Perustelen aina syyn enkä vain kerro mielipidettäni." }, // TODO(review)
        { title: "Keitän kahvit ja tuon naposteltavaa.", body: "Hyvä työ syntyy hyvässä mielialassa. Pidän ilmapiirin kevyenä myös kiireisinä aikoina." }, // TODO(review)
        { title: "Huomaan yksityiskohdat, joilla on merkitystä.", body: "Kaikki yksityiskohdat eivät vaadi huomiota, mutta ne, jotka vaikuttavat luottamukseen tai käytettävyyteen, saavat aina minun huomioni." }, // TODO(review)
        { title: "Pyydän palautetta ajoissa, en vasta lopussa.", body: "Näytän mieluummin keskeneräisen version ajoissa kuin viimeistellyn liian myöhään muutettavaksi." }, // TODO(review)
        { title: "Puhun sekä käyttäjän että sen rakentavan kehittäjän puolesta.", body: "Hyvän suunnittelun pitää toimia sekä käyttäjälle että rakentajalle. Yritän olla unohtamatta kumpaakaan." }, // TODO(review)
      ],
    },
  },

  footer: {
    credit: "Suunnitellut ja rakentanut Berit. Toteutettu Clauden ja Vercelin avulla.",
  },

  caseStudy: {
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
    readPost: "Lue kirjoitus →",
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
