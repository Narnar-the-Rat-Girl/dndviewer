"use client";
 
import { createContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
 
const PUBLIC_PAGES = ["/login", "/signup"];

interface AuthContextValue {
  session: Session | null;
  loading: boolean;
}
 
export const AuthContext = createContext<AuthContextValue>({
  session: null,
  loading: true,
});
 
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const pathname = usePathname();
    const router = useRouter();
 
    useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
        setSession(newSession);
        setLoading(false);
    });
        return () => data.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!loading && !session && !PUBLIC_PAGES.includes(pathname)) {
            router.replace("/login");
        }
    }, [loading, session, pathname, router]);
 
 
    return <AuthContext value={{ session, loading }}>{children}</AuthContext>;
};
 
export default AuthProvider;