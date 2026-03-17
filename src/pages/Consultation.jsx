import React from 'react';

const Consultation = () => {
  return (
    <div>
      <h1>Book a Consultation</h1>
      <p>Please fill out the form below to book a consultation.</p>
      {/* Add your form or booking details here */}
      <form>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div>
          <label htmlFor="date">Preferred Date:</label>
          <input type="date" id="date" name="date" required />
        </div>
        <button type="submit">Book Consultation</button>
      </form>
    </div>
  );
}

export default Consultation;
