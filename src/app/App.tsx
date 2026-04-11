import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "./components/ui/sonner";
import { AppDataProvider } from "./lib/AppDataContext";

export default function App() {
  return (
    <AppDataProvider>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" />
    </AppDataProvider>
  );
}
