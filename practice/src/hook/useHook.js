import { useState } from "react";

function useHook() {
  const [count, setCount] = useState(0);
  const incress = () => {
    setCount(count + 1);
  };
  const dicress = () => {
    setCount(count - 1);
  };
  return { count, incress, dicress };
}

export default useHook;
