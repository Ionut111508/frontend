import React, { useEffect, useState } from "react";

function PlanetForm() {
  const [planets, setPlanets] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    distanceFromEarth: "",
    hasAtmosphere: false
  });
  const token = localStorage.getItem("token");

  const fetchPlanets = async () => {
    const res = await fetch("http://localhost:8080/api/planets", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setPlanets(await res.json());
  };

  useEffect(() => {
    fetchPlanets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8080/api/planets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });

    fetchPlanets();
  };

  const deletePlanet = async (id) => {
    await fetch(`http://localhost:8080/api/planets/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchPlanets();
  };

  return (
    <div>
      <h3>Add New Planet</h3>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
        <input placeholder="Description" onChange={e => setForm({...form, description: e.target.value})}/>
        <input placeholder="Distance" type="number" onChange={e => setForm({...form, distanceFromEarth: e.target.value})}/>
        <label>
          Atmosphere:
          <input type="checkbox" onChange={e => setForm({...form, hasAtmosphere: e.target.checked})}/>
        </label>

        <button type="submit">Add Planet</button>
      </form>

      <h3>Existing Planets</h3>
      {planets.map(p => (
        <div key={p.id}>
          <b>{p.name}</b> — {p.distanceFromEarth} mil. km
          <button onClick={() => deletePlanet(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default PlanetForm;
