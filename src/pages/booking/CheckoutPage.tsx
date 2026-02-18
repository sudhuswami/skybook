import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const Checkout = () => {
  const booking = useAppSelector((state) => state.booking);

  const navigate = useNavigate();
  const [accepted, setAccepted] = useState<boolean>(false);

  const baseFare = booking.selectedFlight?.price || 0;
  const seatPrice = booking.seats.length * 500;

  const priorityPrice = booking.addOns[0]?.name === "Priority Boarding" ? 300 : 0;

  const luggagePrice = booking.addOns.find(a => a.name.includes("Luggage"))?.price || 0;

  const total = baseFare + seatPrice + priorityPrice + luggagePrice;

  console.log("Checkout Booking State:", booking);
  const handlePay = () => {
    if (!accepted) return;
    alert("Payment Successful");
     navigate("/booking/confirmation");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        
        {/* LEFT SIDE */}
        <div style={styles.left}>

          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Contact Details</h2>
            <input style={styles.input} value={`${booking.passengers[0]?.firstName} ${booking.passengers[0]?.lastName}`} readOnly />
            <input style={styles.input} value={booking.passengers[0]?.email} readOnly />
            <input style={styles.input} value={booking.passengers[0]?.phone} readOnly />
          </div>

          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Payment Method</h2>

            <div style={styles.paymentBox}>
              <h4 style={{ marginBottom: 15 }}>
                Credit / Debit Card
              </h4>

              <input style={styles.input} placeholder="Card Holder Name" />
              <input style={styles.input} placeholder="Card Number" />

              <div style={styles.row}>
                <input style={styles.smallInput} placeholder="MM/YY" />
                <input style={styles.smallInput} placeholder="CVV" />
              </div>
            </div>
          </div>

          <div style={styles.policyBox}>
            <input
              type="checkbox"
              checked={accepted}
              onChange={() => setAccepted(!accepted)}
            />
            <span>
              I accept the Terms & Conditions and Privacy Policy
            </span>
          </div>

          <button
            style={{
              ...styles.payBtn,
              ...( !accepted ? styles.disabledBtn : {} )
            }}
            disabled={!accepted}
            onClick={handlePay}
          >
            Pay ₹{total} Now
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          <div style={styles.summaryCard}>
            <h3 style={{ marginBottom: 20 }}>Booking Summary</h3>

            <div style={styles.summaryRow}>
              <span>{booking.selectedFlight?.airline}</span>
              <span>₹{booking.selectedFlight?.price}</span>
            </div>

            {booking.seats.length > 0 && (
              <div style={styles.summaryRow}>
                <span>Seat ({booking.seats[0]})</span>
                <span>{booking.seats[0]}</span>
              </div>
            )}

            {booking.addOns.map((addon, index) => (
              <div key={index} style={styles.summaryRow}>
                <span>{addon.name}</span>
                <span>₹{addon.price}</span>
              </div>
            ))}


            <div style={styles.total}>
              <span>Total</span>
              <span>₹{booking.totalPrice}</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

const styles: { [key: string]: any } = {
  wrapper: {
    background: "#f8fafc",
    minHeight: "100vh",
    padding: "60px 30px",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "40px",
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },

  right: {
    position: "sticky",
    top: "40px",
    height: "fit-content",
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
  },

  smallInput: {
    flex: 1,
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
  },

  row: {
    display: "flex",
    gap: "15px",
  },

  paymentBox: {
    background: "#f1f5f9",
    padding: "20px",
    borderRadius: "12px",
  },

  policyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
  },

  payBtn: {
    padding: "18px",
    borderRadius: "14px",
    border: "none",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
  },

  disabledBtn: {
    background: "#cbd5e1",
    boxShadow: "none",
    cursor: "not-allowed",
  },

  summaryCard: {
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "14px",
    color: "#475569",
  },

  divider: {
    margin: "20px 0",
    opacity: 0.2,
  },

  total: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "20px",
    fontWeight: 700,
  },
};

export default Checkout;
