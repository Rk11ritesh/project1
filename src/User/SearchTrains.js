import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchTrains = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/trains");
      const data = await response.json();

      // filter based on user input
      const filtered = data.filter(
        (train) =>
          train.start.toLowerCase() === from.toLowerCase() &&
          train.end.toLowerCase() === to.toLowerCase() &&
          train.date === date
      );

      setTrains(filtered);
    } catch (error) {
      console.error("Error fetching trains:", error);
    }
  };

  const handleBook = (train) => {
    // Navigate to book-ticket page with train details
    navigate("/book-ticket", { state: { train } });
  };

  return (
    <div className="container mt-4">
      <h2>Search Trains</h2>
      <form onSubmit={handleSearch} className="mb-4">
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="form-control mb-2"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="form-control mb-2"
          required
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {trains.length > 0 ? (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Train Name</th>
              <th>From</th>
              <th>To</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train, index) => (
              <tr key={index}>
                <td>{train.name}</td>
                <td>{train.start}</td>
                <td>{train.end}</td>
                <td>{train.date}</td>
                <td>
                  <button
                    className="btn btn-success"
                    onClick={() => handleBook(train)}
                  >
                    Book Ticket
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No trains found</p>
      )}
    </div>
  );
};

export default SearchTrains;
