import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditTicket = () => {
  const { id } = useParams(); // Ticket ID from route
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [members, setMembers] = useState([]);
  const [startStation, setStartStation] = useState("");
  const [endStation, setEndStation] = useState("");
  const [error, setError] = useState("");

  // Fetch ticket details on load
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await fetch(`http://localhost:8000/tickets/${id}`);
        if (!res.ok) throw new Error("Ticket not found");
        const data = await res.json();
        setTicket(data);
        setMembers(data.passengers);
        setStartStation(data.from);
        setEndStation(data.to);
      } catch (err) {
        console.error(err);
        setError("Failed to load ticket details.");
      }
    };
    fetchTicket();
  }, [id]);

  // Update member details
  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...members];
    updatedMembers[index][field] = value;
    setMembers(updatedMembers);
  };

  // Add new member
  const addMember = () => {
    setMembers([...members, { name: "", phone: "", address: "" }]);
  };

  // Save updated ticket
  const handleSave = async () => {
    if (!ticket) return;

    const updatedTicket = {
      ...ticket,
      from: startStation,
      to: endStation,
      passengers: members,
      totalPassengers: members.length,
      totalPrice: members.length * ticket.pricePerPerson,
    };

    try {
      await fetch(`http://localhost:8000/tickets/${ticket.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTicket),
      });
      alert("Ticket updated successfully!");
      navigate("/ticket-status"); // Redirect to ticket status page
    } catch (err) {
      console.error(err);
      setError("Error updating ticket.");
    }
  };

  if (error) return <p>{error}</p>;
  if (!ticket) return <p>Loading ticket details...</p>;

  return (
    <div className="container mt-4">
      <h2>Edit Ticket</h2>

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

      <h5>Passengers</h5>
      {members.map((member, index) => (
        <div key={index} className="card p-2 mb-2">
          <label>Name</label>
          <input
            type="text"
            value={member.name}
            onChange={(e) => handleMemberChange(index, "name", e.target.value)}
            className="form-control mb-2"
          />
          <label>Phone</label>
          <input
            type="text"
            value={member.phone}
            onChange={(e) => handleMemberChange(index, "phone", e.target.value)}
            className="form-control mb-2"
          />
          <label>Address</label>
          <input
            type="text"
            value={member.address}
            onChange={(e) => handleMemberChange(index, "address", e.target.value)}
            className="form-control mb-2"
          />
        </div>
      ))}
      <button className="btn btn-secondary mb-3" onClick={addMember}>
        + Add Member
      </button>

      <div className="alert alert-info">
        <b>Price per passenger:</b> ₹{ticket.pricePerPerson} <br />
        <b>Total Passengers:</b> {members.length} <br />
        <b>Total Price:</b> ₹{members.length * ticket.pricePerPerson}
      </div>

      <button className="btn btn-success" onClick={handleSave}>
        Save Changes
      </button>
    </div>
  );
};

export default EditTicket;
