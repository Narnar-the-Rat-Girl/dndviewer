"use client";
 
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/lib/login";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@lib/supabase";
import Link from "next/link";
import Card  from "@/components/Card"


const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 bg-slate-100 focus:border-highlight focus:outline-none";
const errorClass = "text-sm text-red-500 mt-1";
 
const LogIn = () => {
  const router = useRouter();

 
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
 
  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setError("root", { message: error.message });
      return;
    }

    router.push("/");
    router.refresh();

  };
 
 
  return (
    <main className="flex justify-center items-center h-full">
    <Card className="lg:w-1/4">
    <h1 className="text-center mb-3">Log in</h1>
    <form
    className="flex flex-col gap-5"
      onSubmit={handleSubmit(onLogIn)}
    >
      <div>
        <label>Email</label>
        <input type="email" {...register("email")} className={fieldClass}/>
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>
 
      <div>
        <label>Password</label>
        <input type="password" {...register("password")} className={fieldClass}/>
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>
 
      {errors.root && <p className={errorClass}>{errors.root.message}</p>}
 
      <div className="flex flex-col">
        <button
        className="bg-blue-500 p-2 rounded shadow text-white hover:bg-blue-600"
          type="submit"
          >
          Log in
        </button>
      </div>
    </form>
    <Link
    className="block text-center mt-3 text-blue-500 hover:underline"
     href={"./signup"}>Sign up</Link>
    </Card>
    </main>
  );
};
 
export default LogIn;
