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
    return <p>loading...</p>;
  }

  // Render page if authorized
  return <>{children}</>;
}