// Create by Camille
// finished 2026-12-07
// Admin Gaurd used on pages with restricted admin access, kicks out non-admin users that try to access them

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useContext(AuthContext);
  const router = useRouter();
  
  useEffect(() => {
    // redirect to home if not admin
    if (!loading && !isAdmin) { 
      router.replace("/"); 
    }
  }, [loading, isAdmin, router]);

  // When loading or checking role
  if (loading || !isAdmin) {
    return <p>Loading...</p>;
  }

  // Render page if authorized
  return <>{children}</>;
}