// Centrale datatypes voor Tony's RC Airplanes.

export type FulfillmentType = "own_stock" | "wholesaler" | "supplier_direct";

export type FulfillmentInfo = {
  type: FulfillmentType;
  estimatedDeliveryMinDays: number;
  estimatedDeliveryMaxDays: number;
  shipsSeparately: boolean;
  stockQuantity?: number;
  available: boolean;
};

export type Category =
  | "beginner-trainer"
  | "stunt-3d"
  | "warbirds"
  | "gliders"
  | "scale";

export type SkillLevel = "beginner" | "advanced" | "expert";
export type PowerType = "electric" | "fuel";
export type BuildType = "RTF" | "BNF" | "PNP" | "KIT";

export type TonyReview = {
  summary: string;
  strongPoint: string;
  watchOut: string;
  stability: number; // 1-10
  speed: number;
  agility: number;
  durability: number;
  overall: number; // 1-10
};

export type Product = {
  id: string;
  slug: string;
  sku: string;
  supplierSku?: string;

  name: string;
  brand: string;
  shortDescription: string;
  description: string;

  price: number;
  compareAtPrice?: number;
  currency: "EUR";
  vatIncluded: boolean;

  category: Category;
  skillLevel: SkillLevel;
  powerType: PowerType;
  buildType: BuildType;

  wingspanMm: number;
  lengthMm?: number;
  flightTimeMin?: number;
  rangeM?: number;
  flyingWeightGram?: number;
  material?: string;

  motor?: string;
  esc?: string;
  servos?: string;
  battery?: string;
  transmitter?: string;

  fulfillment: FulfillmentInfo;

  testedByTony: boolean;
  tonyReview?: TonyReview;

  images: { src: string; alt: string }[];
  video?: { url: string; poster: string };

  features: string[];
  boxContents: { name: string }[];

  relatedProductIds: string[];
  accessoryProductIds: string[];

  // reviewSummary bewust weggelaten in demo — geen nep-reviews tonen.
  reviewSummary?: { average: number; count: number };

  active: boolean;
  featured: boolean;
  createdAt: string;
};

export type CartLine = { productId: string; quantity: number };
