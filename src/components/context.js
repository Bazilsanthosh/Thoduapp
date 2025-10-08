import React, { createContext, useState } from "react";
import { nanoid } from "nanoid";

export const Context = createContext();

export const ContextProvider = ({ children }) => {
  const [tempInput, setTempInput] = useState(""); // typed but not committed
  const [input, setInput] = useState(""); // committed value
  const [datas, setDatas] = useState([]);

  const addData = () => {
    const newItem = {
      list: tempInput.trim(),
      id: nanoid(),
      indexId: datas.length,
    };
    setDatas([...datas, newItem]);
    setInput(tempInput.trim()); // commit it
    setTempInput(""); // reset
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
