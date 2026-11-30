"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/css";
import styles from "./Button.module.css";

interface CopyButtonProps {
  value: string;
  label: string;
  /** Announced to screen readers once the value is on the clipboard. */
  copiedMessage: string;
  className?: string;
}

const RESET_AFTER_MS = 2000;

/**
 * Copies a value to the clipboard and confirms it in place. If the clipboard
 * isn't available, nothing changes: the value is always shown as text nearby.
 */
export function CopyButton({ value, label, copiedMessage, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), RESET_AFTER_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked; the visible text can still be selected.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cx(styles.button, styles.secondary, styles.md, className)}
    >
      {copied ? "Copied" : label}
      <span className="sr-only" aria-live="polite">
        {copied ? copiedMessage : ""}
      </span>
    </button>
  );
}
