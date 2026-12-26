import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { lazy, Suspense } from "react";

// Auth & Core
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./components/PrivateRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import SplashScreen from "./components/SplashScreen";

// Lazy-loaded pages for code splitting
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./profile"));

// Course Library
const PrepNexHub = lazy(() => import("./pages/PrepNexHub"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const SubjectDetail = lazy(() => import("./pages/SubjectDetail"));
const StudentProfile = lazy(() => import("./pages/StudentProfile"));

// Legacy PrepNex tools
const CodingArena = lazy(() => import("./pages/CodingArena"));
const AptitudeArena = lazy(() => import("./pages/AptitudeArena"));
const AptitudeQuiz = lazy(() => import("./pages/AptitudeQuiz"));
const ResumeAnalyzer = lazy(() => import("./pages/ResumeAnalyzer"));
const InterviewPrep = lazy(() => import("./pages/InterviewPrep"));
const PlacementPrep = lazy(() => import("./pages/PlacementPrep"));
const CoursePrep = lazy(() => import("./pages/CoursePrep"));
const TopicPage = lazy(() => import("./pages/TopicPage"));
const SubjectCoding = lazy(() => import("./pages/SubjectCoding"));
const CompanyPrep = lazy(() => import("./pages/CompanyPrep"));
const SavedQuestions = lazy(() => import("./pages/SavedQuestions"));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-[#070A13] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 animate-pulse" />
      <p className="text-xs text-slate-500">Loading PrepNex...</p>
    </div>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />

            {/* Course Library */}
            <Route path="/hub" element={<PrepNexHub />} />
            <Route path="/hub/companies" element={<CompanyPrep />} />
            <Route path="/saved" element={<SavedQuestions />} />
            <Route path="/hub/course/:courseId" element={<CourseDetail />} />
            <Route path="/hub/course/:courseId/semester/:semester/subject/:subject" element={<SubjectDetail />} />
            <Route path="/profile/student" element={<StudentProfile />} />

            {/* Legacy PrepNex Tools */}
            <Route path="/coding" element={<CodingArena />} />
            <Route path="/coding/subject" element={<SubjectCoding />} />
            <Route path="/aptitude" element={<AptitudeArena />} />
            <Route path="/aptitude/quiz/:category" element={<AptitudeQuiz />} />
            <Route path="/resume" element={<ResumeAnalyzer />} />
            <Route path="/interview" element={<InterviewPrep />} />
            <Route path="/placement" element={<PlacementPrep />} />
            <Route path="/placement/course/:courseId" element={<CoursePrep />} />
            <Route path="/placement/course/:courseId/topic/:topicId" element={<TopicPage />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

function App() {
  return (
    <BrowserRouter>
      <SplashScreen />
      <ErrorBoundary>
        <AnimatedRoutes />
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
