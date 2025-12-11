import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export function useAuth() {
  const { data: user, isLoading, error } = useQuery<User>({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Treat 401 errors as "not authenticated" rather than error state
  const isAuthenticated = !!user && !error;

  return {
    user: isAuthenticated ? user : undefined,
    isLoading,
    isAuthenticated,
    isAdmin: isAuthenticated && (user?.role === "admin" || user?.role === "super_admin"),
  };
}
