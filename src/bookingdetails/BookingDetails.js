import { Link, useParams } from "react-router-dom";
import "./BookingDetails.css";

import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";

function BookingDetails() {
  const { index } = useParams();
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const selectedBooking = index !== undefined ? bookings[Number(index)] : null;
  const displayBookings = selectedBooking ? [selectedBooking] : bookings;

  return (
    <div>
      <Navbar />

      <div className="details-container">
        <Sidebar />

        <div className="details-content">
          <div className="details-header">
            <h1>{selectedBooking ? "Booking Details" : "All Bookings"}</h1>
            <Link className="back-link" to="/bookings">
              Back to Bookings
            </Link>
          </div>

          {displayBookings.length === 0 ? (
            <p>No Bookings Found</p>
          ) : (
            displayBookings.map((item, bookingIndex) => (
              <div className="detail-card" key={bookingIndex}>
                <h3>{item.title || item.employee || "Untitled Meeting"}</h3>
                <div className="detail-grid">
                  <p><strong>Organizer:</strong> {item.organizer || "-"}</p>
                  <p><strong>Room:</strong> {item.room}</p>
                  <p><strong>Date:</strong> {item.date}</p>
                  <p><strong>Time:</strong> {item.startTime && item.endTime ? `${item.startTime} - ${item.endTime}` : item.time || "-"}</p>
                  <p><strong>Purpose:</strong> {item.purpose || "-"}</p>
                  <p><strong>Participants:</strong> {item.participants || "-"}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;