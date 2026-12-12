import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LandingPage from '../pages/LandingPage';
import PlaceholderPage from '../pages/PlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/explore"
          element={
            <PlaceholderPage
              title="Explore Messes"
              description="Full search, budget filters, Veg/Non-Veg toggles, and sorting will be built in Phase 2."
            />
          }
        />
        <Route
          path="/mess/:id"
          element={
            <PlaceholderPage
              title="Mess & Daily Menu Details"
              description="Complete lunch/dinner menus, per-item prices, and full-meal nutrition breakdown will be built in Phase 2."
            />
          }
        />
        <Route
          path="/ai-assistant"
          element={
            <PlaceholderPage
              title="AI Meal Assistant"
              description="Natural-language meal recommendations powered by OpenAI and real mess data will be built in Phase 6."
            />
          }
        />
        <Route
          path="/login"
          element={
            <PlaceholderPage
              title="Login to MessMate"
              description="Customer, Mess Owner, and Admin login page will be built in Phase 2 and connected to FastAPI in Phase 5."
            />
          }
        />
        <Route
          path="/register"
          element={
            <PlaceholderPage
              title="Create Your Account"
              description="Registration for Customers and Mess Owners will be built in Phase 2 and connected to FastAPI in Phase 5."
            />
          }
        />
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page Not Found (404)"
              description="The page you are looking for does not exist or has been moved."
            />
          }
        />
      </Route>
    </Routes>
  );
}
