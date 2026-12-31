"use client";

/** One red-edged line between the prices and the guarantee. */

import { useRef } from "react";
import { useArrive, WHOLE_IN_VIEW } from "@/components/sections/_shared/useArrive";
import s from "./WithoutVideo.module.css";

export default function WithoutVideo() {
  const ref = useRef<HTMLElement>(null);
  useArrive(ref, s.armed, s.shown, WHOLE_IN_VIEW);
  return (
    <section ref={ref} className={s.section}>
      <p className={s.strip}>
        Without video, <b>78%</b> of your prospects will never talk to sales.
      </p>
    </section>
  );
}
