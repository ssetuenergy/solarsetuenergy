"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import UserContext from "@/context/userContext";

const NAV_ADMIN_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/query", label: "Leads", icon: "leads" },
  { label: "Installations", icon: "installations", disabled: true },
  { label: "Partners", icon: "partners", disabled: true },
  { label: "Payments", icon: "payments", disabled: true },
  { label: "Access & audit", icon: "audit", disabled: true },
  { label: "Support", icon: "support", disabled: true },
];
const NAV_PARTNER_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/lead", label: "My Leads", icon: "leads" },
  { href: "/admin/installations", label: "Installations", icon: "installations" },
  { href: "/admin/commission", label: "Commissions", icon: "payments" },
  { href: "/admin/team", label: "My team", icon: "team" },
  { href: "/admin/resources", label: "Resources", icon: "audit" },
  { href: "/admin/support", label: "Support", icon: "support" }
];
const NAV_CONSUMER_ITEMS = [
  { href: "/consumer/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/consumer/quotes", label: "My Quotes", icon: "leads" },
  { href: "/consumer/installations", label: "My Installations", icon: "installations" },
  { href: "/consumer/payments", label: "Payments", icon: "payments"},
  { href: "/consumer/documents", label: "Documents", icon: "audit"},
  { href: "/consumer/support", label: "Support", icon: "support"},
];

function MenuIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
    className: "h-5 w-5 shrink-0",
  };
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" {...stroke} />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" {...stroke} />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" {...stroke} />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" {...stroke} />
        </svg>
      );
    case "leads":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" {...stroke} />
          <circle cx="12" cy="12" r="4" {...stroke} />
        </svg>
      );
    case "installations":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" {...stroke} />
          <path d="M12 2v2" {...stroke} />
          <path d="M12 20v2" {...stroke} />
          <path d="m4.93 4.93 1.42 1.42" {...stroke} />
          <path d="m17.65 17.65 1.42 1.42" {...stroke} />
          <path d="M2 12h2" {...stroke} />
          <path d="M20 12h2" {...stroke} />
          <path d="m4.93 19.07 1.42-1.42" {...stroke} />
          <path d="m17.65 6.35 1.42-1.42" {...stroke} />
        </svg>
      );
    case "partners":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" {...stroke} />
          <circle cx="16.5" cy="10" r="2.5" {...stroke} />
          <path d="M3.5 19c.6-3 2.5-4.5 5.5-4.5s4.9 1.5 5.5 4.5m.5-3.5c2.8-.2 4.5 1 5 3.5" {...stroke} />
        </svg>
      );
    case "payments":
      return (
        <svg {...common}>
          <path d="M7 4h12" {...stroke} />
          <path d="M7 8h12" {...stroke} />
          <path d="M10 4c5 0 5 8 0 8H7l10 8" {...stroke} />
          <path d="M7 12h10" {...stroke} />
        </svg>
      );
    case "audit":
      return (
        <svg {...common}>
          <path d="M6 4.5h12v15H6zM9 9h6m-6 4h6" {...stroke} />
        </svg>
      );
    case "team":
      return (
        <svg {...common}>
          <path d="M12 3c-2.5-3-6.5-.5-6.5 3 0 1.5.8 2.8 2 3.5-2.5-.5-4.5 1.2-4.5 3.5 0 2.5 2 4 4.5 4 1.8 0 3.2-1 4.5-2.5 1.3 1.5 2.7 2.5 4.5 2.5 2.5 0 4.5-1.5 4.5-4 0-2.3-2-4-4.5-3.5 1.2-.7 2-2 2-3.5 0-3.5-4-6-6.5-3Z" {...stroke} />
          <path d="M12 14v7" {...stroke} />
          <path d="M9 21h6" {...stroke} />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 12 2.5Zm0 14a1.5 1.5 0 1 1-1.5-1.5A1.5 1.5 0 0 1 12 16.5Zm2-6a2 2 0 0 1-4 0V8a2 2 0 0 1 4 0Z" {...stroke} />
        </svg>
      );
    case "documents":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1.5" {...stroke} />
          <path d="M8 8h8" {...stroke} />
          <path d="M8 12h8" {...stroke} />
          <path d="M8 16h8" {...stroke} />
        </svg>
      );
    case "commissions":
      return (
        <svg {...common}>
          <path d="M12 3.5v17m-8.5-12h17m-17 7h17" {...stroke} />
          <path d="M7 6.5h10a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 17 18H7a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 7 6.5Z" {...stroke} />
        </svg>
      );
    case "myteam":
      return (
        <svg {...common}>
          <path d="M12 3.5v17m-8.5-12h17m-17 7h17" {...stroke} />
          <path d="M7 6.5h10a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 17 18H7a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 7 6.5Z" {...stroke} />
        </svg>
      );
    case "resources":
      return (
        <svg {...common}>
          <path d="M12 3.5v17m-8.5-12h17m-17 7h17" {...stroke} />
          <path d="M7 6.5h10a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 17 18H7a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 7 6.5Z" {...stroke} />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 12 2.5Zm0 14a1.5 1.5 0 1 1-1.5-1.5A1.5 1.5 0 0 1 12 16.5Zm2-6a2 2 0 0 1-4 0V8a2 2 0 0 1 4 0Z" {...stroke} />
        </svg>
      );
    case "quote":
      return (
        <svg {...common}>
          <path d="M4 6h16" {...stroke} />
          <path d="M4 12h16" {...stroke} />
          <path d="M4 18h16" {...stroke} />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" {...stroke} />
          <path d="M12 8v4l2.5 1.5" {...stroke} />
        </svg>
      );
  }
}

