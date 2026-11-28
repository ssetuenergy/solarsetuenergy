"use client";

import { usePathname } from "next/navigation";
import AdminTopBar from "@/components/admin/AdminTopBar";
import LeftMenu from "@/sharedComponent/LeftMenu";

export default function ConsumerLayoutShell({ children }) {
  const pathname = usePathname();

  if (pathname === "/consumer/login") {
    return children;
  }

  return (
    <div className="min-h-screen bg-[#f3f7f4] text-[#1b302b] md:flex">
      <LeftMenu />
      <div className="min-w-0 flex-1">
        <AdminTopBar />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-[1370px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
