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
    homeLabel: "Berit Alasmäki, etusivu",
  },

  meta: {
    titleSuffix: "Berit Alasmäki",
    home: {
      title: "UX-suunnittelija Suomessa | Berit Alasmäki",
      description:
        "Berit Alasmäki on senior UX- ja käyttöliittymäsuunnittelija, jolla on yli kymmenen vuoden kokemus asiantuntijatyökaluista, julkisen sektorin palveluista, palvelumuotoilusta ja design systemeistä. Tutustu valittuihin töihin.",
    },
    blog: {
      title: "Blogi",
      description:
        "Kirjoituksia UX-suunnittelusta, tuotesuunnittelusta ja tekoälyn käyttöönotosta organisaatioissa. Aiheet nousevat kymmenen vuoden suunnittelutyöstä.",
    },
    jsonLd: {
      jobTitle: "Senior UX- ja tuotesuunnittelija",
      description:
        "Senior UX- ja käyttöliittymäsuunnittelija, jolla on yli kymmenen vuoden kokemus asiantuntijatyökaluista, julkisen sektorin palveluista ja design systemeistä.",
      knowsAbout: [
        "UX-suunnittelu",
        "UI-suunnittelu",
        "Tuotesuunnittelu",
        "Palvelumuotoilu",
        "Design systemit",
        "DesignOps",
        "Käyttäjätutkimus",
        "Käytettävyystestaus",
        "Tietoarkkitehtuuri",
        "Saavutettavuus",
        "Tekoälyavusteinen suunnittelu ja prototypointi",
      ],
      blogName: "Berit Alasmäki – Blogi",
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
    lead: "Suunnittelen monimutkaisia digitaalisia tuotteita kymmenen vuoden kokemuksella B2B-, teollisuus-, koulutus- ja ympäristöaloilta. Vahvuuteni on tuoda selkeyttä alkuvaiheen tuotekehitykseen, rakentaa tiimien arjessa toimivia design systemejä ja varmistaa yli tiimirajojen, että muotoilu ja tekninen toteutus tukevat toisiaan alusta loppuun.",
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
      { eyebrow: "", title: "Design Systemit", body: "Rakennan olemassa olevan pohjan päälle käytännöllisiä design systemejä, jotka tuovat yhtenäisyyttä ja nopeutta usean tiimin arkeen." },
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
    soundOn: "Ääni päällä",
    soundOff: "Ääni pois",
    skip: "Ohita intro",
  },

  clients: {
    heading: "Organisaatioita, joiden kanssa olen työskennellyt",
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
        body: "Julkaisen mieluummin jotain jo ajoissa, opin oikeasta palautteesta ja parannan työtä sen pohjalta. Ensimmäistä versiota ei kannata viilata liian pitkään, jos kukaan ei ole vielä testannut sitä.",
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
      label: "Design system · Työnäyte",
      headline: "DS by Berit",
      description:
        "Rakensin tämän design systemin testatakseni ja demonstroidakseni toimivaa arkkitehtuuria suunnittelun ja koodin välillä. Kokonaisuuteen kuuluvat design tokenit, saavutettavat komponentit ja dokumentaatio koodina sekä niitä vastaava UI Kit Figmassa. Muutokset tehdään hallitusti Figman kautta ja viedään suoraan koodipohjaan.",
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
        title: "Design system ja DesignOps",
        body: "Rakennan design systemejä tokeneista komponentteihin niin, että kehittäjät voivat hyödyntää niitä suoraan. DesignOps pitää suunnittelun ja kehityksen samassa tahdissa: yhteiset työkalut, selkeä nimeäminen, dokumentaatio ja työtavat, joiden avulla tiimi toimittaa johdonmukaisesti.",
      },
      {
        title: "Tekoälyavusteinen muotoilu ja kehitys",
        body: "Hyödynnän tekoälytyökaluja prototyyppien ja komponenttien rakentamisessa. En vain hyväksy tekoälyn tuotoksia sellaisenaan, vaan ohjaan sitä: määrittelen pelisäännöt ja tarkastan lopputuloksen kriittisesti. Esimerkiksi oma design systemini on syntynyt tällä tavoin.",
      },
      {
        title: "Fasilitointi ja yhteissuunnittelu",
        body: "Fasilitoin työpajoja, joissa käyttäjät, sidosryhmät ja kehittäjät pääsevät samaan pöytään: nykyisten ongelmakohtien kartoituksesta tulevan ratkaisun yhteissuunnitteluun.",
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
      designSystem: { label: "Design system", duration: "~6 viikkoa" },
      redesign: { label: "Uudistus", duration: "~8 viikkoa" },
    },
    stages: {
      research: {
        name: "Tutkimus",
        block: "Tutkimus",
        when: "Kun työskentelen uudella alalla tai ongelma on hankala. Puhun oikeiden käyttäjien kanssa, tutustun toimintaympäristöön ja selvitän, mikä oikeasti kaipaa ratkaisua.",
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
        when: "Viimeistelen sen näyttämään ja tuntumaan oikealta (komponentit, vuorovaikutus, visuaalinen viimeistely).",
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
        when: "Kirjaan tarkasti, mitä pitää rakentaa, ja teen kehittäjien kanssa läheistä yhteistyötä, jotta tärkeät asiat eivät unohdu.",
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
        when: "Teen koko tiimin käyttöön yhteiset rakennuspalikat ja säännöt (komponentit ja design tokenit) sekä niiden dokumentaation.",
        skip: "Kyseessä on kertaluonteinen projekti, jonka ei tarvitse kasvaa eikä tulla uudelleen käytetyksi.",
      },
    },
  },

  aiProcess: {
    kicker: "Lähtökohta · Ensimmäinen versio",
    heading: "Näin prosessini kulkee tekoälyn kanssa",
    body: "Käytän tekoälyä apuna luonnostelussa ja tarkistuksessa, mutta päätökset teen itse. Kirjoitan projektin taustat ensin ylös, jotta tekoäly pohjaa vastauksensa tosiasioihin eikä arvauksiin, ja oikeat ihmiset testaavat lopputuloksen. Asiakasprojekteissa käytän tekoälyä vain, jos asiakas on sallinut sen.",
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
            bio: "Olen palvelumuotoilija, joka tukee organisaatioita tekemään työtään tehokkaammin ja hahmottelemaan, miten muuttuvan maailman synnyttämät tarpeet tulisi huomioida toiminnassa. Olen erikoistunut strategiseen suunnitteluun, palvelumuotoiluun ja muutosjohtamiseen. Olen näppärä työyhteisöjen fasilitaattori ja kehittäjä, ja innostun sosiaalisten innovaatioiden parissa työskentelystä. Unelmaprojektini olisi osallistaa erityisryhmiä voimauttavaan tulevaisuusvisioinnin hankkeeseen, joka auttaisi organisaatioita mukauttamaan toimintaansa kohtaamaan erityisryhmät paremmin. Haluan hyödyntää muotoiluosaamistani kestävän tulevaisuuden ja inklusiivisuuden edistämiseen.",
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
    lead: "Olitpa käynnistämässä uutta tuotetta tai kehittämässä design systemiä ja tiimisi työtapoja, laita viestiä. Jutellaan.", // TODO(review)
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
      "Suurin osa töistäni on ollut teollisuuden, julkisen sektorin, koulutuksen ja ympäristödatan parissa. Olen usein ollut projektin ainoa suunnittelija ja vastannut tuotteen suunnasta, UX-rakenteesta ja siitä, että suunnitelmat siirtyvät kehitykseen. Epäselvät tilanteetkin ovat tuttuja: selvitän asiantuntijoiden ja kehittäjien kanssa, mitä oikeasti pitää rakentaa, ja teen tiimin rinnalla toimivaa koodia.", // TODO(review)
      "Yksittäisiä ominaisuuksia enemmän minua kiinnostaa perusta, jonka varaan tuotteet kasvavat: design systemit, tiimien välinen yhteistyö ja yhteiset käytännöt, jotka pitävät suunnittelun ja kehityksen samalla linjalla tuotteen monimutkaistuessa.", // TODO(review)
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
          summary: "Suunnittelin käyttöliittymiä ja käyttökokemuksia yli 25 digitaalisessa palveluhankkeessa, laajensin design systemejä ja otin tekoälytyökalut osaksi suunnittelutyötä.", // TODO(review)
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
      thesisTitle: "design systemin tuotteistaminen ja johtaminen: palvelumallin kehittäminen julkisen sektorin digitalisaatiohankkeisiin", // TODO(review)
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
        "Kasvoin pienellä paikkakunnalla Suomessa enkä koskaan kuvitellut päätyväni teknologia-alalle, saati suunnittelijaksi. Opiskelin tietotekniikkaa ja verkkokehitystä, mutta alkuni suunnittelussa oli melkein vahinko: ystäväni pyysi minut mukaan startup-yritykseensä vielä lukiossa, ja siellä pääsin ensimmäistä kertaa tekemään sekä suunnittelutyökaluilla että koodilla. Molemmat ovat kiinnostaneet minua siitä asti.", // TODO(review)
        "Kymmenen vuotta suunnittelussa, yhdeksän niistä konsulttina, on opettanut minut pärjäämään hyvin erilaisissa ympäristöissä: julkisen sektorin alustoilla, teollisuuden työkaluissa ja ympäristödatajärjestelmissä, usein ainoana suunnittelijana. Olen ollut mukana yli 25 projektissa, ja jokainen on muovannut tapaani tehdä työtä. Siinä oppii huolehtimaan omasta jäljestään, sillä virheet, jotka itse ohittaa, eivät välttämättä jää kenenkään muun kiinni.", // TODO(review)
        "Arvostan hyvää työnjälkeä, selkeää suuntaa ja toimivaa yhteistyötä. En jää murehtimaan, miten tekoäly muuttaa suunnittelua, vaan toimin käytännönläheisesti: käytän työkaluja, joista on hyötyä, kehitän työtapojani koko ajan ja rakennan edelleen toimivia tuotteita.", // TODO(review)
      ],
      linkedin: "Ota yhteyttä LinkedInissä", // TODO(review)
    },
    /** Vain puhelimessa: kaksi uusinta kirjoitusta pyöreinä linkkeinä. */
    think: {
      title: "Näin ajattelen", // TODO(review)
      subtitle: "Kirjoituksia design systemeistä, tekoälystä ja siitä, miten tiimit rakentavat tuotteita.", // TODO(review)
      allPosts: "Kaikki kirjoitukset", // TODO(review)
    },
    working: {
      title: "Yhteistyö kanssani", // TODO(review)
      subtitle: "Millaista kanssani on työskennellä.", // TODO(review)
      rows: [
        { title: "Sanon vastaan tarvittaessa, kunnioittavasti.", body: "Jos jokin ei toimi käyttäjille tai kehittäjille, sanon sen ajoissa. Perustelen aina, enkä vain kerro mielipidettäni." }, // TODO(review)
        { title: "Keitän kahvit ja tuon mukanani naposteltavaa.", body: "Hyvä työ syntyy hyvässä ilmapiirissä. Pidän tunnelman kevyenä kiireenkin keskellä." }, // TODO(review)
        { title: "Huomaan yksityiskohdat, joilla on merkitystä.", body: "Kaikkiin yksityiskohtiin ei tarvitse takertua, mutta luottamukseen ja käytettävyyteen vaikuttavat huomaan aina." }, // TODO(review)
        { title: "Pyydän palautetta jo alussa, en vasta lopussa.", body: "Näytän mieluummin keskeneräisen version ajoissa kuin viimeistellyn liian myöhään, kun mitään ei enää voi muuttaa." }, // TODO(review)
        { title: "Puolustan sekä käyttäjää että tuotetta rakentavaa kehittäjää.", body: "Hyvän suunnittelun pitää toimia sekä käyttäjälle että toteuttajalle. Yritän pitää molemmat mielessä." }, // TODO(review)
      ],
    },
  },

  footer: {
    credit: "Suunnitellut ja rakentanut Berit. Toteutettu Clauden ja Vercelin avulla.",
  },

  caseStudy: {
    fig: {
      atGlance: "Pähkinänkuoressa",
      openAll: "Avaa kaikki",
      closeAll: "Sulje kaikki",
      nextUseCase: "Seuraava case",
      nextPrefix: "Seuraava:",
      viewUseCase: "Katso case",
      sectionsShort: "Osiot",
      videoLabel: "VIDEO",
      playDemo: "Toista esittely",
      pageNav: "Tällä sivulla",
      nav: ["Lähtötilanne", "Visio", "Eteneminen", "Design system", "Saavutettavuus", "Tulos", "Opit"],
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
      constraints: "Miksi se oli vaikeaa",
      process: "Prosessi",
      shipped: "Mitä julkaistiin",
      impact: "Vaikutus",
      reflections: "Mitä opin",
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
    navigateTo: "Siirry kohtaan…",
    showMore: "Näytä lisää",
    showLess: "Näytä vähemmän",
  },

  blog: {
    eyebrow: "Blogi",
    heading: ["Muistiinpanoja suunnittelusta ja ", "muutoksesta"],
    intro:
      "Kirjoituksia UX-suunnittelusta, tuotesuunnittelusta ja tekoälyn käyttöönotosta organisaatioissa. Aiheet nousevat projekteista, joissa olen työskennellyt.",
    postsLabel: "Kirjoitukset",
    filterLabel: "Rajaa kirjoituksia aiheen mukaan",
    allPosts: "Kaikki kirjoitukset",
    countAll: "{count} kirjoitusta",
    countTopic: "{count} kirjoitusta aiheesta {topic}",
    noPosts: "Kirjoituksia ei vielä ole, palaa pian uudelleen.",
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
    copyFailed: "Kopiointi ei onnistunut. Kopioi osoite selaimen osoiterivistä.",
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
