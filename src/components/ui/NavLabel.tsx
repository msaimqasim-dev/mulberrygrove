import type { MouseEvent } from "react";
import type { NavItem } from "@/data/siteConfig";
import { navigate, useRoute, type AppRoute } from "@/hooks/useRoute";
import { cn } from "@/utils/cn";

interface Props {
  item: NavItem;
  className?: string;
  onNavigate?: () => void;
}

/**
 * Navigation label shared by Header and Footer.
 *
 * Implemented routes render as accessible links with SPA navigation and
 * `aria-current="page"`. Unbuilt destinations remain plain text.
 */
export function NavLabel({ item, className, onNavigate }: Props) {
  const currentRoute = useRoute();
  const isActiveLink = Boolean(item.enabled);

  if (isActiveLink) {
    const isCurrent = currentRoute === item.href;
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate?.();
      navigate(item.href as AppRoute);
    };

    return (
      <a
        href={item.href}
        aria-current={isCurrent ? "page" : undefined}
        onClick={handleClick}
        className={className}
      >
        {item.label}
      </a>
    );
  }

  return <span className={cn("nav-static", className)}>{item.label}</span>;
}
