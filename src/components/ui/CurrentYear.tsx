import { cacheLife } from "next/cache";

/** Current year for the copyright line, cached and refreshed daily. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
