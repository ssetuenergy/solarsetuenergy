"use client";

import { useState } from "react";

const TABS = ["Proposal", "Agreement"];

function DetailRow({ label, children }) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#dfe8e2] py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <dt className="text-base text-[#273c34]">{label}</dt>
      <dd className="text-base font-medium text-[#1b302b] sm:text-right">{children}</dd>
    </div>
  );
}

export default function ConsumerQuotesPage() {
  const [activeTab, setActiveTab] = useState("Proposal");

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
          My quote
        </h1>
        <p className="mt-2 text-base text-[#60766d] sm:text-lg">
          Review your rooftop solar proposal and accept it when ready.
        </p>
      </div>

      <div role="tablist" aria-label="Quote information" className="mb-4 flex gap-2">
        {TABS.map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              id={`quote-tab-${tab.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="quote-panel"
              onClick={() => setActiveTab(tab)}
              className={`min-h-12 rounded-xl px-4 text-base font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176149] ${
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

      <section
        id="quote-panel"
        role="tabpanel"
        aria-labelledby={`quote-tab-${activeTab.toLowerCase()}`}
        className="rounded-2xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
      >
        <h2 className="mb-1 text-xl font-extrabold tracking-tight text-[#20372f]">
          {activeTab === "Proposal" ? "Rooftop solar proposal" : "Rooftop solar agreement"}
        </h2>
        <dl>
          <DetailRow label="System">3 kW grid-connected rooftop solar</DetailRow>
          <DetailRow label="Quoted contract total">₹1,80,000</DetailRow>
          <DetailRow label={activeTab === "Proposal" ? "Quote status" : "Agreement status"}>
            <span className="inline-flex rounded-full bg-[#e7f3ed] px-3 py-1 text-sm font-bold text-[#176149]">
              Accepted
            </span>
          </DetailRow>
        </dl>
        <p className="pt-2 text-base leading-6 text-[#60766d]">
          Site survey, supply, installation and commissioning support are shown in the sample
          scope. Subsidy status is tracked in My installation.
        </p>
      </section>
    </>
  );
}