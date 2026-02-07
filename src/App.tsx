import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext";

// Pages
import Landing from "./pages/Landing";
import RoleSelection from "./pages/RoleSelection";
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import ProfileSetup from "./pages/Profile/ProfileSetup";
import PublicProfile from "./pages/Profile/PublicProfile";
import ProfileEdit from "./pages/Profile/ProfileEdit";
import UnifiedApplication from "./pages/Application/UnifiedApplication";
import JobFeed from "./pages/Jobs/JobFeed";
import JobDetails from "./pages/Jobs/JobDetails";
import EasyApply from "./pages/Jobs/EasyApply";
import EmployerDashboard from "./pages/Employer/EmployerDashboard";
import PostJob from "./pages/Employer/PostJob";
import SkillVerification from "./pages/Skills/SkillVerification";
import CompanyProfile from "./pages/Companies/CompanyProfile";
import CompaniesList from "./pages/Companies/CompaniesList";
import CareerInsights from "./pages/Career/CareerInsights";
import Notifications from "./pages/Notifications/Notifications";
import RejectionFeedback from "./pages/Feedback/RejectionFeedback";
import Settings from "./pages/Settings/Settings";
import Messages from "./pages/Messages/Messages";
import ApplicationsTracker from "./pages/Applications/ApplicationsTracker";
import NetworkFeed from "./pages/Network/NetworkFeed";
import Communities from "./pages/Communities/Communities";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/role-selection" element={<RoleSelection />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            
            {/* Profile */}
            <Route path="/profile/setup" element={<ProfileSetup />} />
            <Route path="/profile" element={<PublicProfile />} />
            <Route path="/profile/edit" element={<ProfileEdit />} />
            
            {/* Application */}
            <Route path="/application/create" element={<UnifiedApplication />} />
            <Route path="/applications" element={<ApplicationsTracker />} />
            
            {/* Jobs */}
            <Route path="/jobs" element={<JobFeed />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/jobs/:id/apply" element={<EasyApply />} />
            
            {/* Employer */}
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employer/post-job" element={<PostJob />} />
            <Route path="/employer/jobs/:id/applicants" element={<EmployerDashboard />} />
            <Route path="/employer/candidates" element={<EmployerDashboard />} />
            <Route path="/employer/analytics" element={<EmployerDashboard />} />
            
            {/* Skills & Career */}
            <Route path="/skill-verification" element={<SkillVerification />} />
            <Route path="/career-insights" element={<CareerInsights />} />
            
            {/* Companies */}
            <Route path="/companies" element={<CompaniesList />} />
            <Route path="/companies/:id" element={<CompanyProfile />} />
            
            {/* Networking & Communities */}
            <Route path="/network" element={<NetworkFeed />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/communities/:id" element={<Communities />} />
            
            {/* Messages */}
            <Route path="/messages" element={<Messages />} />
            
            {/* Notifications & Settings */}
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* Feedback */}
            <Route path="/applications/:applicationId/feedback" element={<RejectionFeedback />} />

            {/* Static Pages */}
            <Route path="/about" element={<Landing />} />
            <Route path="/contact" element={<Landing />} />
            <Route path="/privacy" element={<Landing />} />
            <Route path="/terms" element={<Landing />} />
            <Route path="/pricing" element={<Landing />} />
            <Route path="/enterprise" element={<Landing />} />
            <Route path="/forgot-password" element={<Login />} />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
