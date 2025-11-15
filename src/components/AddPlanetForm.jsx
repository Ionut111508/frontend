import React, { useState } from "react";
import "./AdminForms.css";

export default function AddPlanetForm({ onPlanetCreated }) {
  const [planet, setPlanet] = useState({
    name: "",
    description: "",
    distanceFromEarth: "",
    hasAtmosphere: false,
  });

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlanet({
      ...planet,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/planets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ Token Authorization
        },
        body: JSON.stringify(planet),
      });

      if (response.ok) {
        const created = await response.json();
        onPlanetCreated(created);
        alert("Planet created successfully!");
        setPlanet({ name: "", description: "", distanceFromEarth: "", hasAtmosphere: false });
      } else {
        alert("Error creating planet");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to server");
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2>Add New Planet</h2>

      <label>Name</label>
      <input
        type="text"
        name="name"
        value={planet.name}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={planet.description}
        onChange={handleChange}
        required
      />

      <label>Distance from Earth (light years)</label>
      <input
        type="number"
        name="distanceFromEarth"
        value={planet.distanceFromEarth}
        onChange={handleChange}
        required
      />

      <label>
        <input
          type="checkbox"
          name="hasAtmosphere"
          checked={planet.hasAtmosphere}
          onChange={handleChange}
        />
        Has Atmosphere
      </label>

      <button type="submit">Create Planet</button>
    </form>
  );
}
