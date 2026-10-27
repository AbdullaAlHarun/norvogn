"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import styles from "../preview.module.css";

type ActionDemoProps = {
  showLabel: string;
  hideLabel: string;
  feedback: string;
};

export function ActionDemo({ showLabel, hideLabel, feedback }: ActionDemoProps) {
  const [expanded, setExpanded] = useState(false);
  const feedbackId = useId();

  return (
    <div>
      <Button
        arrow
        aria-expanded={expanded}
        aria-controls={feedbackId}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? hideLabel : showLabel}
      </Button>
      <p id={feedbackId} role="status" className={styles.feedback}>
        {expanded ? feedback : ""}
      </p>
    </div>
  );
}
