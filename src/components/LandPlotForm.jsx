import React, { useEffect, useState } from "react";

function LandPlotForm() {
  const [plots, setPlots] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [form, setForm] = useState({
    terrainType: "",
    areaSize: "",
    price: "",
    planetId: ""
  });

  const token = localStorage.getItem("token");

  const fetchAll = async () => {
    const res1 = await fetch("http://localhost:8080/api/landplots", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const res2 = await fetch("http://localhost:8080/api/planets", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setPlots(await res1.json());
    setPlanets(await res2.json());
  };

  useEffect(() => { fetchAll(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8080/api/landplots/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });

    fetchAll();
  };

  const deletePlot = async (id) => {
    await fetch(`http://localhost:8080/api/landplots/delete/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchAll();
  };

  return (
    <div>
      <h3>Add Land Plot</h3>

      <form onSubmit={handleAdd}>
        <input placeholder="Terrain Type" onChange={e => setForm({...form, terrainType: e.target.value})}/>
        <input placeholder="Area Size" type="number" onChange={e => setForm({...form, areaSize: e.target.value})}/>
        <input placeholder="Price" type="number" onChange={e => setForm({...form, price: e.target.value})}/>

        <select onChange={e => setForm({...form, planetId: e.target.value})}>
          <option>Select Planet</option>
          {planets.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>

        <button type="submit">Add Plot</button>
      </form>

      <h3>Existing Land Plots</h3>
      {plots.map(lp => (
        <div key={lp.id}>
          <b>{lp.terrainType}</b> — {lp.planetName}
          <button onClick={() => deletePlot(lp.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default LandPlotForm;
