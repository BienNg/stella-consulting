"use client";

import { useState } from "react";
import { cookie } from "@/content/site";
import { Open } from "./ui";

/**
 * Consent banner UI only. The page loads no tracking, so the choice is kept in
 * React state and nothing is written to cookies or storage.
 * [OPEN: lawyer to check; load tracking only as the lawyer advises]
 */
export function CookieBanner() {
  const [open, setOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ preferences: false, statistics: false, marketing: false });

  if (!open) return null;
  const close = () => setOpen(false);

  return (
    <div className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <h2 id="cookie-title">{cookie.title}</h2>
      {showSettings && (
        <div className="cookie__cats">
          {cookie.categories.map((c) => (
            <label key={c.id}>
              <input
                type="checkbox"
                checked={c.locked ? true : prefs[c.id]}
                disabled={c.locked}
                onChange={(e) => setPrefs((p) => ({ ...p, [c.id]: e.target.checked }))}
              />
              {c.label}
            </label>
          ))}
        </div>
      )}
      <div className="cookie__btns">
        <button type="button" className="is-primary" onClick={close}>
          {cookie.buttons.accept}
        </button>
        <button type="button" onClick={close}>
          {cookie.buttons.reject}
        </button>
        {showSettings ? (
          <button type="button" onClick={close}>
            {cookie.buttons.save}
          </button>
        ) : (
          <button type="button" onClick={() => setShowSettings(true)}>
            {cookie.buttons.settings}
          </button>
        )}
      </div>
      <Open block>{cookie.open}</Open>
    </div>
  );
}
