import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "./BookingEdit.css";

import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";

function BookingEdit() {
  const { index } = useParams();
  const navigate = useNavigate();
  const bookingIndex = Number(index);
  const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const existingBooking = storedBookings[bookingIndex];

  const [form, setForm] = useState(() => {
    if (!existingBooking) {
      return {
        title: "",
        organizer: "",
        room: "",
        date: "",
        startTime: "",
        endTime: "",
        purpose: "",
        participants: "",
      };
    }

    return {
      title: existingBooking.title || existingBooking.employee || "",
      organizer: existingBooking.organizer || "",
      room: existingBooking.room || "",
      date: existingBooking.date || "",
      startTime: existingBooking.startTime || existingBooking.time || "",
      endTime: existingBooking.endTime || "",
      purpose: existingBooking.purpose || "",
      participants: existingBooking.participants || "",
    };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.organizer ||
      !form.room ||
      !form.date ||
      !form.startTime ||
      !form.endTime ||
      !form.purpose ||
      !form.participants
    ) {
      alert("Please fill all fields before saving.");
      return;
    }

    const updatedBookings = storedBookings.map((booking, i) =>
      i === bookingIndex ? { ...booking, ...form } : booking
    );

    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    navigate("/bookings");
  };

  const handleBack = () => {
    navigate("/bookings");
  };

  if (!existingBooking) {
    return (
      <div>
        <Navbar />
        <div className="details-container">
          <Sidebar />
          <div className="details-content">
            <h1>Booking Not Found</h1>
            <p>The requested booking does not exist.</p>
            <button className="back-link" type="button" onClick={handleBack}>
              Back to Bookings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="details-container">
        <Sidebar />
        <div className="details-content">
          <div className="details-header">
            <h1>Edit Booking</h1>
            <Link className="back-link" to="/bookings">
              Back to Bookings
            </Link>
          </div>

          <form className="edit-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Meeting Title</label>
            <input id="title" type="text" name="title" value={form.title} onChange={handleChange} />

            <label htmlFor="organizer">Organizer</label>
            <input id="organizer" type="text" name="organizer" value={form.organizer} onChange={handleChange} />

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
            <textarea id="purpose" name="purpose" rows="3" value={form.purpose} onChange={handleChange} />

            <label htmlFor="participants">Participants</label>
            <input id="participants" type="text" name="participants" value={form.participants} onChange={handleChange} />

            <button type="submit" className="save-btn">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingEdit;
