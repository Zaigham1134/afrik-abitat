import Image from "next/image";
import {
  FaBath,
  FaBed,
  FaCar,
  FaSwimmingPool,
  FaTree,
} from "react-icons/fa";
import { IoIosResize } from "react-icons/io";
import { MdOutlineVilla } from "react-icons/md";

export type Project = {
  title: string;
  brand: string;
  logo: string;
  image: string;
  location: [string, string];
  features: { icon: string; text: string }[];
};

function getFeatureIcon(name: string) {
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
      return <FaTree />;
    case "access":
      return <IoIosResize />;
    case "open":
      return <MdOutlineVilla />;
    default:
      return <FaTree />;
  }
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-[22px] bg-transparent transition-all hover:translate-y-[-5px]">
      <div className="relative aspect-[1.28/1] shrink-0 overflow-hidden rounded-t-[22px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="relative z-10 -mt-10 flex flex-1 flex-col items-start rounded-[22px] bg-white px-8 pb-8 pt-10 text-left">
        <h3 className="min-h-[3.45em] text-[23px] font-bold leading-[1.15] tracking-[-0.03em] text-[#424242] line-clamp-3">
          {project.title}
        </h3>
        <div className="mt-4 flex h-[26px] items-center">
          <Image
            src={project.logo}
            alt={project.brand}
            width={project.brand === "Sablux" ? 95 : 140}
            height={project.brand === "Sablux" ? 53 : 60}
            className={`h-full w-auto object-contain object-left ${
              project.brand === "Sablux" ? "scale-[2.0] origin-left ml-2" : ""
            }`}
          />
        </div>
        <div className="mt-7 grid w-full grid-cols-2 gap-x-5 gap-y-3">
          {project.features.map((feature) => (
            <div key={feature.text} className="flex items-center gap-2.5">
              <span className="text-[15px] text-[#39d000]">
                {getFeatureIcon(feature.icon)}
              </span>
              <span className="text-[13px] font-medium text-[#404040]">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex w-full items-end justify-between gap-4 border-t border-black/8 pt-7">
          <div className="min-h-[2.9em] text-[15px] leading-[1.45] text-[#4b4b4b]">
            <div>{project.location[0]}</div>
            <div>{project.location[1]}</div>
          </div>
          <button className="flex h-[48px] w-[166px] shrink-0 items-center justify-center rounded-[100px] bg-[#40d000] text-[13px] font-bold text-white shadow-[0_18px_36px_rgba(64,208,0,0.45)] transition hover:translate-y-[-2px] hover:shadow-[0_22px_44px_rgba(64,208,0,0.55)]">
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
