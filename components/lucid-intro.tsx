"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, X } from "lucide-react";

export type IntroPreference = "once" | "skip" | "always";
export const INTRO_PREFERENCE_KEY = "lucid-intro-preference";
const INTRO_SEEN_KEY = "lucid-intro-seen";

function readLocal(key: string) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function writeLocal(key: string, value: string) {
  try { window.localStorage.setItem(key, value); } catch { /* Intro must never block the app. */ }
}

type LucidIntroProps = {
  preference: IntroPreference;
  onComplete?: () => void;
};

export default function LucidIntro({ preference, onComplete }: LucidIntroProps) {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shouldShow = preference === "always" || (preference === "once" && !readLocal(INTRO_SEEN_KEY));
    setReducedMotion(media.matches);
    if (!shouldShow) return;

    setVisible(true);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, [preference]);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      finish();
      return;
    }
    const timer = window.setTimeout(finish, 3850);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  function finish() {
    writeLocal(INTRO_SEEN_KEY, "1");
    setVisible(false);
    onComplete?.();
  }

  if (!visible) return null;

  return (
    <div className={`lucid-intro ${reducedMotion ? "is-reduced" : ""}`} role="dialog" aria-label="LUCID introduction">
      <div className="intro-atmosphere" />
      <div className="intro-fragments" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="intro-composition">
        <div className="intro-signal" aria-hidden="true">
          <span className="intro-signal-line" />
          <svg viewBox="0 0 520 120" preserveAspectRatio="none">
            <path className="intro-wave intro-wave-back" d="M0 60 C50 60 66 60 92 59 C117 58 129 34 150 35 C174 36 180 83 204 84 C230 85 236 57 260 60 C282 63 286 76 310 76 C335 76 338 41 360 41 C387 41 394 78 420 78 C450 78 460 60 520 60" />
            <path className="intro-wave" d="M0 60 C50 60 66 60 92 59 C117 58 129 34 150 35 C174 36 180 83 204 84 C230 85 236 57 260 60 C282 63 286 76 310 76 C335 76 338 41 360 41 C387 41 394 78 420 78 C450 78 460 60 520 60" />
          </svg>
        </div>
        <div className="intro-mark"><div className="intro-mark-orbit" /><div className="intro-mark-core"><AudioLines size={38} strokeWidth={1.35} /></div></div>
        <div className="intro-copy">
          <div className="intro-wordmark">lucid<span>.</span></div>
          <div className="intro-tagline">Think clearly. Speak with intent.</div>
        </div>
      </div>
      <button className="intro-skip" onClick={finish} aria-label="Skip introduction"><X size={14} /> Skip intro</button>
    </div>
  );
}
