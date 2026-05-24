import React, { useState, useEffect } from "react";

function App() {

  // useState Hook
  const [count, setCount] = useState(0);

  // useEffect Hook
  useEffect(() => {
    console.log("Count changed!");
  }, [count]);

  return (
    
    <div className="bg-blue-300 p-6 py-20">

      <h1 className="mt-6 font-bold">React Hooks Counter App</h1>

      <h2 className="mt-6">{count}</h2>

      <button onClick={() => setCount(count + 1)} className="px-4 text-4xl font-bold mt-6">
        Increase
      </button>

      <button onClick={() => setCount(count - 1)} className="px-4 text-4xl font-bold mt-6">
        Decrease
      </button>

    </div>
  );
}

export default App;