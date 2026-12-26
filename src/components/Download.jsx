import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

export function Download({ resume }) {
  const [busy, setBusy] = useState(false);
  const filename = resume.pdf.filename;

  async function download(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const link = document.createElement("a");
    link.download = filename;
    link.href = event.currentTarget.href;
    try {
      const { createResumePdf } = await import("../resumePdf");
      const data = await createResumePdf(resume);
      const url = URL.createObjectURL(new Blob([data], { type: "application/pdf" }));
      link.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      // Keep the same-origin build copy when dynamic loading is unavailable.
    } finally {
      setBusy(false);
    }
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <a className="download" href={process.env.PUBLIC_URL + "/static/" + filename}
      download={filename} onClick={download} aria-busy={busy}>
      <FontAwesomeIcon icon={faDownload} />
      {busy ? "Preparing PDF…" : "Download PDF"}
    </a>
  );
}
