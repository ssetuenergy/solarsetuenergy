"use client";

import Link from "next/link";
import { useEffect, useState } from "react";


const STAGES = [
  { label: "New", count: 1 },
  { label: "Contacted", count: 1 },
  { label: "Survey scheduled", count: 1 },
  { label: "Survey complete", count: 0 },
  { label: "Quote sent", count: 1 },
  { label: "Negotiation", count: 0 },
  { label: "Booked", count: 2 },
  { label: "Lost", count: 0 },
];

const ATTENTION_ITEMS = [
  { name: "Aarav Sharma", task: "Confirm inspection date" },
  { name: "Meera Solanki", task: "Follow up on quotation" },
  { name: "Rohan Malik", task: "Confirm roof access" },
  { name: "Nisha Verma", task: "Confirm installation team" },
  { name: "Dev Kumar", task: "Call consumer" },
];

const RECENT_LEADS = [
  { name: "Aarav Sharma", id: "L-1048", district: "Gurugram", system: "3 kW", stage: "Booked" },
  { name: "Meera Solanki", id: "L-1047", district: "Jhajjar", system: "5 kW", stage: "Quote sent" },
  { name: "Rohan Malik", id: "L-1046", district: "Rohtak", system: "3 kW", stage: "Survey scheduled" },
];

const countsCache = new Map();

function fetchCounts(source) {
  const existing = countsCache.get(source);
  if (existing) return existing;

  const endpoint =
    source === "home"
      ? "/api/query"
      : source === "commercial"
        ? "/api/commercial"
        : "/api/housing-society";
  const request = fetch(endpoint).then((response) => {
    if (!response.ok) {
      throw new Error(`Unable to load ${source} dashboard counts.`);
    }
    return response.json();
  });
  countsCache.set(source, request);
  request.catch(() => {
    if (countsCache.get(source) === request) countsCache.delete(source);
  });
  return request;
}

function percentOf(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

const STAT_CARDS = [
  { key: "total", label: "Total leads", hint: "Across all stages", color: "bg-[#eaf4ef] text-[#24765c]" },
  { key: "pending", label: "Pending", hint: "Waiting for review", color: "bg-[#fff4df] text-[#a66a0a]" },
  { key: "accepted", label: "Accepted", hint: "Confirmed requests", color: "bg-[#e9f4ed] text-[#24765c]" },
  { key: "rejected", label: "Rejected", hint: "Closed requests", color: "bg-[#f8ece9] text-[#a95645]" },
];

export default function DashboardStats() {
  const [source, setSource] = useState("home");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
  });

  useEffect(() => {
    let cancelled = false;
    fetchCounts(source)
      .then((data) => {
        if (cancelled) return;
        setStats({
          total: data.counts?.total ?? 0,
          pending: data.counts?.pending ?? 0,
          accepted: data.counts?.accepted ?? 0,
          rejected: data.counts?.rejected ?? 0,
        });
      })
      .catch((error) => {
        console.error("Error fetching dashboard data:", error);
        if (!cancelled) {
          setStats({ total: 0, pending: 0, accepted: 0, rejected: 0 });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [source]);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
          Dashboard
        </h1>
      </div>

      <section className="relative isolate mb-5 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_82%_15%,#286b57_0%,#174b3e_48%,#10382f_100%)] px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[430px] w-[430px] rounded-full border-[34px] border-white/[0.045] sm:-right-8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -top-32 -z-10 h-[430px] w-[430px] rounded-full border-[34px] border-white/[0.055] sm:right-7"
        />
        <div className="relative max-w-3xl">
          <p className="text-2xl font-extrabold tracking-[-0.035em] sm:text-3xl">
            Solar operations overview
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
            Track sales, field installations and partner activity across Haryana.
          </p>
          <Link
            href="/admin/query"
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#e2f3e8] px-4 text-sm font-extrabold text-[#155341] transition hover:bg-white"
          >
            View leads
          </Link>
        </div>
      </section>

      <section aria-label="Lead statistics" className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <article
            key={card.key}
            className="min-w-0 rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-[#60766d]">{card.label}</p>
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.color}`} aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-current" />
              </span>
            </div>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#1b302b]">
              {stats[card.key]}
            </p>
            <p className="mt-1 text-sm text-[#60766d]">{card.hint}</p>
          </article>
        ))}
      </section>

      <div className="mb-5 grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">Lead pipeline</h2>
            <span className="text-xs font-medium text-[#74877e]">Sample data</span>
          </div>
          <div>
            {STAGES.map((stage) => (
              <div key={stage.label} className="border-b border-[#e7eee9] py-2 last:border-b-0">
                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#273c34]">{stage.label}</span>
                  <span className="font-bold text-[#273c34]">{stage.count}</span>
                </div>
                <div
                  className="h-[5px] overflow-hidden rounded-full bg-[#edf3ef]"
                  role="img"
                  aria-label={`${stage.label}: ${stage.count} sample leads`}
                >
                  <div
                    className="h-full rounded-full bg-[#329b76]"
                    style={{ width: `${percentOf(stage.count, 5)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">Needs attention</h2>
            <span className="text-xs font-medium text-[#74877e]">Sample data</span>
          </div>
          <ul>
            {ATTENTION_ITEMS.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-3 border-b border-[#e7eee9] py-2.5 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#20372f]">{item.name}</p>
                  <p className="mt-0.5 truncate text-xs text-[#60766d]">{item.task}</p>
                </div>
                <Link
                  href="/admin/query"
                  className="inline-flex min-h-9 shrink-0 items-center rounded-lg bg-[#edf5f0] px-3 text-sm font-bold text-[#176149] hover:bg-[#dceee3]"
                >
                  Open
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#dfe8e2] bg-white">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">Recent leads</h2>
          <span className="text-xs font-medium text-[#74877e]">Sample data</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-[#f1f6f2] text-[10px] font-bold uppercase tracking-wide text-[#60766d]">
              <tr>
                <th scope="col" className="px-4 py-3 sm:px-5">Lead</th>
                <th scope="col" className="px-4 py-3">District</th>
                <th scope="col" className="px-4 py-3">System</th>
                <th scope="col" className="px-4 py-3">Stage</th>
                <th scope="col" className="px-4 py-3 sm:px-5">Action</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_LEADS.map((lead) => (
                <tr key={lead.id} className="border-t border-[#e7eee9] text-sm">
                  <td className="px-4 py-3 sm:px-5">
                    <p className="font-bold text-[#20372f]">{lead.name}</p>
                    <p className="text-xs text-[#74877e]">{lead.id}</p>
                  </td>
                  <td className="px-4 py-3 text-[#40564d]">{lead.district}</td>
                  <td className="px-4 py-3 text-[#40564d]">{lead.system}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-[#e9f4ed] px-2.5 py-1 text-xs font-bold text-[#176149]">
                      {lead.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 sm:px-5">
                    <Link
                      href="/admin/query"
                      className="inline-flex min-h-9 items-center rounded-lg bg-[#edf5f0] px-3 text-sm font-bold text-[#176149] hover:bg-[#dceee3]"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
