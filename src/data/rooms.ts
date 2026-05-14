import villaSunset from "@/assets/villa-sunset.jpg";
import villaInterior from "@/assets/villa-interior.jpg";
import heroAerial from "@/assets/hero-aerial.jpg";
import riverSunset from "@/assets/river-sunset.jpg";
import dining from "@/assets/dining.jpg";
import boatTour from "@/assets/boat-tour.jpg";
import villaTreehouse from "@/assets/villa-treehouse.jpg";
import villaOverwater from "@/assets/villa-overwater.jpg";
import villaGardenPool from "@/assets/villa-garden-pool.jpg";
import panoMangrove from "@/assets/pano-mangrove-canopy.jpg";
import panoRiver from "@/assets/pano-river-sunset.jpg";
import panoJetty from "@/assets/pano-jetty-resort.jpg";

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // BDT per night
  sleeps: number;
  size: string;
  hero: string;
  gallery: string[];
  videoPoster: string;
  videoSrc: string;
  panorama: string; // equirectangular URL
  amenities: string[];
};

export const rooms: Room[] = [
  {
    slug: "riverside-wooden-cottage",
    name: "Riverside Wooden Cottage",
    tagline: "Wake to the river, sleep to the tide.",
    description:
      "A handcrafted timber cottage perched on the riverbank with a private deck and uninterrupted mangrove views. Built entirely from local Sundari wood.",
    price: 12500,
    sleeps: 2,
    size: "42 m²",
    hero: villaSunset,
    gallery: [villaSunset, riverSunset, heroAerial, dining],
    videoPoster: villaSunset,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-a-cabin-in-the-woods-3447/1080p.mp4",
    panorama: panoJetty,
    amenities: [
      "Private river-view deck",
      "King bed, organic linens",
      "Outdoor rain shower",
      "Locally crafted teak bath",
      "Air conditioning",
      "Complimentary breakfast",
    ],
  },
  {
    slug: "honeymoon-mangrove-villa",
    name: "Honeymoon Mangrove Villa",
    tagline: "An intimate sanctuary above the canopy.",
    description:
      "Our most romantic stay — a stilted villa wrapped in mangrove canopy with a plunge pool, couple's spa nook and a sunset balcony built for two.",
    price: 18900,
    sleeps: 2,
    size: "58 m²",
    hero: villaInterior,
    gallery: [villaInterior, villaSunset, dining, riverSunset],
    videoPoster: villaInterior,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-a-tropical-resort-pool-3712/1080p.mp4",
    panorama: panoMangrove,
    amenities: [
      "Private plunge pool",
      "Couple spa pavilion",
      "Sunset balcony",
      "Curated turn-down ritual",
      "In-villa dining",
      "Complimentary boat ride",
    ],
  },
  {
    slug: "family-forest-suite",
    name: "Family Forest Suite",
    tagline: "Two bedrooms inside the living forest.",
    description:
      "A spacious two-bedroom suite tucked into the forest line, with a wraparound deck, lounge and a children's reading nook overlooking the trees.",
    price: 22400,
    sleeps: 4,
    size: "84 m²",
    hero: heroAerial,
    gallery: [heroAerial, boatTour, villaInterior, riverSunset],
    videoPoster: heroAerial,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-aerial-view-of-a-forest-1572/1080p.mp4",
    panorama: panoRiver,
    amenities: [
      "Two bedrooms",
      "Lounge & reading nook",
      "Wraparound forest deck",
      "Family breakfast hamper",
      "Naturalist on request",
      "Children's nature kit",
    ],
  },
  {
    slug: "canopy-treehouse-villa",
    name: "Canopy Treehouse Villa",
    tagline: "Sleep among the Sundari treetops.",
    description:
      "A glass-walled treehouse elevated on stilts deep inside the mangrove canopy. Floor-to-ceiling glass on every side, a hanging deck and a starlit reading loft.",
    price: 26500,
    sleeps: 2,
    size: "62 m²",
    hero: villaTreehouse,
    gallery: [villaTreehouse, villaInterior, heroAerial, boatTour],
    videoPoster: villaTreehouse,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-aerial-view-of-a-forest-1572/1080p.mp4",
    panorama: panoMangrove,
    amenities: [
      "360° canopy glass walls",
      "Star-gazing reading loft",
      "Hanging forest deck",
      "Soaking tub by the trees",
      "Naturalist breakfast",
      "Dawn birdwatching call",
    ],
  },
  {
    slug: "overwater-river-villa",
    name: "Overwater River Villa",
    tagline: "A floating thatched cottage on quiet water.",
    description:
      "A thatched-roof wooden villa built directly above the river, with a private sundeck, glass floor panel and a swim ladder straight into the calm tidal channel.",
    price: 31200,
    sleeps: 2,
    size: "70 m²",
    hero: villaOverwater,
    gallery: [villaOverwater, riverSunset, villaSunset, boatTour],
    videoPoster: villaOverwater,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-a-tropical-resort-pool-3712/1080p.mp4",
    panorama: panoRiver,
    amenities: [
      "Private sundeck over water",
      "Glass floor panel",
      "River swim ladder",
      "Outdoor day-bed",
      "Sunset cruise included",
      "Spa hamper",
    ],
  },
  {
    slug: "garden-pool-villa",
    name: "Garden Pool Villa",
    tagline: "A walled tropical garden with your own pool.",
    description:
      "A teak-and-thatch villa wrapped around a private 8-metre plunge pool, hidden inside a walled tropical garden — perfect for slow days and long swims.",
    price: 34800,
    sleeps: 3,
    size: "96 m²",
    hero: villaGardenPool,
    gallery: [villaGardenPool, villaInterior, dining, villaSunset],
    videoPoster: villaGardenPool,
    videoSrc:
      "https://cdn.coverr.co/videos/coverr-a-tropical-resort-pool-3712/1080p.mp4",
    panorama: panoJetty,
    amenities: [
      "8 m private plunge pool",
      "Walled tropical garden",
      "Open-air teak shower",
      "Daybed pavilion",
      "In-villa chef on request",
      "Daily wellness ritual",
    ],
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
