'use client'

import { useEffect, useState } from "react";

export function useFetchData<T>(fetcher: () => Promise<T>): T | null {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    fetcher()
      .then(setData)
      .catch(console.error);
  }, [fetcher]);

  return data;
}
