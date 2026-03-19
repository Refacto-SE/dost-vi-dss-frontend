"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function usePersistedPageParam(paramKey: string = "page") {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = useMemo(() => {
    const pageFromUrl = Number(searchParams.get(paramKey));
    return Number.isInteger(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;
  }, [paramKey, searchParams]);

  const handlePageChange = useCallback(
    (page: number) => {
      const nextPage = Number.isInteger(page) && page > 0 ? page : 1;

      const params = new URLSearchParams(searchParams.toString());
      if (nextPage === 1) {
        params.delete(paramKey);
      } else {
        params.set(paramKey, String(nextPage));
      }

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [paramKey, pathname, router, searchParams]
  );

  return {
    currentPage,
    handlePageChange,
  };
}
