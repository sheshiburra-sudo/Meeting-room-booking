import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookingForm from './bookingform/BookingForm';

test('submits booking details with the required fields', async () => {
  const addBooking = jest.fn();

  render(
    <MemoryRouter>
      <BookingForm addBooking={addBooking} />
    </MemoryRouter>
  );

  await userEvent.type(screen.getByLabelText(/Meeting Title/i), 'Sprint Planning');
  await userEvent.type(screen.getByLabelText(/Organizer/i), 'Jane Doe');
  await userEvent.selectOptions(screen.getByLabelText(/Room/i), 'Conference Room');
  await userEvent.type(screen.getByLabelText(/Date/i), '2026-07-01');
  await userEvent.type(screen.getByLabelText(/Start Time/i), '09:00');
  await userEvent.type(screen.getByLabelText(/End Time/i), '10:00');
  await userEvent.type(screen.getByLabelText(/Purpose/i), 'Discuss sprint goals');
  await userEvent.type(screen.getByLabelText(/Participants/i), 'Alex, Priya');

  await userEvent.click(screen.getByRole('button', { name: /Book Now/i }));

  expect(addBooking).toHaveBeenCalledWith(
    expect.objectContaining({
      title: 'Sprint Planning',
      organizer: 'Jane Doe',
      room: 'Conference Room',
      purpose: 'Discuss sprint goals',
      participants: 'Alex, Priya',
    })
  );
});
