import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
import router from "./routes/routes";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </AuthProvider>
  );
};

export default App;
