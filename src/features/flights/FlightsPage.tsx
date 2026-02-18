import { useSearchParams, useNavigate } from "react-router-dom";
import { mockFlights } from "../../services/mockData";
import { useAppDispatch } from "../../app/hooks";
import { setFlight } from "../booking/bookingSlice";

const FlightsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");

  const filteredFlights = mockFlights.filter(
    (flight) =>
      flight.origin === origin &&
      flight.destination === destination
  );

  const handleSelect = (flight: any) => {
    dispatch(setFlight(flight));
    navigate("/booking/passenger");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>
        Flights from {origin} to {destination}
      </h2>

      {filteredFlights.length === 0 && <p>No flights found.</p>}

      {filteredFlights.map((flight) => (
        <div key={flight.id} style={styles.card}>
          <div>
            <h3>{flight.airline}</h3>
            <p>
              {flight.departureTime} → {flight.arrivalTime}
            </p>
            <p>₹ {flight.price}</p>
          </div>

          <button onClick={() => handleSelect(flight)}>
            Select
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    marginBottom: "20px",
    background: "#f3f4f6",
    borderRadius: "8px",
  },
};

export default FlightsPage;
