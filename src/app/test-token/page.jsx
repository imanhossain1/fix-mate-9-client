
"use client";

import { useState } from "react";
import { testTokenAPI } from "@/lib/api";

export default function TestTokenPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleTestToken = async () => {
    // আগের result ও error পরিষ্কার
    setLoading(true);
    setResult(null);
    setError("");

    console.log("1. JWT Test Started");

    try {
      // 10 seconds-এর মধ্যে response না এলে timeout হবে
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error("Request Timeout! 10 seconds por try again."));
        }, 10000);
      });

      console.log("2. Calling testTokenAPI");

      const data = await Promise.race([
        testTokenAPI(),
        timeoutPromise,
      ]);

      console.log("3. JWT Test Success:", data);

      setResult(data);
    } catch (error) {
      console.error("JWT Test Error:", error);

      setError(error.message || "Something went wrong");
    } finally {
      console.log("4. Loading Stopped");

      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-5">
      <div className="card bg-base-100 shadow-xl w-full max-w-lg">
        <div className="card-body">
          <h1 className="text-2xl font-bold text-center">
            FixMate JWT Authentication Test
          </h1>

          <p className="text-center text-base-content/60">
            Test BetterAuth JWT with Express Server
          </p>

          <button
            onClick={handleTestToken}
            disabled={loading}
            className="btn btn-primary mt-4"
          >
            {loading ? "Verifying JWT..." : "Test JWT Token"}
          </button>

          {loading && (
            <div className="text-center mt-4">
              <span className="loading loading-spinner loading-md"></span>
              <p className="text-sm mt-2">
                Checking JWT Token...
              </p>
            </div>
          )}

          {/* Success Response */}
          {result && (
            <div className="alert alert-success mt-4">
              <div>
                <h2 className="font-bold">
                  JWT Verified Successfully!
                </h2>

                <pre className="text-xs whitespace-pre-wrap mt-2">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          )}

          {/* Error Response */}
          {error && (
            <div className="alert alert-error mt-4">
              <div>
                <h2 className="font-bold">
                  JWT Verification Failed
                </h2>

                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
