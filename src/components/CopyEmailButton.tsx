"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <button
      type="button"
      id="copy-email-button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" />
          Copied {email}
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-faint" />
          {email}
        </>
      )}
    </button>
  );
}
