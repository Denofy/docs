/** Docusaurus puts this around every page. It adds a notice at the bottom, until it is closed. */
import React, { useEffect, useState, type ReactNode } from "react";

const KEY = "denofy.cookie-notice";

function CookieNotice() {
  // Closed at first, because the finished pages are the same for everyone. The browser knows whether it was closed before.
  const [open, setOpen] = useState(false);
  useEffect(() => { try { setOpen(localStorage.getItem(KEY) !== "closed"); } catch { /* storage blocked: it could never be closed for good */ } }, []);
  if (!open) return null;
  const close = () => { try { localStorage.setItem(KEY, "closed"); } catch { /* storage blocked */ } setOpen(false); };
  return (
    <section className="cookie-notice" aria-label="Cookies">
      <p>These pages set no cookies and don't track you. Your browser only remembers your settings here, such as light or dark. <a href="https://denofy.com/privacy">Privacy</a></p>
      <button type="button" className="button button--primary button--sm" onClick={close}>Got it</button>
    </section>
  );
}

export default function Root({ children }: { children: ReactNode }) {
  return <>{children}<CookieNotice /></>;
}
