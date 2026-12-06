import { postPath } from "@/i18n/paths";
import type { CaseFigma, GalleryImage } from "./types";

// The Municipal Education System page as designed in Figma ("Use case
// Education"). The English text started from the design and was then edited to match
// the Finnish wording; the Finnish is written for Finnish readers. Image
// files and sizes are shared, only alt text and captions differ.

type Texts = { alt: string; caption: string };

function img(file: string, width: number, height: number, t: Texts): GalleryImage {
  return { src: `/case/${file}`, width, height, ...t };
}

const designSystemUrl = "https://design-system-use-case.vercel.app/";
const figmaUiKitUrl = "https://www.figma.com/design/WlwWrwDWzt5shl0sYocASJ/Design-System-by-Berit?node-id=4-4";

export const educationFigma: CaseFigma = {
  nextSlug: "environmental-data-tool",
  lead: "I started as a UX & Product Designer and learned over three years to take overall responsibility for design, so that a school system built by several teams and vendors works as one product.",
  meta: [
    { label: "Role", lines: ["UX & Product Designer,", "later responsible for the design as a whole", "2021–2024"] },
    { label: "My responsibilities", lines: ["Visual design and Design System & UI kit", "User research", "Accessibility"] },
    { label: "Industry", lines: ["Public education", "Municipalities", "Schools"] },
    { label: "Application", lines: ["Complex workflows", "Student and staff records", "Messaging", "Daily school tools"] },
  ],
  deviceMockup: { prefix: "edu", scrollWidth: 2000, scrollHeight: 2287, browserUrl: "timetable.school.example" },
  heroImage: img("edu-hero.png", 1800, 988, {
    alt: "The platform's timetable and course offering on desktop, with a student record in the administration service on a mobile device on top of it",
    caption: "",
  }),
  glance: [
    { label: "Problem", text: "Outdated school systems were cumbersome to use and worked poorly together. Seven municipalities wanted one service instead of separate ones." },
    { label: "My role", text: "I started as a UX & Product Designer and later took overall responsibility for the design, including the Design System's UI kit, accessibility and user research." },
    { label: "Solutions", text: "Workflows designed together with users, one UI kit for all teams and vendors, and a service that also works on a phone." },
    { label: "Outcome", text: "Pilot users found the service easy to use, logical and modern. Live in five municipalities from autumn 2026." },
  ],
  situation: {
    heading: "Situation",
    lead: "Municipalities needed one school system to replace the old teaching and administration systems, and many builders had to make it feel like one product.",
    text: "The old teaching and administration systems were cumbersome to use and didn't work smoothly together, and their mobile apps frustrated guardians and students. The replacement was being built by several development teams and outside vendors, and it had to suit both comprehensive and upper secondary schools.",
    rows: [
      { title: "Old systems were hard to use", body: "Complex screens and confusing mobile apps slowed down teachers, administrators, guardians and students in their daily school work." },
      { title: "Many builders, one product", body: "Several development teams and outside vendors built different parts in parallel, and the result still had to look and behave like one product." },
      { title: "Comprehensive and upper secondary school on one platform", body: "Comprehensive and upper secondary schools have different processes and requirements, but both had to work on the same platform." },
    ],
  },
  vision: {
    heading: "Vision",
    lead: "Everyone in school life gets their work done easily, and the municipalities share one system.",
    cards: [
      { label: "The core problem", text: "The municipalities used the same old system, which was cumbersome and confusing to use. Administration and teaching staff each had a system of their own, which made communication between the systems complicated and slow." },
      { label: "How it should feel", text: "Logical and consistent. Things are in the same place in every part of the system and on any device." },
      { label: "User impact", text: "Teachers, staff, guardians and students find what they need quickly, on desktop and on a phone." },
      { label: "Business impact", text: "Municipalities share one platform, and one system replaces the separate ones. Data security is handled in one place, and vendors don't build the same parts twice." },
    ],
  },
  progress: {
    heading: "How the work progressed",
    lead: "I joined the discovery phase with two other designers. I worked in three teams that each had their own product owner and developers.",
    info: [
      { label: "Team", text: "Three teams, each with a product owner and developers. A service designer and a second designer worked alongside me." },
      { label: "Methods", text: "Co-design workshops, user interviews, user journey mapping, usability and acceptance testing" },
    ],
    steps: [
      {
        title: "1. Workshops before design",
        text: "Workshops had three phases: first we mapped today's problems, then defined the target state, and finally designed new concepts together. Representatives from each municipality were always present.",
        figures: [
          {
            images: [
              img("edu-process-retro.jpg", 800, 800, { alt: "Retro day collage: a whiteboard of team promises, sticky notes mapped by importance and impact, a Lego model and a magazine collage", caption: "Retro day" }),
              img("edu-process-devday.jpg", 800, 800, { alt: "Development team day collage: a process diagram, a Jira epic, a use case table and hand-drawn sketches", caption: "Processes, epics, use cases" }),
              img("edu-process-culture.jpg", 800, 800, { alt: "Ways-of-working workshop collage: writing on sticky notes, a glossary of school terms and a board game about a school day", caption: "Shared goal, shared language" }),
            ],
            caption: "Workshops and team days",
          },
        ],
      },
      {
        title: "2. Processes drawn first",
        text: "We believed that if you can't draw a process, it isn't clear yet. For student admission I worked directly with the study secretaries who handle it at the schools, until user needs and system requirements fitted together.",
        figures: [
          {
            images: [
              img("edu-process-admission.jpg", 1125, 844, { alt: "Whiteboard sketch of student admission: how the learner ID, the guardian's application form, the learner profile and the admission decision connect", caption: "Student admission, mapped before design" }),
              img("edu-detail.png", 1800, 2441, { alt: "Student administration detail view", caption: "Student details" }),
            ],
            caption: "Mapping the admission process",
          },
        ],
      },
      {
        title: "3. One UI kit for every service",
        text: "The teaching, administration and guardian services look alike. Shared components kept three teams and several vendors consistent, and I explained the reasoning behind decisions to developers regularly.",
        modes: [
          { label: "View mode", tone: "view", text: "The default when a student opens the view. While registration is open, Edit selections lets them change courses." },
          { label: "Edit mode", tone: "edit", text: "Courses are picked in the grid. Selections are saved or cancelled, which leaves everything as it was." },
        ],
        figures: [
          {
            images: [
              img("edu-timetable.png", 1416, 988, { alt: "Timetable and course offering in view mode", caption: "View mode" }),
              img("edu-timetable-edit.png", 1416, 988, { alt: "Timetable and course offering in edit mode, with the Save selections button highlighted", caption: "Edit mode" }),
            ],
            caption: "Timetable and course offering in view mode and in edit mode",
            video: { src: "/case/video/education-timetable-demo.mp4", width: 1440, height: 1000, label: "Screen recording: choosing a course in edit mode and saving the selections", caption: "Demo: choosing a course in edit mode and saving the selections" },
          },
          {
            images: [img("edu-student-list.png", 1800, 1376, { alt: "Student list with search, filters and a table of students", caption: "Student list" })],
            caption: "Student list: search, filters and a table built from the same components",
          },
        ],
      },
      {
        title: "4. Mobile that works",
        text: "On a phone the structure and components are the same as on a computer, so things are in the same place regardless of the device.",
        figures: [
          {
            images: [
              img("edu-fig-m1.png", 885, 1725, { alt: "The teacher's home view on a phone: today's events and students needing attention", caption: "Dashboard" }),
              img("edu-fig-m2.png", 885, 1725, { alt: "A student's personal details on a phone", caption: "Detail" }),
              img("edu-fig-m3.png", 885, 1725, { alt: "The student tabs menu open on a phone", caption: "Menu" }),
            ],
            caption: "Dashboard, detail and menu on mobile",
          },
        ],
      },
      {
        title: "5. Testing and further development",
        text: "I tested the screens with users, improved them based on the findings and tested again before implementation. An external partner carried out two accessibility audits that checked the user journeys and the technical implementation.",
      },
      {
        title: "6. Launch",
        text: "The platform went live in five municipalities in autumn 2026.",
        figures: [
          {
            images: [img("edu-fig-daily.png", 1800, 1011, { alt: "The teacher's daily view: today's timetable, today's events and quick links", caption: "The daily view for teachers" })],
            caption: "The daily view for teachers",
          },
        ],
      },
    ],
  },
  designSystem: {
    heading: "Design system",
    lead: "All teams used the same UI kit",
    paragraphs: [
      "There were many teams, so I couldn't go through every detail. Another designer had made the first draft of the design system's UI kit, and I took it further and became fully responsible for it. I built a shared visual direction and ready-made components into the UI kit, used by all three teams and several vendors.",
      "Components were implemented on top of the Chakra library and published in Storybook. I made sure developers used the components that already existed instead of coding the same one again. I explained my decisions to developers in regular sessions, and using a ready-made component became the default way of working.",
    ],
    flowLabel: "How a component travels from Figma to production",
    flow: [
      { title: "Design", body: "A component is designed once in the Figma UI kit. Small parts, atoms, are combined into larger ones: molecules and organisms." },
      { title: "Build", body: "Implemented by developers on top of the Chakra library." },
      { title: "Publish", body: "The component is documented in Storybook, where developers find it." },
      { title: "Use in other teams", body: "Other teams find the component in Storybook and use it as it is, so nothing new needs to be built." },
    ],
    loop: "The more ready-made components the library holds, the less each team has to build on its own.",
    atomic: {
      label: "Atomic Design · the student details card as an example",
      intro: "Atomic Design gave the UI kit shared concepts. Small parts are defined once, larger ones are assembled from them, and everything is named the same way in design and code.",
      inPractice: "In practice",
      levels: [
        { tag: "Atoms", blurb: "The smallest building blocks.", practice: "Each atom, such as a button, is defined once with its states and sizes. It is used as is everywhere." },
        { tag: "Molecule", blurb: "Atoms working together.", practice: "Label and text field are paired once, so spacing, alignment and the read-only state match in every card and form." },
        { tag: "Organism", blurb: "A complete section of the UI.", practice: "Cards like this are assembled from molecules, so a new screen starts from existing parts, not a blank canvas." },
      ],
      next: "Next, organisms are placed into templates and finished pages with real content, so they can be tested as whole views.",
      sample: {
        label: "Label",
        lastName: "Last name",
        textField: "Text field (read-only)",
        button: "Edit display name",
        readOnly: "Read-only field: label + text field",
        title: "Personal details",
        notice: "Some data comes from the Population Information System and cannot be edited here.",
        fields: [
          { label: "Last name", value: "Smith" },
          { label: "First names", value: "Mary" },
          { label: "Official given name", value: "Mary" },
          { label: "Display name", value: "Marilyn" },
          { label: "Student number", value: "123456" },
          { label: "Gender", value: "Female" },
        ],
        cardNote: "Card: title + read-only fields + button",
      },
    },
    readMore: {
      label: "Go deeper",
      links: [
        { kind: "Blog post", title: "How to start design system work", href: postPath("en", "how-to-start-design-system-work"), display: "beritalasmaki.com/blog" },
        { kind: "Design system work sample", title: "A simple design system, built in code", href: designSystemUrl, display: "design-system-use-case.vercel.app" },
        { kind: "UI kit in Figma", title: "Design System by Berit", href: figmaUiKitUrl, display: "figma.com/design/Design-System-by-Berit" },
      ],
    },
  },
  accessibility: {
    heading: "Accessibility",
    lead: "Accessibility was part of the work from the start, not a final check",
    paragraphs: [
      "Accessibility came up in the workshops, was built into the UI kit and written into the developers' tickets. Every view was designed so that as many people as possible can understand and use it.",
      "These principles guided the work. The result was checked in an accessibility audit.",
    ],
    principles: [
      { icon: "contrast", title: "Colour contrast", body: "Text and interface colours meet contrast requirements, so content stays readable in different lighting and for users with low vision." },
      { icon: "info", title: "Clear instructions and texts", body: "Plain language, short instructions and clear messages. Users know what is expected and what happens next." },
      { icon: "compass", title: "Easy navigation", body: "The same structure in every view, a logical order and a clear way back. Things are where you look for them." },
      { icon: "eye", title: "A clear interface", body: "Nothing unnecessary. Each screen shows what the task needs and no more, so people can focus." },
      { icon: "type", title: "Readable typography and language", body: "Easy-to-read typefaces, clear language and large enough text on every device." },
      { icon: "pencil", title: "Viewing and editing kept apart", body: "The two modes look clearly different. While editing, the menu is locked and the mode is named, so nobody leaves the page by accident." },
      { icon: "person", title: "Works with a screen reader", body: "Headings, labels and a logical order let users move through the page without seeing it. Technical accessibility was planned with the developers." },
      { icon: "clipboard", title: "Requirements in the tickets", body: "Accessibility requirements were written into the developers' tickets, so they were implemented from the start and not left for later." },
    ],
    resultLabel: "Result",
    result: "In the accessibility audit, the visual design reached level AA of WCAG 2.2 (Web Content Accessibility Guidelines 2.2).",
  },
  outcome: {
    heading: "Outcome",
    lead: "One service that teachers, guardians and students find easy to use",
    text: "Pilot feedback was positive: teachers and administrative staff praised how logical the platform felt, and said they found what they needed quickly. It went live in five municipalities in autumn 2026.",
    results: [
      { value: "4", label: "teams and several vendors working from one UI kit" },
      { value: "5", label: "municipalities using the service from autumn 2026" },
      { value: "~100k", label: "students as users of the platform" },
    ],
    quote: "Users called it easy to use, versatile and modern.",
    quoteSource: "Feedback from the pilot schools",
    impact: [
      { title: "Clearer, more usable interfaces", body: "Interfaces are designed around user needs, not the logic of the old system, for teachers, administrators, guardians and students alike." },
      { title: "Easy to use on a phone", body: "The old mobile apps were confusing. For many guardians and students, managing school tasks on a phone may now feel easy for the first time." },
      { title: "One consistent experience, many vendors", body: "Several teams and third-party platforms developed in parallel, and the service still looks and behaves consistently." },
      { title: "Accessible from the start", body: "Accessibility requirements went into developers' tickets, and two external audits reviewed the user journeys and the implementation." },
    ],
  },
  learnings: {
    heading: "Learnings",
    items: [
      { title: "Plan the work and explain the reasons from day one", body: "Make sure the development team understands not only what is being built but why. Plan how the design work runs carefully from the start." },
      { title: "Agree success metrics earlier", body: "Knowing what we wanted to achieve and how to measure it makes prioritisation easier. Tracking legal compliance directly would have been one concrete metric." },
      { title: "Keep the first release small", body: "We built something closer to a final product that tried to cover every need from day one. The smallest releasable version (MVP) would have eased timeline and workload." },
      { title: "Bring legal expertise in early", body: "With a legal expert on board from the start, GDPR and education law would have been taken into account in time. Some requested features followed the old system's logic and were no longer allowed." },
    ],
  },
};

