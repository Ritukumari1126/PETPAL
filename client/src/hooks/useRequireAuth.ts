import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

/**
 * Hook that provides a function to gate premium features behind auth.
 * Call `requireAuth()` before performing any paid/premium action.
 * Returns true if user is authenticated, false otherwise (and redirects to /auth).
 */
export function useRequireAuth() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const requireAuth = (featureName?: string) => {
    if (!user) {
      toast.info(
        featureName
          ? `Please sign in to use ${featureName}`
          : "Please sign in to use this feature"
      );
      navigate("/auth");
      return false;
    }
    return true;
  };

  return { requireAuth, isAuthenticated: !!user };
}
