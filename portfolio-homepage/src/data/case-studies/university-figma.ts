import type { CaseFigma, GalleryImage } from "./types";

// The University AI Search page as designed in Figma ("Use case University").
// English copy is taken from the design. The Finnish reuses the wording of the
// earlier, proofread Finnish version of this case wherever the content is the
// same, and is written fresh only where the Figma design added something new.

type Texts = { alt: string; caption: string };

function img(file: string, width: number, height: number, t: Texts): GalleryImage {
  return { src: `/case/${file}`, width, height, ...t };
}

export const universityFigma: CaseFigma = {
  nextSlug: "industrial-tool",
  lead: "I joined as Senior UX & Product Designer to turn early service concepts into real screens, test them with users and shape the first release of a university's AI search and service hub.",
  meta: [
    { label: "Role", lines: ["Senior UX & Product Designer", "2025–2026"] },
    { label: "My responsibilities", lines: ["UX/UI design and AI search flow", "Service architecture", "Design System adoption"] },
    { label: "Industry", lines: ["Higher education", "University services"] },
    { label: "Application", lines: ["AI search", "Service requests", "Chat and service points"] },
  ],
  deviceMockup: { prefix: "uni", scrollWidth: 2000, scrollHeight: 3003, browserUrl: "ask.university.example" },
  heroImage: img("uni-fig-hero.webp", 2336, 1816, {
    alt: "The university's AI search front page on a laptop and a tablet",
    caption: "",
  }),
  glance: [
    { label: "Problem", text: "A major university's information was scattered across many separate websites, so students, staff and visitors often didn't know where to start looking." },
    { label: "Solutions", text: "One front page and one AI-powered search entry point for all services, accessible and mobile-friendly from day one." },
    { label: "Outcome", text: "Confirmed by interviews and surveys after launch: people found answers faster, and simple questions moved to self-service." },
  ],
  situation: {
    heading: "Situation",
    lead: "Students and staff didn't know where to start looking",
    text: "A major university had information scattered across many separate websites, so students, staff and visitors often didn't know where to start. Service designers had already done the early research and mapped an initial idea for a central service portal.",
    rows: [
      { title: "Information was scattered", body: "Services lived across many separate sites and systems with no shared starting point, so people often ended up on the wrong page entirely." },
      { title: "Early concepts had to become real screens", body: "The service designers' early concepts needed to become real screen designs that could be tested with users and built for the first release." },
      { title: "A Product Owner new to agile work", body: "Agile development was new to our Product Owner, who needed support in structuring the backlog and writing clear tasks for the team." },
    ],
  },
  vision: {
    heading: "Vision",
    lead: "One place to start, and answers in your own words.",
    cards: [
      { label: "The core problem", text: "Students and staff didn't know where to start looking, or ended up on the wrong page." },
      { label: "How it should feel", text: "Simple and accessible. Anyone can search in their own words, on any device." },
      { label: "User impact", text: "Students, staff and visitors find answers faster, without knowing the university's structure beforehand." },
      { label: "Business impact", text: "Everyday questions move to self-service, so staff have more time for cases that need personal support and support channels face less pressure." },
    ],
  },
  progress: {
    heading: "How the work progressed",
    lead: "I joined after service designers had done the early research, and stayed after launch to keep improving the service based on real usage.",
    info: [
      { label: "Team", text: "Senior UX & Product Designer (me), a service designer, the Product Owner, developers and a scrum master." },
      { label: "Methods", text: "Journey mapping, user interviews, co-design workshops, usability testing" },
    ],
    steps: [
      {
        title: "1. From concept to real screens",
        text: "Service designers had mapped the initial idea for a central service portal. My job was to turn those early concepts into real screen designs, test them with users and refine them for the first release (MVP). After launch I stayed to collect real user feedback and keep improving the service.",
      },
      {
        title: "2. One front page and AI search",
        text: "Before the project, services lived across many separate sites with no shared starting point. I designed a single front page and an AI-powered search entry point, so people can search in their own words instead of guessing which department's site has the answer.",
        figures: [
          {
            images: [
              img("uni-fig-home.webp", 1332, 2000, { alt: "AI assistant front page", caption: "Front page: ask the AI assistant" }),
              img("uni-fig-results.webp", 1904, 2000, { alt: "AI search results on desktop", caption: "AI search results" }),
            ],
            caption: "Front page: ask the AI assistant, and AI search results",
          },
        ],
      },
      {
        title: "3. Mobile and accessibility from day one",
        text: "The service was designed to be accessible and mobile-friendly from the start, so it is easy to use independently on a phone, on the go or with assistive technology.",
        figures: [
          {
            images: [
              img("uni-fig-mobile-home.webp", 369, 2000, { alt: "AI assistant on a phone", caption: "Mobile home" }),
              img("uni-fig-mobile-search.webp", 410, 1851, { alt: "AI search results on a phone", caption: "Mobile search" }),
            ],
            caption: "Mobile home and mobile search",
          },
        ],
      },
      {
        title: "4. Private data in AI search results",
        text: "During the project, the product's project manager raised an issue: AI search could show private staff information to visitors who were not logged in. We discussed it closely as a team, and it was later solved with a login prompt. My contribution was accessibility and clarity, bringing the key user groups into the discussion and proposing metrics.",
      },
      {
        title: "5. Supporting the team and the design system",
        text: "Agile development was new to our Product Owner, so together with our service designer I helped structure the backlog, organize user feedback and write clear tasks. We agreed not to build one-offs: I guided developers to use the design system's components and connected them with the design system team.",
      },
    ],
  },
  outcome: {
    heading: "Outcome",
    lead: "Faster answers, less pressure on staff channels",
    text: "These impacts were confirmed through user interviews and surveys carried out after launch.",
    results: [
      { value: "32,600", label: "students as users (approx.)" },
      { value: "5", label: "university web services connected to the AI search, so users find what they need more easily" },
      { value: "MVP", label: "launched as an MVP and improved after launch based on real usage" },
    ],
    impact: [
      { title: "Faster access to help", body: "Answers are found faster across channels, whether it's AI search, messaging, forms or an information desk." },
      { title: "Less pressure on staff channels", body: "When AI search and self-service handle everyday questions, staff have more time for situations that need personal support." },
      { title: "Accessible and mobile-friendly from day one", body: "The implementation makes the service easy to use independently on a phone, on the go or with assistive technology." },
      { title: "An easy start for new visitors", body: "New students and visitors don't need to know the university's structure beforehand: one entry point leads straight to the right information." },
    ],
  },
  learnings: {
    heading: "Learnings",
    items: [
      { title: "Document the design principles", body: "Before leaving I would document a few key UX principles, so the experience stays consistent without me. After I left, small details evolved differently, for example search results appeared below the search bar, so it isn't clear when results are loading." },
      { title: "Set success metrics earlier", body: "We had Matomo for usage data, but never defined metrics that tell whether the service solves the right problem. I would use a light, optional feedback prompt or indirect signals such as staff contact volume." },
      { title: "Give design a structured role", body: "I would set up lightweight checkpoints from day one: a short design review before UX changes ship, a clear contact for technical questions, and the reasoning behind UX decisions written into the tasks developers already use." },
      { title: "Ask for the login later in the flow", body: "If I were still involved, I would explore showing the login prompt a bit later, so it interrupts users less right at the start of their search." },
    ],
  },
};

