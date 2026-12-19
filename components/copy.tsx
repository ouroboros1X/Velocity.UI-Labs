// Modified for local previews to copy examples without a hosted session.
"use client";

import { Check, Clipboard } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export default function Copy({ content }: { content: string }) {
  const [isCopied, setIsCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  return (
    <Button variant="secondary" size="sm" onClick={handleCopy} aria-label="Copy code">
      {isCopied ? (
        <Check className="w-3 h-3" />
      ) : (
        <Clipboard className="w-3 h-3" />
      )}
    </Button>
  );
}
