import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ClosingRemarks() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen pt-24 bg-primary flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-8">
            Closing Remarks
          </h1>
          <p className="font-inter text-xl text-gray-300 mb-12">
            Thank you for joining us at Recalibration 2026. We hope you gained valuable insights and connections to advance your work in corporate psychology.
          </p>
          <div className="bg-midnight-700/50 rounded-xl p-8 backdrop-blur-sm">
            <h2 className="font-playfair text-2xl text-amber-400 mb-4">Event Summary</h2>
            <div className="space-y-4 text-gray-300">
              <p><strong className="text-white">Date:</strong> March 15, 2026</p>
              <p><strong className="text-white">Time:</strong> 5:00 PM - 5:30 PM</p>
              <p><strong className="text-white">Location:</strong> Main Hall</p>
              <p><strong className="text-white">Speaker:</strong> Conference Chair</p>
            </div>
          </div>
          <div className="mt-12">
            <a
              href="/"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200"
            >
              Return Home
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
