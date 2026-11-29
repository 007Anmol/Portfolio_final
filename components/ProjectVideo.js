"use client";

import { useId, useRef, useState } from "react";

function getYouTubeId(link) {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const host = url.hostname.replace(/^www\./, "");
    const [, page, pathId] = url.pathname.split("/");
    let id = null;

    if (host === "youtu.be") {
      id = page;
    } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
      if (page === "watch") id = url.searchParams.get("v");
      if (["embed", "shorts", "live"].includes(page)) id = pathId;
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export default function ProjectVideo({ name, video }) {
  const dialog = useRef(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const youtubeId = getYouTubeId(video.youtube);

  if (!youtubeId && !video.src) return null;

  function openPreview() {
    setHasError(false);
    dialog.current.showModal();
    setIsOpen(true);
  }

  return (
    <>
      <button type="button" className="project-video-trigger" onClick={openPreview}
        aria-haspopup="dialog" aria-label={`Watch preview for ${name}`}>
        <span aria-hidden="true">▶</span> Watch preview
      </button>
      <dialog ref={dialog} className="project-video-dialog" aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}>
        <div className="project-video-header">
          <h4 id={titleId}>{name}</h4>
          <form method="dialog">
            <button type="submit" className="project-video-close" autoFocus>Close</button>
          </form>
        </div>
        {isOpen && youtubeId && (
          <>
            <iframe className="project-video-embed"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?playsinline=1`}
              title={`Video preview for ${name}`} referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            <p><a className="text-link" href={`https://www.youtube.com/watch?v=${youtubeId}`}
              target="_blank" rel="noreferrer">Watch on YouTube ↗</a></p>
          </>
        )}
        {isOpen && !youtubeId && (
          <>
            <video controls playsInline preload="metadata" src={video.src} poster={video.poster}
              aria-label={`Video preview for ${name}`} onError={() => setHasError(true)}>
              {video.captions && (
                <track kind="captions" src={video.captions} srcLang="en" label="English" />
              )}
            </video>
            {hasError && <p role="status">The video could not be loaded. <a className="text-link" href={video.src}>Open video directly</a></p>}
          </>
        )}
      </dialog>
    </>
  );
}
