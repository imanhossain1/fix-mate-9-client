
"use client";

import { useState } from "react";
import { testCustomerAPI } from "../../lib/api";

export default function TestCustomerPage() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTestCustomer = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      // api.js থেকে Customer API call
      const data = await testCustomerAPI();

      setResult(data);
      console.log("Customer Test Success:", data);
    } catch (err) {
      setError(err.message);
      console.log("Customer Test Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">
        Customer JWT Test
      </h1>

      <button
        onClick={handleTestCustomer}
        disabled={loading}
        className="btn btn-primary mt-5"
      >
        {loading ? "Testing..." : "Test Customer"}
      </button>

      {result && (
        <pre className="mt-5">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}

      {error && (
        <p className="text-red-500 mt-5">{error}</p>
      )}
    </div>
  );
}