// TODO(review): Finnish wording reused from the earlier proofread version of
// this case; only the parts new in the Figma design are written fresh.
export const universityFigmaFi: CaseFigma = {
  nextSlug: "industrial-tool",
  lead: "Liityin projektiin Senior UX- ja tuotesuunnittelijana. Muutin varhaiset palvelukonseptit oikeiksi näkymiksi, testasin niitä käyttäjillä ja suunnittelin yliopiston tekoälyhaun ja palvelukeskuksen ensimmäisen version.",
  meta: [
    { label: "Rooli", lines: ["Senior UX- ja tuotesuunnittelija", "2025–2026"] },
    { label: "Vastuualueeni", lines: ["UX/UI-suunnittelu ja tekoälyhaun käyttäjäpolku", "Palvelu­arkkitehtuuri", "Design Systemin käyttöönotto"] },
    { label: "Ala", lines: ["Korkeakoulutus", "Yliopiston palvelut"] },
    { label: "Sovellus", lines: ["Tekoälyhaku", "Palvelupyynnöt", "Chat ja neuvontapisteet"] },
  ],
  deviceMockup: { prefix: "uni", scrollWidth: 2000, scrollHeight: 3003, browserUrl: "ask.university.example" },
  heroImage: img("uni-fig-hero.webp", 2336, 1816, {
    alt: "Yliopiston tekoälyhaun etusivu kannettavalla ja tabletilla",
    caption: "",
  }),
  glance: [
    { label: "Ongelma", text: "Suuren yliopiston tieto oli hajallaan monilla erillisillä verkkosivustoilla, eivätkä opiskelijat, henkilökunta tai vierailijat tienneet, mistä etsiä." },
    { label: "Ratkaisut", text: "Yksi etusivu ja tekoälyhakuun perustuva yhteinen aloituspiste kaikkiin palveluihin. Palvelu suunniteltiin alusta asti saavutettavaksi ja toimivaksi puhelimella." },
    { label: "Lopputulos", text: "Julkaisun jälkeiset haastattelut ja kyselyt vahvistivat: vastaukset löytyvät nopeammin ja yksinkertaiset kysymykset hoituvat itsepalveluna." },
  ],
  situation: {
    heading: "Lähtötilanne",
    lead: "Opiskelijat ja henkilökunta eivät tienneet, mistä etsiä apua",
    text: "Suuren yliopiston tieto oli hajallaan monilla eri verkkosivustoilla, minkä vuoksi opiskelijoiden, henkilökunnan ja vierailijoiden oli vaikea löytää apua. Palvelumuotoilijat olivat jo tehneet alkuvaiheen tutkimuksen ja hahmotelleet idean keskitetystä palveluportaalista.",
    rows: [
      { title: "Hajanainen tieto", body: "Yliopiston palvelut olivat monilla erillisillä sivustoilla ja järjestelmissä ilman yhteistä aloituspistettä, joten ihmiset päätyivät usein väärälle sivulle." },
      { title: "Varhaisista konsepteista oikeiksi näkymiksi", body: "Palvelumuotoilijoiden varhaiset konseptit piti muuttaa oikeiksi käyttöliittymäsuunnitelmiksi, joita voitiin testata käyttäjillä ja toteuttaa ensimmäistä julkaisua varten." },
      { title: "Ketterä työ oli tuoteomistajalle uutta", body: "Ketterä kehitys ja ohjelmistoprojektit olivat tuoteomistajallemme uusia, joten hän tarvitsi tukea tehtävälistan (backlogin) jäsentämiseen ja selkeiden tehtävien kirjoittamiseen." },
    ],
  },
  vision: {
    heading: "Visio",
    lead: "Yksi paikka, josta aloittaa, ja vastaukset omin sanoin haettuna.",
    cards: [
      { label: "Ydinongelma", text: "Opiskelijat ja henkilökunta eivät tienneet, mistä etsiä, tai päätyivät väärälle sivulle." },
      { label: "Miltä sen pitäisi tuntua", text: "Yksinkertaiselta ja saavutettavalta. Jokainen voi hakea omin sanoin millä tahansa laitteella." },
      { label: "Vaikutus käyttäjille", text: "Opiskelijat, henkilökunta ja vierailijat löytävät vastaukset nopeammin tuntematta yliopiston rakennetta ennestään." },
      { label: "Vaikutus organisaatiolle", text: "Arkikysymykset siirtyvät itsepalveluun, jolloin henkilökunnalle jää enemmän aikaa henkilökohtaista tukea vaativiin tilanteisiin ja tukikanavien kuormitus vähenee." },
    ],
  },
  progress: {
    heading: "Työn eteneminen",
    lead: "Liityin mukaan, kun palvelumuotoilijat olivat tehneet alkuvaiheen tutkimuksen, ja jäin julkaisun jälkeenkin kehittämään palvelua todellisen käytön perusteella.",
    info: [
      { label: "Tiimi", text: "Senior UX- ja tuotesuunnittelija (minä), palvelumuotoilija, tuoteomistaja, kehittäjät ja scrum master." },
      { label: "Menetelmät", text: "Asiakaspolkujen kartoitus, käyttäjähaastattelut, yhteissuunnittelun työpajat, käytettävyystestaus" },
    ],
    steps: [
      {
        title: "1. Konseptista oikeiksi näkymiksi",
        text: "Palvelumuotoilijat olivat hahmotelleet idean keskitetystä palveluportaalista. Minun tehtäväni oli muuttaa nämä varhaiset konseptit oikeiksi käyttöliittymäsuunnitelmiksi, testata niitä käyttäjillä ja hioa ne ensimmäistä julkaisua (MVP) varten. Julkaisun jälkeen jäin keräämään käyttäjäpalautetta ja kehittämään palvelua.",
      },
      {
        title: "2. Yksi etusivu ja tekoälyhaku",
        text: "Ennen projektia yliopiston palvelut olivat monilla erillisillä sivustoilla ilman yhteistä lähtöpistettä. Suunnittelin yhden etusivun ja tekoälyhakuun perustuvan aloituspisteen, jotta ihmiset voivat hakea omin sanoin eivätkä joudu arvaamaan, minkä osaston sivuilla vastaus on.",
        figures: [
          {
            images: [
              img("uni-fig-home.webp", 1332, 2000, { alt: "Tekoäly-assistentin etusivu", caption: "Etusivu: kysy tekoäly-assistentilta" }),
              img("uni-fig-results.webp", 1904, 2000, { alt: "Tekoälyhaun tulokset, työpöytä", caption: "Tekoälyhaun tulokset" }),
            ],
            caption: "Etusivu: kysy tekoäly-assistentilta, ja tekoälyhaun tulokset",
          },
        ],
      },
      {
        title: "3. Mobiili ja saavutettavuus alusta asti",
        text: "Palvelu suunniteltiin alusta asti saavutettavaksi ja puhelimella toimivaksi, jotta sitä on helppo käyttää itsenäisesti, liikkeellä ollessa ja apuvälineiden kanssa.",
        figures: [
          {
            images: [
              img("uni-fig-mobile-home.webp", 369, 2000, { alt: "Tekoäly-assistentti, mobiili", caption: "Mobiilietusivu" }),
              img("uni-fig-mobile-search.webp", 410, 1851, { alt: "Tekoälyhaun tulokset, mobiili", caption: "Mobiilihaku" }),
            ],
            caption: "Mobiilietusivu ja mobiilihaku",
          },
        ],
      },
      {
        title: "4. Yksityiset tiedot tekoälyhaun tuloksissa",
        text: "Projektin aikana tuotteen projektipäällikkö nosti esiin ongelman: tekoälyhaku saattoi näyttää henkilökunnan yksityisiä tietoja vierailijoille, jotka eivät olleet kirjautuneet sisään. Keskustelimme asiasta tiiviisti tiimin kanssa, ja ongelma ratkaistiin myöhemmin kirjautumiskehotteella. Oma panokseni oli saavutettavuus ja selkeys: toin avainkäyttäjäryhmät mukaan keskusteluun ja ehdotin mittarien asettamista.",
      },
      {
        title: "5. Tiimin ja Design Systemin tukeminen",
        text: "Ketterä kehitys oli tuoteomistajallemme uutta, joten palvelumuotoilijan kanssa autoin jäsentämään backlogia, järjestämään käyttäjäpalautetta ja kirjoittamaan selkeitä tehtäviä. Sovimme, ettei tehdä kertaratkaisuja: ohjasin kehittäjiä käyttämään Design Systemin komponentteja ja yhdistin heidät Design System -tiimiin.",
      },
    ],
  },
  outcome: {
    heading: "Lopputulos",
    lead: "Vastaukset löytyvät nopeammin ja henkilökunnan kanavat kuormittuvat vähemmän",
    text: "Nämä vaikutukset vahvistettiin julkaisun jälkeen tehdyillä käyttäjähaastatteluilla ja kyselyillä.",
    results: [
      { value: "32\u00a0600", label: "opiskelijaa käyttäjinä (noin)" },
      { value: "5", label: "yliopiston verkkopalvelua kytketty tekoälyhakuun, joten käyttäjät löytävät etsimänsä helpommin" },
      { value: "MVP", label: "julkaistu ensimmäisenä versiona ja kehitetty julkaisun jälkeen todellisen käytön perusteella" },
    ],
    impact: [
      { title: "Nopeampi avunsaanti", body: "Vastaukset löytyvät aiempaa nopeammin eri kanavista – olipa kyse tekoälyhausta, viesteistä, lomakkeista tai neuvontapisteestä." },
      { title: "Henkilökunnan kanavat kuormittuvat vähemmän", body: "Kun tekoälyhaku ja itsepalvelu hoitavat arkikysymykset, henkilökunnalle jää enemmän aikaa henkilökohtaista tukea vaativiin tilanteisiin." },
      { title: "Saavutettava ja puhelimella toimiva alusta asti", body: "Palvelua on helppo käyttää itsenäisesti, liikkeellä ollessa ja apuvälineiden kanssa." },
      { title: "Helppo aloitus uudelle kävijälle", body: "Uuden opiskelijan tai vierailijan ei tarvitse tuntea yliopiston rakennetta ennestään. Yksi aloituspiste ohjaa suoraan oikean tiedon luo." },
    ],
  },
  learnings: {
    heading: "Opit",
    items: [
      { title: "Dokumentoi suunnitteluperiaatteet", body: "Kirjasin ennen lähtöäni ylös muutaman keskeisen UX-periaatteen, jotta kokemus pysyisi yhtenäisenä ilman minua. Lähtöni jälkeen pienet yksityiskohdat kehittyivät eri suuntiin: esimerkiksi hakutulokset ilmestyivät hakukentän alapuolelle, jolloin ei ole selvää, milloin tuloksia ladataan." },
      { title: "Aseta onnistumisen mittarit aiemmin", body: "Käytössämme oli Matomo käyttödatan seurantaan, mutta emme määritelleet mittareita, jotka kertoisivat, ratkaiseeko palvelu oikeaa ongelmaa. Käyttäisin kevyttä, vapaaehtoista palautekehotetta tai epäsuoria signaaleja, kuten henkilökunnan yhteydenottojen määrää." },
      { title: "Anna suunnittelulle selkeä rooli", body: "Ottaisin heti alusta käyttöön muutaman kevyen tarkistuspisteen: lyhyen suunnittelukatselmoinnin ennen UX-muutosten julkaisua, selkeän yhteyshenkilön teknisille kysymyksille ja UX-päätösten perustelut kirjattuina suoraan kehittäjien käyttämiin tehtäväkuvauksiin." },
      { title: "Pyydä kirjautumista vasta myöhemmin", body: "Jos olisin edelleen mukana, selvittäisin, voisiko kirjautumiskehote tulla hieman myöhemmin, jotta se keskeyttäisi käyttäjän vähemmän heti haun alussa." },
    ],
  },
};
