import { BrowserRouter } from "react-router";
import { AuthProvider, ConnectivityProvider } from "./providers.jsx";
import AppRoutes from "./routes.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <ConnectivityProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ConnectivityProvider>
    </BrowserRouter>
  );
}
