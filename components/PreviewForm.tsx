"use client";
import { useState } from "react";

export type Field = { name: string; label: string; type?: "text" | "email" | "select" | "textarea"; options?: string[]; autoComplete?: string };

/** A working form that is not connected to anything yet: it checks the fields and then says so. */
export function PreviewForm({ fields, action, done }: { fields: Field[]; action: string; done: string }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="form form-done" role="status">
        <h2>This is where it continues</h2>
        <p>{done} Nothing you typed was sent or saved.</p>
        <button type="button" className="button button-quiet" onClick={() => setSent(false)}>Back to the form</button>
      </div>
    );
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      {fields.map(({ name, label, type = "text", options, autoComplete }) => (
        <label key={name}>
          {label}
          {type === "select" ? (
            <select name={name}>{options?.map((o) => <option key={o}>{o}</option>)}</select>
          ) : type === "textarea" ? (
            <textarea name={name} rows={5} required />
          ) : (
            <input name={name} type={type} autoComplete={autoComplete} required />
          )}
        </label>
      ))}
      <button className="button button-main" type="submit">{action}</button>
    </form>
  );
}
