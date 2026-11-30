import { useState } from "react";
import Image from "@/components/common/Image";
import Link from "@/components/common/Link";
import { SCHOOLS_IMG } from "./schoolsData";

/** Figma "Sticky buddy": a helper pinned to the bottom-right of the viewport. One character per page. */
export function SchoolBuddy() {
  const [open, setOpen] = useState(true);
  return (
    <aside className="fs-buddy" aria-label="Master, your Kalqy guide">
      {open && (
        <div className="fs-buddy__bubble">
          <div className="fs-buddy__head">
            <span className="fs-buddy__name">
              <i aria-hidden="true" />
              Master
            </span>
            <button type="button" className="fs-buddy__close" onClick={() => setOpen(false)} aria-label="Dismiss message">
              ×
            </button>
          </div>
          <p>Learning takes patience. Shall we begin?</p>
          <Link href="#demo" className="fs-buddy__action">
            Book a demo &nbsp;↗
          </Link>
        </div>
      )}
      <span className="fs-buddy__character" aria-hidden="true">
        <Image src={`${SCHOOLS_IMG}/master.webp`} alt="" width={531} height={817} loading="lazy" />
      </span>
    </aside>
  );
}
