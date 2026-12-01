
"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

function UserToken() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetToken = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      // BetterAuth থেকে JWT Token নেওয়া
      const tokenResult = await authClient.token();

      console.log("JWT Token Result:", tokenResult);

      setResult(tokenResult);
    } catch (error) {
      console.error("Token Error:", error);
      setError(error.message || "Token পাওয়া যায়নি");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">JWT Token Check</h1>

      <button
        onClick={handleGetToken}
        disabled={loading}
        className="btn btn-primary"
      >
        {loading ? "Checking..." : "Get JWT Token"}
      </button>

      {error && (
        <p className="mt-4 text-red-500">{error}</p>
      )}

      {result && (
        <pre className="mt-4 overflow-auto rounded bg-base-200 p-4 text-sm">
          {JSON.stringify(
            {
              ...result,
              token: result.token ? "TOKEN RECEIVED (hidden)" : undefined,
            },
            null,
            2
          )}
        </pre>
      )}
    </div>
  );
}

export default UserToken;