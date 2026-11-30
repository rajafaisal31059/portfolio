import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/css";
import { Tape, type TapePosition } from "./Tape";
import styles from "./PaperCard.module.css";

interface PaperCardProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "article" | "li" | "section";
  tape?: TapePosition;
  children: ReactNode;
}

/** A cut-paper card with a hard offset shadow, optionally taped down. */
export function PaperCard({ as: Tag = "div", tape, className, children, ...rest }: PaperCardProps) {
  return (
    <Tag className={cx(styles.card, className)} {...rest}>
      {tape && <Tape position={tape} />}
      {children}
    </Tag>
  );
}
