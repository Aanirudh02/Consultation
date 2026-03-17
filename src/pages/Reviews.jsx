import React from 'react';

const Reviews = () => {
  return (
    <div>
      <h1>Client Reviews</h1>
      <p>See what our clients have to say about us.</p>
      {/* Add your reviews or testimonials here */}
      <div>
        <div className="review">
          <p>"This service was fantastic! Highly recommend."</p>
          <p>- Happy Client</p>
        </div>
        <div className="review">
          <p>"I found the consultation very helpful."</p>
          <p>- Satisfied Customer</p>
        </div>
        
      </div>
    </div>
  );
}

export default Reviews;
