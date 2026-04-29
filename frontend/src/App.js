import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import { store } from "@/store";
import SequenceBuilder from "@/pages/SequenceBuilder";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SequenceBuilder />} />
          <Route path="*" element={<SequenceBuilder />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
