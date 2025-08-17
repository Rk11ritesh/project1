import { useState, useEffect } from "react";

const TicketStatus = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(sessionStorage.getItem("user"));

  const fetchTickets = async () => {
    try {
      const response = await fetch("http://localhost:8000/tickets");
      const data = await response.json();
      // filter tickets for logged-in user only
      const userTickets = data.filter(
        (ticket) => ticket.userId === user.id
      );
      setTickets(userTickets);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching tickets:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  if (loading) return <p>Loading your tickets...</p>;

  return (
    <div className="container mt-4">
      <h2>Your Ticket Status</h2>
      {tickets.length === 0 ? (
        <p>You have no tickets booked yet.</p>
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
                    <div key={index}>{p.name} ({p.phone})</div>
                  ))}
                </td>
                <td>₹{ticket.totalPrice}</td>
                <td>
                  {ticket.status || "Pending"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TicketStatus;
