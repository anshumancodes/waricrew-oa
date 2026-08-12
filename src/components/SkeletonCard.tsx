import * as React from "react";

export default function SkeletonCard({ radius }: { radius: number }) {
  return (
    <div
      style={{
        ...styles.card,
        borderRadius: radius,
      }}
    >
      <div style={styles.skeletonSmall} />
      <div style={styles.skeletonTitle} />
      <div style={styles.skeletonLine} />
      <div style={styles.skeletonLineShort} />
      <div style={styles.skeletonBottom} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    minHeight: 330,
    boxSizing: "border-box",
    padding: 28,
    border: "2.5px solid #171717",
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "6px 6px 0 #171717",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  skeletonSmall: {
    width: 100,
    height: 14,
    border: "2px solid #171717",
    borderRadius: 999,
    background: "#FFD229",
  },

  skeletonTitle: {
    width: "75%",
    height: 30,
    borderRadius: 5,
    background: "#E9E7DE",
    marginTop: 46,
  },

  skeletonLine: {
    width: "100%",
    height: 13,
    borderRadius: 5,
    background: "#E9E7DE",
    marginTop: 16,
  },

  skeletonLineShort: {
    width: "68%",
    height: 13,
    borderRadius: 5,
    background: "#E9E7DE",
    marginTop: 8,
  },

  skeletonBottom: {
    width: "30%",
    height: 25,
    borderRadius: 5,
    background: "#E9E7DE",
    marginTop: 42,
  },
};