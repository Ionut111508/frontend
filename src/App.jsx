import { useState } from "react";
import Login from "./components/Login";
import PlanetList from "./components/PlanetList";
import LandPlotList from "./components/LandPlotList";

function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));

    if (!token) {
        return <Login setToken={setToken} />;
    }

    return (
        <div>
            <h1>Interplanetary Shop</h1>
            <PlanetList token={token} />
            <LandPlotList token={token} />
        </div>
    );
}

export default App;
