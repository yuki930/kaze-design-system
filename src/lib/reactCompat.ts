import { version, type ReactElement } from "react";

/**
 * Helpers for APIs that differ between React 18 and 19. Both are supported
 * peer versions, and CI runs the unit tests on each.
 */
export const REACT_MAJOR = Number.parseInt(version.split(".")[0] ?? "0", 10);

type RefLike<T> = ((node: T | null) => void) | { current: T | null } | null | undefined;

/**
 * The ref set on a React element. React 19 exposes it as `props.ref` (reading
 * `element.ref` logs a warning); React 18 keeps it on `element.ref` only.
 */
export function getElementRef<T = HTMLElement>(element: ReactElement): RefLike<T> {
  if (REACT_MAJOR >= 19) return (element.props as { ref?: RefLike<T> }).ref;
  return (element as unknown as { ref?: RefLike<T> }).ref;
}

/**
 * Props for the `inert` attribute. React 19 treats `inert` as a boolean; React 18
 * does not know it and drops `true`, so it needs the empty string. Spread the result:
 * `<div {...inertProps(!open)} />`.
 */
export function inertProps(inert: boolean): { inert?: boolean } {
  if (!inert) return {};
  return { inert: (REACT_MAJOR >= 19 ? true : "") as boolean };
}
