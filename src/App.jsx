// App.jsx
import React from "react";
import NavBar from "./components/NavBar";
import PlayerList from "./components/PlayerList";

const App = () => {
  return (
    <div>
      <NavBar />
      <div className="container mt-5">
        <h2 className="text-center mb-4">⚽ Football Stars</h2>
        <PlayerList />
      </div>
    </div>
  );
};

export default App;
