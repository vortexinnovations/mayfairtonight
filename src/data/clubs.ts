export interface Club {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  location: string;
  area: string;
  musicPolicy: string[];
  dressCode: string;
  dressCodeNotes: string;
  tableMinimum: string;
  openNights: string[];
  /** Nights the venue opens only some weeks. Kept out of openNights so "open tonight" lists and structured data do not claim them. */
  selectNights?: string[];
  openingTime: string;
  /** Empty when the club publishes no closing time: nothing then states one, on the page or in structured data. */
  closingTime: string;
  vibe: string;
  insiderTip: string;
  whatToExpect: string;
  bestFor: string;
  status: "open" | "closed";
  closedMessage?: string;
  /** Closed venues only: slugs of open venues on this site to suggest first. */
  alternatives?: string[];
  /** Closed venues only: a different club that has since opened at the same address, linked in the closed notice. */
  nowAtAddress?: { slug: string; text: string };
  /**
   * Open venues that changed name: the old name people still search for. Shown in the page
   * title, as a "Formerly X" line under the H1 and as alternateName in structured data.
   * The page is otherwise a normal open-club page with the booking CTA.
   */
  previousName?: string;
  /** Open venues: slugs of open clubs a short walk away, shown first under "Similar Clubs Nearby". */
  nearby?: string[];
  /**
   * Page title without the site name (at most 60 characters). When absent the
   * club page builds one from the name; the site name is added only if it fits.
   */
  metaTitle?: string;
  /** Meta description, 120 to 155 characters, written from this venue's own facts. */
  metaDescription?: string;
  /** Shared-link title, when the template's would promise something the page does not cover. */
  ogTitle?: string;
  /** Hours as shown on the page when the 24-hour times would read poorly, e.g. "1am to 6am". */
  hoursLabel?: string;
  /** A plain night-by-night hours table on the club page. */
  hoursTable?: { night: string; doors: string; closes: string }[];
  /** One line under the hours table. */
  hoursNote?: string;
  /** Calendar days for structured data, when the doors open on the morning after the night named. Defaults to openNights. */
  schemaDays?: string[];
  /** Extra sections on the club page, for venues with a dedicated search lane. */
  guide?: { heading: string; paragraphs: string[] }[];
  /** Questions shown on the club page and sent as FAQPage structured data. */
  faqs?: { question: string; answer: string }[];
}

// ─── OPEN VENUES ────────────────────────────────────────────

