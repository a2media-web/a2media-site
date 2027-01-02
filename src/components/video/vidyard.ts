/* Small wrapper around Vidyard's v4 embed script. Loads it once, on first use. */

export type VidyardPlayer = {
  play: () => void;
  pause: () => void;
  disableCaption: () => void;
  on: (event: string, cb: (...args: unknown[]) => void) => void;
};
type VidyardApi = {
  renderPlayer: (img: HTMLImageElement) => Promise<VidyardPlayer>;
  destroyPlayer: (player: VidyardPlayer) => void;
};
declare global {
  interface Window {
    VidyardV4?: { api?: VidyardApi };
  }
}

const SRC = "https://play.vidyard.com/embed/v4.js";
let loading: Promise<VidyardApi> | null = null;

function loadVidyard(): Promise<VidyardApi> {
  loading ??= new Promise<VidyardApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SRC;
    script.async = true;
    script.onerror = () => {
      loading = null; // let the next attempt try again
      reject(new Error("Vidyard player did not load"));
    };
    document.head.appendChild(script);
    const started = Date.now();
    const wait = window.setInterval(() => {
      const api = window.VidyardV4?.api;
      if (api) {
        window.clearInterval(wait);
        resolve(api);
      } else if (Date.now() - started > 15000) {
        window.clearInterval(wait);
        loading = null;
        reject(new Error("Vidyard player did not load"));
      }
    }, 50);
  });
  return loading;
}

/* Puts a player inside `host`. Returns a function that removes it. */
export function mountVidyard(
  host: HTMLElement,
  uuid: string,
  settings: Record<string, string>,
  onPlayer: (player: VidyardPlayer) => void,
  onError?: () => void,
): () => void {
  let gone = false;
  let player: VidyardPlayer | null = null;
  const holder = document.createElement("div");
  host.appendChild(holder);

  loadVidyard()
    .then((api) => {
      if (gone) return;
      const img = document.createElement("img");
      img.alt = "";
      // Vidyard swaps this image for the player. A 1px image avoids its
      // default thumbnail, which can be a 1 to 4 MB animated file.
      img.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
      img.className = "vidyard-player-embed";
      const all: Record<string, string> = { uuid, v: "4", type: "inline", ...settings };
      for (const key of Object.keys(all)) img.setAttribute(`data-${key}`, all[key]);
      holder.appendChild(img);
      return api.renderPlayer(img).then((p) => {
        if (gone) {
          try { api.destroyPlayer(p); } catch { /* already removed */ }
          return;
        }
        player = p;
        onPlayer(p);
      });
    })
    .catch(() => {
      if (!gone) onError?.();
    });

  return () => {
    gone = true;
    const p = player;
    if (p) {
      try { window.VidyardV4?.api?.destroyPlayer(p); } catch { /* already removed */ }
    }
    holder.remove();
  };
}
