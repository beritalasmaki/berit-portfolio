import { postPath } from "@/i18n/paths";
import type { CaseFigma, GalleryImage } from "./types";

// The Municipal Education System page as designed in Figma ("Use case
// Education"). The English text is copied from the design; the Finnish is
// written for Finnish readers, not translated sentence by sentence. Image
// files and sizes are shared, only alt text and captions differ.

type Texts = { alt: string; caption: string };

function img(file: string, width: number, height: number, t: Texts): GalleryImage {
  return { src: `/case/${file}`, width, height, ...t };
}

const designSystemUrl = "https://design-system-use-case.vercel.app/";
const figmaUiKitUrl = "https://www.figma.com/design/WlwWrwDWzt5shl0sYocASJ/Design-System-by-Berit?node-id=4-4";

export const educationFigma: CaseFigma = {
  nextSlug: "environmental-data-tool",
  lead: "I grew from UX & Product Designer to Lead Designer over three years, making a school system built by several teams and vendors look and work as one product.",
  meta: [
    { label: "Role", lines: ["UX & Product Designer,", "later Lead Designer", "2021–2024"] },
    { label: "My responsibilities", lines: ["Visual design and Design System & UI kit", "User research", "Accessibility"] },
    { label: "Industry", lines: ["Public education", "Municipalities", "Schools"] },
    { label: "Application", lines: ["Complex workflows", "Student and staff records", "Messaging", "Daily school tools"] },
  ],
  heroImage: img("edu-hero.png", 1166, 640, {
    alt: "The platform's timetable and course offering on desktop, with a student record in the administration service on a mobile device on top of it",
    caption: "",
  }),
  glance: [
    { label: "Problem", text: "Outdated school systems were hard to use, and seven municipalities needed one service instead of many separate ones." },
    { label: "My role", text: "UX and visual design, user research, the UI kit and accessibility. Lead Designer in the final year." },
    { label: "Solutions", text: "Co-designed workflows, one UI kit for three teams and several vendors, and a mobile experience that works." },
    { label: "Outcome", text: "Pilot users called it easy to use, logical and modern. Live in five municipalities since spring 2026." },
  ],
  situation: {
    heading: "Situation",
    lead: "Municipalities needed one school system instead of several outdated ones, and many builders had to make it feel like one product.",
    text: "The old teaching and administration systems were hard to use and costly to keep running, and their mobile apps frustrated guardians and students. Several development teams and outside vendors were now building the replacement for two different school environments.",
    rows: [
      { title: "Old systems were hard to use", body: "Complex screens and confusing mobile apps slowed down teachers, administrators, guardians and students in their daily school work." },
      { title: "Many builders, one product", body: "Several development teams and outside vendors built different parts in parallel, and the result still had to look and behave like one product." },
      { title: "Two school worlds to align", body: "Comprehensive and upper secondary schools have different processes and requirements, and both had to work in the same platform." },
    ],
  },
  vision: {
    heading: "Vision",
    lead: "Everyone in school life gets daily work done easily, and the municipalities share one system.",
    cards: [
      { label: "The core problem", text: "Each municipality ran its own outdated system, so school work was confusing for users and costly to maintain." },
      { label: "How it should feel", text: "Logical and consistent. Wherever you are in the system, things are where you expect them, on any device." },
      { label: "User impact", text: "Teachers, staff, guardians and students find what they need quickly, on desktop and on a phone." },
      { label: "Business impact", text: "Municipalities share one platform instead of buying and maintaining their own, data security is handled in one place, and vendors don't build the same parts twice." },
    ],
  },
  progress: {
    heading: "How the work progressed",
    lead: "I joined a discovery process with two other designers and worked in three teams that each had their own product owner and developers.",
    info: [
      { label: "Team", text: "Three teams, each with a product owner and developers. A service designer and a second designer worked alongside me." },
      { label: "Methods", text: "Co-design workshops, user interviews, journey mapping, usability and acceptance testing" },
    ],
    steps: [
      {
        title: "1. Workshops before screens",
        text: "Workshops followed a three-phase model: mapping today's pain points, defining the ideal situation and co-designing future concepts together, always with representatives from each municipality.",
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
        title: "2. Processes mapped before screens",
        text: "Our rule was that if you can't draw a process, it isn't clear yet. For student admission I worked directly with the study secretaries who handle it at the schools, until user needs and system requirements fitted together.",
        figures: [
          {
            images: [
              img("edu-process-admission.jpg", 1125, 844, { alt: "Whiteboard sketch of student admission: how the learner ID, the guardian's application form, the learner profile and the admission decision connect", caption: "Student admission, mapped before design" }),
              img("edu-detail.png", 553, 731, { alt: "Student administration detail view", caption: "Student details" }),
            ],
            caption: "Mapping the admission process",
          },
        ],
      },
      {
        title: "3. One UI kit for every service",
        text: "The teaching, administration and guardian services share one visual identity. Reusable components kept three teams and several vendors consistent, and I explained the reasoning behind decisions to developers regularly.",
        modes: [
          { label: "View mode", tone: "view", text: "Read-only. The default when a student arrives. Choose Edit selections to change courses while registration is open." },
          { label: "Edit mode", tone: "edit", text: "Registration is open. Pick courses in the grid, then Save selections, or Cancel to leave things as they were." },
        ],
        figures: [
          {
            images: [
              img("edu-timetable.png", 553, 623, { alt: "Timetable and course offering in view mode", caption: "View mode" }),
              img("edu-timetable-edit.png", 553, 623, { alt: "Timetable and course offering in edit mode, with the Save selections button highlighted", caption: "Edit mode" }),
            ],
            caption: "Timetable and course offering in view mode and in edit mode",
            video: { src: "/case/video/education-timetable-demo.mp4", width: 1440, height: 1000, label: "Screen recording: choosing a course in edit mode and saving the selections", caption: "Demo: choosing a course in edit mode and saving the selections" },
          },
          {
            images: [img("edu-student-list.png", 926, 708, { alt: "Student list with search, filters and a table of students", caption: "Student list" })],
            caption: "Student list: search, filters and a table built from the same components",
            video: { src: "/case/video/education-student-list-demo.mp4", width: 1440, height: 1000, label: "Screen recording: filtering the student list and opening a student's details", caption: "Demo: filtering the student list and opening a student's details" },
          },
        ],
      },
      {
        title: "4. A mobile experience that works",
        text: "Mobile views use the same structure and components as desktop, so things are where you expect them on any screen.",
        figures: [
          {
            images: [
              img("edu-fig-m1.png", 295, 575, { alt: "The teacher's home view on a phone: today's events and students needing attention", caption: "Dashboard" }),
              img("edu-fig-m2.png", 295, 575, { alt: "A student's personal details on a phone", caption: "Detail" }),
              img("edu-fig-m3.png", 295, 575, { alt: "The student tabs menu open on a phone", caption: "Menu" }),
            ],
            caption: "Dashboard, detail and menu on mobile",
          },
        ],
      },
      {
        title: "5. Testing and iteration",
        text: "I tested the screens with users, iterated on the findings and tested again before development. Two accessibility audits by an external partner reviewed the user journeys and the technical implementation.",
      },
      {
        title: "6. Launch",
        text: "The platform launched in five municipalities in spring 2026, with a wider school rollout from autumn.",
        figures: [
          {
            images: [img("edu-fig-daily.png", 926, 520, { alt: "The teacher's daily view: today's timetable, today's events and quick links", caption: "The daily view for teachers" })],
            caption: "The daily view for teachers",
          },
        ],
      },
    ],
  },
  designSystem: {
    heading: "Design system",
    lead: "One UI kit that teams reuse instead of rebuild",
    paragraphs: [
      "With one to three designers and many teams, I couldn't review every screen. Instead I built a UI kit from scratch: a shared visual direction and reusable components, used by all three teams and several vendors.",
      "Components were built on the Chakra library and published in Storybook, so developers could find an existing component instead of coding the same one again. I explained the reasoning behind each decision in regular sessions with developers and made reuse the default.",
    ],
    flowLabel: "How a component travels from Figma to production",
    flow: [
      { title: "Design", body: "Designed once in the Figma UI kit and structured as atoms, molecules and organisms." },
      { title: "Build", body: "Implemented by developers on top of the Chakra library." },
      { title: "Publish", body: "Documented in Storybook, the one catalogue developers browse." },
      { title: "Reuse", body: "The next team finds it there and uses it instead of building a new one." },
    ],
    loop: "Reuse loop: the more the catalogue holds, the less each team builds on its own.",
    atomic: {
      label: "Atomic design · redrawn from the student details card",
      intro: "Atomic Design gave the UI kit a shared vocabulary. Small parts are defined once, combined into larger ones, and named the same way by designers and developers.",
      inPractice: "In practice",
      levels: [
        { tag: "Atoms", blurb: "The smallest building blocks.", practice: "Defined once with their states and sizes, so each atom is built once and reused." },
        { tag: "Molecule", blurb: "Atoms working together.", practice: "Label and text field are paired once, so spacing, alignment and the read-only state match in every card and form." },
        { tag: "Organism", blurb: "A complete section of the UI.", practice: "Cards like this are assembled from molecules, so a new screen starts from existing parts, not a blank canvas." },
      ],
      next: "Next level: organisms are placed into templates and finished pages with real content, where the parts are tested as whole views.",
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
    lead: "Accessibility was designed in, not checked at the end",
    paragraphs: [
      "It came up in the workshops, was built into the UI kit and went into the developers' tickets. Every view was designed so that it can be understood, reached and used by as many people as possible.",
      "These principles guided the work, and the result was checked in an accessibility audit.",
    ],
    principles: [
      { icon: "contrast", title: "Colour contrast", body: "Text and interface colours meet contrast requirements, so content stays readable in different lighting and for users with low vision." },
      { icon: "info", title: "Clear instructions and texts", body: "Plain language, short instructions and clear messages. Users know what is expected and what happens next." },
      { icon: "compass", title: "Easy navigation", body: "The same structure on every screen, a logical order and a clear way back. Things are where users expect them." },
      { icon: "eye", title: "A clear interface", body: "Nothing unnecessary. Each screen shows what the task needs and no more, so people can focus." },
      { icon: "type", title: "Readable typography and language", body: "Accessible typefaces, clear language and font sizes that are large enough on every device." },
      { icon: "pencil", title: "Viewing and editing kept apart", body: "The two modes look clearly different. While editing, navigation is locked and the mode is named, so nobody leaves by accident." },
      { icon: "person", title: "Works with a screen reader", body: "Headings, labels and a logical order let users move through the page without seeing it. Technical accessibility was planned with the developers." },
      { icon: "clipboard", title: "Requirements in the tickets", body: "Accessibility requirements were written into the developers' tickets, so they were built in, not left for later." },
    ],
    resultLabel: "Result",
    result: "In the accessibility audit, the visual design reached level AA of WCAG 2.2 (Web Content Accessibility Guidelines 2.2).",
  },
  outcome: {
    heading: "Outcome",
    lead: "One service that teachers, guardians and students find easy to use",
    text: "Pilot feedback was positive: teachers and administrative staff praised how logical the platform felt, and said they found what they needed quickly. It launched in five municipalities in spring 2026, and a wider school rollout began in autumn.",
    results: [
      { value: "4", label: "teams and several vendors working from one UI kit" },
      { value: "5", label: "municipalities live in spring 2026" },
      { value: "~100k", label: "students as users of the platform" },
    ],
    quote: "Users called it easy to use, versatile and modern.",
    quoteSource: "Feedback from the pilot schools",
    impact: [
      { title: "Clearer, more usable interfaces", body: "Interfaces are built around user needs instead of old system logic, for teachers, administrators, guardians and students alike." },
      { title: "A mobile experience that works", body: "The old mobile apps were confusing. For many guardians and students, managing school tasks on a phone may now feel easy for the first time." },
      { title: "One consistent experience, many vendors", body: "Several teams and third-party platforms worked in parallel, and the experience still looks and behaves consistently." },
      { title: "Accessible from the start", body: "Accessibility requirements went into developers' tickets, and two external audits reviewed the user journeys and the implementation." },
    ],
  },
  learnings: {
    heading: "Learnings",
    items: [
      { title: "Plan and communicate from day one", body: "Make sure the development team understands not only what is being built, but why, and plan the design work carefully from the start." },
      { title: "Define success metrics earlier", body: "Knowing what we wanted to achieve and how to measure it makes prioritisation easier. Tracking legal compliance directly would have been one concrete metric." },
      { title: "Treat the first release as an MVP", body: "We built something closer to a final product that tried to cover every need from day one. The smallest version worth releasing would have eased timeline and workload." },
      { title: "Bring legal expertise in early", body: "A legal or regulatory expert from the start would have covered GDPR and education law, since some requested features followed the old system's logic and were no longer allowed." },
    ],
  },
};

// TODO(review): Finnish copy written from the Figma meaning, not translated.
export const educationFigmaFi: CaseFigma = {
  nextSlug: "environmental-data-tool",
  lead: "Kasvoin kolmessa vuodessa UX- ja tuotesuunnittelijasta johtavaksi suunnittelijaksi ja tein usean tiimin ja toimittajan rakentamasta koulujärjestelmästä yhden yhtenäisen tuotteen.",
  meta: [
    { label: "Rooli", lines: ["UX- ja tuotesuunnittelija,", "myöhemmin johtava suunnittelija", "2021–2024"] },
    { label: "Vastuualueeni", lines: ["Visuaalinen suunnittelu ja design systemin UI Kit", "Käyttäjätutkimus", "Saavutettavuus"] },
    { label: "Ala", lines: ["Julkinen koulutus", "Kunnat", "Koulut"] },
    { label: "Sovellus", lines: ["Monimutkaiset työnkulut", "Oppilas- ja henkilöstötiedot", "Viestintä", "Koulupäivän työkalut"] },
  ],
  heroImage: img("edu-hero.png", 1166, 640, {
    alt: "Alustan lukujärjestys ja kurssitarjonta työpöydällä sekä sen päällä oppilastiedot mobiilinäkymässä",
    caption: "",
  }),
  glance: [
    { label: "Ongelma", text: "Vanhat koulujärjestelmät olivat hankalia käyttää, ja seitsemän kuntaa tarvitsi useiden erillisten palvelujen tilalle yhden." },
    { label: "Roolini", text: "UX- ja visuaalinen suunnittelu, käyttäjätutkimus, UI Kit ja saavutettavuus. Viimeisenä vuonna johtava suunnittelija." },
    { label: "Ratkaisut", text: "Yhdessä suunnitellut työnkulut, yksi UI Kit kolmelle tiimille ja usealle toimittajalle sekä mobiilikokemus, joka toimii." },
    { label: "Tulos", text: "Pilottikäyttäjät kuvasivat palvelua helppokäyttöiseksi, loogiseksi ja moderniksi. Käytössä viidessä kunnassa kevään 2026 alusta." },
  ],
  situation: {
    heading: "Lähtötilanne",
    lead: "Kunnat tarvitsivat usean vanhentuneen järjestelmän tilalle yhden koulujärjestelmän, ja monen tekijän työstä piti syntyä yhtenäinen tuote.",
    text: "Vanhat opetuksen ja hallinnon järjestelmät olivat hankalia käyttää ja kalliita ylläpitää, ja niiden mobiilisovellukset turhauttivat huoltajia ja oppilaita. Korvaavaa palvelua rakensi nyt useampi kehitystiimi ja ulkopuolinen toimittaja kahteen erilaiseen kouluympäristöön.",
    rows: [
      { title: "Vanhat järjestelmät olivat hankalia käyttää", body: "Monimutkaiset näkymät ja sekavat mobiilisovellukset hidastivat opettajien, hallintohenkilöstön, huoltajien ja oppilaiden arkea." },
      { title: "Monta tekijää, yksi tuote", body: "Useat kehitystiimit ja ulkopuoliset toimittajat rakensivat eri osia samaan aikaan, ja kokonaisuuden piti silti näyttää ja toimia yhtenä tuotteena." },
      { title: "Kaksi koulumaailmaa yhteen", body: "Peruskoulun ja lukion prosessit ja vaatimukset poikkeavat toisistaan, ja molempien piti toimia samassa alustassa." },
    ],
  },
  vision: {
    heading: "Visio",
    lead: "Koulun arjessa kaikki pääsevät tekemään päivän työnsä helposti, ja kunnat käyttävät yhteistä järjestelmää.",
    cards: [
      { label: "Ydinongelma", text: "Jokaisella kunnalla oli oma vanhentunut järjestelmänsä, joten koulutyö oli käyttäjille sekavaa ja ylläpito kallista." },
      { label: "Miltä sen pitäisi tuntua", text: "Loogiselta ja yhdenmukaiselta. Missä kohtaa järjestelmää ollaankin, asiat ovat siellä, mistä niitä osaa hakea, millä laitteella tahansa." },
      { label: "Vaikutus käyttäjille", text: "Opettajat, henkilöstö, huoltajat ja oppilaat löytävät tarvitsemansa nopeasti sekä tietokoneella että puhelimella." },
      { label: "Vaikutus kunnille", text: "Kunnat käyttävät yhtä alustaa sen sijaan, että kukin hankkisi ja ylläpitäisi omansa. Tietoturva hoidetaan yhdessä paikassa, eivätkä toimittajat tee samoja osia kahteen kertaan." },
    ],
  },
  progress: {
    heading: "Työn eteneminen",
    lead: "Tulin mukaan kartoitusvaiheeseen kahden muun suunnittelijan kanssa ja työskentelin kolmessa tiimissä, joilla jokaisella oli oma tuoteomistaja ja omat kehittäjät.",
    info: [
      { label: "Tiimi", text: "Kolme tiimiä, joilla kullakin oli tuoteomistaja ja kehittäjät. Rinnallani työskenteli palvelumuotoilija ja toinen suunnittelija." },
      { label: "Menetelmät", text: "Yhteissuunnittelutyöpajat, käyttäjähaastattelut, matkakartoitus sekä käytettävyys- ja hyväksymistestaus" },
    ],
    steps: [
      {
        title: "1. Työpajat ennen ruutuja",
        text: "Työpajoissa edettiin kolmessa vaiheessa: kartoitettiin nykyiset ongelmakohdat, määriteltiin ihannetilanne ja suunniteltiin tulevat konseptit yhdessä. Mukana oli aina edustajia jokaisesta kunnasta.",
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
        title: "2. Prosessit kuvattiin ennen ruutuja",
        text: "Sääntömme oli, että jos prosessia ei saa piirrettyä, se ei ole vielä selvä. Oppilaaksioton parissa tein yhteistyötä suoraan koulujen opintosihteerien kanssa, kunnes käyttäjien tarpeet ja järjestelmän vaatimukset sopivat yhteen.",
        figures: [
          {
            images: [
              img("edu-process-admission.jpg", 1125, 844, { alt: "Oppilaaksioton luonnos valkotaululla: miten oppijatunnus, huoltajan lomake, oppijan profiili ja päätös liittyvät toisiinsa", caption: "Oppilaaksiotto kuvattiin ennen suunnittelua" }),
              img("edu-detail.png", 553, 731, { alt: "Oppilashallinnon tarkempi näkymä", caption: "Oppilaan tiedot" }),
            ],
            caption: "Oppilaaksioton prosessin kartoitus",
          },
        ],
      },
      {
        title: "3. Yksi UI Kit kaikille palveluille",
        text: "Opetuksen, hallinnon ja huoltajien palvelut jakavat saman ilmeen. Uudelleenkäytettävät komponentit pitivät kolme tiimiä ja useat toimittajat samalla linjalla, ja perustelin päätökset kehittäjille säännöllisesti.",
        modes: [
          { label: "Katselutila", tone: "view", text: "Vain luku. Oletustila, kun opiskelija saapuu. Valitse Muokkaa valintoja, kun haluat vaihtaa kursseja ilmoittautumisen ollessa auki." },
          { label: "Muokkaustila", tone: "edit", text: "Ilmoittautuminen on auki. Valitse kurssit ruudukosta ja tallenna valinnat tai peruuta, jolloin kaikki jää ennalleen." },
        ],
        figures: [
          {
            images: [
              img("edu-timetable.png", 553, 623, { alt: "Lukujärjestys ja kurssitarjonta katselutilassa", caption: "Katselutila" }),
              img("edu-timetable-edit.png", 553, 623, { alt: "Lukujärjestys ja kurssitarjonta muokkaustilassa, Tallenna valinnat -painike korostettuna", caption: "Muokkaustila" }),
            ],
            caption: "Lukujärjestys ja kurssitarjonta katselu- ja muokkaustilassa",
            video: { src: "/case/video/education-timetable-demo.mp4", width: 1440, height: 1000, label: "Näytön tallenne: kurssin valinta muokkaustilassa ja valintojen tallennus", caption: "Esittely: kurssin valinta muokkaustilassa ja valintojen tallennus" },
          },
          {
            images: [img("edu-student-list.png", 926, 708, { alt: "Opiskelijalista, jossa on haku, suodattimet ja opiskelijataulukko", caption: "Opiskelijalista" })],
            caption: "Opiskelijalista: haku, suodattimet ja samoista komponenteista rakennettu taulukko",
            video: { src: "/case/video/education-student-list-demo.mp4", width: 1440, height: 1000, label: "Näytön tallenne: opiskelijalistan suodatus ja oppilaan tietojen avaaminen", caption: "Esittely: opiskelijalistan suodatus ja oppilaan tietojen avaaminen" },
          },
        ],
      },
      {
        title: "4. Mobiilikokemus, joka toimii",
        text: "Mobiilinäkymät käyttävät samaa rakennetta ja samoja komponentteja kuin työpöytä, joten asiat ovat siellä, mistä niitä osaa hakea, millä ruudulla tahansa.",
        figures: [
          {
            images: [
              img("edu-fig-m1.png", 295, 575, { alt: "Opettajan etusivu puhelimella: päivän tapahtumat ja huomiota tarvitsevat oppilaat", caption: "Etusivu" }),
              img("edu-fig-m2.png", 295, 575, { alt: "Oppilaan henkilötiedot puhelimella", caption: "Tiedot" }),
              img("edu-fig-m3.png", 295, 575, { alt: "Oppilaan välilehtivalikko avattuna puhelimella", caption: "Valikko" }),
            ],
            caption: "Etusivu, tiedot ja valikko mobiilissa",
          },
        ],
      },
      {
        title: "5. Testaus ja iterointi",
        text: "Testasin näkymiä käyttäjillä, kehitin niitä löydösten pohjalta ja testasin uudelleen ennen kehitystä. Ulkopuolinen kumppani teki kaksi saavutettavuusauditointia, joissa käytiin läpi käyttäjäpolut ja tekninen toteutus.",
      },
      {
        title: "6. Julkaisu",
        text: "Palvelu otettiin käyttöön viidessä kunnassa kevään 2026 alusta, ja laajempi käyttöönotto kouluissa alkoi syksyllä.",
        figures: [
          {
            images: [img("edu-fig-daily.png", 926, 520, { alt: "Opettajan päivänäkymä: päivän lukujärjestys, päivän tapahtumat ja pikalinkit", caption: "Opettajan päivänäkymä" })],
            caption: "Opettajan päivänäkymä",
          },
        ],
      },
    ],
  },
  designSystem: {
    heading: "Design system",
    lead: "Yksi UI Kit, jota tiimit käyttävät uudelleen sen sijaan, että rakentaisivat omansa",
    paragraphs: [
      "Suunnittelijoita oli yhdestä kolmeen ja tiimejä monta, joten en ehtinyt käydä jokaista ruutua läpi. Rakensin siksi UI Kitin tyhjästä: yhteisen visuaalisen linjan ja uudelleenkäytettävät komponentit, joita käyttivät kaikki kolme tiimiä ja useat toimittajat.",
      "Komponentit rakennettiin Chakra-kirjaston päälle ja julkaistiin Storybookissa, jotta kehittäjät löysivät valmiin komponentin eivätkä koodanneet samaa uudestaan. Perustelin jokaisen päätöksen kehittäjille säännöllisissä tapaamisissa ja tein uudelleenkäytöstä oletuksen.",
    ],
    flowLabel: "Komponentin matka Figmasta tuotantoon",
    flow: [
      { title: "Suunnittelu", body: "Suunnitellaan kerran Figman UI Kitissä ja jäsennetään atomeiksi, molekyyleiksi ja organismeiksi." },
      { title: "Toteutus", body: "Kehittäjät toteuttavat komponentin Chakra-kirjaston päälle." },
      { title: "Julkaisu", body: "Dokumentoidaan Storybookiin, josta kehittäjät etsivät komponentit." },
      { title: "Uudelleenkäyttö", body: "Seuraava tiimi löytää komponentin sieltä ja käyttää sitä sen sijaan, että rakentaisi uuden." },
    ],
    loop: "Uudelleenkäyttökierto: mitä enemmän luettelossa on, sitä vähemmän kukin tiimi rakentaa itse.",
    atomic: {
      label: "Atomic design · piirretty uudelleen oppilaan tietokortista",
      intro: "Atomic Design antoi UI Kitille yhteisen sanaston. Pienet osat määritellään kerran, yhdistetään isommiksi kokonaisuuksiksi ja nimetään samoin suunnittelussa ja koodissa.",
      inPractice: "Käytännössä",
      levels: [
        { tag: "Atomit", blurb: "Pienimmät rakennuspalikat.", practice: "Jokainen atomi määritellään kerran tiloineen ja kokoineen, joten se rakennetaan vain kerran ja käytetään uudelleen." },
        { tag: "Molekyyli", blurb: "Atomit toimivat yhdessä.", practice: "Nimiö ja tekstikenttä yhdistetään kerran, joten välit, tasaus ja vain luku -tila ovat samat jokaisessa kortissa ja lomakkeessa." },
        { tag: "Organismi", blurb: "Kokonainen osa käyttöliittymää.", practice: "Tällaiset kortit kootaan molekyyleistä, joten uusi näkymä lähtee valmiista osista eikä tyhjästä." },
      ],
      next: "Seuraava taso: organismit sijoitetaan sivupohjiin ja valmiisiin sivuihin oikealla sisällöllä, jolloin osia testataan kokonaisina näkyminä.",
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
      label: "Syvemmälle",
      links: [
        { kind: "Blogikirjoitus", title: "Näin aloitat design system -työn", href: postPath("fi", "how-to-start-design-system-work"), display: "beritalasmaki.com/fi/blogi" },
        { kind: "Design system -työnäyte", title: "Yksinkertainen design system koodina", href: designSystemUrl, display: "design-system-use-case.vercel.app" },
        { kind: "UI Kit Figmassa", title: "Design System by Berit", href: figmaUiKitUrl, display: "figma.com/design/Design-System-by-Berit" },
      ],
    },
  },
  accessibility: {
    heading: "Saavutettavuus",
    lead: "Saavutettavuus suunniteltiin mukaan alusta asti, eikä sitä tarkistettu vasta lopuksi",
    paragraphs: [
      "Aihe nousi esiin työpajoissa, se rakennettiin UI Kitiin ja kirjattiin kehittäjien tikettien vaatimuksiin. Jokainen näkymä suunniteltiin niin, että mahdollisimman moni ymmärtää, tavoittaa ja pystyy käyttämään sitä.",
      "Nämä periaatteet ohjasivat työtä, ja tulos tarkistettiin saavutettavuusauditoinnissa.",
    ],
    principles: [
      { icon: "contrast", title: "Värikontrasti", body: "Tekstien ja käyttöliittymän värit täyttävät kontrastivaatimukset, joten sisältö pysyy luettavana erilaisessa valossa ja heikkonäköisille." },
      { icon: "info", title: "Selkeät ohjeet ja tekstit", body: "Selkeää kieltä, lyhyitä ohjeita ja ymmärrettäviä viestejä. Käyttäjä tietää, mitä häneltä odotetaan ja mitä seuraavaksi tapahtuu." },
      { icon: "compass", title: "Helppo navigointi", body: "Sama rakenne joka näkymässä, looginen järjestys ja selkeä tie takaisin. Asiat ovat siellä, mistä niitä osaa hakea." },
      { icon: "eye", title: "Selkeä käyttöliittymä", body: "Ei mitään turhaa. Jokainen näkymä näyttää tehtävän vaatiman eikä enempää, jotta keskittyminen säilyy." },
      { icon: "type", title: "Luettava typografia ja kieli", body: "Saavutettavat kirjasimet, selkeä kieli ja riittävän suuret fonttikoot kaikilla laitteilla." },
      { icon: "pencil", title: "Katselu ja muokkaus erillään", body: "Kaksi tilaa näyttävät selvästi erilaisilta. Muokatessa navigointi on lukittu ja tila nimetty, joten kukaan ei poistu vahingossa." },
      { icon: "person", title: "Toimii ruudunlukijalla", body: "Otsikot, nimiöt ja looginen järjestys auttavat liikkumaan sivulla näkemättä sitä. Tekninen saavutettavuus suunniteltiin kehittäjien kanssa." },
      { icon: "clipboard", title: "Vaatimukset tiketeissä", body: "Saavutettavuusvaatimukset kirjattiin kehittäjien tiketteihin, joten ne rakennettiin mukaan eikä jätetty myöhemmäksi." },
    ],
    resultLabel: "Tulos",
    result: "Saavutettavuusauditoinnissa visuaalinen suunnittelu täytti WCAG 2.2 -ohjeiston (Web Content Accessibility Guidelines 2.2) tason AA.",
  },
  outcome: {
    heading: "Tulos",
    lead: "Yksi palvelu, jonka opettajat, huoltajat ja oppilaat kokevat helpoksi käyttää",
    text: "Pilotin palaute oli myönteistä: opettajat ja hallintohenkilöstö kehuivat alustan loogisuutta ja kertoivat löytävänsä tarvitsemansa nopeasti. Palvelu otettiin käyttöön viidessä kunnassa kevään 2026 alusta, ja laajempi käyttöönotto kouluissa alkoi syksyllä.",
    results: [
      { value: "4", label: "tiimiä ja useita toimittajia työskenteli saman UI Kitin parissa" },
      { value: "5", label: "kuntaa käytössä kevään 2026 alusta" },
      { value: "~100k", label: "oppilasta alustan käyttäjinä" },
    ],
    quote: "Käyttäjien mielestä palvelu oli helppokäyttöinen, monipuolinen ja moderni.",
    quoteSource: "Pilottikoulujen palaute",
    impact: [
      { title: "Selkeämmät ja käytettävämmät näkymät", body: "Näkymät rakennettiin käyttäjien tarpeiden eikä vanhan järjestelmän logiikan ympärille, niin opettajille, hallintohenkilöstölle, huoltajille kuin oppilaille." },
      { title: "Mobiilikokemus, joka toimii", body: "Vanhat mobiilisovellukset olivat sekavia. Monelle huoltajalle ja oppilaalle koulun asioiden hoitaminen puhelimella voi nyt tuntua helpolta ensimmäistä kertaa." },
      { title: "Yhtenäinen kokemus, monta toimittajaa", body: "Useat tiimit ja kolmannen osapuolen alustat työskentelivät rinnakkain, ja kokemus näyttää ja toimii silti johdonmukaisesti." },
      { title: "Saavutettava alusta asti", body: "Saavutettavuusvaatimukset kirjattiin kehittäjien tiketteihin, ja kaksi ulkopuolista auditointia kävi läpi käyttäjäpolut ja toteutuksen." },
    ],
  },
  learnings: {
    heading: "Opit",
    items: [
      { title: "Suunnittele ja viesti alusta asti", body: "Varmista, että kehitystiimi ymmärtää paitsi mitä rakennetaan myös miksi, ja suunnittele suunnittelutyö huolella heti alussa." },
      { title: "Määritä menestysmittarit aiemmin", body: "Kun tiedetään, mihin pyritään ja miten sitä mitataan, priorisointi helpottuu. Lainmukaisuuden seuraaminen suoraan olisi ollut yksi konkreettinen mittari." },
      { title: "Kohtele ensimmäistä julkaisua MVP:nä", body: "Rakensimme lähes valmiin tuotteen, jolla yritettiin kattaa kaikki tarpeet heti alussa. Pienin julkaisemisen arvoinen versio olisi keventänyt aikataulua ja työmäärää." },
      { title: "Ota juridinen asiantuntemus mukaan ajoissa", body: "Juridinen tai säädösosaaja alusta asti olisi kattanut GDPR:n ja opetuslainsäädännön, koska osa toivotuista ominaisuuksista noudatti vanhan järjestelmän logiikkaa eikä enää ollut sallittuja." },
    ],
  },
};
