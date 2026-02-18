type FlightCardProps = {
  airline: string;
  departure: string;
  arrival: string;
  price: number;
  duration: string;
};

const FlightCard = ({
  airline,
  departure,
  arrival,
  price,
  duration,
}: FlightCardProps) => {
  return (
    <div style={styles.card}>
      <div style={styles.left}>
        <div style={styles.airline}>{airline}</div>

        <div style={styles.timeRow}>
          <div>
            <div style={styles.time}>{departure}</div>
            <div style={styles.city}>DEL</div>
          </div>

          <div style={styles.middle}>
            <div style={styles.duration}>{duration}</div>
            <div style={styles.line}></div>
          </div>

          <div>
            <div style={styles.time}>{arrival}</div>
            <div style={styles.city}>BLR</div>
          </div>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.price}>₹ {price}</div>
        <button style={styles.button}>Select</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    marginBottom: "20px",
    transition: "all 0.2s ease",
  },

  left: {
    flex: 1,
  },

  airline: {
    fontWeight: 600,
    marginBottom: "12px",
    fontSize: "16px",
  },

  timeRow: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
  },

  time: {
    fontSize: "20px",
    fontWeight: 700,
  },

  city: {
    fontSize: "12px",
    color: "#64748b",
  },

  middle: {
    textAlign: "center" as const,
  },

  duration: {
    fontSize: "12px",
    color: "#64748b",
    marginBottom: "6px",
  },

  line: {
    width: "100px",
    height: "2px",
    background: "#cbd5e1",
  },

  right: {
    textAlign: "right" as const,
  },

  price: {
    fontSize: "22px",
    fontWeight: 700,
    marginBottom: "10px",
    color: "#1e3a8a",
  },

  button: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default FlightCard;
