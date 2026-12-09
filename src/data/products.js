import kalesImage from "../assets/kales-field.jpg";
import sukumaWikiImage from "../assets/sukuma-wiki-leaf.jpg";
import managuImage from "../assets/managu-leaves.jpg";
import pumpkinLeavesImage from "../assets/pumpkin-leaves.jpg";
import dhaniaImage from "../assets/dhania-bunch.jpg";

const ccBySa = {
  name: "CC BY-SA 4.0",
  url: "https://creativecommons.org/licenses/by-sa/4.0/",
};
const ccBy = {
  name: "CC BY 4.0",
  url: "https://creativecommons.org/licenses/by/4.0/",
};

// Core price list as given by the farm.
// unit: "bird" for whole chicken, "kg" for items sold by the kilo.

export const products = [
  {
    id: "whole",
    name: "Whole Chicken",
    desc: "Dressed and ready to cook, farm-raised in Kitengela.",
    weightNote: "Broilers typically weigh 1.3–1.6 kg; some are heavier.",
    price: 550,
    unit: "bird",
    icon: "wholeChicken",
  },
  {
    id: "legs",
    name: "Chicken Legs",
    desc: "Thick, meaty legs — the everyday favourite.",
    price: 80,
    unit: "kg",
    icon: "leg",
  },
  {
    id: "gizzards",
    name: "Gizzards",
    desc: "Cleaned gizzards, sold fresh by the kilo.",
    price: 110,
    unit: "kg",
    icon: "gizzard",
  },
  {
    id: "heads",
    name: "Chicken Heads",
    desc: "Sold fresh by the kilo, straight off the farm.",
    price: 70,
    unit: "kg",
    icon: "head",
  },
];

// Additional cuts the farm sells — prices weren't given, so these are
// listed as "ask on WhatsApp" rather than guessed. Edit in prices once known.
export const moreCuts = [
  "Chicken Wings",
  "Chicken Breast",
  "Drumsticks",
  "Liver",
  "Chicken Feet",
  "Whole Cockerel",
];

export const vegetables = [
  {
    name: "Kales",
    image: kalesImage,
    alt: "A kale plant growing in a field",
    artist: "Alandmanson",
    source:
      "https://commons.wikimedia.org/wiki/File:15_2004_0721_Kale_-_drought_tolerant_winter_crop.jpg",
    license: ccBy,
  },
  {
    name: "Sukuma wiki",
    image: sukumaWikiImage,
    alt: "A fresh collard leaf, known as sukuma wiki in Kiswahili",
    artist: "Kaweesaesther",
    source: "https://commons.wikimedia.org/wiki/File:A_collard_leaf.jpg",
    license: ccBySa,
  },
  {
    name: "Managu",
    image: managuImage,
    alt: "African nightshade leaves and berries",
    artist: "Krzysztof Ziarnek, Kenraiz",
    source: "https://commons.wikimedia.org/wiki/File:Solanum_scabrum_kz04.jpg",
    license: ccBySa,
  },
  {
    name: "Pumpkin leaves",
    image: pumpkinLeavesImage,
    alt: "Fresh pumpkin leaves with other harvested vegetables",
    artist: "GiftedLydia",
    source: "https://commons.wikimedia.org/wiki/File:Fresh_Pumpkin_Leaves.jpg",
    license: ccBySa,
  },
  {
    name: "Dhania",
    image: dhaniaImage,
    alt: "A fresh bunch of coriander leaves",
    artist: "Rupeshm364",
    source: "https://commons.wikimedia.org/wiki/File:Coriander_Leaves.jpg",
    license: ccBySa,
  },
];
