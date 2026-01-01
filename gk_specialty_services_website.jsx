import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function GKSpecialtyServices() {
  return (
    <div className="min-h-screen bg-sky-50 text-slate-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-500 via-blue-600 to-emerald-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/Company Logo.png"
              alt="GK Specialty Services Logo"
              className="h-12 w-auto"
            />
            <span className="text-2xl font-extrabold tracking-tight hidden sm:block">
              GK Specialty Services
            </span>
          </div>
          <nav className="space-x-6 text-sm font-semibold">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              Professional Exterior Cleaning & Junk Removal
            </h1>
            <p className="text-lg mb-8">
              Reliable, eco-conscious specialty services for commercial and residential properties across San Diego.
            </p>
            <Button size="lg" className="rounded-2xl shadow-lg">
              Get a Free Quote
            </Button>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <p className="font-semibold mb-2">Our Services Include:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Power Washing</li>
              <li>Window Cleaning</li>
              <li>Junk Removal</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["Power Washing", "Window Cleaning", "Junk Removal"].map((service) => (
            <Card key={service} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">{service}</h3>
                <p className="text-sm">
                  Professional-grade equipment, trained technicians, and spotless results.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-6">About GK Specialty Services</h2>
          <p className="max-w-3xl">
            GK Specialty Services was built to deliver dependable, high-quality exterior cleaning and specialty services.
            We focus on efficiency, safety, and long-term client relationships.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <div className="bg-white rounded-2xl shadow-md p-6 max-w-xl">
          <p className="mb-4">Ready to get started? Reach out today.</p>
          <Button className="rounded-2xl">Request a Quote</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm">
          © {new Date().getFullYear()} GK Specialty Services. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
