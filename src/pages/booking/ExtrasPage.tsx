import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setAddOns, setSeats, updateTotalPrice } from "../../features/booking/bookingSlice";

const ExtrasPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const booking = useAppSelector((state) => state.booking);
  const baseFare = booking.selectedFlight?.price || 0;

  const [selectedSeat, setSelectedSeat] = useState(booking.seats[0] || "");
  const [priority, setPriority] = useState(booking.addOns.some(a => a.name === "Priority Boarding"));
  const luggageItem = booking.addOns.find(a =>a.name.includes("kg"));
  const [luggage, setLuggage] = useState(() => {
    if (!luggageItem) return "0";

    const kg = parseInt(luggageItem.name);
    return (kg / 15).toString();
  });


  const seatPrice = selectedSeat ? 500 : 0;
  const priorityPrice = priority ? 300 : 0;
  const luggagePrice = Number(luggage) * 800;
  const flight = useAppSelector((state) => state.booking.selectedFlight);
  
  const total =
    baseFare + seatPrice + priorityPrice + luggagePrice;
    
  const handleContinue = () => {
    if (!flight) return;

    const seatArray = selectedSeat ? [selectedSeat] : [];

    const addOnsArray = [];

    if (priority) {
      addOnsArray.push({
        name: "Priority Boarding",
        price: 300,
      });
    }

    if (Number(luggage) > 0) {
      const kg = Number(luggage) * 15;
      addOnsArray.push({
        name: `${kg}kg Luggage`,
        price: Number(luggage) * 800,
      });
    }

    const addOnTotal = addOnsArray.reduce(
      (sum, addon) => sum + addon.price,
      0
    );

    const newTotal =
      flight.price +
      (selectedSeat ? 500 : 0) +
      addOnTotal;

    dispatch(setSeats(seatArray));
    dispatch(setAddOns(addOnsArray));
    dispatch(updateTotalPrice(newTotal));

    navigate("/booking/checkout");
  };


  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add Extras</h2>

        {/* Seat Selection */}
        <div style={styles.section}>
          <h3>Select Seat (+ ₹500)</h3>
          <div style={styles.seatGrid}>
            {["A1", "A2", "B1", "B2"].map((seat) => (
              <button
                key={seat}
                onClick={() => setSelectedSeat(seat)}
                style={{
                  ...styles.seat,
                  ...(selectedSeat === seat && styles.activeSeat),
                }}
              >
                {seat}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Boarding */}
        <div style={styles.section}>
          <label style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={priority}
              onChange={() => setPriority(!priority)}
            />
            Priority Boarding (+ ₹300)
          </label>
        </div>

        {/* Extra Luggage */}
        <div style={styles.section}>
          <h3>Extra Luggage (₹800 per 15kg)</h3>
          <select
            value={luggage}
            onChange={(e) => setLuggage(e.target.value)}
            style={styles.select}
          >
            <option value="0">No Extra</option>
            <option value="1">15 kg</option>
            <option value="2">30 kg</option>
          </select>
        </div>

        {/* Summary */}
        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Price Summary</h3>

          <div style={styles.summaryRow}>
            <span>Base Fare</span>
            <span>₹{baseFare}</span>
          </div>

          <div style={styles.summaryRow}>
            <span>Seat</span>
            <span>₹{seatPrice}</span>
          </div>

          <div style={styles.summaryRow}>
            <span>Priority</span>
            <span>₹{priorityPrice}</span>
          </div>

          <div style={styles.summaryRow}>
            <span>Luggage</span>
            <span>₹{luggagePrice}</span>
          </div>

          <hr style={{ margin: "15px 0", opacity: 0.2 }} />

          <div style={styles.total}>
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>


        <button
          style={styles.button}
          onClick={handleContinue}>
          Continue to Checkout
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    padding: "60px 20px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  card: {
    width: "100%",
    maxWidth: "950px",
    background: "#ffffff",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },

  title: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "40px",
    color: "#0f172a",
  },

  section: {
    marginBottom: "40px",
  },

  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "15px",
    color: "#1e293b",
  },

  seatGrid: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },

  seat: {
    padding: "14px 20px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    background: "#f1f5f9",
    cursor: "pointer",
    fontWeight: 500,
    transition: "all 0.2s ease",
  },

  activeSeat: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    border: "none",
    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.3)",
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "16px",
    fontWeight: 500,
    color: "#334155",
  },

  select: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "15px",
    background: "#f8fafc",
    outline: "none",
  },

  summary: {
    background: "#f1f5f9",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "35px",
    border: "1px solid #e2e8f0",
  },

  summaryTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "20px",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    fontSize: "15px",
    color: "#475569",
  },

  total: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "20px",
    fontWeight: 700,
    marginTop: "15px",
    color: "#0f172a",
  },

  button: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    border: "none",
    borderRadius: "14px",
    color: "white",
    fontWeight: 600,
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
  },
};


export default ExtrasPage;
