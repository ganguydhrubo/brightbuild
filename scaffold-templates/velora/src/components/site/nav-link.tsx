import { Link, type LinkProps } from "react-router-dom";

/**
 * Router link that takes `href` and also understands in-page anchors like
 * "/#features": it navigates to the page and the ScrollManager in App.tsx
 * scrolls to the id. Forwards every other prop, so it works inside
 * `<Button asChild>`.
 */
export function NavLink({
  href,
  ...props
}: Omit<LinkProps, "to"> & { href: string }) {
  return <Link to={href} {...props} />;
}
