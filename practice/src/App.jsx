import React from "react";
import useHook from "./hook/useHook";

function App() {
  const { count, incress, dicress } = useHook();
  return (
    <>
      <h1>count thhe number{count}</h1>
      <button className="px-1 py-0.5 bg-amber-800 ml-8" onClick={incress}>
        incress
      </button>
      <button className="px-1 py-0.5 bg-amber-800 ml-8" onClick={dicress}>
        dicress
      </button>
    </>
  );
}

export default App;
