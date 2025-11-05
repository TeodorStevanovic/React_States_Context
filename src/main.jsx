import { createRoot } from "react-dom/client";
import UserProvider from "./context/UserProvider.jsx";
import StatusProvider from "./context/StatusProvider.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <UserProvider>
    <StatusProvider>
      <App />
    </StatusProvider>
  </UserProvider>
);
