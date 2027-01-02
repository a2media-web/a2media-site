"use client";

/* The two ways the site plays a Vidyard video. Both fill their parent, which
   needs `position: relative` and `overflow: hidden`. Each video needs a still
   at public/video-stills/<vidyard id>.webp. */

import { memo, useEffect, useRef, useState } from "react";
import { mountVidyard, type VidyardPlayer } from "./vidyard";
import styles from "./VidyardPlayer.module.css";

const stillSrc = (id: string) => `/video-stills/${id}.webp`;

/* Silent, looping and never counted as a view. The still stays up until the
   video moves, and is all that shows when `mounted` is false. */
export const VidyardPreview = memo(function VidyardPreview({
  id,
  mounted,
  playing,
}: {
  id: string;
  mounted: boolean;
  playing: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<VidyardPlayer | null>(null);
  const wanted = useRef(playing);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    wanted.current = playing;
    if (playing) player.current?.play();
    else player.current?.pause();
  }, [playing]);

  useEffect(() => {
    const host = box.current;
    if (!mounted || !host) return;
    const remove = mountVidyard(
      host,
      id,
      { autoplay: "1", muted: "1", loop: "1", hidden_controls: "1", disable_analytics: "1" },
      (p) => {
        player.current = p;
        p.on("timeupdate", () => setReady(true));
        // Vidyard may start on its own after the visitor has moved on.
        p.on("play", () => {
          if (!wanted.current) p.pause();
        });
        if (wanted.current) p.play();
        else p.pause();
      },
    );
    return () => {
      player.current = null;
      setReady(false);
      remove();
    };
  }, [mounted, id]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.still} src={stillSrc(id)} alt="" loading="lazy" />
      <div ref={box} className={styles.preview} data-ready={ready || undefined} aria-hidden inert />
    </>
  );
});

/* The full player: starts with sound, captions off, and counts as a view.
   Vidyard shows its own thumbnail while loading. Those can be animated clips of
   the opening, which looks like the video playing and then restarting, so our
   still covers the player until the real video is moving. */
export function VidyardPopup({ id }: { id: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const safari = "GestureEvent" in window; // also every browser on iPhone
    let timer = 0;
    let remove = () => {};
    const start = (attempt: number) => {
      let started = false;
      remove = mountVidyard(
        host,
        id,
        { autoplay: "1", color: "5A33FF" },
        (p) => {
          p.on("timeupdate", () => {
            if (started) return;
            started = true;
            // Only sent once, so the CC button still works.
            p.disableCaption();
            setReady(true);
          });
          timer = window.setTimeout(
            () => {
              if (started) return;
              // If the browser blocks autoplay, uncover the player's play button.
              if (!safari || attempt > 0) setReady(true);
              // Safari sometimes loads two seconds of a video and then hangs.
              // Nothing sent to the player fixes that, but loading it again does.
              if (safari && attempt < 2) {
                remove();
                start(attempt + 1);
              }
            },
            safari ? 2500 : 3500,
          );
        },
        () => setFailed(true),
      );
    };
    start(0);
    return () => {
      window.clearTimeout(timer);
      remove();
    };
  }, [id]);

  return (
    <>
      <div ref={box} className={styles.popup} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.cover} src={stillSrc(id)} alt="" data-gone={ready || undefined} />
      {failed ? (
        <div className={styles.failed}>
          <a href={`https://share.vidyard.com/watch/${id}`} target="_blank" rel="noreferrer">
            Watch this video on Vidyard
          </a>
        </div>
      ) : null}
    </>
  );
}
