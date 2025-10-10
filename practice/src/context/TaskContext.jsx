import { createContext, useContext, useState } from "react";

const TaskContext = createContext();
const TaskContextProvider = ({ children }) => {
  const [data, setData] = useState();
  return (
    <TaskContext.Provider value={{ data, setData }}>
      {children}
    </TaskContext.Provider>
  );
};

const useTask = () => useContext(TaskContext);
export { useTask, TaskContextProvider };
