import type { ProductProfile, SourceLink } from "@workspace/api-zod";

/**
 * Second, independent sources for the 50 designer profiles that were built
 * from a single guide. Read in December 2026 (LegitApp, Vereev, Verify Luxe
 * Now, TheRealReal, Beltley pages read in full; LuxeDetect, FASHIONPHILE,
 * Extrabux and others from their published summaries because those sites
 * refuse automated reads).
 *
 * Same conventions as ./shared.ts: signs are phrased "fakes show X; genuine
 * shows Y", "(objective)" marks only photo-verifiable facts, brand-level
 * guides are labeled as such, and points the sources disagree on are left
 * out (or phrased so they never block).
 */

type Extra = { sources: SourceLink[]; signs: Record<string, string[]> };

const S = {
  legitAppConstance: { label: "LegitApp: How to authenticate a Hermès Constance", url: "https://legitapp.com/blog/how-to-authenticate-a-hermes-constance-real-vs-fake-expert-guide" },
  legitAppEvelyne: { label: "LegitApp: How to authenticate a Hermès Evelyne", url: "https://legitapp.com/blog/how-to-authenticate-hermes-evelyne-real-vs-fake-expert-guide" },
  legitAppKelly: { label: "LegitApp: Hermès Kelly 28 real vs fake", url: "https://legitapp.com/blog/hermes-kelly-28-authentication-real-vs-fake-expert-guide" },
  legitAppBogo: { label: "LegitApp: Supreme Box Logo hoodie (heather grey)", url: "https://legitapp.com/blog/supreme-box-logo-hoodie-heather-grey-2" },
  legitAppBape: { label: "LegitApp: BAPE 1st Camo Shark full-zip hoodie", url: "https://legitapp.com/blog/bape-1st-camo-shark-full-zip-hoodie-20ss" },
  legitAppYslDate: { label: "LegitApp: How to know when your Saint Laurent bag was made (brand-level)", url: "https://legitapp.com/blog/how-to-know-when-your-saint-laurent-bag-was-made" },
  legitAppNiki: { label: "LegitApp: Saint Laurent Niki real vs fake", url: "https://legitapp.com/blog/saint-laurent-ysl-niki-authentication-real-vs-fake" },
  legitAppFendi: { label: "LegitApp: Fendi Baguette real vs fake (brand-level Fendi labels and serials)", url: "https://legitapp.com/blog/how-to-authenticate-a-fendi-baguette-bag-real-vs-fake-expert-guide" },
  legitAppJodie: { label: "LegitApp: Bottega Veneta Jodie real vs fake", url: "https://legitapp.com/blog/bottega-veneta-jodie-authentication-real-vs-fake" },
  legitAppBalenciagaBag: { label: "LegitApp: Balenciaga Motorcycle (City) bag real vs replica", url: "https://legitapp.com/blog/balenciaga-motorcycle-bag-authentication-real-vs-replica-expert-guide" },
  legitAppGucci: { label: "LegitApp: Gucci bag real vs replica (brand-level)", url: "https://legitapp.com/blog/gucci-bag-authentication-real-vs-replica-expert-guide" },
  legitAppOutlet: { label: "LegitApp: Staff-sale and outlet marks are not fake indicators", url: "https://legitapp.com/blog/luxury-staff-sale-outlet-marks-guide" },
  fpMiuMiu: { label: "FASHIONPHILE: How to authenticate a Miu Miu Wander hobo", url: "https://www.fashionphile.com/blogs/academy/con-or-icon-how-to-authenticate-a-miu-miu-wander-hobo" },
  fpBook: { label: "FASHIONPHILE: Authenticating Dior Oblique Book Totes", url: "https://blog.fashionphile.com/authenticating-dior-oblique-book-totes/" },
  fpOnTheGo: { label: "FASHIONPHILE: LV OnTheGo authentic vs fake", url: "https://blog.fashionphile.com/lv-onthego-authentic-vs-fake/" },
  fpLvStamps: { label: "FASHIONPHILE: Louis Vuitton trademark stamps (brand-level)", url: "https://blog.fashionphile.com/louis-vuitton-trademark-stamps/" },
  fpChanel: { label: "FASHIONPHILE: Dissecting a fake Chanel (brand-level)", url: "https://blog.fashionphile.com/dissecting-fake-chanel/" },
  fpBrands: { label: "FASHIONPHILE: Authentication notes for Prada and Gucci (brand-level)", url: "https://wholesale.fashionphile.com/scs/authentification.ssp" },
  vereevCG: { label: "Vereev: Canada Goose real vs fake (style numbers, hologram eras)", url: "https://www.vereev-ai.com/guides/canada-goose-real-vs-fake" },
  vlnEssentials: { label: "Verify Luxe Now: Essentials hoodie authenticity", url: "https://www.verifyluxenow.com/guides/essentials-hoodie-authenticity" },
  beltleyLv: { label: "Beltley: How to tell if a Louis Vuitton belt is real", url: "https://www.beltley.com/blogs/blog/how-can-you-tell-if-a-louis-vuitton-belt-is-real" },
  trrLoewe: { label: "TheRealReal: Real vs fake Loewe Puzzle bag", url: "https://resources.therealreal.com/real-vs-fake-loewe-puzzle-bag/" },
  trrBalenciaga: { label: "TheRealReal: Real Balenciaga Triple S and Speed Trainer (2018)", url: "https://resources.therealreal.com/real-balenciaga-shoes-sneakers-triple-s-speed-trainer/" },
  ldMoncler: { label: "LuxeDetect: How to spot a fake Moncler", url: "https://luxedetect.com/blog/how-to-spot-fake-moncler-complete-guide" },
  ldBurberry: { label: "LuxeDetect: Authenticate a Burberry trench coat", url: "https://luxedetect.com/blog/authenticate-burberry-trench-coat-guide" },
  ldGucciBelt: { label: "LuxeDetect: Gucci belt real vs fake", url: "https://luxedetect.com/blog/authenticate-gucci-belt-real-vs-fake" },
  ldFerragamo: { label: "LuxeDetect: Ferragamo Gancini belt real vs fake", url: "https://luxedetect.com/blog/authenticate-salvatore-ferragamo-belt-guide" },
  ldDior: { label: "LuxeDetect: Authenticate Dior sneakers", url: "https://luxedetect.com/blog/authenticate-dior-sneakers-guide" },
  ldMcQueen: { label: "LuxeDetect: Alexander McQueen Oversized sneakers", url: "https://luxedetect.com/blog/authenticate-alexander-mcqueen-oversized-sneakers-guide" },
  ldGoldenGoose: { label: "LuxeDetect: Golden Goose sneakers guide", url: "https://luxedetect.com/blog/authenticate-golden-goose-sneakers-guide" },
  ldBalenciagaSneakers: { label: "LuxeDetect: Balenciaga sneakers guide", url: "https://luxedetect.com/blog/authenticate-balenciaga-sneakers-guide" },
  ldSaddle: { label: "LuxeDetect: Dior Saddle bag real vs fake", url: "https://luxedetect.com/blog/authenticate-dior-saddle-bag-guide" },
  ldCassette: { label: "LuxeDetect: Bottega Veneta Cassette real vs fake", url: "https://luxedetect.com/blog/authenticate-bottega-veneta-cassette-bag-guide" },
  ldChromeHearts: { label: "LuxeDetect: Chrome Hearts hoodie and tee reference guide", url: "https://luxedetect.com/blog/authenticate-chrome-hearts-hoodie-tee-guide" },
  ldOffWhite: { label: "LuxeDetect: Fake Off-White belt, hoodie and zip tie", url: "https://luxedetect.com/blog/how-to-spot-fake-off-white-guide" },
  ldPalmAngels: { label: "LuxeDetect: Palm Angels labels and CertiLogo", url: "https://luxedetect.com/blog/authenticate-palm-angels-clothing-guide" },
  exCeline: { label: "Extrabux: Celine Belt Bag fake vs real", url: "https://www.extrabux.com/en/guide/6149533" },
  exRhyton: { label: "Extrabux: Gucci Rhyton real vs fake", url: "https://www.extrabux.com/en/guide/8012496" },
  vlnBalenciagaHoodie: { label: "Verify Luxe Now: Balenciaga hoodie real vs fake", url: "https://www.verifyluxenow.com/guides/balenciaga-hoodie-authenticity" },
  dypeDunk: { label: "Dype: How to spot fake Nike Dunk Low", url: "https://www.dypeapp.com/guide/how-to-spot-fake-nike-dunks-low" },
  fashionVaultLouboutin: { label: "The Fashion Vault: Authenticating pre-owned Christian Louboutin", url: "https://thefashionvault.com/blogs/journal/how-to-authenticate-a-preowned-christian-louboutin-shoe" },
  vintageBarSaddle: { label: "The Vintage Bar: How to spot a fake Dior Saddle", url: "https://thevintagebar.com/the-archive/how-to-spot-a-fake-dior-originial-or-reissue-saddle-bag" },
} satisfies Record<string, SourceLink>;

