import { QueryClient } from "@tanstack/react-query";

/** Pares [queryKey, datos] que el servidor precarga en la caché de la isla. */
export type QuerySeed = Array<[readonly unknown[], unknown]>;

/**
 * Un cliente por isla: el servidor ya trae los datos (QuerySeed), así que el
 * HTML sale completo y el navegador no repite las peticiones al hidratar.
 */
export function createQueryClient(seed: QuerySeed = []): QueryClient {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
  for (const [key, data] of seed) {
    client.setQueryData(key, data);
  }
  return client;
}
