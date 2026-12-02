import trailerImg from "@/assets/portfolio-trailer.jpg";
import trailerEditImg from "@/assets/portfolio-trailer-edit.jpg";
import socialFeatureImg from "@/assets/portfolio-social-feature.jpg";
import instagramPostsImg from "@/assets/portfolio-instagram-posts.jpg";
import socialDesignsImg from "@/assets/portfolio-social-designs.jpg";
import websiteImg from "@/assets/portfolio-website.jpg";
import goodreadsImg from "@/assets/portfolio-goodreads.jpg";
import superpowerMockup from "@/assets/mockup-superpower-hardcover.webp";
import lastSecretMockups from "@/assets/mockup-last-secret-collection.webp";
import coverCollectionMockups from "@/assets/mockup-cover-collection.webp";
import loveMockup from "@/assets/mockup-love-in-every-chapter.webp";
import dragonMockup from "@/assets/mockup-dragons-legacy.webp";
import m1Img from "@/assets/concepts/concept-m1.webp";
import m2Img from "@/assets/concepts/concept-m2.webp";
import m3Img from "@/assets/concepts/concept-m3.webp";
import m4Img from "@/assets/concepts/concept-m4.webp";
import s1Img from "@/assets/concepts/concept-s1.webp";
import s2Img from "@/assets/concepts/concept-s2.webp";
import s3Img from "@/assets/concepts/concept-s3.webp";
import s4Img from "@/assets/concepts/concept-s4.webp";
import w1Img from "@/assets/concepts/concept-w1.webp";
import w2Img from "@/assets/concepts/concept-w2.webp";
import w3Img from "@/assets/concepts/concept-w3.webp";
import w4Img from "@/assets/concepts/concept-w4.webp";
import g1Img from "@/assets/concepts/concept-g1.webp";
import g2Img from "@/assets/concepts/concept-g2.webp";
import g3Img from "@/assets/concepts/concept-g3.webp";
import g4Img from "@/assets/concepts/concept-g4.webp";
import c1Img from "@/assets/concepts/concept-c1.webp";
import c2Img from "@/assets/concepts/concept-c2.webp";
import c3Img from "@/assets/concepts/concept-c3.webp";
import c4Img from "@/assets/concepts/concept-c4.webp";
import t1Img from "@/assets/concepts/concept-t1.webp";
import t2Img from "@/assets/concepts/concept-t2.webp";
import t3Img from "@/assets/concepts/concept-t3.webp";
import t4Img from "@/assets/concepts/concept-t4.webp";
import rippedApartVideo from "@/assets/trailers/trailer-ripped-apart.mp4";
import rippedApartPoster from "@/assets/trailers/trailer-ripped-apart-poster.jpg";
import throneVideo from "@/assets/trailers/trailer-throne-from-the-ashes.mp4";
import thronePoster from "@/assets/trailers/trailer-throne-from-the-ashes-poster.jpg";
import darknessVideo from "@/assets/trailers/trailer-a-beautiful-darkness.mp4";
import darknessPoster from "@/assets/trailers/trailer-a-beautiful-darkness-poster.jpg";
import kingVideo from "@/assets/trailers/trailer-king-of-ai.mp4";
import kingPoster from "@/assets/trailers/trailer-king-of-ai-poster.jpg";
import alienVideo from "@/assets/trailers/trailer-alien-planet-homemaking.mp4";
import alienPoster from "@/assets/trailers/trailer-alien-planet-homemaking-poster.jpg";