const HERMES_SCREWS = "fakes show Phillips (cross-head) screws on the clasp; genuine shows flat-head slotted screws (objective)";
const HERMES_ENGRAVING = "fakes show shallow engraving with whitish or powdery residue in the letters; genuine shows crisp, deep, clean grooves";
const YSL_CODE = [
  "fakes show the code split over several lines or misaligned; genuine shows one line in a uniform font",
  "code format that cannot exist: genuine is 12 digits split by one dot (older) or three letters, six digits, a dot and four digits ending in MMYY (newer) (objective)",
];
const FENDI_TAG = [
  "fakes show sparse, thin or crowded embroidery on the hologram/RFID label; genuine shows dense, evenly spaced lettering (brand-level guide)",
  "fakes show a shallow, flat serial stamp in a generic computer font; genuine shows deep, clear characters on the back of the interior tag (brand-level guide)",
];
const GUCCI_TAG = [
  "fakes show an oval or stretched G and C in the GUCCI stamp; genuine shows round letters (brand-level guide)",
  "fakes show serial digits in a generic font; genuine shows serif digits with small terminals on 2, 3 and 5 (brand-level guide)",
  "an outlet mark (circled G, punched hole, cut corner, extra 'S') is not a fake sign on its own",
];
const CHANEL_STAMP = [
  "fakes show a greenish-gold interior stamp or uneven letter heights; genuine shows even letters in a consistent gold or silver (brand-level guide)",
  "fakes show Phillips screws on the turnlock backplate; genuine uses flat-head screws (brand-level guide)",
];
const PRADA_PLATE = [
  "fakes show a plain R on the PRADA logo; genuine post-1990 pieces show the notched leg of the R (brand-level guide)",
  "fakes show the interior plaque text on one line or misspelled; genuine post-1990 plaques read 'PRADA' over 'MADE IN ITALY' on two lines (brand-level guide)",
];
const LV_STAMP = [
  "fakes show a round O and wide T spacing in LOUIS VUITTON; genuine shows an oval O and Ts set close together (brand-level guide)",
  "fakes show 'MADE IN CHINA' on the heat stamp; genuine LV never reads MADE IN CHINA (objective)",
];

