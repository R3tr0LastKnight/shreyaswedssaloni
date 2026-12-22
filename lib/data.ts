export type FunctionItem = {
  name: string;
  day: string;
  date: string;
  time: string;
  place: string;
  dress: string;
  swatch?: string;
  scene:
    | "mehendi"
    | "haldi"
    | "mayan"
    | "sehra"
    | "sangeet"
    | "carnival"
    | "wedding";
  image: string;
  art: [string, string];
};

export const weddingDate = new Date("2027-01-18T19:00:00+05:30").getTime();
export const weddingISODate = "20270118T133000Z";
export const weddingISOEnd = "20270119T023000Z";
export const address =
  "Mangli Lake Farm, Beside Mangli Lake Near Champa, Umred Road, Nagpur, Maharashtra 441204";
export const mapLink = "https://maps.app.goo.gl/MooispKyWPyD3Egx9";

export const groom = {
  name: "Shreyas Shahu",
  parents: "Sanjay Shahu & Vasundhara Shahu",
};
export const bride = {
  name: "Saloni Jais",
  parents: "Sanjay Jais & Sushma Jais",
};

export const functions: FunctionItem[] = [
  {
    name: "Mehendi",
    day: "Thursday",
    date: "14 January 2027",
    time: "Evening",
    place: "Home, Juni Shukrawari",
    dress: "Traditional",
    scene: "mehendi",
    image: "/events/mahendi.jpg",
    art: ["#5b3324", "#8f5a38"],
  },
  {
    name: "Haldi",
    day: "Friday",
    date: "15 January 2027",
    time: "Evening",
    place: "Home, Juni Shukrawari",
    dress: "Yellow Traditionals",
    swatch: "#e6b93f",
    scene: "haldi",
    image: "/events/haldi.jpg",
    art: ["#b07a1c", "#e2b04a"],
  },
  {
    name: "Mayan",
    day: "Saturday",
    date: "16 January 2027",
    time: "Afternoon",
    place: "Home, Juni Shukrawari",
    dress: "Casual formal or traditional",
    scene: "mayan",
    image: "/events/mayan.jpg",
    art: ["#6e1f2f", "#9c4351"],
  },
  {
    name: "Sehra Bandhan",
    day: "Saturday",
    date: "16 January 2027",
    time: "Evening",
    place: "Home, Juni Shukrawari",
    dress: "Traditional",
    scene: "sehra",
    image: "/events/sehraBandhan.webp",
    art: ["#43101d", "#78293a"],
  },
  {
    name: "Sangeet",
    day: "Sunday",
    date: "17 January 2027",
    time: "Evening",
    place: "Mangli Lake Farm",
    dress: "Western",
    scene: "sangeet",
    image: "/events/sangeet.avif",
    art: ["#2d2338", "#63405a"],
  },
  {
    name: "Carnival",
    day: "Monday",
    date: "18 January 2027",
    time: "Afternoon",
    place: "Mangli Lake Farm",
    dress: "Indo-western",
    scene: "carnival",
    image: "/events/carnival.webp",
    art: ["#8d3e50", "#d98a6b"],
  },
  {
    name: "Wedding",
    day: "Monday",
    date: "18 January 2027",
    time: "Night",
    place: "Mangli Lake Farm",
    dress: "Traditional or Western",
    scene: "wedding",
    image: "/events/wedding.jpg",
    art: ["#39101e", "#6e1f2f"],
  },
];

export const photoFilenames = [
  "z (1).jpeg",
  "z (2).jpeg",
  "z (3).jpeg",
  "z (4).jpeg",
  "z (5).jpeg",
  "z (7).jpeg",
  "z (8).jpeg",
  "z (9).jpeg",
  "z (10).jpeg",
  "z (11).jpeg",
  "575A1412.JPG",
  "575A1692.JPG",
  "DSC01855.JPG",
  "DSC01917.JPG",
  "DSC01962.JPG",
  "DSC01991.JPG",
  "DSC02006.JPG",
  "DSC02009.JPG",
  "DSC02064.JPG",
  "DSC02379.JPG",
  "DSC02393.JPG",
  "DSC02395.JPG",
  "DSC02410.JPG",
  "DSC02455.JPG",
  "DSC02460.JPG",
  "DSC02483.JPG",
  "DSC02507.JPG",
  "DSC02554.JPG",
  "DSC02601.JPG",
  "DSC02607.JPG",
  "DSC02648.JPG",
  "DSC02668.JPG",
  "DSC02672.JPG",
  "DSC02685.JPG",
  "DSC02696.JPG",
  "DSC02715.JPG",
  "DSC02734.JPG",
  "DSC02753.JPG",
  "DSC02760.JPG",
  "DSC02771.JPG",
];

/**
 * Converts original filenames into their ImageKit filenames.
 *
 * Examples:
 * z (1).jpeg       -> z-1.webp
 * DSC02507.JPG     -> DSC02507.webp
 * DSC02483 (1).JPG -> DSC02483-1.webp
 */
export const photoName = (filename: string) =>
  `${filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[()]/g, "")
    .trim()
    .replace(/\s+/g, "-")}.webp`;

/**
 * Returns the ImageKit CDN path for a story photograph.
 */
export const photoSrc = (filename: string) =>
  `wedding-photos/story/${encodeURIComponent(photoName(filename))}`;

export const heroPhoto = photoSrc("z (10).jpeg");

/** Artful stand-ins shown until the couple's own photos are added to /public/story. */
// export const placeholderSrc = (index: number) =>
//   `/story/placeholder-${(index % 8) + 1}.svg`;

export const captions = [
  "A little moment, a forever kind of feeling.",
  "Do dil, ek khoobsurat kahaani.",
  "The beginning of all our favourite days.",
  "Saath ho, toh har raasta ghar hai.",
  "Somewhere between then and always.",
  "Ek muskaan, aur dil ne haan keh diya.",
  "Our favourite place is right beside each other.",
  "Aaj se, har kal tumhare naam.",
];
