import styles from "./PoolTable.module.css";

/** Ball positions on a 300 x 420 table, drawn the way papercue draws its levels. */
const BALL_RADIUS = 10;
const SHADOW_OFFSET = { x: 2, y: 3 };

const balls = [
  { x: 190, y: 110, fill: "var(--color-mustard)" },
  { x: 222, y: 262, fill: "var(--color-mustard)" },
  { x: 78, y: 322, fill: "var(--color-mustard)" },
  { x: 150, y: 140, fill: "var(--color-ink)" },
  { x: 215, y: 185, fill: "var(--color-tomato)" },
] as const;

const pockets = [
  [34, 34],
  [266, 34],
  [28, 210],
  [272, 210],
  [34, 386],
  [266, 386],
] as const;

const cueBall = { x: 175, y: 345 };
const targetBall = { x: 110, y: 200 };
/** Where the cue ball touches the target: one ball-width back along the pot line. */
const ghostBall = { x: 118, y: 218 };

/**
 * A paper-cut pool table mid-shot, with papercue's aim preview: the dotted line
 * shows where the cue ball goes, the dashed line shows the red into the pocket.
 */
export function PoolTable() {
  return (
    <svg
      viewBox="0 0 300 420"
      role="img"
      aria-labelledby="pool-table-title"
      className={styles.table}
    >
      <title id="pool-table-title">
        A paper-cut pool table with an aim preview: the cue ball is lined up to send a red ball into
        the top-left pocket.
      </title>

      <rect x="15" y="17" width="280" height="400" rx="26" fill="rgb(47 42 36 / 0.18)" />
      <rect x="10" y="10" width="280" height="400" rx="26" fill="var(--color-rail)" />
      <rect x="28" y="28" width="244" height="364" rx="14" fill="var(--color-teal)" />
      <line
        x1="28"
        y1="300"
        x2="272"
        y2="300"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeDasharray="2 5"
      />

      <g fill="var(--color-ink)">
        {pockets.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="14" />
        ))}
      </g>
      <circle cx="34" cy="34" r="18" fill="none" stroke="var(--color-mustard)" strokeWidth="5" />

      <line
        className={styles.potLine}
        x1={targetBall.x - 4}
        y1={targetBall.y - 9}
        x2="42"
        y2="51"
        stroke="var(--color-mustard)"
        strokeWidth="3.5"
        strokeDasharray="8 6"
      />
      <line
        className={styles.aimLine}
        x1={cueBall.x - 4}
        y1={cueBall.y - 9}
        x2={ghostBall.x + 4}
        y2={ghostBall.y + 9}
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="0.1 7"
        strokeLinecap="round"
      />

      <g fill="rgb(47 42 36 / 0.3)">
        {[...balls, targetBall, cueBall].map(({ x, y }) => (
          <circle
            key={`shadow-${x}-${y}`}
            cx={x + SHADOW_OFFSET.x}
            cy={y + SHADOW_OFFSET.y}
            r={BALL_RADIUS}
          />
        ))}
      </g>
      {balls.map(({ x, y, fill }) => (
        <circle key={`ball-${x}-${y}`} cx={x} cy={y} r={BALL_RADIUS} fill={fill} />
      ))}

      <circle
        cx={ghostBall.x}
        cy={ghostBall.y}
        r={BALL_RADIUS}
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <circle cx={targetBall.x} cy={targetBall.y} r={BALL_RADIUS + 3} fill="#fff" />
      <circle cx={targetBall.x} cy={targetBall.y} r={BALL_RADIUS} fill="var(--color-tomato)" />
      <circle cx={cueBall.x} cy={cueBall.y} r={BALL_RADIUS} fill="var(--color-card)" />

      <g strokeLinecap="round">
        <line x1="182" y1="360" x2="184" y2="365" stroke="var(--color-tomato)" strokeWidth="7" />
        <line x1="185" y1="367" x2="199" y2="399" stroke="var(--color-cue-wood)" strokeWidth="7" />
        <line x1="199" y1="399" x2="206" y2="415" stroke="var(--color-cue-butt)" strokeWidth="8" />
      </g>
    </svg>
  );
}
