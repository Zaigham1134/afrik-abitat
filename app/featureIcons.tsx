import {
  FaBath,
  FaBed,
  FaCar,
  FaSwimmingPool,
  FaTree,
} from "react-icons/fa";
import { IoIosResize } from "react-icons/io";
import { MdOutlineVilla } from "react-icons/md";

export function getFeatureIcon(name: string) {
  switch (name) {
    case "bed":
      return <FaBed />;
    case "bath":
      return <FaBath />;
    case "pool":
      return <FaSwimmingPool />;
    case "garage":
      return <FaCar />;
    case "garden":
    case "view":
      return <FaTree />;
    case "access":
      return <IoIosResize />;
    case "open":
      return <MdOutlineVilla />;
    default:
      return <FaTree />;
  }
}
