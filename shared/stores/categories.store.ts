import { create } from 'zustand';
import { CategoryWishSubs } from '../types/db';
import { persist } from 'zustand/middleware';

type SubCategory = CategoryWishSubs['subCategories'][number];

type CategoryWithParent = SubCategory & { parent: CategoryWishSubs };

type CategoriesStoreState = {
  categories: CategoryWishSubs[];
  setCategories: (
    fetchCategories: () => Promise<CategoryWishSubs[]>,
  ) => Promise<void>;
  findCategoryBySlug: (
    slug: string,
  ) => CategoryWishSubs | CategoryWithParent | undefined;
};

export const useCategoriesStore = create<CategoriesStoreState>()(
  persist(
    (set, get) => ({
      categories: [],
      setCategories: async (fetchCategories) => {
        const categories = await fetchCategories();
        set({ categories });
      },
      findCategoryBySlug: (slug) => {
        const { categories } = get();

        for (const cat of categories) {
          if (cat.slug === slug) return cat;

          const subCat = cat.subCategories.find((s) => s.slug === slug);
          if (subCat) return { ...subCat, parent: cat };
        }

        return undefined;
      },
    }),
    {
      name: 'product-categories',
    }
  ),
);

export const selectProductCategories = (s: CategoriesStoreState) =>
  s.categories;

export const selectSetProductCategories = (s: CategoriesStoreState) =>
  s.setCategories;

export const selectSetFindCategoryBySlug = (s: CategoriesStoreState) =>
  s.findCategoryBySlug;
