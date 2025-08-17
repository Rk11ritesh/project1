import { useState } from "react";

function AddTrain() {
  const [train, setTrain] = useState({
    name: "",
    start: "",
    end: "",
    date: "",
    price: "",
  });

  const handleChange = (e) => {
    setTrain({ ...train, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/trains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(train),
      });

      if (!response.ok) throw new Error("Failed to add train");

      alert("Train added successfully!");
      setTrain({ name: "", start: "", end: "", date: "", price: "" });
    } catch (error) {
      console.error(error);
      alert("Error adding train");
    }
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card shadow p-4" style={{ width: "600px" }}>
        <h2 className="text-center mb-4">Add Train</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">Train Name</label>
            <input
              type="text"
              name="name"
              placeholder="Train name"
              value={train.name}
              onChange={handleChange}
              className="form-control form-control-sm"
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Start Location</label>
            <input
              type="text"
              name="start"
              placeholder="Start location"
              value={train.start}
              onChange={handleChange}
              className="form-control form-control-sm"
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">End Location</label>
            <input
              type="text"
              name="end"
              placeholder="End location"
              value={train.end}
              onChange={handleChange}
              className="form-control form-control-sm"
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Journey Date</label>
            <input
              type="date"
              name="date"
              value={train.date}
              onChange={handleChange}
              className="form-control form-control-sm"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              name="price"
              placeholder="Price per passenger"
              value={train.price}
              onChange={handleChange}
              className="form-control form-control-sm"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 btn-sm">
            Add Train
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTrain;
