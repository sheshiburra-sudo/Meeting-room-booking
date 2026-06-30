import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingList.css";

import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import BookingForm from "../bookingform/BookingForm";
import BookingTable from "../bookingtable/BookingTable";

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  const addBooking = (booking) => {
    setBookings((prevBookings) => {
      const updatedBookings = [...prevBookings, booking];
      localStorage.setItem("bookings", JSON.stringify(updatedBookings));
      return updatedBookings;
    });
  };

  const deleteBooking = (index) => {
    setBookings((prevBookings) => {
      const updatedBookings = prevBookings.filter((_, i) => i !== index);
      localStorage.setItem("bookings", JSON.stringify(updatedBookings));
      return updatedBookings;
    });
  };

  const viewBooking = (index) => {
    navigate(`/details/${index}`);
  };

  const editBooking = (index) => {
    navigate(`/edit/${index}`);
  };

  return (
    <div>
      <Navbar />

      <div className="booking-container">
        <Sidebar />

        <div className="booking-content">
          <BookingForm addBooking={addBooking} />

          <BookingTable
            bookings={bookings}
            deleteBooking={deleteBooking}
            onViewBooking={viewBooking}
            onEditBooking={editBooking}
          />
        </div>
      </div>
    </div>
  );
}

export default BookingList;