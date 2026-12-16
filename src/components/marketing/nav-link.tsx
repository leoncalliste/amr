import Link from "next/link";
import { cn } from "@/lib/utils";

export type NavItem = { href: string; label: string; exact: boolean };

export function isCurrentPath(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function NavLink({
  item,
  pathname,
  onNavigate,
  group,
  placement = "header",
}: {
  item: NavItem;
  pathname: string;
  onNavigate?: () => void;
  group?: string;
  placement?: "header" | "menu";
}) {
  const current = isCurrentPath(pathname, item);
  const name = group && item.label === "Overview" ? `${group} overview` : undefined;
  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      aria-label={name}
      onClick={onNavigate}
      className={cn(
        "block min-h-11 rounded-lg px-3 py-2 text-sm transition-colors",
        placement === "menu"
          ? current
            ? "bg-line/70 font-medium text-ink"
            : "text-muted hover:bg-line/50 hover:text-ink"
          : current
            ? "font-medium text-ink underline decoration-accent decoration-2 underline-offset-8"
            : "text-muted hover:text-ink",
      )}
    >
      {item.label}
    </Link>
  );
}
