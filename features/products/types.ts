import { Prisma } from "@/generated/prisma/client";

export type ProductFiltersType = {
  categoryId?: string;
  colors?: string[];
  sizes?: string[];
  fabricMaterial?: string[];
  bodyShape?: string[];
  clothingDesign?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: Prisma.ProductOrderByWithRelationInput;
  search?: string;
  take?: number;
  discounted?: boolean;
};
