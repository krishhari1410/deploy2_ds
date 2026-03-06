import React, { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: ""
  });

  const change=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submit=(e)=>{
    e.preventDefault();
    console.log(formData);
    alert("Registration Successful");
  };

  return (
    <form onSubmit={submit}>
      <h2>Registration Form</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={change}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={change}/>
      <br /><br />
        <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={change}
      />

      <br /><br />

      <label>
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={change}
        />
        Male
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={change}
        />
        Female
      </label>

      <br /><br />

      <button type="submit">Register</button>
    </form>
  );
}

export default Registration;
