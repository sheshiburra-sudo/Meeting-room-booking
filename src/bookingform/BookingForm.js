import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingForm.css";

function BookingForm({ addBooking }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    organizer: "",
    room: "",
    date: "",
    startTime: "",
    endTime: "",
    purpose: "",
    participants: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.title === "" ||
      form.organizer === "" ||
      form.room === "" ||
      form.date === "" ||
      form.startTime === "" ||
      form.endTime === "" ||
      form.purpose === "" ||
      form.participants === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    addBooking(form);

    setForm({
      title: "",
      organizer: "",
      room: "",
      date: "",
      startTime: "",
      endTime: "",
      purpose: "",
      participants: "",
    });

    navigate("/bookings");
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Book Meeting Room</h2>

      <label htmlFor="title">Meeting Title</label>
      <input
        id="title"
        type="text"
        name="title"
        placeholder="Enter meeting title"
        value={form.title}
        onChange={handleChange}
      />

      <label htmlFor="organizer">Organizer</label>
      <input
        id="organizer"
        type="text"
        name="organizer"
        placeholder="Organizer name"
        value={form.organizer}
        onChange={handleChange}
      />

      <label htmlFor="room">Room</label>
      <select id="room" name="room" value={form.room} onChange={handleChange}>
        <option value="">Select Room</option>
        <option>Conference Room</option>
        <option>Training Hall</option>
        <option>Board Room</option>
        <option>Discussion Room</option>
      </select>

      <label htmlFor="date">Date</label>
      <input id="date" type="date" name="date" value={form.date} onChange={handleChange} />

      <label htmlFor="startTime">Start Time</label>
      <input id="startTime" type="time" name="startTime" value={form.startTime} onChange={handleChange} />

      <label htmlFor="endTime">End Time</label>
      <input id="endTime" type="time" name="endTime" value={form.endTime} onChange={handleChange} />

      <label htmlFor="purpose">Purpose</label>
      <textarea
        id="purpose"
        name="purpose"
        rows="3"
        placeholder="Briefly describe the purpose"
        value={form.purpose}
        onChange={handleChange}
      />

      <label htmlFor="participants">Participants</label>
      <input
        id="participants"
        type="text"
        name="participants"
        placeholder="Comma separated names"
        value={form.participants}
        onChange={handleChange}
      />

      <button type="submit">Book Now</button>
    </form>
  );
}

export default BookingForm;