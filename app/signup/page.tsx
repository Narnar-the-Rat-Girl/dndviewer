"use client";
 
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupInput } from "@/lib/signup";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Card  from "@/components/Card"


const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 bg-slate-100 focus:border-highlight focus:outline-none";
const errorClass = "text-sm text-red-500 mt-1";
 
const SignUp = () => {
  const router = useRouter();
 
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
 
  const onLogIn: SubmitHandler<SignupInput> = async (data) => {
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if ( error ) {
      setError("root", { message: error.message })
      return;
    }

    router.push("/login");
    router.refresh();
  };
 
  return (
    <main className="flex justify-center items-center h-full">
    <Card className="lg:w-1/4">
    <h1 className="text-center mb-3">Sign Up</h1>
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

        <div>
        <label>Confirm Password</label>
        <input type="password" {...register("confirmPassword")} className={fieldClass}/>
        {errors.confirmPassword && <p className={errorClass}>{errors.confirmPassword.message}</p>}
      </div>
 
      {errors.root && <p className={errorClass}>{errors.root.message}</p>}
 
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
     href={"./login"}>Sign in</Link>
    </Card>
    </main>
  );
};
 
export default SignUp;
