"use client";

import { useState } from "react";

const TABS = ["Timeline", "Application", "Documents", "History"];

const MILESTONES = [
  "Application submitted",
  "Feasibility cleared / not required",
  "Installation scheduled",
  "Installation complete",
  "System details uploaded",
  "Net meter requested",
  "DISCOM inspection / metering",
  "Commissioned",
  "Subsidy claim submitted",
  "Subsidy credited",
];

const completedThrough = 5;
const currentMilestone = 6;

function TimelinePanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
      <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="mb-4 text-lg font-extrabold tracking-tight text-[#20372f]">
          Project milestones
        </h2>
        <ol className="border-l-2 border-[#d8e6de]">
          {MILESTONES.map((milestone, index) => {
            const completed = index < completedThrough;
            const current = index === currentMilestone;

            return (
              <li
                key={milestone}
                aria-current={current ? "step" : undefined}
                className={`-ml-[2px] flex min-h-[46px] items-center border-l-2 px-3 text-sm sm:text-base ${
                  completed
                    ? "border-[#2a9874] text-[#176149]"
                    : current
                      ? "border-[#2a9874] bg-[#edf6f0] font-extrabold text-[#176149]"
                      : "border-transparent text-[#60766d]"
                }`}
              >
                <span className="mr-2 font-bold" aria-hidden="true">
                  {completed ? "✓" : current ? "•" : "○"}
                </span>
                {milestone}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="mb-1 text-lg font-extrabold tracking-tight text-[#20372f]">
          Current status
        </h2>
        <dl>
          <div className="flex flex-col gap-1 border-b border-[#e7eee9] py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-sm text-[#273c34] sm:text-base">Milestone</dt>
            <dd className="text-sm font-medium text-[#1b302b] sm:text-right sm:text-base">
              DISCOM inspection / metering
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-[#e7eee9] py-3">
            <dt className="text-sm text-[#273c34] sm:text-base">Status</dt>
            <dd>
              <span className="inline-flex rounded-full bg-[#e7f3ed] px-3 py-1 text-xs font-bold text-[#176149]">
                In progress
              </span>
            </dd>
          </div>
          <div className="flex flex-col gap-1 border-b border-[#e7eee9] py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-sm text-[#273c34] sm:text-base">Next action</dt>
            <dd className="text-sm font-medium text-[#1b302b] sm:text-right sm:text-base">
              Confirm inspection date
            </dd>
          </div>
        </dl>
        <p className="mt-3 rounded-lg bg-[#edf6f0] px-3 py-3 text-xs text-[#285c4b] sm:text-sm">
          Status source · Manual · sample
        </p>
      </section>
    </div>
  );
}

function InformationPanel({ tab }) {
  if (tab === "Application") {
    return (
      <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">
          Government application
        </h2>
        <dl className="mt-2">
          <div className="flex flex-col gap-1 border-b border-[#e7eee9] py-3 sm:flex-row sm:justify-between">
            <dt className="text-[#60766d]">Application status</dt>
            <dd className="font-semibold text-[#1b302b]">Submitted</dd>
          </div>
          <div className="flex flex-col gap-1 border-b border-[#e7eee9] py-3 sm:flex-row sm:justify-between">
            <dt className="text-[#60766d]">Electricity distributor</dt>
            <dd className="font-semibold text-[#1b302b]">DHBVN</dd>
          </div>
          <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
            <dt className="text-[#60766d]">Subsidy claim</dt>
            <dd className="font-semibold text-[#1b302b]">Pending commissioning</dd>
          </div>
        </dl>
      </section>
    );
  }

  if (tab === "Documents") {
    return (
      <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">
          Installation documents
        </h2>
        <ul className="mt-2 divide-y divide-[#e7eee9]">
          {["Proposal", "Electricity bill", "Installation checklist"].map((item) => (
            <li key={item} className="flex min-h-12 items-center justify-between gap-4 py-2">
              <span className="text-[#273c34]">{item}</span>
              <span className="rounded-full bg-[#e7f3ed] px-3 py-1 text-xs font-bold text-[#176149]">
                Available
              </span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
      <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">
        Recent project updates
      </h2>
      <ol className="mt-2 divide-y divide-[#e7eee9]">
        {[
          ["DISCOM inspection / metering", "Current milestone"],
          ["Net meter requested", "Completed"],
          ["System details uploaded", "Completed"],
        ].map(([event, status]) => (
          <li key={event} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium text-[#273c34]">{event}</span>
            <span className="text-sm text-[#60766d]">{status}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function ConsumerInstallationPage() {
  const [activeTab, setActiveTab] = useState("Timeline");

  return (
    <>
      <div className="mb-5">
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
          My installation
        </h1>
        <p className="mt-2 text-base text-[#60766d] sm:text-lg">
          Follow your rooftop solar project and government application.
        </p>
      </div>

      <div role="tablist" aria-label="Installation information" className="mb-4 flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              id={`installation-tab-${tab.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="installation-panel"
              onClick={() => setActiveTab(tab)}
              className={`min-h-11 rounded-xl px-4 text-sm font-extrabold transition-colors sm:text-base ${
                selected
                  ? "bg-[#117458] text-white"
                  : "bg-[#e9f2ed] text-[#285c4b] hover:bg-[#dceee3]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div
        id="installation-panel"
        role="tabpanel"
        aria-labelledby={`installation-tab-${activeTab.toLowerCase()}`}
      >
        {activeTab === "Timeline" ? <TimelinePanel /> : <InformationPanel tab={activeTab} />}
      </div>
    </>
  );
}