import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root"); // має існувати в public/index.html
const root = createRoot(container);
root.render(<App />);
