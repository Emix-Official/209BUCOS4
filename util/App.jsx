import React, { useState } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.5s ease",
      
      
      }}
    >
      <h1>{isDark ? "Dark Mode " : "Light Mode "}</h1>
      <button onClick={() => setIsDark(!isDark)}>
        Switch to {isDark ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default App;
