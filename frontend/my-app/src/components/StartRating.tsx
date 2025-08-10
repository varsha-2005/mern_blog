import React from "react";

const StarRating = ({ rating }) => {
  const stars = Array(5)
    .fill(0)
    .map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#FFD700' : '#ccc' }}>
        ★
      </span>
    ));

  return <div>{stars}</div>;
};

export default StarRating;
