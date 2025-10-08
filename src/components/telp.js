import React, { useContext } from "react";
import { Context } from "./context";
import List from "./list";

export default function Telp() {
  const { tempInput, setTempInput, addData, datas } = useContext(Context);

  return (
    <div className="telp">
      <input
        type="text"
        value={tempInput}
        className="input"
        onChange={(e) => setTempInput(e.target.value)}
        placeholder="Type a word"
      />
      <button onClick={addData}>Add</button>
      <List items={datas} />
    </div>
  );
}
