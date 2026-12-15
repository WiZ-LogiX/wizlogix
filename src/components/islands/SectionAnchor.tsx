"use client";

import { useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: `#${string}`;
  locale: string;
};

export function SectionAnchor({ href, locale, onClick, ...rest }: Props) {
  const router = useRouter();

  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (!document.getElementById(href.slice(1))) {
      event.preventDefault();
      router.push(`/${locale}${href}`);
    }
  };

  return <a href={href} onClick={follow} {...rest} />;
}
