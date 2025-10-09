import React, { createContext, useState, useEffect } from "react";
import { nanoid } from "nanoid";

export const Context = createContext();

export const ContextProvider = ({ children }) => {
  const [tempInput, setTempInput] = useState("");
  const [input, setInput] = useState("");
  const [datas, setDatas] = useState(() => {
    // Load from localStorage on initial render
    const stored = localStorage.getItem("datas");
    return stored ? JSON.parse(stored) : [];
  });
  useEffect(() => {
    localStorage.setItem("datas", JSON.stringify(datas));
  }, [datas]);
  const addData = () => {
    const newItem = {
      list: tempInput.trim(),
      id: nanoid(),
      indexId: datas.length,
    };
    setDatas([...datas, newItem]);
    setInput(tempInput.trim());
    setTempInput("");
  };

  return (
    <Context.Provider
      value={{
        tempInput,
        setTempInput,
        input,
        setInput,
        datas,
        addData,
        setDatas,
      }}
    >
      {children}
    </Context.Provider>
  );
};
