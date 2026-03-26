import { useState } from "react";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import LandingPage from "./pages/LandingPage";

/*
  Flow: Signup → Login → Landing
  - After signup succeeds, moves to Login with email prefilled
  - After login succeeds, moves to Landing with user context
  - Can navigate between Signup ↔ Login directly
*/

export default function App() {
  const [page, setPage] = useState("signup");       // "signup" | "login" | "landing"
  const [signupData, setSignupData] = useState(null);
  const [user, setUser] = useState(null);

  const handleSignup = (data) => {
    setSignupData(data);
    setPage("login");
  };

  const handleLogin = (data) => {
    setUser(data || signupData);
    setPage("landing");
  };

  return (
    <>
      {page === "signup" && (
        <SignupPage onSignup={handleSignup} />
      )}
      {page === "login" && (
        <LoginPage
          prefillEmail={signupData?.email || ""}
          onLogin={handleLogin}
          onGoSignup={() => setPage("signup")}
        />
      )}
      {page === "landing" && (
        <LandingPage user={user} />
      )}
    </>
  );
}