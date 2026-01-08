import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ParticipantForm() {
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    place: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔐 system user id already logged in
    const systemUserId = localStorage.getItem("systemUserId");

    if (!systemUserId) {
      alert("System User ID not found");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:5175/api/quiz/participant",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: systemUserId,
            name: formData.name,
            college: formData.college,
            place: formData.place
          })
        }
      );

      if (!res.ok) {
        const text = await res.text();
        console.error("Server error:", text);
        alert("Failed to save participant");
        return;
      }

      const data = await res.json();
      localStorage.setItem("participant", JSON.stringify(data));
      navigate("/quiz");

    } catch (err) {
      console.error("Fetch error:", err);
      alert("Backend server not running");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Participant Details</h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        name="college"
        placeholder="College"
        value={formData.college}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        name="place"
        placeholder="Place"
        value={formData.place}
        onChange={handleChange}
        required
      /><br /><br />

      <button type="submit">Start Quiz</button>
    </form>
  );
}

export default ParticipantForm;
