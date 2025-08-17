import { useState, useEffect } from "react";

const ApproveTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all tickets
  const fetchTickets = async () => {
    try {
      const response = await fetch("http://localhost:8000/tickets");
      const data = await response.json();
      setTickets(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching tickets:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Update ticket status
  const updateTicketStatus = async (ticket, status) => {
    const updatedTicket = { ...ticket, status };
    try {
      const response = await fetch(`http://localhost:8000/tickets/${ticket.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTicket),
      });

      if (!response.ok) throw new Error(`Failed to ${status} ticket`);

      alert(`Ticket ${status} successfully!`);
      fetchTickets(); // refresh the list
    } catch (error) {
      console.error(error);
      alert(`Error updating ticket status: ${status}`);
    }
  };

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div className="container mt-4">
      <h2>Manage Tickets</h2>
      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Train</th>
              <th>From</th>
              <th>To</th>
              {/* <th>Journey Date</th> */}
              <th>Passengers</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.trainName}</td>
                <td>{ticket.from}</td>
                <td>{ticket.to}</td>
                {/* <td>{ticket.journeyDate}</td> */}
                <td>
                  {ticket.passengers.map((p, index) => (
                    <div key={index}>
                      {p.name} ({p.phone})
                    </div>
                  ))}
                </td>
                <td>₹{ticket.totalPrice}</td>
                <td>{ticket.status || "pending"}</td>
                <td>
                  {ticket.status === "pending" && (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => updateTicketStatus(ticket, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => updateTicketStatus(ticket, "rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ApproveTickets;
