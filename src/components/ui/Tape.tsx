import { cx } from "@/lib/css";
import styles from "./Tape.module.css";

export type TapePosition = "top" | "top-left" | "top-right";

/** A strip of washi tape holding a paper card in place. Purely decorative. */
export function Tape({ position = "top" }: { position?: TapePosition }) {
  return <span aria-hidden="true" className={cx(styles.tape, styles[position])} />;
}
