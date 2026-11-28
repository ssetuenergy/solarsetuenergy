"use client";

import { useMemo, useState } from "react";

const TABS = ["Installments", "Receipts"];

const PAYMENT_DATA = {
  Installments: [
    { reference: "PAY-301", milestone: "Booking advance", project: "L-1048", amount: "₹30,000", status: "Pending verification" },
    { reference: "PAY-302", milestone: "Installation milestone", project: "L-1048", amount: "₹1,20,000", status: "Due" },
    { reference: "PAY-303", milestone: "Commissioning balance", project: "L-1048", amount: "₹30,000", status: "Scheduled" },
  ],
  Receipts: [
    { reference: "REC-201", milestone: "Booking advance", project: "L-1048", amount: "₹30,000", status: "Received" },
    { reference: "REC-202", milestone: "Site survey", project: "L-1048", amount: "₹0", status: "No payment" },
  ],
};

const STATUS_STYLES = {
  "Pending verification": "bg-[#fff2d8] text-[#805500]",
  Due: "bg-[#fff2d8] text-[#805500]",
  Scheduled: "bg-[#e7f3ed] text-[#176149]",
  Received: "bg-[#e7f3ed] text-[#176149]",
  "No payment": "bg-[#eef2ef] text-[#60766d]",
};

export default function ConsumerPaymentsPage() {
  const [activeTab, setActiveTab] = useState("Installments");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedPayment, setSelectedPayment] = useState(null);

  const statuses = useMemo(
    () => ["All statuses", ...new Set(PAYMENT_DATA[activeTab].map((item) => item.status))],
    [activeTab],
  );
  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PAYMENT_DATA[activeTab].filter((payment) => {
      const matchesSearch = !query || Object.values(payment).some((value) =>
        value.toLowerCase().includes(query),
      );
      const matchesStatus =
        statusFilter === "All statuses" || payment.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [activeTab, search, statusFilter]);

  function changeTab(tab) {
    setActiveTab(tab);
    setStatusFilter("All statuses");
    setSelectedPayment(null);
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
          Payments
        </h1>
        <p className="mt-2 text-base text-[#60766d] sm:text-lg">
          Review instalments, receipts and payment status.
        </p>
      </div>

      <div role="tablist" aria-label="Payment information" className="mb-4 flex gap-2">
        {TABS.map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              id={`payments-tab-${tab.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="payments-panel"
              onClick={() => changeTab(tab)}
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

      <section
        id="payments-panel"
        role="tabpanel"
        aria-labelledby={`payments-tab-${activeTab.toLowerCase()}`}
        className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5"
      >
        <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">{activeTab}</h2>
        <div className="my-3 flex flex-col gap-2 sm:flex-row">
          <label>
            <span className="sr-only">Search payment records</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search records..."
              className="h-11 w-full rounded-lg border border-[#d7e3dc] bg-white px-3 text-sm text-[#20372f] outline-none placeholder:text-[#7b8982] focus:border-[#2a9874] focus:ring-2 focus:ring-[#2a9874]/15 sm:w-[200px]"
            />
          </label>
          <label>
            <span className="sr-only">Filter by payment status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d7e3dc] bg-white px-3 text-sm text-[#20372f] outline-none focus:border-[#2a9874] focus:ring-2 focus:ring-[#2a9874]/15 sm:w-[195px]"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="-mx-4 overflow-x-auto sm:mx-0">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-[#f1f6f2] text-[11px] font-bold uppercase tracking-wide text-[#60766d]">
              <tr>
                <th scope="col" className="px-3 py-3 sm:px-4">Reference</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Milestone</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Project</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Amount</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Status</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.reference} className="border-t border-[#e7eee9] text-sm">
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{payment.reference}</td>
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{payment.milestone}</td>
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{payment.project}</td>
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{payment.amount}</td>
                  <td className="px-3 py-3.5 sm:px-4">
                    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[payment.status]}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 sm:px-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPayment((current) =>
                          current?.reference === payment.reference ? null : payment,
                        )
                      }
                      aria-expanded={selectedPayment?.reference === payment.reference}
                      className="inline-flex min-h-9 items-center rounded-lg bg-[#edf5f0] px-3 text-sm font-bold text-[#176149] hover:bg-[#dceee3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176149]"
                    >
                      {selectedPayment?.reference === payment.reference ? "Close" : "Open"}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-[#60766d]">
                    No matching payment records.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        {selectedPayment ? (
          <div className="mt-4 rounded-lg border border-[#dfe8e2] bg-[#f7faf8] p-4">
            <h3 className="font-extrabold text-[#20372f]">
              Payment {selectedPayment.reference}
            </h3>
            <p className="mt-1 text-sm text-[#60766d]">
              {selectedPayment.milestone} · {selectedPayment.project} · {selectedPayment.amount} · {selectedPayment.status}
            </p>
          </div>
        ) : null}
      </section>
    </>
  );
}