// TODO(review): Finnish copy written from the Figma meaning, not translated.
export const educationFigmaFi: CaseFigma = {
  nextSlug: "environmental-data-tool",
  lead: "Aloitin UX- ja tuotesuunnittelijana ja opin kolmessa vuodessa ottamaan kokonaisvastuun suunnittelusta. Tavoitteena oli, että usean tiimin ja toimittajan rakentama koulujärjestelmä toimii yhtenä tuotteena.",
  meta: [
    { label: "Rooli", lines: ["UX- ja tuotesuunnittelija,", "myöhemmin vastuussa suunnittelun kokonaisuudesta", "2021–2024"] },
    { label: "Vastuualueeni", lines: ["Visuaalinen suunnittelu ja Design Systemin UI Kit", "Käyttäjätutkimus", "Saavutettavuus"] },
    { label: "Ala", lines: ["Julkinen koulutus", "Kunnat", "Koulut"] },
    { label: "Sovellus", lines: ["Monimutkaiset työnkulut", "Oppilas- ja henkilöstötiedot", "Viestintä", "Koulupäivän työkalut"] },
  ],
  deviceMockup: { prefix: "edu", scrollWidth: 2000, scrollHeight: 2287, browserUrl: "timetable.school.example" },
  heroImage: img("edu-hero.png", 1800, 988, {
    alt: "Alustan lukujärjestys ja kurssitarjonta työpöydällä sekä sen päällä oppilastiedot mobiilinäkymässä",
    caption: "",
  }),
  glance: [
    { label: "Ongelma", text: "Vanhat koulujärjestelmät olivat raskaita käyttää eivätkä toimineet hyvin yhteen. Seitsemän kuntaa halusi erillisten järjestelmien tilalle yhden palvelun." },
    { label: "Roolini", text: "Aloitin UX- ja tuotesuunnittelijana ja otin myöhemmin kokonaisvastuun suunnittelusta, myös Design Systemin UI Kitistä, saavutettavuudesta ja käyttäjätutkimuksesta." },
    { label: "Ratkaisut", text: "Työnkulut suunniteltiin yhdessä käyttäjien kanssa, kaikki tiimit ja toimittajat käyttivät samaa UI Kitiä, ja palvelu toimii myös puhelimella." },
    { label: "Lopputulos", text: "Pilottikäyttäjien mielestä palvelu oli helppokäyttöinen, looginen ja moderni. Syksyllä 2026 käytössä viidessä kunnassa." },
  ],
  situation: {
    heading: "Lähtötilanne",
    lead: "Kunnat tarvitsivat vanhojen opetus- ja hallintojärjestelmien tilalle yhden koulujärjestelmän, ja monen tekijän työstä piti tulla yhtenäinen tuote.",
    text: "Vanhat opetuksen ja hallinnon järjestelmät olivat raskaita käyttää eivätkä toimineet sujuvasti yhteen, ja niiden mobiilisovellukset ärsyttivät huoltajia ja oppilaita. Uutta palvelua rakensi useampi kehitystiimi ja ulkopuolinen toimittaja, ja sen piti sopia sekä peruskoulun että lukion tarpeisiin.",
    rows: [
      { title: "Vanhat järjestelmät olivat hankalia käyttää", body: "Monimutkaiset näkymät ja sekavat mobiilisovellukset hidastivat opettajien, hallintohenkilöstön, huoltajien ja oppilaiden arkea." },
      { title: "Monta tekijää, yksi tuote", body: "Useat kehitystiimit ja ulkopuoliset toimittajat rakensivat eri osia samaan aikaan, ja kokonaisuuden piti silti näyttää ja toimia yhtenä tuotteena." },
      { title: "Peruskoulu ja lukio samalle alustalle", body: "Peruskoulun ja lukion prosessit ja vaatimukset poikkeavat toisistaan, mutta molempien piti toimia samalla alustalla." },
    ],
  },
  vision: {
    heading: "Visio",
    lead: "Koulun arjessa kaikki hoitavat asiansa helposti, ja kunnat käyttävät yhteistä järjestelmää.",
    cards: [
      { label: "Ydinongelma", text: "Kunnilla oli käytössä sama vanha järjestelmä, joka oli raskas ja sekava käyttää. Hallinnolla ja opetushenkilöstöllä oli lisäksi omat järjestelmänsä, joten tiedonsiirto niiden välillä oli monimutkaista ja työlästä." },
      { label: "Miltä sen pitäisi tuntua", text: "Loogiselta ja yhdenmukaiselta. Asiat löytyvät samasta paikasta järjestelmän osasta ja laitteesta riippumatta." },
      { label: "Vaikutus käyttäjille", text: "Opettajat, henkilöstö, huoltajat ja oppilaat löytävät tarvitsemansa nopeasti sekä tietokoneella että puhelimella." },
      { label: "Vaikutus kunnille", text: "Kunnat käyttävät yhtä alustaa, ja yksi järjestelmä korvaa erilliset. Tietoturva hoidetaan yhdessä paikassa, eivätkä toimittajat tee samoja osia kahteen kertaan." },
    ],
  },
  progress: {
    heading: "Työn eteneminen",
    lead: "Tulin mukaan kartoitusvaiheeseen kahden muun suunnittelijan kanssa. Työskentelin kolmessa tiimissä, joilla jokaisella oli oma tuoteomistaja ja omat kehittäjät.",
    info: [
      { label: "Tiimi", text: "Kolme tiimiä, joilla kullakin oli tuoteomistaja ja kehittäjät. Rinnallani työskenteli palvelumuotoilija ja toinen suunnittelija." },
      { label: "Menetelmät", text: "Yhteissuunnittelun työpajat, käyttäjähaastattelut, käyttäjäpolkujen kartoitus sekä käytettävyys- ja hyväksymistestaus" },
    ],
    steps: [
      {
        title: "1. Työpajat ennen suunnittelua",
        text: "Työpajoissa edettiin kolmessa vaiheessa: ensin kartoitettiin nykyiset ongelmat, sitten määriteltiin tavoitetila ja lopuksi suunniteltiin uudet konseptit yhdessä. Mukana oli aina edustajia jokaisesta kunnasta.",
        figures: [
          {
            images: [
              img("edu-process-retro.jpg", 800, 800, { alt: "Retropäivän kollaasi: tiimin lupaukset taululla, post-it-laput tärkeyden ja vaikutuksen mukaan, Lego-rakennelma ja lehtileikekollaasi", caption: "Retropäivä" }),
              img("edu-process-devday.jpg", 800, 800, { alt: "Kehitystiimin lähipäivän kollaasi: prosessikaavio, Jiran eepos, käyttötapaustaulukko ja käsin piirretyt luonnokset", caption: "Prosessit, eepokset, käyttötapaukset" }),
              img("edu-process-culture.jpg", 800, 800, { alt: "Toimintatapatyöpajan kollaasi: post-it-lappujen kirjoittamista, koulusanasto ja koulupäivästä tehty lautapeli", caption: "Yhteinen päämäärä, yhteinen kieli" }),
            ],
            caption: "Työpajoja ja tiimipäiviä",
          },
        ],
      },
      {
        title: "2. Prosessit piirrettiin ensin",
        text: "Ajattelimme, että jos prosessia ei saa piirrettyä, se ei ole vielä selvä. Oppilaaksioton parissa tein yhteistyötä suoraan koulujen opintosihteerien kanssa, kunnes käyttäjien tarpeet ja järjestelmän vaatimukset sopivat yhteen.",
        figures: [
          {
            images: [
              img("edu-process-admission.jpg", 1125, 844, { alt: "Oppilaaksioton luonnos valkotaululla: miten oppijatunnus, huoltajan lomake, oppijan profiili ja päätös liittyvät toisiinsa", caption: "Oppilaaksiotto kuvattiin ennen suunnittelua" }),
              img("edu-detail.png", 1800, 2441, { alt: "Oppilashallinnon tarkempi näkymä", caption: "Oppilaan tiedot" }),
            ],
            caption: "Oppilaaksioton prosessin kartoitus",
          },
        ],
      },
      {
        title: "3. Yksi UI Kit kaikille palveluille",
        text: "Opetuksen, hallinnon ja huoltajien palvelut ovat samannäköisiä. Yhteiset komponentit pitivät kolme tiimiä ja useat toimittajat samalla linjalla, ja perustelin päätökset kehittäjille säännöllisesti.",
        modes: [
          { label: "Katselutila", tone: "view", text: "Oletustila, kun opiskelija avaa näkymän. Kun ilmoittautuminen on auki, Muokkaa valintoja -painikkeella voi vaihtaa kursseja." },
          { label: "Muokkaustila", tone: "edit", text: "Kurssit valitaan ruudukosta. Valinnat tallennetaan tai peruutetaan, jolloin kaikki jää ennalleen." },
        ],
        figures: [
          {
            images: [
              img("edu-timetable.png", 1416, 988, { alt: "Lukujärjestys ja kurssitarjonta katselutilassa", caption: "Katselutila" }),
              img("edu-timetable-edit.png", 1416, 988, { alt: "Lukujärjestys ja kurssitarjonta muokkaustilassa, Tallenna valinnat -painike korostettuna", caption: "Muokkaustila" }),
            ],
            caption: "Lukujärjestys ja kurssitarjonta katselu- ja muokkaustilassa",
            video: { src: "/case/video/education-timetable-demo.mp4", width: 1440, height: 1000, label: "Näytön tallenne: kurssin valinta muokkaustilassa ja valintojen tallennus", caption: "Esittely: kurssin valinta muokkaustilassa ja valintojen tallennus" },
          },
          {
            images: [img("edu-student-list.png", 1800, 1376, { alt: "Opiskelijalista, jossa on haku, suodattimet ja opiskelijataulukko", caption: "Opiskelijalista" })],
            caption: "Opiskelijalista: haku, suodattimet ja samoista komponenteista rakennettu taulukko",
          },
        ],
      },
      {
        title: "4. Toimiva mobiilikäyttö",
        text: "Puhelimessa on sama rakenne ja samat komponentit kuin tietokoneella, joten asiat löytyvät samasta paikasta laitteesta riippumatta.",
        figures: [
          {
            images: [
              img("edu-fig-m1.png", 885, 1725, { alt: "Opettajan etusivu puhelimella: päivän tapahtumat ja huomiota tarvitsevat oppilaat", caption: "Etusivu" }),
              img("edu-fig-m2.png", 885, 1725, { alt: "Oppilaan henkilötiedot puhelimella", caption: "Tiedot" }),
              img("edu-fig-m3.png", 885, 1725, { alt: "Oppilaan välilehtivalikko avattuna puhelimella", caption: "Valikko" }),
            ],
            caption: "Etusivu, tiedot ja valikko mobiilissa",
          },
        ],
      },
      {
        title: "5. Testaus ja jatkokehitys",
        text: "Testasin näkymiä käyttäjillä, paransin niitä havaintojen perusteella ja testasin uudelleen ennen toteutusta. Ulkopuolinen kumppani teki kaksi saavutettavuusauditointia, joissa tarkistettiin käyttäjäpolut ja tekninen toteutus.",
      },
      {
        title: "6. Julkaisu",
        text: "Palvelu otettiin käyttöön viidessä kunnassa syksyllä 2026.",
        figures: [
          {
            images: [img("edu-fig-daily.png", 1800, 1011, { alt: "Opettajan päivänäkymä: päivän lukujärjestys, päivän tapahtumat ja pikalinkit", caption: "Opettajan päivänäkymä" })],
            caption: "Opettajan päivänäkymä",
          },
        ],
      },
    ],
  },
  designSystem: {
    heading: "Design System",
    lead: "Kaikki tiimit käyttivät samaa UI Kitiä",
    paragraphs: [
      "Tiimejä oli monta, joten en ehtinyt käydä läpi jokaista yksityiskohtaa. Toinen suunnittelija oli tehnyt Design Systemin UI Kitin alkupohjan, jota lähdin kehittämään eteenpäin ja josta otin kokonaisvastuun. Rakensin UI Kitiin yhteisen visuaalisen linjan ja valmiit komponentit, joita käyttivät kaikki kolme tiimiä ja useat toimittajat.",
      "Komponentit toteutettiin Chakra-kirjaston päälle ja julkaistiin Storybookissa, Huolehdin siitä, että kehittäjät käyttivät jo toteutettuja komponentteja eivätkä koodanneet samaa uudelleen. Perustelin päätökset kehittäjille säännöllisissä tapaamisissa, ja valmiin komponentin käyttämisestä tuli ensisijainen tapa.",
    ],
    flowLabel: "Komponentin matka Figmasta tuotantoon",
    flow: [
      { title: "Suunnittelu", body: "Komponentti suunnitellaan kerran Figman UI Kitissä. Pienistä osista, atomeista, kootaan isompia kokonaisuuksia: molekyylejä ja organismeja." },
      { title: "Toteutus", body: "Kehittäjät toteuttavat komponentin Chakra-kirjaston päälle." },
      { title: "Julkaisu", body: "Komponentti dokumentoidaan Storybookiin, josta kehittäjät löytävät sen." },
      { title: "Käyttö muissa tiimeissä", body: "Muut tiimit löytävät komponentin Storybookista ja käyttävät sitä sellaisenaan, joten uutta ei tarvitse rakentaa." },
    ],
    loop: "Mitä enemmän valmiita komponentteja kirjastossa on, sitä vähemmän jokaisen tiimin tarvitsee rakentaa itse.",
    atomic: {
      label: "Atomic Design · esimerkkinä oppilaan tietokortti",
      intro: "Atomic Design antoi UI Kitille yhteiset käsitteet. Pienet osat määritellään kerran, niistä kootaan isompia kokonaisuuksia, ja kaikki nimetään samoin suunnittelussa ja koodissa.",
      inPractice: "Käytännössä",
      levels: [
        { tag: "Atomit", blurb: "Pienimmät rakennuspalikat.", practice: "Jokainen atomi, esimerkiksi painike, määritellään kerran tiloineen ja kokoineen. Sitä käytetään sellaisenaan kaikkialla." },
        { tag: "Molekyyli", blurb: "Atomit toimivat yhdessä.", practice: "Nimiö ja tekstikenttä yhdistetään kerran, joten välit, tasaus ja vain luettava tila ovat samat jokaisessa kortissa ja lomakkeessa." },
        { tag: "Organismi", blurb: "Kokonainen osa käyttöliittymää.", practice: "Tällaiset kortit kootaan molekyyleistä, joten uusi näkymä lähtee valmiista osista eikä tyhjästä." },
      ],
      next: "Seuraavaksi organismit sijoitetaan sivupohjiin ja valmiisiin sivuihin oikealla sisällöllä, jolloin niitä voi testata kokonaisina näkyminä.",
      sample: {
        label: "Nimiö",
        lastName: "Sukunimi",
        textField: "Tekstikenttä (vain luku)",
        button: "Muokkaa näyttönimeä",
        readOnly: "Vain luku -kenttä: nimiö + tekstikenttä",
        title: "Henkilötiedot",
        notice: "Osa tiedoista tulee väestötietojärjestelmästä, eikä niitä voi muokata tässä.",
        fields: [
          { label: "Sukunimi", value: "Smith" },
          { label: "Etunimet", value: "Mary" },
          { label: "Virallinen etunimi", value: "Mary" },
          { label: "Näyttönimi", value: "Marilyn" },
          { label: "Oppilasnumero", value: "123456" },
          { label: "Sukupuoli", value: "Nainen" },
        ],
        cardNote: "Kortti: otsikko + vain luku -kentät + painike",
      },
    },
    readMore: {
      label: "Lue lisää",
      links: [
        { kind: "Blogikirjoitus", title: "Miten Design System -työ kannattaa aloittaa?", href: postPath("fi", "miten-design-system-tyo-kannattaa-aloittaa"), display: "beritalasmaki.com/fi/blogi" },
        { kind: "Design System -työnäyte", title: "Yksinkertainen Design System koodina", href: designSystemUrl, display: "design-system-use-case.vercel.app" },
        { kind: "UI Kit Figmassa", title: "Design System by Berit", href: figmaUiKitUrl, display: "figma.com/design/Design-System-by-Berit" },
      ],
    },
  },
  accessibility: {
    heading: "Saavutettavuus",
    lead: "Saavutettavuus oli mukana alusta asti eikä vasta viimeisenä tarkistuksena",
    paragraphs: [
      "Saavutettavuus tuli esiin jo työpajoissa, sisällytettiin UI Kitiin ja kirjattiin kehittäjien tikettien vaatimuksiin. Jokainen näkymä suunniteltiin niin, että mahdollisimman moni voi ymmärtää ja käyttää sitä.",
      "Työtä ohjasivat nämä periaatteet. Lopputulos tarkistettiin saavutettavuusauditoinnissa.",
    ],
    principles: [
      { icon: "contrast", title: "Värikontrasti", body: "Tekstien ja käyttöliittymän värit täyttävät kontrastivaatimukset, joten sisältö pysyy luettavana erilaisessa valossa ja heikkonäköisille." },
      { icon: "info", title: "Selkeät ohjeet ja tekstit", body: "Selkeää kieltä, lyhyitä ohjeita ja ymmärrettäviä viestejä. Käyttäjä tietää, mitä häneltä odotetaan ja mitä seuraavaksi tapahtuu." },
      { icon: "compass", title: "Helppo navigointi", body: "Sama rakenne jokaisessa näkymässä, looginen järjestys ja selkeä paluutie. Asiat löytyvät sieltä, mistä niitä osaa etsiä." },
      { icon: "eye", title: "Selkeä käyttöliittymä", body: "Ei mitään turhaa. Jokainen näkymä näyttää tehtävän vaatiman eikä enempää, jotta keskittyminen säilyy." },
      { icon: "type", title: "Luettava typografia ja kieli", body: "Hyvin luettavat kirjasimet, selkeä kieli ja riittävän suuri tekstikoko kaikilla laitteilla." },
      { icon: "pencil", title: "Katselu ja muokkaus erillään", body: "Kaksi tilaa näyttävät selvästi erilaisilta. Muokatessa valikko on lukittu ja tila on nimetty, joten sivulta ei poistu vahingossa." },
      { icon: "person", title: "Toimii ruudunlukijalla", body: "Otsikot, nimiöt ja looginen järjestys auttavat liikkumaan sivulla näkemättä sitä. Tekninen saavutettavuus suunniteltiin kehittäjien kanssa." },
      { icon: "clipboard", title: "Vaatimukset tiketeissä", body: "Saavutettavuusvaatimukset kirjattiin kehittäjien tiketteihin, joten ne toteutettiin alusta asti eikä jätetty myöhemmäksi." },
    ],
    resultLabel: "Tulos",
    result: "Saavutettavuusauditoinnissa visuaalinen suunnittelu täytti WCAG 2.2 -ohjeiston (Web Content Accessibility Guidelines 2.2) tason AA.",
  },
  outcome: {
    heading: "Lopputulos",
    lead: "Yksi palvelu, jota opettajien, huoltajien ja oppilaiden on helppo käyttää",
    text: "Pilotin palaute oli myönteistä: opettajat ja hallintohenkilöstö kehuivat alustan loogisuutta ja kertoivat löytävänsä tarvitsemansa nopeasti. Palvelu otettiin käyttöön viidessä kunnassa syksyllä 2026.",
    results: [
      { value: "4", label: "tiimiä ja useita toimittajia työskenteli saman UI Kitin parissa" },
      { value: "5", label: "kuntaa käyttää palvelua syksystä 2026" },
      { value: "~100k", label: "oppilasta alustan käyttäjinä" },
    ],
    quote: "Käyttäjien mielestä palvelu oli helppokäyttöinen, monipuolinen ja moderni.",
    quoteSource: "Pilottikoulujen palaute",
    impact: [
      { title: "Selkeämmät ja käytettävämmät näkymät", body: "Näkymät suunniteltiin käyttäjien tarpeista eikä vanhan järjestelmän logiikasta, niin opettajille, hallintohenkilöstölle, huoltajille kuin oppilaillekin." },
      { title: "Puhelimella helppo käyttää", body: "Vanhat mobiilisovellukset olivat sekavia. Monelle huoltajalle ja oppilaalle koulun asioiden hoitaminen puhelimella voi nyt tuntua helpolta ensimmäistä kertaa." },
      { title: "Yhtenäinen kokemus, monta toimittajaa", body: "Useat tiimit ja kolmansien osapuolten alustat kehittyivät rinnakkain, ja palvelu näyttää ja toimii silti yhdenmukaisesti." },
      { title: "Saavutettava alusta asti", body: "Saavutettavuusvaatimukset kirjattiin kehittäjien tiketteihin, ja kaksi ulkopuolista auditointia kävi läpi käyttäjäpolut ja toteutuksen." },
    ],
  },
  learnings: {
    heading: "Opit",
    items: [
      { title: "Suunnittele työ ja kerro syyt alusta asti", body: "Varmista, että kehitystiimi ymmärtää paitsi sen, mitä rakennetaan, myös sen, miksi. Suunnittele myös suunnittelutyön kulku huolella heti alussa." },
      { title: "Sovi onnistumisen mittarit aiemmin", body: "Kun tiedetään, mihin pyritään ja miten sitä mitataan, priorisointi helpottuu. Lainmukaisuuden seuraaminen suoraan olisi ollut yksi konkreettinen mittari." },
      { title: "Pidä ensimmäinen julkaisu pienenä", body: "Rakensimme lähes valmiin tuotteen, jolla yritettiin kattaa kaikki tarpeet heti alussa. Pienin mahdollinen julkaisukelpoinen versio (MVP) olisi keventänyt aikataulua ja työmäärää." },
      { title: "Ota juridinen asiantuntemus mukaan ajoissa", body: "Jos mukana olisi ollut alusta asti juridinen asiantuntija, GDPR ja opetuslainsäädäntö olisi otettu huomioon ajoissa. Osa toivotuista ominaisuuksista noudatti vanhan järjestelmän logiikkaa, eivätkä ne olleet enää sallittuja." },
    ],
  },
};
