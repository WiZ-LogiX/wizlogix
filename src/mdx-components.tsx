import type { MDXComponents } from "mdx/types";

/**
 * MDX component map for case-study long-form content.
 * Styled to match the Wiz Logix design system.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="mt-14 mb-5 font-display text-2xl font-bold tracking-tight text-white first:mt-0 md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-10 mb-4 font-display text-lg font-semibold tracking-tight text-white">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="mb-5 text-base leading-relaxed text-silver md:text-[17px]">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="mb-6 space-y-2 text-base leading-relaxed text-silver">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-6 space-y-2 text-base leading-relaxed text-silver">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="relative ps-6 before:absolute before:start-1.5 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-graphite-2 before:content-['']">
        {children}
      </li>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-white">{children}</strong>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-s-2 border-silver-2 ps-6 font-display text-lg italic text-silver">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-10 border-0 border-t border-graphite" />,
    ...components,
  };
}
