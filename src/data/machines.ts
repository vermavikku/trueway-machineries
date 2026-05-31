import fiber from "@/assets/machine-fiber.jpg";
import tube from "@/assets/machine-tube.jpg";
import sheet from "@/assets/machine-sheet.jpg";
import marking from "@/assets/machine-marking.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

export type Machine = {
  slug: string;
  name: string;
  tagline: string;
  short: string;
  image: string;
  gallery: string[];
  videoUrl: string;
  specs: { label: string; value: string }[];
  features: string[];
  benefits: string[];
  industries: string[];
};

export const machines: Machine[] = [
  {
    slug: "fiber-laser-cutting",
    name: "Fiber Laser Cutting Machine",
    tagline: "High-speed precision for metal sheets",
    short:
      "Industrial-grade fiber laser for cutting MS, SS, aluminum, brass and copper with razor accuracy.",
    image: fiber,
    gallery: [fiber, gallery1, gallery2],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: [
      { label: "Laser Power", value: "1.5 KW - 30 KW" },
      { label: "Working Area", value: "1500 x 3000 mm" },
      { label: "Cutting Speed", value: "Up to 120 m/min" },
      { label: "Accuracy", value: "+/-0.03 mm" },
      { label: "Drive System", value: "Yaskawa Servo" },
      { label: "Control", value: "Cypcut / Friendess" },
    ],
    features: [
      "Raycus / IPG fiber source",
      "Aviation-grade cast aluminum beam",
      "Auto focusing cutting head",
      "Anti-collision protection",
      "Dust extraction system",
    ],
    benefits: [
      "Lower power consumption vs CO2",
      "Zero consumable cost",
      "Minimal maintenance",
      "Faster ROI",
    ],
    industries: ["Automotive", "Metal Fabrication", "Aerospace", "Electrical"],
  },
  {
    slug: "tube-laser-cutting",
    name: "Tube & Pipe Laser Cutter",
    tagline: "Round, square & special section profiles",
    short:
      "Rotary chuck system designed for cutting tubes and structural profiles with bevel and chamfer support.",
    image: tube,
    gallery: [tube, gallery2, gallery3],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: [
      { label: "Laser Power", value: "1.5 KW - 6 KW" },
      { label: "Tube Diameter", value: "20 - 220 mm" },
      { label: "Tube Length", value: "Up to 6500 mm" },
      { label: "Wall Thickness", value: "Up to 12 mm" },
      { label: "Loading", value: "Auto / Semi-Auto" },
    ],
    features: [
      "4-chuck synchronized clamping",
      "Anti-shake support",
      "Automatic loading & unloading",
      "Smart nesting software",
    ],
    benefits: [
      "Eliminates secondary operations",
      "Reduces material waste",
      "Faster batch production",
    ],
    industries: ["Furniture", "Automotive", "Fitness Equipment", "Construction"],
  },
  {
    slug: "heavy-duty-sheet-laser",
    name: "Heavy Duty Sheet Laser",
    tagline: "Enclosed cabin, plate cutting at scale",
    short:
      "Fully enclosed high-power laser system engineered for thick plate cutting up to 60mm with exchange table.",
    image: sheet,
    gallery: [sheet, gallery3, gallery4],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: [
      { label: "Laser Power", value: "12 KW - 40 KW" },
      { label: "Working Area", value: "2000 x 6000 mm" },
      { label: "Max Thickness", value: "60 mm (MS)" },
      { label: "Exchange Table", value: "Yes" },
      { label: "Enclosure", value: "Full safety cabin" },
    ],
    features: [
      "Class-1 laser safety enclosure",
      "Pallet changer (<25 sec)",
      "Bevel cutting head ready",
      "Industry 4.0 connectivity",
    ],
    benefits: ["Round-the-clock production", "Operator safety compliance", "High throughput"],
    industries: ["Shipbuilding", "Heavy Equipment", "Rail", "Defence"],
  },
  {
    slug: "laser-marking-machine",
    name: "Fiber Laser Marking Machine",
    tagline: "Permanent traceability marking",
    short:
      "Compact 20W-100W fiber marking system for serialization, QR codes, logos and deep engraving.",
    image: marking,
    gallery: [marking, gallery1, gallery4],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    specs: [
      { label: "Laser Power", value: "20W / 30W / 50W / 100W" },
      { label: "Marking Area", value: "110 x 110 / 200 x 200 mm" },
      { label: "Marking Speed", value: "Up to 7000 mm/s" },
      { label: "Resolution", value: "0.01 mm" },
    ],
    features: [
      "EZCAD software included",
      "Rotary attachment optional",
      "Lifetime laser source",
      "Plug & play",
    ],
    benefits: [
      "Permanent, tamper-proof marks",
      "No consumables",
      "Suitable for all metals & some plastics",
    ],
    industries: ["Electrical", "Automotive", "Medical", "Tools & Dies"],
  },
];

export const getMachine = (slug: string) => machines.find((m) => m.slug === slug);
