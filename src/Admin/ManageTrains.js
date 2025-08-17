import { useState, useEffect } from "react";

const ManageTrains = () => {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrains = async () => {
    try {
      const res = await fetch("http://localhost:8000/trains");
      const data = await res.json();
      setTrains(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  const handleChangeDate = async (id, newDate) => {
    try {
      const train = trains.find(t => t.id === id);
      const updatedTrain = { ...train, date: newDate };

      await fetch(`http://localhost:8000/trains/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTrain),
      });

      setTrains(trains.map(t => t.id === id ? updatedTrain : t));
      alert("Date updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating date");
    }
  };

  const handleRemoveTrain = async (id) => {
    if (!window.confirm("Are you sure you want to remove this train?")) return;

    try {
      await fetch(`http://localhost:8000/trains/${id}`, { method: "DELETE" });
      setTrains(trains.filter(t => t.id !== id));
      alert("Train removed successfully!");
    } catch (err) {
      console.error(err);
      alert("Error removing train");
    }
  };

  if (loading) return <p>Loading trains...</p>;

  return (
    <div className="container mt-4">
      <h2>Manage Trains</h2>
      {trains.length === 0 ? (
        <p>No trains available.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>From</th>
              <th>To</th>
              <th>Date</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trains.map(train => (
              <tr key={train.id}>
                <td>{train.name}</td>
                <td>{train.start}</td>
                <td>{train.end}</td>
                <td>
                  <input
                    type="date"
                    value={train.date}
                    onChange={(e) => handleChangeDate(train.id, e.target.value)}
                  />
                </td>
                <td>₹{train.price || 0}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemoveTrain(train.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageTrains;
