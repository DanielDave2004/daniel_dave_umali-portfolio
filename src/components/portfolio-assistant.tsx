"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { BotMessageSquare } from "lucide-react";

const PortfolioAssistantDialog = dynamic(
  () =>
    import("@/components/portfolio-assistant-dialog").then(
      (module) => module.PortfolioAssistantDialog,
    ),
  {
    ssr: false,
    loading: () => (
      <span className="assistant-loading" role="status">
        Loading assistant…
      </span>
    ),
  },
);

export function PortfolioAssistantButton() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        className="icon-button assistant-trigger"
        title="AI Portfolio Assistant"
        aria-label="Open AI Portfolio Assistant"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
      >
        <BotMessageSquare size={20} />
      </button>
      {loaded && <PortfolioAssistantDialog open={open} onClose={close} />}
    </>
  );
}
