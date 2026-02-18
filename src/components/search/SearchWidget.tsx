import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchWidget = () => {
  const navigate = useNavigate();

  const [origin, setOrigin] = useState("DEL");
  const [destination, setDestination] = useState("BOM");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const today = new Date().toISOString().split("T")[0];


  const handleSearch = () => {
    if (!origin || !destination || !date) {
      alert("Please fill all fields");
      return;
    }

    navigate(
      `/booking/flights?origin=${origin}&destination=${destination}&date=${date}&passengers=${passengers}`
    );
  };

  return (
    <div className="search-wrapper">
        <div className="search-card">
            <h2 className="search-title">Search Flights</h2>

      <div className="search-row">
        <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
          <option value="DEL">Delhi (DEL)</option>
          <option value="BOM">Mumbai (BOM)</option>
        </select>

        <select value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value="BOM">Mumbai (BOM)</option>
          <option value="DEL">Delhi (DEL)</option>
        </select>

        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          value={passengers}
          onChange={(e) => setPassengers(Number(e.target.value))}
        >
          {[1].map((num) => (
            <option key={num} value={num}>
              {num} Passenger{num > 1 ? "s" : ""}
            </option>
          ))}
        </select>

        <button className="search-btn" onClick={handleSearch}>Search</button>
      </div>
    </div>
    </div>
  );
};

export default SearchWidget;
