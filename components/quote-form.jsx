"use client";

import { useId, useState } from "react";
import { acceptedArtwork, artworkError, printServices, quoteText } from "@/lib/quote-fields";

function Field({ name, label, children, ...props }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children ? children(id) : <input id={id} name={name} maxLength={160} {...props} />}
    </div>
  );
}

function downloadQuote(text) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "vishal-graphics-quote.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function QuoteForm({ compact = false, initialService }) {
  const [status, setStatus] = useState(null);
  const [pending, setPending] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileId = useId();
  const defaultService = printServices.some(([id]) => id === initialService) ? initialService : "pack";

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const fileIssue = artworkError(data.get("artwork"));
    if (fileIssue) {
      setStatus({ message: fileIssue, error: true });
      return;
    }
    if (!String(data.get("phone") || "").trim() && !String(data.get("email") || "").trim()) {
      setStatus({ message: "Enter a phone number or email so we can reply.", error: true });
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/quote", { method: "POST", body: data });
      const result = await response.json();
      if (result.unconfigured) {
        setStatus({
          message:
            "Online delivery is unavailable. Download your brief to keep a copy. Keep any artwork file separately.",
          brief: quoteText(data),
        });
      } else if (!response.ok) {
        setStatus({ message: result.message, error: true });
      } else {
        setStatus({ message: "Your quote request was sent." });
        form.reset();
        setFileName("");
      }
    } catch {
      setStatus({ message: "The request could not be sent. Please try again.", error: true });
    } finally {
      setPending(false);
    }
  }

  const artworkInput = (
    <input
      id={fileId}
      name="artwork"
      type="file"
      accept={acceptedArtwork}
      onChange={(event) => {
        const file = event.target.files[0];
        setFileName(file?.name || "");
        const issue = artworkError(file);
        event.target.setCustomValidity(issue);
        if (issue) event.target.reportValidity();
      }}
    />
  );

  return (
    <form
      className={`quote-form ${compact ? "quote-compact" : "quote-full"}`}
      action="/api/quote"
      method="post"
      encType="multipart/form-data"
      onSubmit={submit}
    >
      <div className="g2">
        <Field
          name="name"
          label={compact ? "Name" : "Your name"}
          autoComplete="name"
          placeholder={compact ? "Your name" : undefined}
          required
        />
        {compact ? (
          <Field name="phone" label="Phone" type="tel" autoComplete="tel" placeholder="+91" required />
        ) : (
          <Field name="company" label="Company" autoComplete="organization" />
        )}
      </div>
      {!compact && (
        <>
          <div className="g2">
            <Field
              name="phone"
              label="Phone / WhatsApp"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
            />
            <Field name="email" label="Email" type="email" autoComplete="email" />
          </div>
          <fieldset className="field quote-options">
            <legend>What do you need printed?</legend>
            <div>
              {printServices.map(([value, label]) => (
                <label className="pill" key={value}>
                  <input
                    name="service"
                    type="checkbox"
                    value={value}
                    defaultChecked={value === defaultService}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}
      <div className="g2">
        {compact && (
          <Field label="What to print">
            {(id) => (
              <select name="service" id={id}>
                {printServices.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
        <Field name="quantity" label="Quantity" placeholder={compact ? "e.g. 5,000" : "e.g. 10,000"} />
        {!compact && <Field name="neededBy" label="Needed by" type="date" />}
      </div>
      {!compact && (
        <>
          <div className="g2">
            <Field name="size" label="Size" placeholder="e.g. 120 × 40 × 30 mm" />
            <Field label="Finish">
              {(id) => (
                <select id={id} name="finish">
                  {[
                    "Not sure yet",
                    "Matte lamination",
                    "Gloss lamination",
                    "Foil stamping",
                    "Spot UV",
                    "Embossing",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              )}
            </Field>
          </div>
          <Field label="Anything else?">
            {(id) => (
              <textarea
                id={id}
                name="notes"
                maxLength={2500}
                placeholder="Paper, colours, reorder of an old job…"
              />
            )}
          </Field>
        </>
      )}
      {compact ? (
        <div className="field">
          <label htmlFor={fileId}>Artwork (optional)</label>
          {artworkInput}
        </div>
      ) : (
        <label className="drop" htmlFor={fileId}>
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
          <strong>{fileName || "Upload artwork or a sample photo"}</strong>
          <span>PDF, AI, CDR, JPG or PNG · up to 3 MB</span>
          {artworkInput}
        </label>
      )}
      <input className="quote-trap" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <button className={`btn ${compact ? "btn-light" : "btn-ink"}`} type="submit" disabled={pending}>
        {pending ? "Sending…" : compact ? "Send for a quote" : "Send quote request"}
      </button>
      {status && (
        <div className="quote-status" role={status.error ? "alert" : "status"}>
          <p>{status.message}</p>
          {status.brief && (
            <button className="btn btn-light" type="button" onClick={() => downloadQuote(status.brief)}>
              Download quote brief
            </button>
          )}
        </div>
      )}
    </form>
  );
}
