import { memo } from "react";
import { motion } from "framer-motion";

/**
 * Isolated memoized perpetual micro-interaction indicating active cold-chain harvest batches.
 */
export const PerpetualHarvestPulse = memo(function PerpetualHarvestPulse() {
  return (
    <span className="relative inline-flex items-center justify-center w-2.5 h-2.5" aria-hidden="true">
      <motion.span
        className="absolute inset-0 rounded-full bg-[var(--color-primary)]"
        animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
    </span>
  );
});
