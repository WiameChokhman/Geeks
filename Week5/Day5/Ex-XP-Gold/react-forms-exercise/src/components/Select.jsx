
import React, { useState } from "react";

function Select() {
  const [car, setCar] = useState("Volvo");

  function handleChange(event) {
    setCar(event.target.value);
  }

  return (
    <div className="form-section">
      <h2>Part VII - Select</h2>

      <label>Select your favorite car:</label>

      <select value={car} onChange={handleChange}>
        <option value="Volvo">Volvo</option>
        <option value="BMW">BMW</option>
        <option value="Mercedes">Mercedes</option>
        <option value="Audi">Audi</option>
        <option value="Toyota">Toyota</option>
      </select>

      <p>
        Selected car: <strong>{car}</strong>
      </p>
    </div>
  );
}

export default Select;
