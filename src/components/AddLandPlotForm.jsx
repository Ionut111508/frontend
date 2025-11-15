import React, { useEffect, useState } from "react";
import "./AdminForms.css";

export default function AddLandPlotForm({ onLandCreated }) {
  const [planets, setPlanets] = useState([]);
  const [land, setLand] = useState({
    terrainType: "",
    areaSize: "",
    price: "",
    planetId: "",
  });

  const token = localStorage.getItem("token");

  // Load planets for dropdown
  useEffect(() => {
    fetch("http://localhost:8080/api/planets", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setPlanets(data))
      .catch((err) => console.error("Failed to load planets:", err));
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLand({
      ...land,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/landplots/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(land),
      });

      if (response.ok) {
        const created = await response.json();
        onLandCreated(created);
        alert("LandPlot created successfully!");
        setLand({ terrainType: "", areaSize: "", price: "", planetId: "" });
      } else {
        alert("Error creating land plot");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to server");
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2>Add New Land Plot</h2>

      <label>Terrain Type</label>
      <input
        type="text"
        name="terrainType"
        value={land.terrainType}
        onChange={handleChange}
        required
      />

      <label>Area Size (m²)</label>
      <input
        type="number"
        name="areaSize"
        value={land.areaSize}
        onChange={handleChange}
        required
      />

      <label>Price (credits)</label>
      <input
        type="number"
        step="0.01"
        name="price"
        value={land.price}
        onChange={handleChange}
        required
      />

      <label>Select Planet</label>
      <select
        name="planetId"
        value={land.planetId}
        onChange={handleChange}
        required
      >
        <option value="">Choose planet</option>
        {planets.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <button type="submit">Create Land Plot</button>
    </form>
  );
}
