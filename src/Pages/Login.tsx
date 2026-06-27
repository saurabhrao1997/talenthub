import { yupResolver } from "@hookform/resolvers/yup";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import {
  auth,
  db,
  googleProvider,
  microsoftProvider,
} from "../firebase/firebaseConfig";

type LoginForm = {
  email: string;
  password: string;
};

const loginSchema = yup.object({
  email: yup
    .string()
    .email("Please enter valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "microsoft" | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
  });

  async function redirectByRole(uid: string) {
    const userSnap = await getDoc(doc(db, "users", uid));
    const role = userSnap.data()?.role;

    navigate(role === "admin" ? "/admin" : "/user");
  }

  const onSubmit = async (data: LoginForm) => {
    try {
      setLoading(true);

      const res = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      toast.success("Login successful");
      await redirectByRole(res.user.uid);
    } catch (error) {
      if(error instanceof Error){

        toast.error(error?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = async (providerType: "google" | "microsoft") => {
    try {
      setOauthLoading(providerType);

      const provider =
        providerType === "google" ? googleProvider : microsoftProvider;

      const res = await signInWithPopup(auth, provider);

      await setDoc(
        doc(db, "users", res.user.uid),
        {
          uid: res.user.uid,
          name: res.user.displayName,
          email: res.user.email,
          role: "user",
          provider: providerType,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      toast.success(`${providerType} login successful`);
      await redirectByRole(res.user.uid);
    } catch (error) {
        if(error instanceof Error){

          toast.error(error?.message || "OAuth login failed");
        }
    } finally {
      setOauthLoading(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Welcome Back</h2>
          <p className="text-slate-500 mt-2">Login to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-sm text-slate-400">OR</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleOAuthLogin("google")}
            disabled={oauthLoading !== null}
            className="w-full border border-slate-300 py-3 rounded-lg font-medium hover:bg-slate-50 disabled:opacity-60"
          >
            {oauthLoading === "google" ? "Please wait..." : "Login with Google"}
          </button>

          <button
            onClick={() => handleOAuthLogin("microsoft")}
            disabled={oauthLoading !== null}
            className="w-full border border-slate-300 py-3 rounded-lg font-medium hover:bg-slate-50 disabled:opacity-60"
          >
            {oauthLoading === "microsoft"
              ? "Please wait..."
              : "Login with Microsoft"}
          </button>
        </div>

        <p className="text-center text-sm text-slate-600 mt-6">
          New user?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}