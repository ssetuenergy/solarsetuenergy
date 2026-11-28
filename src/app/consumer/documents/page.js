"use client";

import { useState } from "react";

const INITIAL_DOCUMENTS = [
  { id: 1, name: "Electricity bill" },
  { id: 2, name: "Accepted quotation" },
  { id: 3, name: "Installation checklist" },
];

export default function ConsumerDocumentsPage() {
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isAddingDocument, setIsAddingDocument] = useState(false);
  const [documentName, setDocumentName] = useState("");

  function addDocument(event) {
    event.preventDefault();
    const name = documentName.trim();
    if (!name) return;

    const nextDocument = { id: Date.now(), name };
    setDocuments((current) => [...current, nextDocument]);
    setDocumentName("");
    setIsAddingDocument(false);
    setSelectedDocument(nextDocument);
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] text-[#1b302b] sm:text-4xl">
          Documents
        </h1>
        <p className="mt-2 text-base text-[#60766d] sm:text-lg">
          Review the documents attached to your own project.
        </p>
      </div>

      <section className="rounded-xl border border-[#dfe8e2] bg-white p-4 sm:p-5">
        <h2 className="mb-1 text-lg font-extrabold tracking-tight text-[#20372f]">
          Project documents
        </h2>
        <ul className="divide-y divide-[#e7eee9]">
          {documents.map((document) => (
            <li
              key={document.id}
              className="flex min-h-[58px] items-center justify-between gap-4 py-2.5"
            >
              <span className="min-w-0 break-words text-sm text-[#273c34] sm:text-base">
                {document.name}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedDocument((current) =>
                    current?.id === document.id ? null : document,
                  )
                }
                aria-expanded={selectedDocument?.id === document.id}
                className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-[#edf5f0] px-4 text-sm font-bold text-[#176149] transition hover:bg-[#dceee3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176149]"
              >
                {selectedDocument?.id === document.id ? "Close" : "View record"}
              </button>
            </li>
          ))}
        </ul>

        {selectedDocument ? (
          <div className="mt-3 rounded-lg border border-[#dfe8e2] bg-[#f7faf8] p-4">
            <h3 className="font-bold text-[#20372f]">{selectedDocument.name}</h3>
            <p className="mt-1 text-sm text-[#60766d]">
              This preview records the document name only. Keep the original file on your
              authorised systems.
            </p>
          </div>
        ) : null}

        {isAddingDocument ? (
          <form
            onSubmit={addDocument}
            className="mt-4 flex flex-col gap-3 rounded-lg border border-[#dfe8e2] bg-[#f7faf8] p-4 sm:flex-row sm:items-end"
          >
            <label className="min-w-0 flex-1 text-sm font-semibold text-[#273c34]">
              Document name
              <input
                autoFocus
                value={documentName}
                onChange={(event) => setDocumentName(event.target.value)}
                placeholder="Enter a document name"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#d7e3dc] bg-white px-3 font-normal outline-none focus:border-[#2a9874] focus:ring-2 focus:ring-[#2a9874]/15"
              />
            </label>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={!documentName.trim()}
                className="min-h-11 rounded-lg bg-[#117458] px-4 text-sm font-bold text-white transition hover:bg-[#0e634b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save record
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddingDocument(false);
                  setDocumentName("");
                }}
                className="min-h-11 rounded-lg border border-[#d7e3dc] px-4 text-sm font-semibold text-[#40564d] hover:bg-white"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setIsAddingDocument(true)}
            className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-[#117458] px-4 text-sm font-extrabold text-white transition hover:bg-[#0e634b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117458]"
          >
            Add document record
          </button>
        )}

        <p className="mt-2 text-sm leading-6 text-[#60766d]">
          This preview records document names. Keep original files on your authorised systems.
        </p>
      </section>
    </>
  );
}