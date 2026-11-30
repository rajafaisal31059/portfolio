import { cx } from "@/lib/css";
import styles from "./ChipList.module.css";

interface ChipListProps {
  items: readonly string[];
  /** Read out to screen readers before the list, e.g. "Tech stack". */
  label: string;
  className?: string;
}

/** A wrapping row of paper tags, used for tech stacks and skills. */
export function ChipList({ items, label, className }: ChipListProps) {
  return (
    <ul role="list" aria-label={label} className={cx(styles.list, className)}>
      {items.map((item) => (
        <li key={item} className={styles.chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}
