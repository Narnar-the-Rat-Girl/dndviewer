// Sign up page created by Camille
// finished 2026-12-07
// Page used for signing up users

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupInput } from "@/lib/signup";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Card  from "@/components/Card"


const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 bg-slate-100 focus:border-highlight focus:outline-none";
const errorClass = "text-sm text-red-500 mt-1";
 
const SignUp = () => {
    const [serverError, setServerError] = useState("");
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm<SignupInput>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
 
    // signs up user through supabase, redirects user to login once sign up is sucessful, set sever error if uncessesful
  const onSignUp: SubmitHandler<SignupInput> = async (data) => {
    const { confirmPassword, ...payload } = data; // strip out confirm password before sending data

    setServerError("");
    const { error } = await supabase.auth.signUp(payload);
    router.push("/login")

    if (error) {
      setServerError(error.message);
    }
  };
 
  // sign up form
  return (
    <main className="flex justify-center items-center h-full">
    <Card className="lg:w-1/4">
    <h1 className="text-center mb-3">Sign Up</h1>
    <form
    className="flex flex-col gap-5"
      onSubmit={handleSubmit(onSignUp)}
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

        <div>
        <label>Confirm Password</label>
        <input type="password" {...register("confirmPassword")} className={fieldClass}/>
        {errors.confirmPassword && <p className={errorClass}>{errors.confirmPassword.message}</p>}
      </div>
 
    <p className={errorClass}>{serverError}</p>
 
      <div className="flex flex-col">
        <button
        className="bg-blue-500 p-2 rounded shadow text-white hover:bg-blue-600"
          type="submit"
          >
          Sign Up
        </button>
      </div>
    </form>
    <Link
    className="block text-center mt-3 text-blue-500 hover:underline"
     href={"./login"}>Sign In</Link>
    </Card>
    </main>
  );
};
 
export default SignUp;
