import "./BookingTable.css";

function BookingTable({ bookings, deleteBooking, onViewBooking, onEditBooking }) {
  return (
    <table className="booking-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Organizer</th>
          <th>Room</th>
          <th>Date</th>
          <th>Time</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {bookings.length === 0 ? (
          <tr>
            <td colSpan="6">No Bookings</td>
          </tr>
        ) : (
          bookings.map((item, index) => (
            <tr key={index}>
              <td>{item.title || item.employee || "Untitled"}</td>
              <td>{item.organizer || "-"}</td>
              <td>{item.room}</td>
              <td>{item.date}</td>
              <td>{item.startTime && item.endTime ? `${item.startTime} - ${item.endTime}` : item.time || "-"}</td>

              <td className="action-buttons">
                <button type="button" className="view-btn" onClick={() => onViewBooking(index)}>
                  View
                </button>
                <button type="button" className="edit-btn" onClick={() => onEditBooking(index)}>
                  Edit
                </button>
                <button type="button" className="delete-btn" onClick={() => deleteBooking(index)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default BookingTable;