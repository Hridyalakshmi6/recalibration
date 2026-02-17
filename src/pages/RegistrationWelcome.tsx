import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function RegistrationWelcome() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen pt-24 bg-primary flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-8">
            Registration & Welcome
          </h1>
          <p className="font-inter text-xl text-gray-300 mb-12">
            Welcome to Recalibration 2026. Check in at the registration desk to receive your badge and conference materials.
          </p>
          <div className="bg-midnight-700/50 rounded-xl p-8 backdrop-blur-sm">
            <h2 className="font-playfair text-2xl text-amber-400 mb-4">Event Details</h2>
            <div className="space-y-4 text-gray-300">
              <p><strong className="text-white">Date:</strong> March 15, 2026</p>
              <p><strong className="text-white">Time:</strong> 9:00 AM - 10:00 AM</p>
              <p><strong className="text-white">Location:</strong> Main Lobby</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
