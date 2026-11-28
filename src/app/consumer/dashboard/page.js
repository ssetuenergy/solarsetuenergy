"use client";

import Link from "next/link";
import { useContext } from "react";
import UserContext from "@/context/userContext";

const PROJECT_STATS = [
  { label: "System size", value: "3 kW", hint: "Gurugram" },
  { label: "Paid", value: "₹0", hint: "Project instalments" },
  { label: "Due now", value: "₹1,20,000", hint: "Current milestone" },
  { label: "Electricity distributor", value: "DHBVN", hint: "Manual status tracking" },
];

const ACTION_CLASS =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#edf5f0] px-4 text-sm font-bold text-[#176149] transition hover:bg-[#dceee3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176149]";

export default function ConsumerDashboardPage() {
  const context = useContext(UserContext);
  const firstName = context?.user?.name?.trim().split(/\s+/)[0] || "Aarav";

  return (
    <>
      <h1 className="mb-5 text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
        Dashboard
      </h1>

      <section
        id="installation-progress"
        className="relative isolate mb-5 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_82%_15%,#286b57_0%,#174b3e_48%,#10382f_100%)] px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[430px] w-[430px] rounded-full border-[34px] border-white/[0.045] sm:-right-8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -top-32 -z-10 h-[430px] w-[430px] rounded-full border-[34px] border-white/[0.055] sm:right-7"
        />
        <div className="relative max-w-3xl">
          <h2 className="text-2xl font-extrabold tracking-[-0.035em] sm:text-3xl">
            Welcome, {firstName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
            Your 3 kW rooftop system in Gurugram is at DISCOM inspection / metering.
          </p>
          <Link
            href="#next-steps"
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#e2f3e8] px-4 text-sm font-extrabold text-[#155341] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Track my installation
          </Link>
        </div>
      </section>

      <section
        id="project-overview"
        aria-label="Project overview"
        className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        {PROJECT_STATS.map((stat) => (
          <article
            key={stat.label}
            className="min-w-0 rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
          >
            <p className="text-sm font-medium text-[#60766d]">{stat.label}</p>
            <p className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#1b302b] sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-[#60766d]">{stat.hint}</p>
          </article>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <section
          id="next-steps"
          className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
        >
          <h2 className="mb-1 text-lg font-extrabold tracking-tight text-[#20372f]">
            Your next steps
          </h2>
          <div className="flex flex-col">
            <div className="flex flex-col gap-3 border-b border-[#e7eee9] py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-base text-[#273c34]">Confirm inspection date</p>
              <Link href="#installation-progress" className={ACTION_CLASS}>
                View timeline
              </Link>
            </div>
            <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-base text-[#273c34]">Review the current instalment</p>
              <Link href="#project-overview" className={ACTION_CLASS}>
                View payments
              </Link>
            </div>
          </div>
        </section>

        <section
          id="project-documents"
          className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
        >
          <h2 className="mb-1 text-lg font-extrabold tracking-tight text-[#20372f]">
            Project documents
          </h2>
          <div className="flex flex-col">
            <div className="flex flex-col gap-3 border-b border-[#e7eee9] py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-base text-[#273c34]">Proposal, bill and checklist</p>
              <Link href="#project-documents" className={ACTION_CLASS}>
                Open documents
              </Link>
            </div>
            <div
              id="support"
              className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-base text-[#273c34]">Need assistance?</p>
              <Link href="/consumer/support" className={ACTION_CLASS}>
                Get support
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
