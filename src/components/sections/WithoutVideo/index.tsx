"use client";

/** One line between the prices and the guarantee: a red-edged strip, or two
 *  plain lines on phones. */

import { useRef } from "react";
import { useArrive, WHOLE_IN_VIEW } from "@/components/sections/_shared/useArrive";
import s from "./WithoutVideo.module.css";

export default function WithoutVideo() {
  const ref = useRef<HTMLElement>(null);
  useArrive(ref, s.armed, s.shown, WHOLE_IN_VIEW);
  return (
    <section ref={ref} className={s.section}>
      <p className={s.strip}>
        <span>Without video, <b>78%</b> of your prospects</span>{" "}
        <span>will never talk to sales.</span>
      </p>
    </section>
  );
}