export const clubs: Club[] = [
  {
    slug: "tape-london",
    metaDescription:
      "Tape London on Hanover Square, Mayfair: open Tuesday, Friday, Saturday and Sunday for hip-hop and RnB. Tables from £750, booked with us on WhatsApp.",
    name: "Tape London",
    tagline: "Mayfair's most exclusive members club",
    description:
      "Tape is where celebrities and high-rollers disappear to after midnight. Tucked away on Hanover Square, this members-only venue is one of the hardest doors in London. The music is hip-hop heavy, the crowd is A-list, and the tables don't come cheap. If you want the most exclusive night out in Mayfair, this is it.",
    location: "Hanover Square, Mayfair",
    area: "Mayfair",
    musicPolicy: ["Hip-Hop", "RnB", "Commercial"],
    dressCode: "Smart and stylish. No trainers, no sportswear. Think designer: this is Mayfair's most exclusive room.",
    dressCodeNotes: "Tape has one of the strictest doors in London. Dress to impress or don't bother.",
    tableMinimum: "£750",
    openNights: ["Tuesday", "Friday", "Saturday", "Sunday"],
    openingTime: "22:00",
    closingTime: "03:45",
    vibe: "Exclusive, celebrity-heavy, intimate",
    insiderTip:
      "Tape is invite-only most nights. Book a table through a promoter: walking up to the door rarely works.",
    whatToExpect:
      "A dark, intimate room with incredible sound. The crowd is small and handpicked. Expect to see faces you recognise. The dance floor is compact but the energy is unmatched when it gets going after 1am.",
    bestFor: "Those who want the most exclusive night possible",
    status: "open",
  },
  {
    slug: "cirque-le-soir",
    metaDescription:
      "Cirque Le Soir, Ganton Street, Soho: open Monday, Wednesday, Friday and Saturday for hip-hop, RnB and circus acts. Dress code and tables from £800.",
    name: "Cirque Le Soir",
    tagline: "The wildest show in London nightlife",
    description:
      "Cirque Le Soir is not just a nightclub: it's a full-blown circus. Fire breathers, contortionists, snake charmers, and performers roam the venue while you party. The music is hip-hop and RnB, the crowd is international and celebrity-heavy, and every night feels like an event. Based on Ganton Street just off Carnaby, it's one of London's most unique nights out.",
    location: "Ganton Street, Soho",
    area: "Soho",
    musicPolicy: ["Hip-Hop", "RnB"],
    dressCode: "Smart casual. No sportswear, no shorts. Smart jeans are fine with the right shoes.",
    dressCodeNotes: "The door is firm but fair. Look put-together and you'll be fine.",
    tableMinimum: "£800",
    openNights: ["Monday", "Wednesday", "Friday", "Saturday"],
    openingTime: "22:30",
    closingTime: "03:45",
    vibe: "Wild, theatrical, high-energy",
    insiderTip:
      "Get there before midnight to catch the first performances. The shows happen throughout the night but the early ones set the tone.",
    whatToExpect:
      "You'll walk in and immediately be greeted by performers. The venue is dark and theatrical: think burlesque meets carnival. Tables surround the central dance floor, and performers weave through the crowd all night. It's loud, it's wild, and it's unforgettable.",
    bestFor: "Groups who want entertainment with their night out",
    status: "open",
  },
  {
    slug: "reign-london",
    metaDescription:
      "Reign London on Piccadilly: open Tuesday, Thursday, Friday and Saturday, with commercial, house and hip-hop around the shows. Tables from £800.",
    name: "Reign London",
    tagline: "Piccadilly's most extravagant showclub",
    description:
      "Reign takes nightlife and turns it into theatre. Based on Piccadilly, this showclub features aerial acrobats, live singers, and jaw-dropping performances between DJ sets. The production value is insane: think Las Vegas meets Piccadilly. If you want your night to feel like an event, Reign delivers every single time.",
    location: "215-217 Piccadilly",
    area: "Piccadilly",
    musicPolicy: ["Commercial", "House", "Hip-Hop"],
    dressCode: "Smart dress code. Collared shirts for men, heels or smart shoes for women. No casual wear.",
    dressCodeNotes: "Standard Mayfair dress code applies. Dress sharp.",
    tableMinimum: "£800",
    openNights: ["Tuesday", "Thursday", "Friday", "Saturday"],
    openingTime: "22:00",
    closingTime: "04:00",
    vibe: "Extravagant, theatrical, glamorous",
    insiderTip:
      "Book a table near the stage for the best view of the performances. The aerial acts happen directly overhead.",
    whatToExpect:
      "A grand, multi-level venue with a central stage. Throughout the night, performers take to the stage and the air: aerial silks, fire acts, live vocals. Between performances, the DJ keeps the energy high. The crowd is dressed up and ready for a big night.",
    bestFor: "Special occasions and groups who want a show",
    status: "open",
  },
  {
    slug: "rumour-london",
    metaDescription:
      "Rumour (formerly Tabu), 1 Dover Street: Wednesday to Saturday, 11pm to 4am. Ladies' guestlist free to £20, booths from £1,000 and no photos on the floor.",
    name: "Rumour",
    previousName: "Tabu",
    tagline: "An intimate red velvet booth room on Dover Street, open until 4am",
    description:
      "Rumour (formerly Tabu) is the booth club at 1 Dover Street, in the heart of Mayfair between Piccadilly and Grafton Street, open Wednesday to Saturday from 11pm to 4am. The Tabu name has gone: same ownership, a full rebrand, a new design and a new concept. It is one intimate room of around 200, built around red velvet booths beneath backlit gold disc walls, with red velvet curtains, an arched doorway and red lighting, and it fills early by design. The music is open format, hip hop, RnB and house, read to the room on the night. Green Park station is a few minutes away, Piccadilly Circus and Bond Street are walkable, and Dear Darling, Maddox and Tape London are a short walk if the night moves on.",
    location: "1 Dover Street, Mayfair, London W1S 4LD",
    area: "Mayfair",
    musicPolicy: ["Hip-Hop", "RnB", "House"],
    dressCode: "Smart and dressed up. Heels for ladies and a considered look for men. No sportswear and no fancy dress; trainers are at the door's discretion.",
    dressCodeNotes: "Entry is 18+ with photo ID. Heels are the norm for ladies; men should look considered rather than casual.",
    tableMinimum: "£1,000",
    openNights: ["Wednesday", "Thursday", "Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "04:00",
    vibe: "Intimate, red velvet, camera-free",
    insiderTip:
      "Phones stay in pockets: there are no photos or video in the main room or on the dance floor, and the floor team enforce it. Wednesday and Thursday are the relaxed nights and the easiest for the ladies' guestlist; for Friday or Saturday, arrange a booth in advance.",
    whatToExpect:
      "One room, booths all round and a dance floor that fills early. Ladies come in on the guestlist, free to £20 on the door depending on the night and how busy it is; men are not added to the guestlist, so men and mixed groups come in on a booth. Booths start from £1,000 minimum spend and cover entry for the whole group: across eight people that is roughly £125 each, spent on drinks. The venue presents itself as a members' club; we book tables and guestlist for non-members, and the 200-capacity room suits private hire and corporate takeovers, with terms on request.",
    bestFor: "Booths for groups, ladies on the guestlist, and anyone who wants a night off camera",
    status: "open",
    nearby: ["99-regent-street", "dear-darling", "maddox", "tape-london"],
  },
  {
    slug: "funky-buddha",
    name: "Funky Buddha",
    tagline: "Mayfair's legendary late-night institution",
    description:
      "Funky Buddha on Berkeley Street was one of the best-known names in Mayfair nightlife for years, with hip-hop, RnB and funky house and a loyal crowd of regulars. It has now closed, and Itzel has opened at the same address.",
    location: "Berkeley Street, Mayfair",
    area: "Mayfair",
    musicPolicy: ["Hip-Hop", "RnB", "Funky House"],
    dressCode: "Smart. No trainers, no sportswear. Smart shoes and well-fitted clothes. Mayfair standard applies.",
    dressCodeNotes: "The door knows its regulars. Dress sharp and be polite: attitude matters here.",
    tableMinimum: "£1,000",
    openNights: [],
    openingTime: "22:00",
    closingTime: "03:30",
    vibe: "Legendary, celebrity-favourite, high-energy",
    insiderTip: "Funky Buddha has closed.",
    whatToExpect:
      "Funky Buddha has closed. For a high-energy night of hip-hop, RnB and house, try Reign London, or BEAT London for house music from 1am.",
    bestFor: "This venue has closed",
    status: "closed",
    closedMessage:
      "Funky Buddha has closed, and Itzel has opened at the same Berkeley Street address. For a high-energy night of hip-hop, RnB and house, try Reign London for shows and production, or BEAT London for house music from 1am.",
  },
  {
    slug: "99-regent-street",
    metaTitle: "99 Regent Street (formerly Cuckoo Club) Tables & Guestlist",
    metaDescription:
      "99 Regent Street (formerly Cuckoo Club), entered from Swallow Street: Wednesday to Saturday, 11pm to 4am, 19+. Tables from £600, guestlist by request.",
    name: "99 Regent Street",
    previousName: "Cuckoo Club",
    tagline: "Two floors off Swallow Street: hip hop and RnB upstairs, house downstairs",
    description:
      "99 Regent Street (formerly Cuckoo Club) is the two-floor club at the Piccadilly Circus end of Regent Street, entered from Swallow Street on the southern edge of Mayfair and open Wednesday to Saturday from 11pm to 4am. The Cuckoo Club name is no longer used: 99, also styled NinetyNine, is the Cuckoo founders reunited on the same floor with a new concept. The address has been a nightlife name since 1954, when Al Burnett's Stork Club drew guests from Harold Macmillan to Frank Sinatra and Elizabeth Taylor. Piccadilly Circus station is two minutes away, Green Park and Oxford Circus are walkable, and Rumour on Dover Street, Dear Darling and Maddox are a short walk into Mayfair.",
    location: "99 Regent Street, London W1B 4EZ",
    area: "Mayfair",
    musicPolicy: ["Hip-Hop", "RnB", "House"],
    dressCode: "Elegant and strictly checked. No sportswear, running trainers, shorts, caps or fancy dress; clean minimal trainers are at the door's discretion.",
    dressCodeNotes: "Black is the safe choice. Entry is 19+ with physical photo ID, a year older than most London doors.",
    tableMinimum: "£600",
    openNights: ["Wednesday", "Thursday", "Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "04:00",
    vibe: "Two rooms, two sounds, late finish",
    insiderTip:
      "Bring physical photo ID: the door is 19+. Both floors run on Friday and Saturday; on Wednesday and Thursday one floor opens, so ask us which room is on before you go.",
    whatToExpect:
      "Two floors of around 200 each, joined by a staircase. Upstairs is the main room, where most of the tables sit, playing open-format hip hop and RnB; downstairs is darker and more dance-focused, with house. Dark panelling, warm low lighting, banquette seating and a long bar set the tone. Tables start from £600 minimum spend, spent on drinks rather than charged on top, and cover entry for the whole group; the minimum rises with the night, the group size and the position, and VIP and larger tables are on request. Guestlist is by request and mixed groups are welcome, with entry from free to about £50 depending on the night and arrival time, and we confirm names and the night's terms before you go. Membership exists at the venue but its details are not published; we book tables and guestlist for non-members, and private events and corporate hire are arranged through us, with terms on request. Bisou Mayfair, a house music bar and nightclub that opened in 2026, is also on Swallow Street, at number 9.",
    bestFor: "Mixed groups who want hip hop and house under one roof, with tables from £600",
    status: "open",
    nearby: ["bisou", "rumour-london", "dear-darling", "maddox", "tape-london"],
  },
  {
    slug: "scotch-of-st-james",
    metaTitle: "Scotch of St James Tonight: Tables, Nights and Dress Code",
    metaDescription:
      "Scotch of St James: open Thursday to Saturday, 10pm to 5am, for house, disco and RnB in a small, storied room. Tables from £1,000; dress smart and elegant.",
    name: "Scotch of St James",
    tagline: "A storied St James's nightclub since the 1960s",
    description:
      "Scotch has been a St James's institution since the 1960s: Jimi Hendrix played here, The Rolling Stones drank here, and it's been the backdrop to some of London's most legendary nights. Today it carries that heritage with elegant parties, quality DJs, and a crowd that appreciates history. It's intimate, it's classy, and it's timeless.",
    location: "St James's",
    area: "St James's",
    musicPolicy: ["Mixed", "House", "Disco", "RnB"],
    dressCode: "Smart and elegant. This is an old-school St James's members club: dress like it.",
    dressCodeNotes: "Elegant is the word. Think classic, not trendy.",
    tableMinimum: "£1,000",
    openNights: ["Thursday", "Friday", "Saturday"],
    openingTime: "22:00",
    closingTime: "05:00",
    vibe: "Historic, elegant, intimate",
    insiderTip:
      "Ask about the history when you're there. The walls could tell stories. Thursday nights tend to be the most intimate.",
    whatToExpect:
      "A compact, beautifully designed space with a rich sense of history. The room is small enough that it fills quickly and the atmosphere becomes electric. The music varies by night but always has taste. The crowd is a mix of regulars, members, and people who know where to find the real St James's.",
    bestFor: "Those who appreciate history and intimate venues",
    status: "open",
  },
  {
    slug: "dear-darling",
    metaTitle: "Dear Darling Mayfair Tonight: Tables, Nights and Dress Code",
    metaDescription:
      "Dear Darling Mayfair, 91 Jermyn Street, St James's: a late-night cocktail bar open Thursday to Sunday until 6am, with house and lounge sets. Tables from £800.",
    name: "Dear Darling Mayfair",
    tagline: "An opulent late-night bar on Jermyn Street",
    description:
      "Dear Darling is pure St James's opulence: chandeliers, velvet booths, and cocktails that justify their price tag. It straddles the line between high-end bar and late-night venue. The cocktail programme is serious, the atmosphere is intimate, and it transitions beautifully from early evening drinks to late-night energy. Perfect for those who want sophistication without the full nightclub experience.",
    location: "91 Jermyn Street, St James's",
    area: "St James's",
    musicPolicy: ["House", "Lounge", "Commercial"],
    dressCode: "Smart. Cocktail attire encouraged. No casual wear whatsoever.",
    dressCodeNotes: "This is an opulent venue: dress the part. Think cocktail bar, not nightclub.",
    tableMinimum: "£800",
    openNights: ["Thursday", "Friday", "Saturday", "Sunday"],
    openingTime: "21:00",
    closingTime: "06:00",
    vibe: "Opulent, intimate, cocktail-focused",
    insiderTip:
      "Start your evening here with cocktails before heading to a club. Or stay: it gets lively enough after midnight to be the whole night.",
    whatToExpect:
      "A beautiful, dimly-lit space dripping with glamour. The cocktail menu is extensive and creative. The music starts low and atmospheric, building as the night progresses. By midnight, the dance floor opens up. It's the most civilised way to go out in St James's.",
    bestFor: "Date nights and groups who prefer bars to clubs",
    status: "open",
  },
  {
    slug: "maddox",
    metaDescription:
      "Maddox in Mayfair: Italian dinner upstairs, then house, deep house and tech house downstairs, Thursday to Saturday until 6am. Tables from £1,000.",
    name: "Maddox",
    tagline: "Where Mayfair dining meets nightlife",
    description:
      "Maddox is the rare venue that does both dinner and nightclub properly. Start with Italian cuisine in the restaurant, then walk downstairs into one of Mayfair's best house music rooms. The transition from dinner to dancing is seamless. The crowd is sophisticated, the music is house-driven, and the atmosphere is refined without being stuffy.",
    location: "Mayfair",
    area: "Mayfair",
    musicPolicy: ["House", "Deep House", "Tech House"],
    dressCode: "Smart. This is a restaurant-to-club venue: dress for dinner in Mayfair.",
    dressCodeNotes: "Think smart dinner attire. No casual wear.",
    tableMinimum: "£1,000",
    openNights: ["Thursday", "Friday", "Saturday"],
    openingTime: "22:00",
    closingTime: "06:00",
    vibe: "Sophisticated, dinner-to-dance, house music",
    insiderTip:
      "Book dinner first, then transition to the club. It's the best way to experience Maddox, and the restaurant is genuinely excellent.",
    whatToExpect:
      "Upstairs is a refined Italian restaurant. Downstairs is a sleek club space with warm lighting and a quality sound system. The crowd is older and more sophisticated than most Mayfair clubs. The music is house: no hip-hop here. It's the grown-up night out in Mayfair.",
    bestFor: "Couples and groups who want dinner and dancing",
    status: "open",
  },
  {
    slug: "the-box-london",
    metaDescription:
      "The Box in Soho: the theatre nightclub open Wednesday to Saturday, with commercial, hip-hop and house between the performances. Tables from £1,000.",
    name: "The Box",
    tagline: "London's most provocative theatre-nightclub",
    description:
      "The Box is not for the faint-hearted. This theatrical nightclub pushes boundaries with provocative performances, burlesque acts, and shows that range from jaw-dropping to genuinely shocking. Born in New York, the London outpost brings the same energy: a dark, decadent room where the entertainment is as much the point as the music. If you want a night out that you'll be talking about for weeks, The Box delivers.",
    location: "Soho",
    area: "Soho",
    musicPolicy: ["Commercial", "Hip-Hop", "House"],
    dressCode: "Smart and creative. The Box appreciates effort: dress to match the theatrical energy.",
    dressCodeNotes: "Think fashionable and bold. This is a venue that celebrates excess and style.",
    tableMinimum: "£1,000",
    openNights: ["Wednesday", "Thursday", "Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "04:00",
    vibe: "Provocative, theatrical, decadent",
    insiderTip:
      "Don't sit near the stage if you're easily shocked. The performances are designed to push boundaries. Book a booth for the best experience: you'll have the show and the party in one.",
    whatToExpect:
      "A dark, opulent room centred around a stage. Throughout the night, performers deliver acts that range from burlesque to avant-garde theatre. Between shows, the DJ keeps the energy high and the dance floor fills. The crowd is a mix of fashionable Londoners, international visitors, and people who've heard the stories and want to see for themselves.",
    bestFor: "Adventurous groups who want a boundary-pushing night out",
    status: "open",
  },
  {
    slug: "luna-club-london",
    metaTitle: "Luna Club London Is Now Maya: Tables and Guestlist",
    metaDescription:
      "Luna Club London is now Maya, the lounge club beneath Inca London on Argyll Street. Open Friday and Saturday, 11pm to 3am. Tables and guestlist with us.",
    name: "Maya",
    previousName: "Luna Club London",
    tagline: "Luna is now Maya: a luxury lounge club beneath Inca London",
    description:
      "Maya (formerly Luna Club London, also known as Luna London, Luna by INCA or Luna Mayfair) is the club beneath Inca London at 8-9 Argyll Street, next to the London Palladium and a short walk from Oxford Circus. Luna has rebranded as Maya: a luxury lounge and members'-style club inspired by ancient Mayan culture, open on Friday and Saturday nights from 11pm to 3am. We book Maya tables and guestlist; table prices are confirmed when you book.",
    location: "Beneath Inca London, 8-9 Argyll Street, Soho",
    area: "Soho",
    musicPolicy: ["Luxury lounge", "Club"],
    dressCode: "Smart. Heels for ladies; smart shoes and shirts for men. No sportswear.",
    dressCodeNotes: "Entry is 18+ with photo ID. Dress up: this is a smart, members'-style room.",
    tableMinimum: "",
    openNights: ["Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "03:00",
    vibe: "Luxury lounge, Mayan-inspired, members'-style",
    insiderTip:
      "Inca London upstairs runs a South American dinner show with DJs, so dinner at Inca and a table at Maya downstairs make one night at a single address. Ask us to arrange both.",
    whatToExpect:
      "A luxury lounge and members'-style club inspired by ancient Mayan culture, in the space beneath Inca London that used to be Luna. Maya opens on Friday and Saturday from 11pm to 3am. Entry is 18+ with photo ID and the dress code is smart. Guestlist and tables are by request through us, and table prices are confirmed when you book. Luna's old prices, music and nights belong to the previous venue, not to Maya.",
    bestFor: "A dressed-up Friday or Saturday after dinner at Inca London",
    status: "open",
    nearby: ["selene-london", "99-regent-street", "the-box-london"],
  },
  {
    slug: "selene-london",
    metaDescription:
      "Selene London, 4 Winsley Street near Oxford Circus: Thursday to Sunday, 11pm to 4am, for house and commercial sets. Cocktail dress, tables from £800.",
    name: "Selene London",
    tagline: "Refined elegance just north of Oxford Circus",
    description:
      "Selene brings understated luxury to Fitzrovia, just north of Oxford Circus and a short walk from Mayfair. Named after the Greek goddess of the moon, the venue is elegant without being over-the-top: think soft lighting, refined interiors, and a cocktail programme that rivals dedicated cocktail bars. The music blends house and commercial, and the atmosphere sits between high-end bar and intimate nightclub. It's the kind of place that makes you feel sophisticated just for walking in.",
    location: "4 Winsley Street, Fitzrovia, London W1W 8HF",
    area: "Fitzrovia",
    musicPolicy: ["House", "Commercial", "Deep House"],
    dressCode: "Smart and refined. Cocktail attire. No casual wear.",
    dressCodeNotes: "Selene is elegant: the dress code reflects it. Think upscale evening out.",
    tableMinimum: "£800",
    openNights: ["Thursday", "Friday", "Saturday", "Sunday"],
    openingTime: "23:00",
    closingTime: "04:00",
    vibe: "Refined, elegant, moonlit luxury",
    insiderTip:
      "Start with cocktails at the bar before moving to a table. Selene's cocktail menu is genuinely impressive: don't skip it for straight bottles.",
    whatToExpect:
      "An elegant, softly-lit venue with refined design. The music is tasteful house and commercial: never too loud, never too quiet. The crowd is well-dressed and sociable. Bottle service is polished and attentive. It's the kind of venue that works equally well for a date night or a group celebration. Selene also has private bowling lanes alongside the club rooms, which can be booked together with a table.",
    bestFor: "Those who want elegance and refinement over high-energy partying",
    status: "open",
  },
  {
    slug: "beat-london",
    metaTitle: "BEAT London Tonight: Opening Times, 1am to 6am, and Tables",
    ogTitle: "BEAT London Tonight: Opening Times, 1am to 6am, and Tables",
    metaDescription:
      "BEAT London opens 1am to 6am on Friday, Saturday and select Thursdays at 48 Margaret Street, Fitzrovia. House music, 18+, tables from £1,000.",
    name: "BEAT London",
    tagline: "After-hours house music on Margaret Street, 1am to 6am",
    description:
      "BEAT London opens at 1am and closes at 6am, on Friday, Saturday and select Thursdays. It is an after-hours house music club at 48 Margaret Street in Fitzrovia, also known as BEAT Club, and the nearest tube is Oxford Circus. Entry is by table booking only, with tables from £1,000 minimum spend. There is no guestlist and there are no tickets, and you need to be 18 or over with photo ID.",
    location: "48 Margaret Street, Fitzrovia, London W1W 8SE",
    area: "Fitzrovia",
    musicPolicy: ["House"],
    dressCode: "Smart casual, no sportswear.",
    dressCodeNotes: "Trainers only if clean and smart, and that is at the door's discretion.",
    tableMinimum: "£1,000",
    openNights: ["Friday", "Saturday"],
    selectNights: ["Thursday"],
    schemaDays: ["Saturday", "Sunday"],
    openingTime: "01:00",
    closingTime: "06:00",
    hoursLabel: "1am to 6am",
    vibe: "After-hours house music club",
    insiderTip:
      "Doors are at 1am, so book dinner late, have a drink nearby, and get your table confirmed before you set off.",
    whatToExpect:
      "BEAT is an after-hours club, so the night there starts when the doors open at 1am and runs until 6am. The music is house and the capacity is about 250. The venue's own account is that it has one of London's finest sound systems, and that it opened in 1966 as The Speakeasy Club, known as The Speak, which hosted Jimi Hendrix, The Beatles, Bob Marley and David Bowie, as well as King Crimson's debut. It says the building has since been extensively renovated. BEAT has members, and non-members can book a table.",
    bestFor: "Groups who want a table, house music and a night that runs until 6am",
    status: "open",
    hoursTable: [
      { night: "Friday", doors: "1am", closes: "6am" },
      { night: "Saturday", doors: "1am", closes: "6am" },
      { night: "Thursday (select nights only)", doors: "1am", closes: "6am" },
      { night: "Sunday to Wednesday", doors: "Closed", closes: "Closed" },
    ],
    hoursNote: "Nights run into the next morning, so a Friday night at BEAT means doors at 1am on Saturday morning.",
    guide: [
      {
        heading: "Is BEAT London Open Tonight?",
        paragraphs: [
          "On a Friday or a Saturday, yes: the doors are at 1am and the club closes at 6am. On a Thursday it depends, because BEAT opens on select Thursdays rather than every week, so message us before you plan a night around one. It does not open from Sunday to Wednesday.",
          "There is no earlier door, so arriving before 1am will not get you in any sooner. The time that matters is when your table is confirmed, not when you leave the house.",
        ],
      },
      {
        heading: "What to Do Before 1am",
        paragraphs: [
          "Because the doors are at 1am, a night at BEAT starts somewhere else. People plan dinner or a bar first, and the simplest version is one of each: a later dinner table than usual, then drinks until it is time to go.",
          "Somewhere around Oxford Circus or Fitzrovia keeps you close to Margaret Street when the doors open, and Mayfair is a short walk away if you would rather start there. Dress for the door from the start of the evening, as you will not want to change on the way, and keep your photo ID with you. The night runs until 6am, so it is worth eating properly and working out how you will get home.",
        ],
      },
      {
        heading: "How to Book BEAT London for Tonight",
        paragraphs: [
          "Entry is by table booking, so the booking is the way in. Message us on WhatsApp with the night and the size of your group, and we will tell you what is available and confirm the table. Last-minute tables are often possible, subject to availability. On the day itself, the earlier you message the better.",
          "Tables start from £1,000 minimum spend, spent on drinks, and VIP tables start from £2,000. Bottles start from £750. These prices are as of November 2026. BEAT has members, but you do not need to be one: non-members can book a table. There are no tickets to buy and no guestlist to join.",
        ],
      },
    ],
    faqs: [
      { question: "What time does BEAT London open?", answer: "BEAT London opens at 1am on Friday, Saturday and select Thursdays. Nights run into the next morning, so a Friday night means doors at 1am on Saturday morning." },
      { question: "What time does BEAT London close?", answer: "BEAT London closes at 6am on every night it opens." },
      { question: "Is BEAT London open on Thursdays?", answer: "On select Thursdays only, not every week. Message us and we will check whether it is open on the Thursday you have in mind." },
      { question: "Can I get into BEAT London before 1am?", answer: "No. The doors are at 1am, so plan dinner or a bar first." },
      { question: "Can I book a table at BEAT London for tonight?", answer: "Last-minute tables are often possible, subject to availability. Message us on WhatsApp with your group size and we will tell you what is available tonight. Tables start from £1,000 minimum spend, spent on drinks." },
      { question: "How old do you have to be to get into BEAT London?", answer: "BEAT London is 18+, and you need photo ID." },
    ],
  },

  // The Rex Rooms (owner facts, 2026-11-17): in Chelsea, not Mayfair. Tables from
  // £1,000 minimum spend in both rooms; no separate King's Room figure.
  {
    slug: "rex-rooms",
    metaTitle: "The Rex Rooms Tonight: Opening Times and Last Entry",
    ogTitle: "The Rex Rooms Tonight: Opening Times and Last Entry",
    metaDescription:
      "The Rex Rooms, 151 King's Road, Chelsea (not Mayfair): open Monday and Wednesday to Saturday, 11pm to 3am, last entry 2am. Closed Tuesday and Sunday.",
    name: "The Rex Rooms",
    tagline: "Chelsea, not Mayfair: King's Road nights from 11pm to 3am, last entry 2am",
    description:
      "The Rex Rooms opens at 11pm and closes at 3am on Monday, Wednesday, Thursday, Friday and Saturday, with last entry at 2am. It is closed on Tuesday and Sunday. It is in Chelsea, not Mayfair: the address is 151 King's Road, London SW3 5TX, on the site of the former 151 Club, and it opened in March 2025. The nearest tubes are Sloane Square and South Kensington. Entry is 18+ with photo ID, and the music is house and Latin, with commercial sets.",
    location: "151 King's Road, Chelsea, London SW3 5TX",
    area: "Chelsea",
    musicPolicy: ["House", "Latin", "Commercial"],
    dressCode: "Smart and stylish. Avoid sportswear.",
    dressCodeNotes: "The door has the final say. Entry is 18+ with photo ID.",
    tableMinimum: "£1,000",
    openNights: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "03:00",
    hoursLabel: "11pm to 3am, last entry 2am",
    vibe: "Two rooms, house and Latin, King's Road",
    insiderTip:
      "Last entry is 2am, an hour before closing, so do not leave it late. As of November 2026, the doors open at 11pm and mixed groups who arrive before 11:30pm get in free; otherwise guestlist and entry are by request, and any door charge is confirmed when you book.",
    whatToExpect:
      "Two rooms. The Main Room has the DJ and the bar: it is open to everyone and it is where guests dance and mingle. The VIP King's Room is a more exclusive space where many VIP guests spend their time, with a private-party feel. Tables are bookable in both rooms, from £1,000 minimum spend. The resident, DJ Tiempo, usually plays house and Latin, and DJ Dan usually plays more commercial sets. Each room has its own menu. As of November 2026, the signature packages start from £1,100 in both rooms; in the Main Room champagne starts from £350 (Moët) and spirits from £550, and in the King's Room champagne starts from £500 and spirits from £650. Prices can change and are confirmed when you book.",
    bestFor: "A late night in Chelsea on any night but Tuesday and Sunday, with house and Latin music and a table in the Main Room or the King's Room",
    status: "open",
    hoursTable: [
      { night: "Monday (Industry Mondays)", doors: "11pm", closes: "3am" },
      { night: "Tuesday", doors: "Closed", closes: "Closed" },
      { night: "Wednesday (House Wednesday)", doors: "11pm", closes: "3am" },
      { night: "Thursday", doors: "11pm", closes: "3am" },
      { night: "Friday (Scandi Fridays)", doors: "11pm", closes: "3am" },
      { night: "Saturday (Brazilian Saturdays)", doors: "11pm", closes: "3am" },
      { night: "Sunday", doors: "Closed", closes: "Closed" },
    ],
    hoursNote: "Last entry is 2am on every night it opens. Nights run past midnight, so a Friday night means 11pm on Friday to 3am on Saturday morning.",
    guide: [
      {
        heading: "Is The Rex Rooms Open Tonight?",
        paragraphs: [
          "On a Monday, Wednesday, Thursday, Friday or Saturday, yes: the doors are at 11pm, last entry is 2am and the club closes at 3am. On a Tuesday or a Sunday, no: The Rex Rooms is closed on both.",
          "The time that matters most is last entry. The night runs until 3am, but the door closes to new arrivals at 2am, so plan to arrive well before then.",
        ],
      },
      {
        heading: "The Rex Rooms Is in Chelsea, Not Mayfair",
        paragraphs: [
          "The Rex Rooms is not a Mayfair club. It is at 151 King's Road in Chelsea, London SW3 5TX, on the site of the former 151 Club, and the nearest tubes are Sloane Square and South Kensington. We list it here because people planning a night in Mayfair often ask about it.",
          "Plan it as a Chelsea night of its own rather than a stop between Mayfair clubs, and keep your photo ID with you: entry is 18+.",
        ],
      },
      {
        heading: "Which Night to Go",
        paragraphs: [
          "Each night has its own name: Industry Mondays, House Wednesday, Thursday, Scandi Fridays and Brazilian Saturdays. The music is house and Latin, with commercial sets: the resident, DJ Tiempo, usually plays house and Latin, and DJ Dan usually plays more commercial sets.",
        ],
      },
      {
        heading: "How to Book The Rex Rooms for Tonight",
        paragraphs: [
          "Message us on WhatsApp with the night and the size of your group, and we will tell you what is available. Tables are bookable in the Main Room and in the VIP King's Room, from £1,000 minimum spend. On the day itself, the earlier you message the better.",
          "As of November 2026, doors open at 11pm, and mixed groups who arrive before 11:30pm, in the first half hour, get in free. Otherwise guestlist and entry are by request, and any door charge is confirmed when you book. Each room has its own drinks menu: packages from £1,100 in both rooms, champagne from £350 and spirits from £550 in the Main Room, and champagne from £500 and spirits from £650 in the King's Room, as of November 2026. Prices can change and are confirmed when you book.",
        ],
      },
    ],
    faqs: [
      { question: "What time does The Rex Rooms open?", answer: "The Rex Rooms opens at 11pm on Monday, Wednesday, Thursday, Friday and Saturday." },
      { question: "What time does The Rex Rooms close?", answer: "The Rex Rooms closes at 3am on every night it opens." },
      { question: "What time is last entry at The Rex Rooms?", answer: "Last entry is 2am, an hour before the club closes." },
      { question: "Is The Rex Rooms open on Sunday or Tuesday?", answer: "No. The Rex Rooms is closed on Tuesday and Sunday. It opens on Monday and Wednesday to Saturday." },
      { question: "Is The Rex Rooms in Mayfair?", answer: "No. The Rex Rooms is in Chelsea, at 151 King's Road, London SW3 5TX. The nearest tubes are Sloane Square and South Kensington." },
      { question: "How old do you have to be to get into The Rex Rooms?", answer: "The Rex Rooms is 18+, and you need photo ID." },
      { question: "Is entry free at The Rex Rooms?", answer: "As of November 2026, doors open at 11pm, and mixed groups who arrive before 11:30pm, in the first half hour, get in free. Otherwise guestlist and entry are by request, and any door charge is confirmed when you book." },
      { question: "How much is a table at The Rex Rooms?", answer: "Tables are from £1,000 minimum spend, in the Main Room or the VIP King's Room. Message us on WhatsApp with the night and your group size and we will confirm the table." },
    ],
  },

  // Bisou (the club's own site and the owner, 2026-11-22). The club publishes
  // no closing time, age limit or dress code: closingTime stays empty, hours
  // read "11pm until late", and the dress line is our guidance, not its rule.
  // No DJs, events, entry prices or capacity. There are no photos of it yet.
  {
    slug: "bisou",
    metaTitle: "Bisou Mayfair Tonight: Opening Times and Which Nights",
    ogTitle: "Bisou Mayfair Tonight: Opening Times and Which Nights",
    metaDescription:
      "Bisou Mayfair, 9 Swallow Street: open Thursday, Friday and Saturday from 11pm until late, closed Sunday to Wednesday. House music, tables from £1,000.",
    name: "Bisou Mayfair",
    tagline: "Swallow Street house music: Thursday to Saturday, 11pm until late",
    description:
      "Bisou opens on Thursday, Friday and Saturday, from 11pm until late, and is closed from Sunday to Wednesday. It is a bar and nightclub at 9 Swallow Street, Mayfair, London W1B 4DF, on the short lane between Regent Street and Piccadilly, and it opened in 2026. The nearest tube is Piccadilly Circus. The music is house, guestlist is by request, tables start from £1,000 minimum spend, and you need valid photo ID. People also search for it as Bisou London and Bisou Club Mayfair.",
    location: "9 Swallow Street, Mayfair, London W1B 4DF",
    area: "Mayfair",
    musicPolicy: ["House"],
    dressCode:
      "No dress code is published by the club. Our guidance: dress smart, as for any Mayfair club, with no sportswear.",
    dressCodeNotes: "The door has the final say. Bring valid photo ID: a passport or a driving licence.",
    tableMinimum: "£1,000",
    openNights: ["Thursday", "Friday", "Saturday"],
    openingTime: "23:00",
    closingTime: "",
    hoursLabel: "11pm until late",
    vibe: "Bar and nightclub, house music, audiophile sound",
    insiderTip:
      "The club publishes no closing time, so do not plan the end of your night around one. Message us before you set off and we will confirm the night, and bring valid photo ID.",
    whatToExpect:
      "Bisou calls itself a bar and nightclub and describes itself as an audiophile space: the room runs on a Void Acoustics sound system tuned to it, and the music is house. Guestlist is by request through us, and any entry charge is confirmed when you book. Tables start from £1,000 minimum spend.",
    bestFor: "A house music night in Mayfair on a Thursday, Friday or Saturday, from 11pm",
    status: "open",
    nearby: ["99-regent-street"],
    hoursTable: [
      { night: "Thursday", doors: "11pm", closes: "Late" },
      { night: "Friday", doors: "11pm", closes: "Late" },
      { night: "Saturday", doors: "11pm", closes: "Late" },
      { night: "Sunday to Wednesday", doors: "Closed", closes: "Closed" },
    ],
    hoursNote:
      "Bisou gives its hours as 11pm until late and publishes no closing time, so none is shown here.",
    guide: [
      {
        heading: "Is Bisou Open Tonight?",
        paragraphs: [
          "On a Thursday, Friday or Saturday, yes: the doors open at 11pm and the night runs until late. From Sunday to Wednesday, no: Bisou is closed.",
          "The club publishes no closing time. If you need to know how late a particular night runs, message us and we will tell you what the club confirms.",
        ],
      },
      {
        heading: "Which Nights Bisou Opens",
        paragraphs: [
          "Three nights a week: Thursday, Friday and Saturday. The music is house on each of them. We list no DJs or themed nights for Bisou, because we only publish what the club or our own bookings confirm.",
          "Thursday is the first night of its week. If you are choosing between nights across Mayfair, our Thursday, Friday and Saturday pages show every club that opens on each.",
        ],
      },
      {
        heading: "Where Bisou Is",
        paragraphs: [
          "Bisou is at 9 Swallow Street, Mayfair, London W1B 4DF. Swallow Street is the short lane between Regent Street and Piccadilly, and the nearest tube is Piccadilly Circus. It opened in 2026, at the address that was most recently Maison Close, which has closed.",
          "99 Regent Street (formerly Cuckoo Club), which we also book, has its entrance on Swallow Street too, so both clubs are on the same lane.",
        ],
      },
      {
        heading: "How to Book Bisou for Tonight",
        paragraphs: [
          "Message us on WhatsApp with the night and the size of your group, and say whether you want a table or the guestlist. Guestlist is by request, and any entry charge is confirmed when you book. Tables start from £1,000 minimum spend. On the day itself, the earlier you message the better.",
          "Bring valid photo ID, a passport or a driving licence. The club publishes no age limit and no dress code, and the door has the final say.",
        ],
      },
    ],
    faqs: [
      { question: "What time does Bisou Mayfair open?", answer: "Bisou opens at 11pm on Thursday, Friday and Saturday." },
      { question: "What time does Bisou close?", answer: "The club publishes no closing time: its hours are 11pm until late. Message us and we will tell you what the club confirms for your night." },
      { question: "What nights is Bisou open?", answer: "Thursday, Friday and Saturday. Bisou is closed from Sunday to Wednesday." },
      { question: "Is Bisou open on Sunday?", answer: "No. Bisou is closed on Sunday, Monday, Tuesday and Wednesday. It opens on Thursday, Friday and Saturday from 11pm." },
      { question: "Where is Bisou Mayfair?", answer: "At 9 Swallow Street, Mayfair, London W1B 4DF, on the short lane between Regent Street and Piccadilly. The nearest tube is Piccadilly Circus." },
      { question: "Is there a guestlist at Bisou?", answer: "Yes, by request through us. Any entry charge is confirmed when you book." },
      { question: "How much is a table at Bisou?", answer: "Tables start from £1,000 minimum spend. Message us on WhatsApp with the night and your group size and we will confirm the table." },
      { question: "How old do you have to be to get into Bisou?", answer: "The club publishes no age limit. Bring valid photo ID, a passport or a driving licence; the door has the final say." },
      { question: "What is the dress code at Bisou Mayfair?", answer: "The club publishes no dress code. Our guidance is to dress smart, as for any Mayfair club, with no sportswear. The door has the final say." },
      { question: "What music does Bisou play?", answer: "House. Bisou describes itself as an audiophile space, with a Void Acoustics sound system tuned to the room." },
      { question: "What was at 9 Swallow Street before Bisou?", answer: "Most recently Maison Close, which has closed. The address was also Sibylla's, the 1966 club part-owned by George Harrison. Bisou opened there in 2026." },
    ],
  },

  {
    slug: "maison-close",
    name: "Maison Close",
    tagline: "Swallow Street house music club, now closed",
    description:
      "Maison Close was a French-inspired house music club at 9 Swallow Street in Mayfair. With a capacity of around 160, vintage chandeliers, velvet seating and bold red accents, it felt more like a Parisian salon than a nightclub, and its crowd came dressed up for quality house DJs. Maison Close has closed, so it no longer takes table bookings or guestlist names.",
    location: "9 Swallow Street, Mayfair",
    area: "Mayfair",
    musicPolicy: ["House", "Deep House", "Tech House"],
    dressCode: "Elegant and sexy.",
    dressCodeNotes: "Maison Close had one of Mayfair's firmest dress codes.",
    tableMinimum: "£1,000",
    openNights: [],
    openingTime: "23:00",
    closingTime: "04:00",
    vibe: "Intimate, French-inspired, art-meets-nightclub",
    insiderTip: "Maison Close has closed.",
    whatToExpect:
      "Maison Close has closed. A new club, Bisou, has since opened at the same address, 9 Swallow Street. For house music in or near Mayfair, try Bisou, Maddox, Selene London or Scotch of St James.",
    bestFor: "This venue has closed",
    status: "closed",
    closedMessage:
      "Maison Close has closed. A new club, Bisou, has since opened at the same address, 9 Swallow Street: a house music bar and nightclub, open Thursday to Saturday from 11pm until late. Other rooms for house music: Maddox for dinner upstairs and house music downstairs, Selene London for refined house and commercial sets, or Scotch of St James for a small, storied St James's club with elegant parties.",
    nowAtAddress: { slug: "bisou", text: "Bisou Mayfair: opening times and how to book" },
    alternatives: ["bisou", "maddox", "selene-london", "scotch-of-st-james"],
  },

  // ─── PERMANENTLY CLOSED VENUES (kept for SEO) ──────────────

  {
    slug: "libertine",
    name: "Libertine",
    tagline: "Sophisticated and futuristic nightlife near Oxford Circus",
    description:
      "Libertine was a sleek, modern nightclub on Winsley Street in Fitzrovia, just north of Oxford Circus, known for its futuristic design, LED panels, and cutting-edge sound system. The music leaned hip-hop and RnB, the crowd was young and affluent, and the atmosphere was electric. Libertine was one of the West End's most popular clubs during its run.",
    location: "4 Winsley Street, Fitzrovia, London W1W 8HF",
    area: "Fitzrovia",
    musicPolicy: ["Hip-Hop", "RnB", "Commercial"],
    dressCode: "Smart dress code.",
    dressCodeNotes: "Standard West End smart dress code.",
    tableMinimum: "£1,000",
    openNights: [],
    openingTime: "22:30",
    closingTime: "03:30",
    vibe: "Futuristic, high-energy, young and affluent",
    insiderTip: "Libertine has permanently closed.",
    whatToExpect: "Libertine has permanently closed. For a similar high-energy experience, check out BEAT London or Reign London.",
    bestFor: "This venue has permanently closed",
    status: "closed",
    closedMessage: "Libertine has permanently closed, and Selene now operates in its place. Looking for a similar experience? Try Selene London, BEAT London for after-hours house music from 1am, or Reign London for a glamorous, production-heavy night.",
    alternatives: ["selene-london", "beat-london", "reign-london"],
  },
  {
    slug: "luxx-club",
    name: "Luxx Club London",
    tagline: "Mayfair's electric light show experience",
    description:
      "Luxx Club London was known for its immersive LED walls, cutting-edge lighting, and premium sound system. The visual experience rivalled a festival stage, packed into a Mayfair venue. The music was open format with a hip-hop lean.",
    location: "Mayfair",
    area: "Mayfair",
    musicPolicy: ["Open Format", "Hip-Hop", "Commercial"],
    dressCode: "Smart casual to smart.",
    dressCodeNotes: "Standard Mayfair dress code.",
    tableMinimum: "£1,000",
    openNights: [],
    openingTime: "22:30",
    closingTime: "03:30",
    vibe: "Immersive, high-production, electric",
    insiderTip: "Luxx Club has permanently closed.",
    whatToExpect: "Luxx Club London has permanently closed. For visually impressive Mayfair nightlife, check out Reign London for production value or The Box for theatrical experiences.",
    bestFor: "This venue has permanently closed",
    status: "closed",
    closedMessage: "Luxx Club London has permanently closed. The Berkeley Street site was Funky Buddha, then went through several rebrands including Luxx, became Funky Buddha again, and now operates as Itzel. Looking for a visually stunning night? Try Reign London for world-class production or The Box for theatrical nightlife.",
  },
  {
    slug: "lio-london",
    name: "Lio Club London",
    tagline: "Gourmet dining meets Mayfair glamour",
    description:
      "Lio Club London brought the famous Ibiza-born concept to Mayfair: gourmet dining, live entertainment, and nightclub energy all in one evening. The multi-course dinner with performances between courses, followed by a full nightclub transformation, was one of the most complete nights out in London.",
    location: "Mayfair",
    area: "Mayfair",
    musicPolicy: ["Commercial", "House", "Pop"],
    dressCode: "Smart and glamorous.",
    dressCodeNotes: "Dinner-to-dance attire.",
    tableMinimum: "£1,000",
    openNights: [],
    openingTime: "20:00",
    closingTime: "03:00",
    vibe: "Glamorous, entertainment-driven, dinner-to-dance",
    insiderTip: "Lio Club London has permanently closed.",
    whatToExpect: "Lio Club London has permanently closed. For a dinner-to-dance experience, try Maddox for Italian dining into house music, or Reign London for shows and entertainment.",
    bestFor: "This venue has permanently closed",
    status: "closed",
    closedMessage: "Lio Club London has permanently closed. For dinner and clubbing in one evening, try Maddox: Italian fine dining upstairs, house music downstairs. For entertainment and shows, Reign London is the best alternative.",
  },
];

/**
 * "Tables from £X", or for a venue whose prices are only confirmed at booking
 * (an empty tableMinimum), a line that quotes no figure.
 */
export function tablesFrom(tableMinimum: string): string {
  return tableMinimum ? `Tables from ${tableMinimum}` : "Table prices confirmed when you book";
}

// Helper functions — these only return OPEN venues by default

export function getOpenClubs(): Club[] {
  return clubs.filter((c) => c.status === "open");
}

export function getClosedClubs(): Club[] {
  return clubs.filter((c) => c.status === "closed");
}

export function getClubBySlug(slug: string): Club | undefined {
  return clubs.find((c) => c.slug === slug);
}

/** Open venues that run this night only some weeks, e.g. BEAT London on select Thursdays. */
export function getSelectClubsByNight(night: string): Club[] {
  return clubs.filter(
    (c) =>
      c.status === "open" &&
      (c.selectNights ?? []).map((n) => n.toLowerCase()).includes(night.toLowerCase())
  );
}

/** "Friday, Saturday and select Thursdays" when a venue has select nights, otherwise its open nights. */
export function openNightsLabel(club: Club): string {
  const select = (club.selectNights ?? []).map((n) => `select ${n}s`);
  if (!select.length) return club.openNights.join(", ");
  return `${club.openNights.join(", ")} and ${select.join(" and ")}`;
}

export function getClubsByNight(night: string): Club[] {
  return clubs.filter(
    (c) =>
      c.status === "open" &&
      c.openNights.map((n) => n.toLowerCase()).includes(night.toLowerCase())
  );
}
