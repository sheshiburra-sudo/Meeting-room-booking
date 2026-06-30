import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../dashboard/Dashboard";
import MeetingRooms from "../meetingrooms/MeetingRoom";
import BookingList from "../bookinglist/BookingList";
import BookingDetails from "../bookingdetails/BookingDetails";
import BookingEdit from "../bookingdetails/BookingEdit";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rooms" element={<MeetingRooms />} />
      <Route path="/bookings" element={<BookingList />} />
      <Route path="/details" element={<BookingDetails />} />
      <Route path="/details/:index" element={<BookingDetails />} />
      <Route path="/edit/:index" element={<BookingEdit />} />
    </Routes>
  );
}

export default AppRoutes;