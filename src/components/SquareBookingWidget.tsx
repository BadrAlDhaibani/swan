"use client";

import { useEffect, useRef, useState } from "react";

const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * Square's embed script writes its booking iframe with `document.write`, which
 * does nothing useful once React has rendered the page. So the script runs in
 * its own small document (an `srcdoc` iframe) where it behaves exactly as on a
 * plain HTML page. That document is same-origin, so its height can be read and
 * the frame grown to fit, avoiding a scroll area inside a scrolling page.
 */
export function SquareBookingWidget({ src, title }: { src: string; title: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;background:transparent}</style></head><body><script src="${escapeAttr(src)}"></script></body></html>`;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;

    const attach = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      setLoaded(true);
      const measure = () => {
        const h = doc.documentElement.scrollHeight;
        if (h > 0) setHeight(h);
      };
      measure();
      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(doc.body);
    };

    // On a full page load the frame can finish before React hydrates and
    // attaches handlers, so check for that as well as listening for `load`.
    const doc = frame.contentDocument;
    if (doc?.URL === "about:srcdoc" && doc.readyState === "complete") attach();
    frame.addEventListener("load", attach);
    return () => {
      frame.removeEventListener("load", attach);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      {!loaded && (
        <p className="absolute inset-x-0 top-10 text-center text-espresso-soft" role="status">
          Loading online booking&hellip;
        </p>
      )}
      <iframe
        ref={frameRef}
        title={title}
        srcDoc={srcDoc}
        className="block w-full border-0"
        // Until the widget reports its size, fill most of the screen.
        style={{ height: height ?? undefined, minHeight: height ? undefined : "80svh" }}
      />
    </div>
  );
}