export const SECOND_SOURCES: Record<string, Extra> = {
  "hermes-constance": {
    sources: [S.legitAppConstance],
    signs: {
      hardware: [HERMES_SCREWS, HERMES_ENGRAVING],
      interior_label: ["fakes show flat yellow pigment and a 'Made in France' line set too high or crowded; genuine shows gold foil pressed evenly into the leather"],
    },
  },
  "hermes-evelyne": {
    sources: [S.legitAppEvelyne],
    signs: {
      interior_label: ["fakes show a thin font with dull foil; genuine shows a bolder Hermès typeface with metallic luster"],
      blind_stamp: [
        "fakes show light, shallow date-stamp characters; genuine shows deep, individually struck characters",
        "date stamp format that cannot exist (since 2015 genuine follows letter, two letters, three numbers, two letters) (objective)",
      ],
    },
  },
  "hermes-kelly": {
    sources: [S.legitAppKelly],
    signs: {
      full_front: ["fakes show a square body with straight sides; genuine Kelly is subtly trapezoidal", "fakes show a handle that thickens at the centre; genuine handle is even"],
      interior_label: ["fakes show a wide, heavy, deep logo stamp; genuine is slim, shallow and even"],
      hardware: ["fakes show ruler-straight engraving with a pale frosted groove; genuine shows slight natural variation and clean grooves"],
    },
  },
  "supreme-box-logo-hoodie": {
    sources: [S.legitAppBogo],
    signs: {
      box_logo: ["fakes show the r and e touching or cramped spacing; genuine shows evenly spaced, full-bodied lettering"],
      wash_tag: ["fakes show wider, bolder type in a different layout; genuine shows neat, crisp print"],
    },
  },
  "bape-shark-hoodie": {
    sources: [S.legitAppBape],
    signs: {
      full_garment: ["fakes show loose stitching around the shark teeth; genuine shows close, packed stitching"],
      gold_tag: ["fakes show a dull ape silhouette with weak vertical lines; genuine shows a bright, clear silhouette with pronounced lines"],
      wash_tag: ["fakes show a different font on the back of the wash label; genuine matches the reference typeface and attachment"],
    },
  },
  "ysl-envelope": { sources: [S.legitAppYslDate], signs: { interior_label: YSL_CODE } },
  "ysl-kate": { sources: [S.legitAppYslDate], signs: { interior_label: YSL_CODE } },
  "ysl-niki": {
    sources: [S.legitAppNiki, S.legitAppYslDate],
    signs: {
      chain: ["fakes show wide, blunt leather panels at the chain ends; genuine panels are slim with sharp points"],
      full_front: ["fakes show a wide gap between Y and S and a blunt L; genuine shows a tiny gap and a sharp L end"],
      interior_label: ["fakes show a tall, narrow, widely spaced and deep MADE IN ITALY; genuine is short, broad and shallow", ...YSL_CODE],
    },
  },
  "fendi-first": { sources: [S.legitAppFendi], signs: { interior_label: FENDI_TAG, hardware: ["fakes show merged letters in the engraving; genuine shows sharp, separated letters with finished recesses (brand-level guide)"] } },
  "fendi-peekaboo": { sources: [S.legitAppFendi], signs: { interior_label: FENDI_TAG, hardware: ["fakes show merged letters in the engraving; genuine shows sharp, separated letters with finished recesses (brand-level guide)"] } },
  "bottega-jodie": {
    sources: [S.legitAppJodie],
    signs: {
      interior_label: [
        "fakes show uneven spacing and rough edges in the stamp; genuine is even and clean",
        "fakes show a shiny synthetic white tag with straight finished edges; genuine shows visible woven threads with slightly irregular edges",
        "fakes show thick, sharp production-code ink sitting on top; genuine ink is absorbed and slightly feathered",
      ],
    },
  },
  "bottega-padded-cassette": {
    sources: [S.ldCassette],
    signs: {
      buckle: ["fakes show shiny, unsanded metal and narrower or differently shaped engraved letters; genuine shows matte, sanded metal with clean engraving"],
      interior_stamp: ["fakes show both stamp lines in one weight; genuine shows BOTTEGA VENETA over a thinner MADE IN ITALY"],
      weave: ["strip puffiness differs between guides, so compare it only against a verified bag of the same size"],
    },
  },
  "balenciaga-city": {
    sources: [S.legitAppBalenciagaBag],
    signs: {
      interior_label: ["fakes stitch the interior tag all in leather-matching thread; genuine shows black thread along its top edge"],
      hardware: ["fakes show a rounded end on the zipper's leather trim and a flat slider back; genuine shows a slightly pointed trim and a pointed slider contour"],
    },
  },
  "miu-miu-wander": {
    sources: [S.fpMiuMiu],
    signs: {
      front_logo: ["fakes show rough edges or chipped plating on the logo; genuine shows a clean lowercase sans-serif 'miu miu'", "fakes show warped reflections on hollow, light hardware; genuine shows crisp reflections"],
      patch: ["fakes show uneven quilting; genuine quilting is even"],
      factory_tag: ["lining origin other than Made in Italy or Made in Turkey/Türkiye (objective)", "a failed NFC read does not prove a fake"],
    },
  },
  "gucci-horsebit-1955": { sources: [S.legitAppGucci, S.legitAppOutlet], signs: { interior_label: GUCCI_TAG } },
  "gucci-dionysus": { sources: [S.legitAppGucci, S.legitAppOutlet], signs: { interior_label: GUCCI_TAG } },
  "gucci-jackie-1961": { sources: [S.legitAppGucci, S.legitAppOutlet], signs: { interior_label: GUCCI_TAG } },
  "gucci-gg-supreme-belt": {
    sources: [S.ldGucciBelt],
    signs: { strap_stamp: ["fakes show a size pair that does not follow waist and length in centimetres; genuine lists the two sizes in the stamp layout of the same era"] },
  },
  "ferragamo-gancini-belt": {
    sources: [S.ldFerragamo],
    signs: {
      buckle_back: ["fakes show a blank one-piece buckle back or a supplier code cast into the metal; genuine shows 'Made in Italy' on the centre bar"],
      strap_stamp: [
        "size written as a length in millimetres such as 1150mm (objective)",
        "fakes misspell or crowd the script; genuine reads Salvatore Ferragamo in script over MADE IN ITALY and a style code",
      ],
    },
  },
  "lv-initiales-belt": {
    sources: [S.beltleyLv],
    signs: {
      strap_stamp: ["misspelled LOUIS VUITTON or PARIS in the stamp (objective)", "fakes show uneven, thick lettering; genuine shows crisp, evenly spaced serif letters"],
      stitching: ["fakes show straight stitches, off-hue thread or stitches crowding the edge; genuine shows angled saddle stitches with a clean margin"],
      full_belt: ["fakes show monogram motifs clipped at the edges or uneven spacing; genuine pattern is symmetrical and continuous"],
    },
  },
  "lv-onthego": { sources: [S.fpOnTheGo, S.fpLvStamps], signs: { interior_label: ["fakes show overly tall O and U letters in the foil stamp; genuine letters match the reference proportions", ...LV_STAMP], hardware: ["fakes show cool-toned gold hardware; genuine is warmer gold"] } },
  "lv-coussin": { sources: [S.fpLvStamps], signs: { interior_label: LV_STAMP } },
  "lv-multi-pochette": { sources: [S.fpLvStamps], signs: { lv_tag: LV_STAMP } },
  "chanel-boy": { sources: [S.fpChanel], signs: { interior_label: [CHANEL_STAMP[0]], hardware: [CHANEL_STAMP[1]] } },
  "chanel-woc": { sources: [S.fpChanel], signs: { interior_label: [CHANEL_STAMP[0]], hardware: [CHANEL_STAMP[1]] } },
  "chanel-19": { sources: [S.fpChanel], signs: { interior_label: [CHANEL_STAMP[0]] } },
  "chanel-deauville": { sources: [S.fpChanel], signs: { interior_label: [CHANEL_STAMP[0]] } },
  "prada-galleria": { sources: [S.fpBrands], signs: { logo_plate: [PRADA_PLATE[0]], interior_label: [PRADA_PLATE[1]] } },
  "prada-cleo": { sources: [S.fpBrands], signs: { logo_plate: [PRADA_PLATE[0]], interior_label: [PRADA_PLATE[1]] } },
  "prada-cahier": { sources: [S.fpBrands], signs: { interior_label: PRADA_PLATE } },
  "dior-book-tote": {
    sources: [S.fpBook],
    signs: {
      interior_label: [
        "fakes show bold, blocky lettering with off spacing; genuine reads CHRISTIAN DIOR over PARIS in even letters",
        "Made in Italy and Made in Spain are both genuine origins, so the country line alone is not a fake sign",
        "a production code dated before the 2018 launch (objective)",
      ],
    },
  },
  "dior-saddle": {
    sources: [S.ldSaddle, S.vintageBarSaddle],
    signs: {
      full_front: ["fakes show a flat or symmetrical flap; genuine shows the asymmetric saddle curve"],
      d_hardware: ["fakes show thin, flat-looking gold or mixed metal tones; genuine hardware is one tone with a rich finish"],
      interior_label: ["fakes show a shallow or uneven CHRISTIAN DIOR / PARIS stamp; genuine is sharp with even depth"],
    },
  },
  "celine-belt-bag": {
    sources: [S.exCeline],
    signs: { date_code: ["fakes show a shallow heat stamp with tall, thin letters; genuine is pressed deeper with even letters", "accent on the first E of CÉLINE on a bag dated after September 2018 (objective)"] },
  },
  "loewe-puzzle": {
    sources: [S.trrLoewe],
    signs: {
      full_front: ["fakes show thin separating lines between panels; genuine shows bold, thick lines with parallel stitching"],
      anagram: ["fakes show a thick anagram or Ls whose bottoms don't face each other; genuine shows thin mirrored Ls"],
      hardware: ["fakes show a wide zip pull; genuine pull is narrow with pointed sides"],
      interior_label: ["missing 'Made in Spain' under the logo or on the serial tag (objective)", "fakes show an Arial-like label font or rounded tag corners; genuine shows a serif font and sharp corners"],
    },
  },
  "golden-goose-super-star": {
    sources: [S.ldGoldenGoose],
    signs: { insole: ["fakes show a generic insole or a circled size; genuine insole names the exact model"], side_profile: ["misspelled GOLDEN GOOSE on the heel tab (objective)"] },
  },
  "balenciaga-track": {
    sources: [S.ldBalenciagaSneakers],
    signs: { size_tag: ["size rows that don't convert to each other (EU vs US vs UK) (objective)", "MADE IN CHINA is genuine on the Track, so origin alone is not a fake sign"] },
  },
  "balenciaga-speed": {
    sources: [S.trrBalenciaga, S.ldBalenciagaSneakers],
    signs: {
      side_profile: ["fakes show one knit weight with no diagonal seam at the back; genuine shows a heavier back knit and a diagonal seam"],
      outsole: ["fakes show plain tread without distinct panels; genuine shows circular tread and separate outsole panels"],
      sticker: ["fakes show inconsistent letter shapes in the logo; genuine shows a matching font with flat-topped As"],
    },
  },
  "dior-b23": {
    sources: [S.ldDior],
    signs: { insole: ["mixed-case 'Dior' printed on the insole (objective)"], size_tag: ["fakes show a tongue code that doesn't follow two letters, MMYY and the size; genuine follows that pattern"] },
  },
  "mcqueen-oversized": {
    sources: [S.ldMcQueen],
    signs: { heel: ["fakes show a heel code that isn't a six-digit style plus EU size and width letter; genuine follows that pattern"] },
  },
  "gucci-rhyton": {
    sources: [S.exRhyton],
    signs: { insole: ["fakes show thin GUCCI and made in italy text with loose spacing; genuine text is thicker"], side_profile: ["fakes show an upturned, curved toe; genuine toe is flatter"] },
  },
  "canada-goose-parka": {
    sources: [S.vereevCG],
    signs: {
      arctic_disc: ["misspelled CANADA or ARCTIC on the disc (objective)"],
      hologram_label: ["no hologram label on a jacket sold as made in 2011 or later; a hologram's presence still proves little"],
      wash_tag: ["fakes show a style number belonging to another model; genuine number matches the model sold", "fakes show Made in China or Vietnam on a core down parka; genuine shows Made in Canada"],
    },
  },
  "moncler-maya-70": {
    sources: [S.ldMoncler],
    signs: { hologram: ["fakes show an authenticity label from the wrong era for the claimed year; genuine matches it (Certilogo 2008–2012, hologram QR 2013–2015, NFC tag from 2016)"] },
  },
  "burberry-trench": {
    sources: [S.ldBurberry],
    signs: { check_lining: ["fakes show a printed check lining; genuine check is woven"], wash_tag: ["fakes show a wrong or missing importer address; genuine lists Burberry Ltd, Horseferry House, London"] },
  },
  "fear-of-god-essentials-hoodie": {
    sources: [S.vlnEssentials],
    signs: {
      front_logo: ["fakes show thick, glossy or peeling letters; genuine shows slightly raised rubber letters with even spacing (shoot without flash)"],
      hood_badge: ["fakes show blurry edges or crowded letters on the rubber patch; genuine shows sharp ESSENTIALS lettering (most, not all, releases have it)"],
      full_garment: ["fakes show a flat single-layer hood; genuine hood is double-layer and holds its shape"],
      wash_tag: ["Made in China or Vietnam is common on genuine pieces, so origin alone is not a fake sign"],
    },
  },
  "chrome-hearts-hoodie": {
    sources: [S.ldChromeHearts],
    signs: {
      neck_tag: ["fakes lose the fine floral lines inside the cross in the neck print; genuine print keeps them"],
      barcode_tag: ["fakes print the CH logo thin and light; genuine logo prints darker than the barcode numbers"],
      wash_tag: ["fakes set one fibre line heavier than its neighbours; genuine care text is even across its language blocks"],
    },
  },
  "off-white-hoodie": {
    sources: [S.ldOffWhite],
    signs: {
      neck_tag: ["fakes show flat, matte lettering or spacing errors such as 'whiteas'; genuine lettering is raised with a slight gloss", "black stitching on an early white-thread main label (objective)"],
      full_garment: ["fakes show curved lines or stretched arrowheads in the arrow logo; genuine arrows are straight with even triangles"],
    },
  },
  "balenciaga-hoodie": {
    sources: [S.vlnBalenciagaHoodie],
    signs: {
      neck_tag: ["fakes show UNISEX oversized next to BALENCIAGA or off-centre text; genuine lettering is evenly spaced and centred"],
      wash_tag: ["fakes show heavy, bold lettering, especially in the bottom product code; genuine lettering is thin and crisp", "misspelled words on the wash tag (objective)"],
    },
  },
  "nike-dunk-low": {
    sources: [S.dypeDunk],
    signs: {
      toe: ["fakes show a toe box resting flat or a tall, bulky toe; genuine toe lifts slightly from the ground"],
      size_tag: ["size-tag font weight differs between guides, so judge it only against the same colourway; a backwards-sewn tag can be genuine on recent pairs"],
    },
  },
  "louboutin-sneakers": {
    sources: [S.fashionVaultLouboutin],
    signs: {
      insole: ["fakes show an off-centre or smudged gold logo or a lifting insole edge; genuine shows crisp Christian Louboutin over Paris, sealed at the edges"],
      outsole: ["fakes show printed (not embossed) sole markings or a matte red; genuine markings are embossed with glossy red"],
    },
  },
  "palm-angels-tee": {
    sources: [S.ldPalmAngels],
    signs: {
      wash_tag: ["genuine pieces from 2020 carry a CertiLogo label; a code that also appears on a different item needs a closer look", "fakes show touching or cramped characters on the wash tag; genuine print is crisp"],
      back_logo: ["matching labels prove little because fakes copy the full label set"],
    },
  },
};

/** Append the second-source signs and links to the built profiles, in place. */
export function applySecondSources(profiles: ProductProfile[]): ProductProfile[] {
  const ids = new Set(profiles.map((p) => p.id));
  for (const [id, extra] of Object.entries(SECOND_SOURCES)) {
    if (!ids.has(id)) throw new Error(`second-sources: unknown profile ${id}`);
  }
  for (const p of profiles) {
    const extra = SECOND_SOURCES[p.id];
    if (!extra) continue;
    // Built profiles can share arrays (shared steps, shared source lists), so copy rather than push.
    const known = new Set(p.sources.map((s) => s.url));
    p.sources = [...p.sources, ...extra.sources.filter((s) => !known.has(s.url))];
    for (const [stepId, signs] of Object.entries(extra.signs)) {
      const step = p.steps.find((s) => s.id === stepId);
      if (!step) throw new Error(`second-sources: ${p.id} has no step ${stepId}`);
      step.comparisonFocus = [...step.comparisonFocus, ...signs.filter((s) => !step.comparisonFocus.includes(s))];
    }
  }
  return profiles;
}
