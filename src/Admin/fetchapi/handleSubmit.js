// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await fetch("http://localhost:8000/trains", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(train),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(`Failed to add train: ${response.status} ${errorText}`);
//     }

//     alert("Train added successfully!");
//     setTrain({ name: "", start: "", end: "", date: "" });
//   } catch (error) {
//     console.error("Error:", error.message);
//     alert(error.message);
//   }
// };
