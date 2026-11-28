"use client";

import { useState } from "react";

const INITIAL_TICKETS = [
  { id: "S-101", issue: "Net meter inspection appointment", status: "Open" },
];

export default function ConsumerSupportPage() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [showForm, setShowForm] = useState(false);
  const [issue, setIssue] = useState("");
  const [selectedTicket, setSelectedTicket] = useState(null);

  function createTicket(event) {
    event.preventDefault();
    const description = issue.trim();
    if (!description) return;

    const nextTicket = {
      id: `S-${101 + tickets.length}`,
      issue: description,
      status: "Open",
    };
    setTickets((current) => [...current, nextTicket]);
    setIssue("");
    setShowForm(false);
    setSelectedTicket(nextTicket);
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
            Support
          </h1>
          <p className="mt-2 text-base text-[#60766d] sm:text-lg">
            Create a ticket and follow its resolution.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-xl bg-[#117458] px-4 text-sm font-extrabold text-white transition hover:bg-[#0e634b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117458]"
        >
          {showForm ? "Cancel" : "New ticket"}
        </button>
      </div>

      {showForm ? (
        <form
          onSubmit={createTicket}
          className="mb-4 flex flex-col gap-3 rounded-xl border border-[#dfe8e2] bg-white p-4 sm:flex-row sm:items-end sm:p-5"
        >
          <label className="min-w-0 flex-1 text-sm font-semibold text-[#273c34]">
            Describe your issue
            <input
              autoFocus
              value={issue}
              onChange={(event) => setIssue(event.target.value)}
              placeholder="What can we help with?"
              className="mt-1.5 h-11 w-full rounded-lg border border-[#d7e3dc] bg-white px-3 font-normal outline-none focus:border-[#2a9874] focus:ring-2 focus:ring-[#2a9874]/15"
            />
          </label>
          <button
            type="submit"
            disabled={!issue.trim()}
            className="min-h-11 rounded-lg bg-[#117458] px-4 text-sm font-bold text-white transition hover:bg-[#0e634b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Submit ticket
          </button>
        </form>
      ) : null}

      <section className="overflow-hidden rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="text-lg font-extrabold tracking-tight text-[#20372f]">Support tickets</h2>
        <div className="-mx-4 overflow-x-auto sm:mx-0">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-[#f1f6f2] text-[11px] font-bold uppercase tracking-wide text-[#60766d]">
              <tr>
                <th scope="col" className="px-3 py-3 sm:px-4">Ticket</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Issue</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Status</th>
                <th scope="col" className="px-3 py-3 sm:px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="border-t border-[#e7eee9] text-sm">
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{ticket.id}</td>
                  <td className="px-3 py-3.5 text-[#20372f] sm:px-4">{ticket.issue}</td>
                  <td className="px-3 py-3.5 sm:px-4">
                    <span className="inline-flex rounded-full bg-[#e7f3ed] px-2.5 py-1 text-xs font-bold text-[#176149]">
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 sm:px-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTicket((current) =>
                          current?.id === ticket.id ? null : ticket,
                        )
                      }
                      aria-expanded={selectedTicket?.id === ticket.id}
                      className="inline-flex min-h-10 items-center rounded-lg bg-[#edf5f0] px-4 text-sm font-bold text-[#176149] transition hover:bg-[#dceee3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176149]"
                    >
                      {selectedTicket?.id === ticket.id ? "Close" : "Open"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedTicket ? (
          <div className="mt-4 rounded-lg border border-[#dfe8e2] bg-[#f7faf8] p-4">
            <h3 className="font-extrabold text-[#20372f]">
              Ticket {selectedTicket.id}
            </h3>
            <p className="mt-1 text-sm text-[#60766d]">{selectedTicket.issue}</p>
            <p className="mt-2 text-xs font-semibold text-[#176149]">
              Status: {selectedTicket.status}
            </p>
          </div>
        ) : null}
      </section>
    </>
  );
}