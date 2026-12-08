//Made by Camille
// finished 2026-12-07
//Auth provider gate keeps non-loged in users from accessing non public pages

"use client";
 
import { createContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
 

const PUBLIC_PAGES = ["/login", "/signup"];

type UserRole = "user" | "admin" | null;

interface AuthContextValue {
  session: Session | null;
  role: UserRole;
  isAdmin: boolean;
  loading: boolean;
}
 
export const AuthContext = createContext<AuthContextValue>({
  session: null,
  role: null,
  isAdmin: false,
  loading: true,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [role, setRole] = useState<UserRole>(null);
    const pathname = usePathname();
    const router = useRouter();
 
    useEffect(() => {
        //getting user role
    const fetchRole = async (uid: string) => {
        const { data, error } = await supabase
        .from("roles")
        .select("role")
        .eq("id", uid)
        .single();

        if (!error && data) {
        setRole(data.role as UserRole);
        } else {
        setRole(null);
        }
    };

    //creating session for the user
    const { data } = supabase.auth.onAuthStateChange(async (event, newSession) => {
        setSession(newSession);

        if (newSession?.user) {
        await fetchRole(newSession.user.id);
        } else {
        setRole(null);
        }

        setLoading(false);
    });

    return () => data.subscription.unsubscribe();
    }, []);

    // redirects user to login if they arnt loged in
    useEffect(() => {
    if (!loading && !session && !PUBLIC_PAGES.includes(pathname)) {
        router.replace("/login");
    }
    }, [loading, session, pathname, router]);

    const isAdmin = role === "admin";
    
    return <AuthContext value={{ session, role, loading, isAdmin }}>{children}</AuthContext>;
};
 
export default AuthProvider;