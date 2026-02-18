import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const Confirmation = () => {
  const navigate = useNavigate();
  const booking = useAppSelector((state) => state.booking);

  if (!booking.selectedFlight) {
    return <h2 style={{ textAlign: "center" }}>No booking found</h2>;
  }

  const { selectedFlight, passengers, seats, addOns, totalPrice } = booking;

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.successIcon}>✓</div>

        <h1 style={styles.title}>Booking Confirmed</h1>
        <p style={styles.subtitle}>
          Your flight has been successfully booked.
        </p>

        {/* Flight Details */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Flight Details</h3>
          <p>
            {selectedFlight.airline} | {selectedFlight.origin} →{" "}
            {selectedFlight.destination}
          </p>
          <p>
            Departure: {selectedFlight.departureTime} | Arrival:{" "}
            {selectedFlight.arrivalTime}
          </p>
        </div>

        {/* Passengers */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Passengers</h3>
          {passengers.map((p) => (
            <p key={p.id}>
              {p.firstName} {p.lastName} ({p.email})
            </p>
          ))}
        </div>

        {/* Seats */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Selected Seats</h3>
          {seats.length > 0 ? (
            seats.map((seat, index) => <p key={index}>{seat}</p>)
          ) : (
            <p>No seats selected</p>
          )}
        </div>

        {/* AddOns */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Add-Ons</h3>
          {addOns.length > 0 ? (
            addOns.map((addon, index) => <p key={index}>{addon.name}</p>)
          ) : (
            <p>No add-ons selected</p>
          )}
        </div>

        {/* Total */}
        <div style={styles.totalBox}>
          <span>Total Paid</span>
          <span style={styles.totalAmount}>₹{totalPrice}</span>
        </div>

        <button style={styles.button} onClick={() => navigate("/search")}>
          Book Another Flight
        </button>
      </div>
    </div>
  );
};


const styles: { [key: string]: any } = {
  wrapper: {
    background: "#f8fafc",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },

  card: {
    width: "100%",
    maxWidth: "700px",
    background: "white",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
    textAlign: "center",
  },

  successIcon: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "white",
    fontSize: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 25px",
    fontWeight: 700,
  },

  title: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "10px",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    marginBottom: "35px",
  },

  section: {
    marginBottom: "25px",
    textAlign: "left",
  },

  sectionTitle: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "8px",
    color: "#1e293b",
  },

  reference: {
    fontSize: "20px",
    fontWeight: 700,
    letterSpacing: "1px",
    background: "#f1f5f9",
    padding: "10px 15px",
    borderRadius: "8px",
    display: "inline-block",
  },

  totalBox: {
    marginTop: "30px",
    padding: "20px",
    background: "#f1f5f9",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
    fontWeight: 600,
  },

  totalAmount: {
    fontSize: "20px",
    color: "#2563eb",
  },

  button: {
    marginTop: "30px",
    padding: "16px",
    width: "100%",
    borderRadius: "12px",
    border: "none",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
  },
};

export default Confirmation;
