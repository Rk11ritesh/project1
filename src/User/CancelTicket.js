import { useState, useEffect } from "react";

const CancelTicket = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all tickets that are pending (not yet approved)
  const fetchTickets = async () => {
    try {
      const response = await fetch("http://localhost:8000/tickets");
      const data = await response.json();

      // Filter tickets with status "pending"
      const pendingTickets = data.filter(
        (ticket) => ticket.status.toLowerCase() === "pending"
      );

      setTickets(pendingTickets);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load tickets.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Cancel a ticket
  const handleCancel = async (ticketId) => {
    if (!window.confirm("Are you sure you want to cancel this ticket?")) return;

    try {
      await fetch(`http://localhost:8000/tickets/${ticketId}`, {
        method: "DELETE",
      });

      // Update state so the cancelled ticket disappears
      setTickets(tickets.filter((t) => t.id !== ticketId));
      alert("Ticket cancelled successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to cancel ticket.");
    }
  };

  if (loading) return <p>Loading tickets...</p>;
  if (error) return <p>{error}</p>;
  if (tickets.length === 0) return <p>No pending tickets available for cancellation.</p>;

  return (
    <div className="container mt-4">
      <h2>Cancel Pending Tickets</h2>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Train</th>
            <th>From</th>
            <th>To</th>
            <th>Passengers</th>
            <th>Total Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.trainName}</td>
              <td>{ticket.from}</td>
              <td>{ticket.to}</td>
              <td>
                {ticket.passengers.map((p, i) => (
                  <div key={i}>
                    {p.name} | {p.phone} | {p.address}
                  </div>
                ))}
              </td>
              <td>₹{ticket.totalPrice}</td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => handleCancel(ticket.id)}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CancelTicket;
