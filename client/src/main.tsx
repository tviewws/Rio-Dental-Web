import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// The current public routes use WhatsApp for inquiries and have no data-query
// or authenticated views. Keep those unused provider clients out of startup.
createRoot(document.getElementById("root")!).render(<App />);
