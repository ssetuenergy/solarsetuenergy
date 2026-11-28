"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const PAGE_LABELS = {
  dashboard: "Dashboard",
  support: "Support",
  document: "Documents",
  payments: "Payments",
  quotes: "My quote",
  quote: "My quote",
  query: "Leads",
  commercial: "Installations",
  "housing-society": "Partners",
};

export default function AdminTopBar({updateWorkSpace}) {
  const pathname = usePathname();
  const currentPage = pathname.split("/").filter(Boolean).at(-1) || "dashboard";
  const pageLabel = PAGE_LABELS[currentPage] || "Workspace";
  const workspace = pathname.startsWith("/consumer") ? "Consumer" : pathname.startsWith("/vendor") ? "Partner" : "Admin";
  const workspaces = [
    { label: "Admin", href: "/admin/dashboard" },
    { label: "Consumer", href: "/consumer/dashboard" },
    { label: "Partner", href: "/vendor/dashboard" },
  ];

  const handleWorkspaceChange = (workspace) => {
    updateWorkSpace?.(workspace);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e1e9e4] bg-white px-4 sm:px-6 md:px-8">
      <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
        <span className="truncate text-[#60766d]">{workspace} workspace</span>
        <span aria-hidden="true" className="text-[#9aaba3]">/</span>
        <span className="truncate font-extrabold text-[#1c302b]">{pageLabel}</span>
      </div>
      <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3">
        {/* <span className="hidden rounded-full bg-[#fff3d4] px-3 py-1 text-[11px] font-bold text-[#70500b] sm:inline-flex">
          Sample data
        </span> */}
        <details className="group relative">
          <summary className="inline-flex h-9 cursor-pointer list-none items-center gap-5 rounded-lg border border-[#d6e1db] px-3 text-xs font-semibold text-[#253b33] sm:text-sm">
            {workspace}
            <span aria-hidden="true" className="text-[#60766d] transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <nav
            aria-label="Select workspace"
            className="absolute right-0 top-full z-50 mt-2 min-w-36 overflow-hidden rounded-lg border border-[#dfe8e2] bg-white py-1 shadow-lg"
          >
            {workspaces.map((item) => (
              <Link onClick={() => handleWorkspaceChange(item.label)}
                key={item.label}
                href={item.href}
                aria-current={workspace === item.label ? "page" : undefined}
                className={`block px-4 py-2.5 text-sm transition-colors ${
                  workspace === item.label
                    ? "bg-[#edf5f0] font-bold text-[#176149]"
                    : "text-[#253b33] hover:bg-[#f3f7f4]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
