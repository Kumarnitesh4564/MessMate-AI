import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LandingPage from '../pages/LandingPage';
import ExploreMessesPage from '../pages/ExploreMessesPage';
import MessDetailsPage from '../pages/MessDetailsPage';
import MessComparisonPage from '../pages/MessComparisonPage';
import CustomerDashboardPage from '../pages/CustomerDashboardPage';
import PlaceholderPage from '../pages/PlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={<ExploreMessesPage />} />
        <Route path="/mess/:id" element={<MessDetailsPage />} />
        <Route path="/compare" element={<MessComparisonPage />} />
        <Route path="/dashboard" element={<CustomerDashboardPage />} />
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
