import React from 'react';

export default function SweetItem({ sweet }) {
  return (
    <li className="sweet-item">
      <span><strong>{sweet.name}</strong></span>
      <span>₹{sweet.price}</span>
    </li>
  );
}
