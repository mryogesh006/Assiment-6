import React, { useState } from "react";
import InputField from "./InputField";

const Form = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = 'Please enter a valid email containing "@"';
    }

    if (formData.password.length < 8) {
      newErrors.password = `Password is too short (${formData.password.length}/8 characters)`;
    }

    setErrors(newErrors);
  };

  return (
    <div className="form-container">
      <h2>Create an Account</h2>

      <InputField
        label="Username:"
        type="text"
        value={formData.username}
        onChange={handleChange}
        error={errors.username}
        name="username"
      />

      <InputField
        label="Email:"
        type="text"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        name="email"
      />

      <InputField
        label="Password:"
        type="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        name="password"
      />

      <button onClick={validate}>Register</button>
    </div>
  );
};

export default Form;