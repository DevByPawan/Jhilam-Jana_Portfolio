"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ExpandableListProps<T> {
  items: T[];
  initialLimit: number;
  label: string;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  listClassName?: string;
}

export function ExpandableList<T>({
  items,
  initialLimit,
  label,
  renderItem,
  className,
  listClassName,
}: ExpandableListProps<T>) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (items.length <= initialLimit) {
    return (
      <div className={listClassName}>
        {items.map((item, index) => renderItem(item, index))}
      </div>
    );
  }

  const visibleItems = items.slice(0, initialLimit);
  const hiddenItems = items.slice(initialLimit);
  const remainingCount = items.length - initialLimit;

  return (
    <div className={className}>
      <div className={listClassName}>
        {visibleItems.map((item, index) => renderItem(item, index))}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className={listClassName}>
              {hiddenItems.map((item, index) => renderItem(item, index + initialLimit))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center pt-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          className="h-8 px-4 text-xs font-medium text-muted-foreground hover:text-accent hover:border-accent/40 bg-background/50 transition-all duration-200"
        >
          {isExpanded ? "Show Less" : `Show ${remainingCount} More ${label}`}
        </Button>
      </div>
    </div>
  );
}
