import React from "react";
import Link from "next/link";

function AboutPage() {
  return (
    <main className="min-h-screen bg-base-100 text-base-content">

      {/* About Hero */}
      <section className="bg-primary text-primary-content py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="uppercase tracking-widest font-semibold mb-4">
            About FixMate
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Our Platform
          </h1>

          <p className="max-w-3xl mx-auto text-lg leading-8 opacity-90">
            FixMate is a smart device and home appliance repair service
            platform that connects customers with skilled technicians.
            Our goal is to make repair services simple, accessible and
            convenient for everyone.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-primary font-bold uppercase tracking-widest mb-3">
              Who We Are
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Trusted Repair Service Platform
            </h2>

            <p className="text-base-content/70 leading-8 mb-5">
              FixMate is an online service management platform designed
              to simplify the process of repairing smart devices and
              home appliances.
            </p>

            <p className="text-base-content/70 leading-8 mb-5">
              Customers can explore repair services, submit booking
              requests, track their booking status and complete payments
              online after service completion.
            </p>

            <p className="text-base-content/70 leading-8">
              Technicians can manage their services and customer
              requests, while administrators manage users, services,
              bookings and transactions.
            </p>
          </div>

          <div className="bg-base-200 rounded-3xl p-10 text-center">
            <div className="text-8xl mb-6">🛠️</div>

            <h3 className="text-2xl font-bold mb-4">
              Smart Repair Management
            </h3>

            <p className="text-base-content/70 leading-8">
              One platform to manage repair services, customer requests,
              technicians and online payments.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-base-200 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-primary font-bold uppercase tracking-widest mb-3">
              Our Purpose
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-base-100 rounded-2xl p-8 shadow-sm">
              <div className="text-5xl mb-5">🎯</div>

              <h3 className="text-2xl font-bold mb-4">
                Our Mission
              </h3>

              <p className="text-base-content/70 leading-8">
                Our mission is to provide a simple and reliable digital
                platform where customers can easily find repair services
                and connect with professional technicians.
              </p>
            </div>

            <div className="bg-base-100 rounded-2xl p-8 shadow-sm">
              <div className="text-5xl mb-5">🚀</div>

              <h3 className="text-2xl font-bold mb-4">
                Our Vision
              </h3>

              <p className="text-base-content/70 leading-8">
                Our vision is to become a trusted repair service platform
                that improves the way people access device and home
                appliance repair solutions.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Service Categories Overview */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <p className="text-primary font-bold uppercase tracking-widest mb-3">
            Our Expertise
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What We Help Repair
          </h2>

          <p className="text-base-content/70 max-w-2xl mx-auto">
            FixMate supports different smart device and home appliance
            repair categories through available technicians.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            { icon: "📱", title: "Smartphone" },
            { icon: "💻", title: "Laptop & PC" },
            { icon: "❄️", title: "Air Conditioner" },
            { icon: "🧊", title: "Refrigerator" },
            { icon: "📺", title: "Television" },
            { icon: "🧺", title: "Washing Machine" },
            { icon: "⚡", title: "Electrical" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-base-200 rounded-2xl p-7 text-center hover:shadow-lg transition"
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="font-bold text-lg">
                {item.title}
              </h3>
            </div>
          ))}

        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn btn-primary">
            View All Services
          </Link>
        </div>

      </section>

      {/* Platform Roles */}
      <section className="bg-base-200 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-primary font-bold uppercase tracking-widest mb-3">
              Our Community
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              One Platform, Three Roles
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-base-100 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-5">🧑</div>

              <h3 className="text-xl font-bold mb-4">
                Customers
              </h3>

              <p className="text-base-content/70 leading-7">
                Customers can browse approved services, request repairs,
                manage bookings and make online payments.
              </p>
            </div>

            <div className="bg-base-100 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-5">👨‍🔧</div>

              <h3 className="text-xl font-bold mb-4">
                Technicians
              </h3>

              <p className="text-base-content/70 leading-7">
                Technicians can add repair services, manage availability,
                accept customer requests and update repair progress.
              </p>
            </div>

            <div className="bg-base-100 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-5">🛡️</div>

              <h3 className="text-xl font-bold mb-4">
                Administrators
              </h3>

              <p className="text-base-content/70 leading-7">
                Administrators can manage users, approve services,
                monitor bookings and oversee platform transactions.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">

        <p className="text-primary font-bold uppercase tracking-widest mb-3">
          Our Commitment
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Making Every Repair Experience Better
        </h2>

        <p className="text-base-content/70 leading-8">
          We are committed to building a user-friendly repair service
          platform where customers can manage their repair needs,
          technicians can provide their services and administrators
          can maintain a smooth service experience.
        </p>

      </section>

      {/* Contact CTA */}
      <section className="bg-primary text-primary-content py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready to Get Started with FixMate?
          </h2>

          <p className="text-lg opacity-90 mb-8">
            Explore our available repair services and find the right
            solution for your devices and home appliances.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Link href="/services" className="btn btn-secondary">
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="btn btn-outline border-white text-white hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}

export default AboutPage;