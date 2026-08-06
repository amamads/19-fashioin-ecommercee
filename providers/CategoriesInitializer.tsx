'use client';

import { fetchCategoriesWithSubs } from '@/db/queries/category.query';
import {
  selectSetProductCategories,
  useCategoriesStore,
} from '@/shared/stores/categories.store';
import { PropsWithChildren, useEffect } from 'react';

export default function CategoriesInitializer({ children }: PropsWithChildren) {
  const setProductCategories = useCategoriesStore(selectSetProductCategories);

  useEffect(() => {
    setProductCategories(fetchCategoriesWithSubs);
  }, [setProductCategories]);

  return <>{children}</>;
}
