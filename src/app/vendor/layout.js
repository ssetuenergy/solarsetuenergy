
"use client";
import AdminTopBar from "@/components/admin/AdminTopBar";
import LeftMenu from "@/sharedComponent/LeftMenu";
import { useState } from "react";
import { usePathname } from "next/navigation";

// export const metadata = {
//   title: "Partner | GenovaX Engineering & Energy Pvt Ltd",
// };

export default function ConsumerLayout({ children }) {
  const pathname = usePathname();
  const [workSpaceSelected, setWorkSpaceSelected] = useState("Partner");

  // Handle Work Space Change
  const updateWorkSpace = (workspace) => {
    setWorkSpaceSelected(workspace);
  };

  if (pathname === "/vendor/login") {
    return children;
  }

   return (
      <div className="min-h-screen bg-[#f3f7f4] text-[#1b302b] md:flex">
        <LeftMenu myWorkSpace = {workSpaceSelected} />
        <div className="min-w-0 flex-1">
          <AdminTopBar updateWorkSpace={updateWorkSpace} />
          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 md:px-8 md:py-8">
            <div className="mx-auto w-full max-w-[1370px]">
              {children}
            </div>
          </main>
        </div>
      </div>
  );
}
