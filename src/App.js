import React from "react";
import Main from "./main";
import { ContextProvider } from "./components/context";

function App() {
  return (
    <ContextProvider>
      <Main />
    </ContextProvider>
  );
}

export default App;
