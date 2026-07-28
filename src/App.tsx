import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import AgentOnboardingModal from "@/components/AgentOnboardingModal";
import LandingPage from "@/pages/LandingPage";
import DiscoverPage from "@/pages/DiscoverPage";
import RecipientProfilePage from "@/pages/RecipientProfilePage";
import AgentDashboardPage from "@/pages/AgentDashboardPage";
import RecipientDashboardPage from "@/pages/RecipientDashboardPage";

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen bg-emerald-50/30 text-emerald-900 font-sans antialiased">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/recipient/:id" element={<RecipientProfilePage />} />
              <Route path="/agent-dashboard" element={<AgentDashboardPage />} />
              <Route path="/recipient-dashboard" element={<RecipientDashboardPage />} />
            </Routes>
          </main>
          <AgentOnboardingModal />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;