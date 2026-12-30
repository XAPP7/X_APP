"use client";

import { useState } from "react";

/** Links to the first open channel. Until there is one, it says so instead of leading nowhere. */
export function ContactButton({ href }: { href: string | null }) {
  const [asked, setAsked] = useState(false);

  if (href) {
    return (
      <a href={href} className="btn btn-solid">
        Contact us
      </a>
    );
  }

  return (
    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
      <button type="button" className="btn btn-solid" onClick={() => setAsked(true)}>
        Contact us
      </button>
      <p role="status" className="max-w-[40ch] text-[#b8b8b8]">
        {asked && "Our contact channels aren’t open yet. They will be listed here as soon as they are."}
      </p>
    </div>
  );
}
