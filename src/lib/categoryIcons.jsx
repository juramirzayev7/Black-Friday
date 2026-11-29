// The category icon key lives in the DB, so the sidebar renders whatever the
// catalogue says without hardcoding the list in the component.
import {
  FaCamera,
  FaClock,
  FaCouch,
  FaDesktop,
  FaGamepad,
  FaGem,
  FaGift,
  FaHeadphones,
  FaLaptop,
  FaMobileAlt,
  FaRegClock,
  FaShoppingBag,
  FaSprayCan,
  FaTshirt,
} from "react-icons/fa";

const ICONS = {
  mobile: FaMobileAlt,
  laptop: FaLaptop,
  desktop: FaDesktop,
  headphones: FaHeadphones,
  camera: FaCamera,
  gaming: FaGamepad,
  tv: FaRegClock,
  fashion: FaTshirt,
  jewelry: FaGem,
  appliances: FaClock,
  cosmetics: FaSprayCan,
  furniture: FaCouch,
  watches: FaClock,
  decor: FaCouch,
  accessories: FaShoppingBag,
};

export function categoryIcon(key) {
  return ICONS[key] ?? FaGift;
}
