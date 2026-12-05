"use client";

import {Suspense, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";

import {signIn, authClient} from "@/lib/auth-client";

// ========================================
// SIGN IN FORM
// ========================================

function SignInForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    // Input-এর value পরিবর্তন
    const handleChange = (e) => {
        const {name, value} = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // Role অনুযায়ী Dashboard নির্ধারণ
    const getDashboardRoute = (role) => {
        if (role === "admin") {
            return "/dashboard/admin";
        }

        if (role === "technician") {
            return "/dashboard/technician";
        }

        return "/dashboard/customer";
    };

    // Login Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        try {
            // Step 1: BetterAuth Login
            const {data, error: loginError} = await signIn.email({
                email: formData.email,
                password: formData.password,
            });

            if (loginError) {
                setError(loginError.message);
                return;
            }

            // console.log("Login Success:", data);

            // Step 2: Login করা User-এর Session নেওয়া
            const {data: sessionData, error: sessionError} = await authClient.getSession();

            if (sessionError || !sessionData?.user) {
                setError("User session পাওয়া যায়নি। আবার Login করো।");
                return;
            }

            // Step 3: User Role নেওয়া
            const user = sessionData.user;
            const role = user.role || "customer";

            // console.log("Logged in User:", user.email);
            // console.log("Logged in Role:", role);

            // Step 4: JWT Token নেওয়া
            const {data: tokenData, error: tokenError} = await authClient.token();

            console.log("JWT Error:", tokenError);
            console.log("JWT Token Available:", Boolean(tokenData?.token));

            if (tokenError || !tokenData?.token) {
                setError("JWT Token পাওয়া যায়নি। আবার চেষ্টা করো।");
                return;
            }
            //
            // console.log("JWT Received:", Boolean(tokenData.token));

            // Step 5: Role অনুযায়ী Default Dashboard
            const dashboardRoute = getDashboardRoute(role);

            // Step 6: Callback URL যাচাই
            const callbackUrl = searchParams.get("callbackUrl");

            let redirectUrl = dashboardRoute;

            if (callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")) {
                // অন্য Role-এর Dashboard-এ যেতে দেওয়া হবে না
                if (
                    callbackUrl.startsWith("/dashboard/") &&
                    !callbackUrl.startsWith(dashboardRoute + "/") &&
                    callbackUrl !== dashboardRoute
                ) {
                    redirectUrl = dashboardRoute;
                } else {
                    redirectUrl = callbackUrl;
                }
            }

            // console.log("Redirecting to:", redirectUrl);

            // Step 7: Dashboard Redirect
            router.replace(redirectUrl);
            router.refresh();
        } catch (err) {
            console.log("Authentication Error:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-base-200 px-4 py-10">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h1 className="text-center text-3xl font-bold">Welcome Back</h1>

                    <p className="mb-4 text-center text-base-content/60">Sign in to your FixMate account.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="label">
                                <span className="label-text font-semibold">Email Address</span>
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="input input-bordered w-full"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="label">
                                <span className="label-text font-semibold">Password</span>
                            </label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="input input-bordered w-full"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Error Message */}
                        {error && <p className="text-sm text-red-500">{error}</p>}

                        {/* Submit Button */}
                        <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                            {isLoading ? "Signing In..." : "Sign In"}
                        </button>
                    </form>

                    <p className="mt-4 text-center text-sm">
                        Don't have an account?{" "}
                        <a href="/sign-up" className="link link-primary font-semibold">
                            Sign Up
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

// ========================================
// PAGE COMPONENT
// ========================================

export default function SignInPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
            }
        >
            <SignInForm />
        </Suspense>
    );
}
