import React, { useState, useEffect } from "react";
import AddPlanetForm from "./AddPlanetForm";
import AddLandPlotForm from "./AddLandPlotForm";

export default function AdminPanel() {
  const [planets, setPlanets] = useState([]);
  const [landPlots, setLandPlots] = useState([]);
  const token = localStorage.getItem("token");

  // --- Fetch Planets ---
  const fetchPlanets = () => {
    fetch("http://localhost:8080/api/planets", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setPlanets(data))
      .catch(err => console.error(err));
  };

  // --- Fetch Land Plots ---
  const fetchLandPlots = () => {
    fetch("http://localhost:8080/api/landplots", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setLandPlots(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchPlanets();
    fetchLandPlots();
  }, []);

  // --- Planet Delete ---
  const handleDeletePlanet = async (id) => {
    if (!window.confirm("Are you sure you want to delete this planet?")) return;

    const response = await fetch(`http://localhost:8080/api/planets/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      alert("Planet deleted");
      fetchPlanets();
    } else {
      alert("Failed to delete planet");
    }
  };

  // --- Planet Update ---
  const handleUpdatePlanet = async (planet) => {
    const newName = prompt("New name:", planet.name);
    const newDescription = prompt("New description:", planet.description);
    if (!newName || !newDescription) return;

    const response = await fetch(`http://localhost:8080/api/planets/${planet.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...planet, name: newName, description: newDescription }),
    });

    if (response.ok) {
      alert("Planet updated");
      fetchPlanets();
    } else {
      alert("Failed to update planet");
    }
  };

  // --- LandPlot Delete ---
  const handleDeleteLandPlot = async (id) => {
    if (!window.confirm("Are you sure you want to delete this land plot?")) return;

    const response = await fetch(`http://localhost:8080/api/landplots/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      alert("Land plot deleted");
      fetchLandPlots();
    } else {
      alert("Failed to delete land plot");
    }
  };

  // --- LandPlot Update ---
  const handleUpdateLandPlot = async (plot) => {
    const newTerrain = prompt("New terrain type:", plot.terrainType);
    const newArea = prompt("New area size:", plot.areaSize);
    const newPrice = prompt("New price:", plot.price);
    if (!newTerrain || !newArea || !newPrice) return;

    const response = await fetch(`http://localhost:8080/api/landplots/${plot.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...plot, terrainType: newTerrain, areaSize: newArea, price: newPrice }),
    });

    if (response.ok) {
      alert("Land plot updated");
      fetchLandPlots();
    } else {
      alert("Failed to update land plot");
    }
  };

  return (
    <div style={styles.panel}>
      <h2 style={styles.title}>🛠 Admin Control Panel</h2>

      {/* Add Planet */}
      <AddPlanetForm onPlanetCreated={fetchPlanets} />

      {/* Planet List */}
      <section style={styles.section}>
        <h3 style={styles.sectionTitle}>🪐 Planets List</h3>
        {planets.map((p) => (
          <div key={p.id} style={styles.listItem}>
            <strong>{p.name}</strong> - {p.description}
            <div>
              <button onClick={() => handleUpdatePlanet(p)}>Edit</button>
              <button onClick={() => handleDeletePlanet(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>

      {/* Add Land Plot */}
      <AddLandPlotForm onLandCreated={fetchLandPlots} />

      {/* Land Plot List */}
      <section style={styles.section}>
        <h3 style={styles.sectionTitle}>🌌 Land Plots List</h3>
        {landPlots.map((l) => (
          <div key={l.id} style={styles.listItem}>
            <strong>{l.terrainType}</strong> - {l.areaSize} m² - {l.price} credits - Planet: {l.planet?.name}
            <div>
              <button onClick={() => handleUpdateLandPlot(l)}>Edit</button>
              <button onClick={() => handleDeleteLandPlot(l.id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

const styles = {
  panel: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "10px",
    padding: "25px",
    color: "#0ff",
    marginTop: "30px",
    border: "1px solid #0ff",
    boxShadow: "0 0 20px #0ff",
  },
  title: {
    fontSize: "1.8rem",
    borderBottom: "2px solid #0ff",
    paddingBottom: "10px",
    marginBottom: "20px",
    textAlign: "center",
  },
  section: {
    marginBottom: "40px",
    padding: "20px",
    background: "rgba(0, 0, 0, 0.3)",
    borderRadius: "10px",
    border: "1px solid #066",
  },
  sectionTitle: {
    fontSize: "1.4rem",
    marginBottom: "15px",
    color: "#0ff",
  },
  listItem: {
    marginBottom: "10px",
    border: "1px solid #0ff",
    padding: "8px",
    borderRadius: "5px",
  },
};
