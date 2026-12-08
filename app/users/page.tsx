// Made by Camille
// finished 2026-12-07
// Page displays registerd users, this page can only be accesed by admins

'use client'
import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { supabase } from "@/lib/supabase";


interface UserProfile {
    id: string;
    email: string;
    role: "user" | "admin";
}

export default function Users() {
    const [ users, setUsers ] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    // gets users
    const fetchUsers = async () => {
        const { data, error } = await supabase
            .from("roles")
            .select("id, email, role")
            if (!error && data){
                setUsers(data);
            }
            setLoading(false);  
        };
        fetchUsers()
    }, []);

    return (
        <AdminGuard>
        <main className="flex flex-col items-center h-full"> 
            <h1>Users</h1>
            <ul className="w-full max-w-2xl">
                {users.map((user) => 
                <li key={user.id}>
                    {user.email} - {user.role}
                </li>
                )}
            </ul>
        </main>
        </AdminGuard>
    )
}