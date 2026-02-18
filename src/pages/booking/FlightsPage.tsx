import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { mockFlights } from "../../services/mockData";
import { useAppDispatch } from "../../app/hooks";
import { setFlight } from "../../features/booking/bookingSlice";
import SkeletonCard from "../../components/SkeletonCard";

const FlightsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");
  const date = searchParams.get("date");
  const passengers = searchParams.get("passengers");

  const [loading, setLoading] = useState(true);

  /* ---------------- Redirect if invalid ---------------- */
  useEffect(() => {
    if (!origin || !destination || !date || !passengers) {
      navigate("/search");
    }
  }, [origin, destination, date, passengers, navigate]);

  /* ---------------- Fake API Loading ---------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredFlights = mockFlights.filter(
    (flight) => flight.origin === origin && flight.destination === destination
  );

  const handleSelect = (flight: any) => {
    dispatch(setFlight(flight));
    navigate("/booking/passenger");
  };

  /* ---------------- Loading UI ---------------- */
  if (loading) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Searching flights...</h2>

        {[...Array(5)].map((_, index) => (
         <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

 return (
  <div>
    {/* Header */}
    <div style={styles.header}>
      <h2>
        {origin} → {destination}
      </h2>
      <p>
        Date: {searchParams.get("date")} | Passengers:{" "}
        {searchParams.get("passengers")}
      </p>
    </div>

    {/* Flight Cards */}
    <div style={styles.list}>
      {filteredFlights.map((flight) => (
        <div key={flight.id} style={styles.card}>
          <div style={styles.left}>
            <h3 style={styles.airline}>{flight.airline}</h3>
            <p style={styles.time}>
              {flight.departureTime} → {flight.arrivalTime}
            </p>
          </div>

          <div style={styles.right}>
            <div style={styles.price}>₹ {flight.price}</div>
            <button
              style={styles.button}
              onClick={() => handleSelect(flight)}
            >
              Select
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

};

const styles = {
  header: {
    marginBottom: "30px",
  },

  list: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: "25px 30px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
    transition: "0.2s ease",
  },

  left: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
  },

  airline: {
    fontSize: "20px",
    fontWeight: 600,
  },

  time: {
    color: "#6b7280",
    fontSize: "14px",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  price: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1e3a8a",
  },

  button: {
    padding: "10px 22px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: 500,
    cursor: "pointer",
  },
};


export default FlightsPage;
