
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getCustomerBookings } from "@/lib/api";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CustomerPaymentPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("bookingId");

  const { data: session, isPending } = authClient.useSession();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  // Customer-এর booking খুঁজে বের করবে
  useEffect(() => {
    const loadBooking = async () => {
      try {
        setLoading(true);
        setError("");

        if (isPending) return;

        const user = session?.user;

        if (!user) {
          setError("Please login first.");
          return;
        }

        if (user.role !== "customer") {
          setError("Only customers can access this page.");
          return;
        }

        if (!bookingId) {
          setError("Booking ID not found.");
          return;
        }

        const result = await getCustomerBookings(user.email);

        const bookings = Array.isArray(result)
          ? result
          : result?.data || [];

        const selectedBooking = bookings.find(
          (item) => String(item._id) === String(bookingId)
        );

        if (!selectedBooking) {
          setError("Booking not found.");
          return;
        }

        setBooking(selectedBooking);
      } catch (err) {
        console.error("Load Payment Error:", err);
        setError("Could not load booking information.");
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [session, isPending, bookingId]);

  // Stripe Checkout-এ পাঠাবে
  const handlePayment = async () => {
    try {
      setPaying(true);
      setError("");

      if (!booking) {
        setError("Booking information missing.");
        return;
      }

      if (booking.status !== "completed") {
        setError("Only completed bookings can be paid.");
        return;
      }

      if (booking.paymentStatus === "paid") {
        setError("This booking is already paid.");
        return;
      }

      if (!booking.finalAmount || Number(booking.finalAmount) <= 0) {
        setError("Invalid payment amount.");
        return;
      }

      // BetterAuth থেকে JWT Token নেওয়া
      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        setError("Authentication failed. Please login again.");
        return;
      }

      // Server-এ Checkout Session তৈরি করার request
      const response = await fetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({
            bookingId: booking._id,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Payment session failed.");
      }

      if (!result.url) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      // Stripe-এর hosted Checkout Page-এ যাবে
      window.location.href = result.url;

    } catch (err) {
      console.error("Stripe Checkout Error:", err);
      setError(err.message || "Payment could not be started.");
    } finally {
      setPaying(false);
    }
  };

  // Page Design
  if (loading || isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-xl bg-base-200 p-6 text-center">
        <h2 className="text-xl font-bold text-error">
          Payment Error
        </h2>
        <p className="mt-3">{error}</p>
        <a
          href="/dashboard/customer/bookings"
          className="btn btn-primary mt-5"
        >
          Back to My Bookings
        </a>
      </div>
    );
  }

  if (!booking) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Payment Details
        </h1>
        <p className="mt-2 text-base-content/60">
          Review your booking details before payment.
        </p>
      </div>

      <div className="card border border-base-300 bg-base-100 shadow-lg">
        <div className="card-body">

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              Booking Summary
            </h2>

            <span className="badge badge-success">
              {booking.status}
            </span>
          </div>

          <div className="divider"></div>

          <div className="space-y-4">

            <div className="flex justify-between gap-4">
              <span className="text-base-content/60">
                Service Name
              </span>
              <span className="text-right font-semibold">
                {booking.serviceTitle || booking.serviceName || "Repair Service"}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-base-content/60">
                Booking ID
              </span>
              <span className="break-all text-right text-sm">
                {booking._id}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-base-content/60">
                Customer
              </span>
              <span className="text-right font-semibold">
                {booking.customerName || session?.user?.name}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-base-content/60">
                Technician
              </span>
              <span className="text-right font-semibold">
                {booking.technicianName || "Not available"}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-base-content/60">
                Payment Status
              </span>
              <span
                className={`badge ${
                  booking.paymentStatus === "paid"
                    ? "badge-success"
                    : "badge-warning"
                }`}
              >
                {booking.paymentStatus || "unpaid"}
              </span>
            </div>

          </div>

          <div className="divider"></div>

          <div className="rounded-xl bg-base-200 p-5">
            <p className="text-sm text-base-content/60">
              Total Payable Amount
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              ৳{Number(booking.finalAmount).toLocaleString("en-BD")}
            </h2>
          </div>

          {error && (
            <div className="alert alert-error mt-4">
              <span>{error}</span>
            </div>
          )}

          {booking.paymentStatus === "paid" ? (
            <div className="alert alert-success mt-5">
              <span>✓ This booking has already been paid.</span>
            </div>
          ) : booking.status !== "completed" ? (
            <div className="alert alert-warning mt-5">
              <span>
                Payment is available only after service completion.
              </span>
            </div>
          ) : (
            <button
              onClick={handlePayment}
              disabled={paying}
              className="btn btn-primary mt-5 w-full"
            >
              {paying ? (
                <>
                  <span className="loading loading-spinner"></span>
                  Connecting to Stripe...
                </>
              ) : (
                <>💳 Continue to Payment</>
              )}
            </button>
          )}

          <a
            href="/dashboard/customer/bookings" 
            className="btn btn-ghost mt-2"
          >
            Back to My Bookings
          </a>

          <p className="mt-3 text-center text-xs text-base-content/50">
            Secure payment will be processed through Stripe Checkout.
          </p>

        </div>
      </div>
    </div>
  );
}
