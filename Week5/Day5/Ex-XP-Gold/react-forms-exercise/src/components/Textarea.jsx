
import React, { useState } from "react";

function Textarea() {
  const [message, setMessage] = useState(
    "This is a sample text inside the textarea."
  );

  function handleChange(event) {
    setMessage(event.target.value);
  }

  return (
    <div className="form-section">
      <h2>Part VI - Textarea</h2>

      <textarea
        value={message}
        onChange={handleChange}
        rows="5"
        placeholder="Write something..."
      />

      <p>
        Current message: {message}
      </p>
    </div>
  );
}

export default Textarea;
