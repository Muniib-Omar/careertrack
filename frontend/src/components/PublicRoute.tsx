
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LoadingScreen } from "./LoadingScreen";
import { SessionErrorScreen } from "./SessionErrorScreen";

export function PublicRoute() {
  const {
    isAuthenticated,
    isLoading,
    sessionError,
    retrySession,
  } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (sessionError) {
    return (
      <SessionErrorScreen
        message={sessionError}
        onRetry={retrySession}
      />
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