function Navigation({ pathname, onNavigate, workspace }) {
  const navItems =
    workspace === "Admin"
      ? NAV_ADMIN_ITEMS
      : workspace === "Consumer"
        ? NAV_CONSUMER_ITEMS
        : NAV_PARTNER_ITEMS;

  return (
    <nav aria-label="Admin workspace" className="flex flex-col gap-1 px-3 py-2">
      {navItems.map((item) => {
        const active =
          !item.disabled &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));
        const className = `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold transition-colors ${
          active
            ? "bg-[#24574a] text-white"
            : item.disabled
              ? "cursor-not-allowed text-white/55"
              : "text-white/80 hover:bg-white/10 hover:text-white"
        }`;
        const contents = (
          <>
            <MenuIcon name={item.icon} />
            <span className="truncate">{item.label}</span>
          </>
        );

        return item.disabled ? (
          <span key={item.label} aria-disabled="true" title="Coming soon" className={className}>
            {contents}
          </span>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={className}
          >
            {contents}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3 px-4 py-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dff2e3] text-[#0e5c49]">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-7 w-7">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path
            d="M12 2.5v3m0 13v3m9-9.5h-3m-12 0H3m15.36-6.36-2.12 2.12m-8.48 8.48-2.12 2.12m12.72 0-2.12-2.12m-8.48-8.48L5.64 5.64"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="min-w-0">
        <p className="truncate text-[17px] font-extrabold leading-tight">Har Ghar Solar</p>
        <p className="mt-0.5 text-[11px] leading-tight text-white/75">GenovaX Engineering &amp; Energy</p>
      </div>
    </div>
  );
}

export default function LeftMenu({ myWorkSpace }) {
  const pathname = usePathname();
  const router = useRouter();
  const context = useContext(UserContext);
  const [open, setOpen] = useState(false);
  const workspace =
    myWorkSpace ||
    (pathname.startsWith("/consumer")
      ? "Consumer"
      : pathname.startsWith("/vendor")
        ? "Partner"
        : "Admin");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname === "/consumer/login" || pathname === "/vendor/login") {
    return null;
  }

  async function logout() {
    localStorage.removeItem("sessiondata");
    try {
      const response = await fetch("/api/logout", { method: "POST" });
      if (!response.ok) {
        console.error("Logout request failed:", response.status);
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    }
    context?.logout?.();
    router.push("/");
  }

  return (
    <>
      <div className="flex items-center justify-between bg-[#10382f] px-4 py-2.5 md:hidden">
        <span className="text-sm font-bold text-white">Workspace - {workspace}</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="admin-sidebar-mobile"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/25 px-3 text-sm font-semibold text-white"
        >
          <span aria-hidden="true">☰</span>
          Menu
        </button>
      </div>

      <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col bg-[#10382f] text-white md:flex">
        <Brand />
        <p className="px-5 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
          Workspace
        </p>
        <Navigation pathname={pathname} workspace={workspace} />
        <div className="mt-auto border-t border-white/10 p-3">
          <button
            type="button"
            onClick={logout}
            className="min-h-11 w-full rounded-lg border border-white/20 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            Log out
          </button>
        </div>
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/45"
          />
          <aside
            id="admin-sidebar-mobile"
            className="relative flex h-full w-[min(290px,86vw)] flex-col bg-[#10382f] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="mr-3 flex h-10 w-10 items-center justify-center rounded-lg text-xl text-white hover:bg-white/10"
              >
                ×
              </button>
            </div>
            <p className="px-5 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
              Workspace
            </p>
            <Navigation
              pathname={pathname}
              workspace={workspace}
              onNavigate={() => setOpen(false)}
            />
            <div className="mt-auto border-t border-white/10 p-3">
              <button
                type="button"
                onClick={logout}
                className="min-h-11 w-full rounded-lg border border-white/20 text-sm font-semibold text-white/85 hover:bg-white/10"
              >
                Log out
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
