import { useState } from "react";

const BookTicket = () => {
  const [startStation, setStartStation] = useState("");
  const [endStation, setEndStation] = useState("");
  const [members, setMembers] = useState([{ name: "", phone: "", address: "" }]);
  const [availableTrains, setAvailableTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [price, setPrice] = useState(0);
  const [error, setError] = useState("");

  // Add member
  const addMember = () => {
    setMembers([...members, { name: "", phone: "", address: "" }]);
  };

  // Update member details
  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...members];
    updatedMembers[index][field] = value;
    setMembers(updatedMembers);
  };

  // Search trains based on start and end station
  const handleSearchTrains = async () => {
    if (!startStation || !endStation) return;

    try {
      const response = await fetch("http://localhost:8000/trains");
      const data = await response.json();

      const filtered = data.filter(
        (train) =>
          train.start.toLowerCase() === startStation.toLowerCase() &&
          train.end.toLowerCase() === endStation.toLowerCase()
      );

      setAvailableTrains(filtered);
      setError(filtered.length === 0 ? "No trains available for these stations" : "");
      setSelectedTrain(null);
      setPrice(0);
    } catch (err) {
      console.error(err);
      setError("Error fetching trains.");
    }
  };

  // Select a train
  const handleSelectTrain = (train) => {
    setSelectedTrain(train);
    setPrice(train.price);
    setError("");
  };

  // Book ticket
  const handleBookTicket = async () => {
    if (!selectedTrain) {
      setError("Please select a train to book.");
      return;
    }

    const ticket = {
      trainName: selectedTrain.name,
      from: selectedTrain.start,
      to: selectedTrain.end,
      passengers: members,
      totalPassengers: members.length,
      pricePerPerson: selectedTrain.price,
      totalPrice: selectedTrain.price * members.length,
      status: "pending" // admin approval
    };

    try {
      await fetch("http://localhost:8000/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket)
      });
      alert("Ticket sent for admin approval!");
      // Reset form
      setStartStation("");
      setEndStation("");
      setMembers([{ name: "", phone: "", address: "" }]);
      setAvailableTrains([]);
      setSelectedTrain(null);
      setPrice(0);
    } catch (err) {
      console.error(err);
      setError("Error booking ticket.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Book Ticket</h2>

      <div className="mb-3">
        <label>Start Station</label>
        <input
          type="text"
          value={startStation}
          onChange={(e) => setStartStation(e.target.value)}
          className="form-control mb-2"
        />
        <label>End Station</label>
        <input
          type="text"
          value={endStation}
          onChange={(e) => setEndStation(e.target.value)}
          className="form-control mb-2"
        />
        <button className="btn btn-primary" onClick={handleSearchTrains}>
          Search Trains
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {availableTrains.length > 0 && (
        <div className="mb-3">
          <h5>Select Train</h5>
          {availableTrains.map((train, index) => (
            <div key={index} className="card p-2 mb-2">
              <p>
                <b>{train.name}</b> | {train.start} → {train.end} | Price: ₹{train.price}
              </p>
              <button
                className="btn btn-success"
                onClick={() => handleSelectTrain(train)}
              >
                Select
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedTrain && (
        <div className="mb-3">
          <h5>Passenger Details</h5>
          {members.map((member, index) => (
            <div key={index} className="card p-2 mb-2">
              <label>Name</label>
              <input
                type="text"
                className="form-control mb-2"
                value={member.name}
                onChange={(e) => handleMemberChange(index, "name", e.target.value)}
                required
              />
              <label>Phone</label>
              <input
                type="text"
                className="form-control mb-2"
                value={member.phone}
                onChange={(e) => handleMemberChange(index, "phone", e.target.value)}
                required
              />
              <label>Address</label>
              <input
                type="text"
                className="form-control mb-2"
                value={member.address}
                onChange={(e) => handleMemberChange(index, "address", e.target.value)}
                required
              />
            </div>
          ))}
          <button className="btn btn-secondary mb-3" onClick={addMember}>
            + Add Member
          </button>

          <div className="alert alert-info">
            <b>Price per passenger:</b> ₹{selectedTrain.price} <br />
            <b>Total Passengers:</b> {members.length} <br />
            <b>Total Price:</b> ₹{members.length * selectedTrain.price}
          </div>

          <button className="btn btn-success" onClick={handleBookTicket}>
            Book Ticket
          </button>
        </div>
      )}
    </div>
  );
};

export default BookTicket;
