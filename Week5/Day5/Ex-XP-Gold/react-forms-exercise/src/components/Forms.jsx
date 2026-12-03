
import React, { useState } from "react";

function Forms() {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [errormessage, setErrormessage] = useState("");

  // Handle input changes
  function myChangeHandler(event) {
    const { name, value } = event.target;

    if (name === "username") {
      setUsername(value);
    }

    if (name === "age") {
      setAge(value);

      if (value !== "" && !/^\d+$/.test(value)) {
        setErrormessage("Your age must be a number!");
      } else {
        setErrormessage("");
      }
    }
  }

  // Handle form submission
  function mySubmitHandler(event) {
    event.preventDefault();

    if (!username.trim() || !age.trim()) {
      alert("Please enter your name and age.");
      return;
    }

    if (!/^\d+$/.test(age)) {
      setErrormessage("Your age must be a number!");
      return;
    }

    alert(`Hello ${username}, your age is ${age}!`);
  }

  // Conditional rendering
  let header = "";

  if (username !== "" && age !== "" &&
      /^\d+$/.test(age)) {
    header = (
      <h2>
        Hello {username}, you are {age} years old!
      </h2>
    );
  }

  return (
    <div className="form-section">
      <h2>Part I - V: User Form</h2>

      {header}

      <form onSubmit={mySubmitHandler}>

        <label>Name:</label>

        <input
          type="text"
          name="username"
          placeholder="Enter your name"
          value={username}
          onChange={myChangeHandler}
        />

        <label>Age:</label>

        <input
          type="text"
          name="age"
          placeholder="Enter your age"
          value={age}
          onChange={myChangeHandler}
        />

        {errormessage !== "" && (
          <p className="error">{errormessage}</p>
        )}

        <button type="submit">
          Submit
        </button>

      </form>
    </div>
  );
}

export default Forms;
