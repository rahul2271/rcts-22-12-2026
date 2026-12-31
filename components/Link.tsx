import NextLink from "next/link";
import type { ComponentProps } from "react";

/** next/link without automatic prefetch of every link on screen (it was adding dozens of requests). Still prefetches on hover/touch. */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