export const PORTFOLIO_CATEGORIES = [
  "Book Trailers",
  "3D Book Mockups",
  "TikTok & Instagram Features",
  "Social Media Graphics",
  "Goodreads Promotion",
  "Author Websites",
  "Book Challenge Designs",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioItem = {
  id: string;
  img: string;
  width: number;
  height: number;
  category: PortfolioCategory;
  title: string;
  caption: string;
  /** Service slug in services.ts this format relates to. */
  service: string;
  /** "sample" = LATIF's own uploaded work; "concept" = illustrative format example. */
  kind: "sample" | "concept";
};

/**
 * LATIF's own book mockup samples, used exactly as uploaded (resized only).
 * Never regenerate, crop, merge or replace these, and never call them client projects.
 */
export const MOCKUP_SAMPLES: PortfolioItem[] = [
  { id: "sample-love", img: loveMockup, width: 1199, height: 1312, category: "3D Book Mockups", title: "Love in Every Chapter", caption: "Hardcover mockup presented in a warm desk setting.", service: "book-mockup", kind: "sample" },
  { id: "sample-dragon", img: dragonMockup, width: 1199, height: 1312, category: "3D Book Mockups", title: "The Dragon's Legacy", caption: "Fantasy hardcover mockup with a natural, lived-in backdrop.", service: "book-mockup", kind: "sample" },
  { id: "sample-superpower", img: superpowerMockup, width: 1214, height: 1295, category: "3D Book Mockups", title: "Superpower: The Ability to Fly or to Become Invisible", caption: "Hardcover mockup set against a bookshelf study scene.", service: "book-mockup", kind: "sample" },
  { id: "sample-last-secret", img: lastSecretMockups, width: 1536, height: 1024, category: "3D Book Mockups", title: "The Last Secret — Mockup Collection", caption: "One cover presented across ten scenes: hardcover, stacks, e-reader, interior pages and back cover.", service: "book-mockup", kind: "sample" },
  { id: "sample-cover-collection", img: coverCollectionMockups, width: 1536, height: 1024, category: "3D Book Mockups", title: "Multi-Genre Cover Collection", caption: "Ten book mockups across romance, fantasy, thriller, self-help, cookery, children's and non-fiction.", service: "book-mockup", kind: "sample" },
];

export const MOCKUP_SAMPLES_NOTE = "Book mockup samples by LATIF.";

/** Illustrative concepts only — never present these as completed client projects. */
export const PORTFOLIO: PortfolioItem[] = [
  { id: "trailer-cinematic", img: trailerImg, width: 1024, height: 1024, category: "Book Trailers", title: "Cinematic Trailer Frame", caption: "Atmospheric storytelling that captures a book's mood and setting.", service: "book-trailer", kind: "concept" },
  { id: "trailer-edit", img: trailerEditImg, width: 1280, height: 960, category: "Book Trailers", title: "Trailer Editing Concept", caption: "Scenes sequenced to present a book's identity in 15 seconds to 2 minutes.", service: "book-trailer", kind: "concept" },
  { id: "social-feature", img: socialFeatureImg, width: 1024, height: 1024, category: "TikTok & Instagram Features", title: "Short-Form Book Feature", caption: "A feature format built for social discovery on TikTok and Instagram.", service: "tiktok-instagram-feature", kind: "concept" },
  { id: "instagram-posts", img: instagramPostsImg, width: 1280, height: 960, category: "TikTok & Instagram Features", title: "Instagram Feature Posts", caption: "Cover, quote and reading-moment posts presented as a set.", service: "tiktok-instagram-feature", kind: "concept" },
  { id: "social-designs", img: socialDesignsImg, width: 1024, height: 1024, category: "Social Media Graphics", title: "Promotional Graphics", caption: "Consistent, on-brand graphics for an author's social channels.", service: "social-media-management", kind: "concept" },
  { id: "goodreads", img: goodreadsImg, width: 1024, height: 1024, category: "Goodreads Promotion", title: "Goodreads Listopia Visuals", caption: "Graphics supporting Listopia placement and reader-list promotion.", service: "goodreads-listopia", kind: "concept" },
  { id: "author-website", img: websiteImg, width: 1024, height: 1024, category: "Author Websites", title: "Author Website Layout", caption: "A refined online home for an author's books and identity.", service: "website-design", kind: "concept" },
];

/**
 * Additional concept samples (invented titles and authors) demonstrating each format.
 * Appended after existing items; never presented as client work.
 */
const C = (id: string, img: string, category: PortfolioCategory, title: string, caption: string, service: string, wide = false): PortfolioItem => ({
  id: `concept-${id}`, img, width: wide ? 1200 : 1024, height: wide ? 800 : 1024, category, title, caption, service, kind: "concept",
});

export const CONCEPT_SAMPLES: PortfolioItem[] = [
  C("m1", m1Img, "3D Book Mockups", "The Quiet Ledger", "Business nonfiction hardcover mockup on a walnut desk.", "book-mockup"),
  C("m2", m2Img, "3D Book Mockups", "Salt & Starlight", "Romance paperback mockup in a soft coastal setting.", "book-mockup"),
  C("m3", m3Img, "3D Book Mockups", "The Lantern Keeper of Calder Bay", "Historical fiction hardcover on an antique shelf.", "book-mockup"),
  C("m4", m4Img, "3D Book Mockups", "Whole", "Health & wellness paperback and e-reader mockup.", "book-mockup"),
  C("s1", s1Img, "Social Media Graphics", "The Ninth Witness", "Thriller new-release announcement post.", "social-media-management"),
  C("s2", s2Img, "Social Media Graphics", "Letters to My Younger Self", "Memoir quote card for Instagram.", "social-media-management"),
  C("s3", s3Img, "Social Media Graphics", "Orbit of Ash", "Science fiction \u201ccoming soon\u201d teaser.", "social-media-management"),
  C("s4", s4Img, "Social Media Graphics", "Lead with Quiet Strength", "Leadership book carousel slides.", "social-media-management"),
  C("w1", w1Img, "Author Websites", "Clara Ashdown", "Mystery author homepage concept.", "website-design"),
  C("w2", w2Img, "Author Websites", "Michael Osei", "Business author homepage on desktop and phone.", "website-design"),
  C("w3", w3Img, "Author Websites", "Rowan Vale", "Fantasy series homepage on tablet.", "website-design"),
  C("w4", w4Img, "Author Websites", "Ruth Ellison", "Inspirational author homepage concept.", "website-design"),
  C("g1", g1Img, "Goodreads Promotion", "Murder at Marigold Lane", "Cozy mystery \u201cWant to Read\u201d graphic.", "goodreads-listopia"),
  C("g2", g2Img, "Goodreads Promotion", "The Hollow at Wren's End", "Horror shelf promotion graphic.", "goodreads-listopia"),
  C("g3", g3Img, "Goodreads Promotion", "Money, Mindset & Momentum", "Finance Listopia feature graphic.", "goodreads-listopia"),
  C("g4", g4Img, "Goodreads Promotion", "Teaching Minds That Wonder", "Education reader-list graphic.", "goodreads-listopia"),
  C("c1", c1Img, "Book Challenge Designs", "30-Day Reading Challenge", "Daily reading challenge poster.", "book-challenge"),
  C("c2", c2Img, "Book Challenge Designs", "Reading Genre Bingo", "Genre bingo card for reader communities.", "book-challenge"),
  C("c3", c3Img, "Book Challenge Designs", "Summer Reading Quest", "Children's reading challenge featuring a picture book.", "book-challenge"),
  C("c4", c4Img, "Book Challenge Designs", "7-Day Purpose Challenge", "Personal development challenge design.", "book-challenge"),
  C("t1", t1Img, "Book Trailers", "Beneath Blackwater", "Horror trailer visual concept (still image).", "book-trailer", true),
  C("t2", t2Img, "Book Trailers", "The Last Signal", "Science fiction trailer visual concept (still image).", "book-trailer", true),
  C("t3", t3Img, "Book Trailers", "The Long Road Home", "Memoir trailer visual concept (still image).", "book-trailer", true),
  C("t4", t4Img, "Book Trailers", "Built from Zero", "Entrepreneurship trailer visual concept (still image).", "book-trailer", true),
];

/** Everything shown in the concept gallery: existing concepts first, new samples after. */
export const ALL_CONCEPTS: PortfolioItem[] = [...PORTFOLIO, ...CONCEPT_SAMPLES];

/** Filter options for the concept gallery — only formats that have concept items. */
export const CONCEPT_CATEGORIES = PORTFOLIO_CATEGORIES.filter((c) => ALL_CONCEPTS.some((p) => p.category === c));

export const PORTFOLIO_DISCLAIMER =
  "Illustrative concepts showing the types of work offered. These are not completed client projects.";


export type TrailerSample = {
  id: string;
  title: string;
  /** Running time as m:ss. */
  duration: string;
  src: string;
  poster: string;
  width: number;
  height: number;
};

/**
 * LATIF's own uploaded book trailers, served exactly as supplied (never re-encoded,
 * trimmed, merged or replaced). Posters are unedited frames taken from each video.
 */
export const TRAILER_SAMPLES: TrailerSample[] = [
  { id: "ripped-apart", title: "Ripped Apart: Quantum Twins", duration: "2:01", src: rippedApartVideo, poster: rippedApartPoster, width: 1024, height: 576 },
  { id: "throne-from-the-ashes", title: "Throne from the Ashes", duration: "0:45", src: throneVideo, poster: thronePoster, width: 1024, height: 576 },
  { id: "a-beautiful-darkness", title: "A Beautiful Darkness", duration: "0:37", src: darknessVideo, poster: darknessPoster, width: 1160, height: 576 },
  { id: "king-of-ai", title: "King of AI", duration: "0:31", src: kingVideo, poster: kingPoster, width: 1280, height: 568 },
  { id: "alien-planet-homemaking", title: "Alien Planet Homemaking", duration: "1:13", src: alienVideo, poster: alienPoster, width: 576, height: 1024 },
];

export const TRAILER_SHOWCASE_TITLE = "Book Trailer Showcase";
export const TRAILER_SHOWCASE_SUBTITLE = "Bringing stories to life through creative and engaging book trailers.";
