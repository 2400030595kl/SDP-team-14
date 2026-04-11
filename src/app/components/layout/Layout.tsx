import { Outlet } from "react-router";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { LoginOverlay } from "../auth/LoginOverlay";
import { TourOverlay } from "../tour/TourOverlay";
import { useAppData } from "../../lib/AppDataContext";

export function Layout() {
  const { currentUser, isLoading, login, logout } = useAppData();
  const [showTour, setShowTour] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleStartTour = () => {
    setShowTour(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#E6EEF8]"
        style={{
          background: "linear-gradient(180deg, #071022 0%, #071426 100%)",
        }}
      >
        Loading data...
      </div>
    );
  }

  if (!currentUser) {
    return <LoginOverlay onLogin={login} />;
  }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #071022 0%, #071426 100%)",
      }}
    >
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar
          onLogout={logout}
          onStartTour={handleStartTour}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <main className="flex-1 overflow-auto p-6">
          <Outlet context={{ searchQuery }} />
        </main>
      </div>
      {showTour && <TourOverlay onClose={() => setShowTour(false)} />}
    </div>
  );
}
