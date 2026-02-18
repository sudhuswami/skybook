const SkeletonCard = () => {
  return (
    <div style={styles.card}>
      <div style={styles.left}>
        <div style={styles.airline}></div>
        <div style={styles.time}></div>
      </div>

      <div style={styles.right}>
        <div style={styles.price}></div>
        <div style={styles.button}></div>
      </div>
    </div>
  );
};

const shimmer = {
  background:
    "linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)",
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite",
};

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px 30px",
    borderRadius: "14px",
    background: "white",
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  },

  left: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
    width: "40%",
  },

  airline: {
    height: "18px",
    width: "150px",
    borderRadius: "6px",
    ...shimmer,
  },

  time: {
    height: "14px",
    width: "120px",
    borderRadius: "6px",
    ...shimmer,
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  price: {
    height: "18px",
    width: "80px",
    borderRadius: "6px",
    ...shimmer,
  },

  button: {
    height: "36px",
    width: "90px",
    borderRadius: "8px",
    ...shimmer,
  },
};

export default SkeletonCard;
