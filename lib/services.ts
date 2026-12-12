export type Service = {
  name: string;
  /** Display price, e.g. "$29" */
  price: string;
  /** Numeric price in USD, used for structured data */
  amount: number;
  /** Display length, e.g. "30 min" */
  minutes: string;
  tag: string;
  description: string;
  details: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Kids Footzone",
    price: "$19",
    amount: 19,
    minutes: "20 min",
    tag: "For little ones",
    description:
      "A gentle, shorter session designed for little ones, with the same caring touch as the basic session, paced and sized just right for kids.",
    details: ["One-on-one session", "Full foot coverage", "20 minute session"],
  },
  {
    name: "Basic Footzone",
    price: "$29",
    amount: 29,
    minutes: "30 min",
    tag: "Ideal for first-timers",
    description:
      "A focused session covering the primary signal points of the foot. A gentle introduction, ideal for first-timers or those seeking a lighter touch.",
    details: ["One-on-one session", "Full foot coverage", "30 minute session"],
  },
  {
    name: "Extended Footzone",
    price: "$49",
    amount: 49,
    minutes: "60 min",
    tag: "Full-body restoration",
    description:
      "A complete session working through the full anatomical map of the foot. Deeper, slower, and more thorough for a full-body restoration.",
    details: [
      "One-on-one session",
      "Full body energy mapping",
      "60 minute session",
    ],
    featured: true,
  },
];
