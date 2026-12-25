import { SEO } from "@/components/SEO";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Product = () => {
  return (
    <div className="landing-page">
      <SEO 
        title="HVAC Monitoring, Work Orders & Maintenance Records"
        description="See how AssetGuardian tracks HVAC units and chillers, predicts failures early, and keeps technician work orders and maintenance records in one searchable place."
        keywords="HVAC equipment monitoring software, chiller monitoring software, work order management software for HVAC, maintenance documentation software"
      />
      <LandingHeader />
      
      <main className="min-h-screen bg-gray-900 text-white">
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Hero Intro */}
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold mb-6">
                A Complete AI Predictive Maintenance Platform
              </h1>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                AssetGuardian.ai puts AI Predictive Maintenance at the core of your operations. 
                Our platform continuously learns equipment patterns, predicts failures before they happen, 
                and delivers real-time troubleshooting guidance so technicians resolve issues the first time.
              </p>
            </div>

            {/* AI Predictive Maintenance - Lead Module */}
            <div className="mb-16">
              <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 p-8 rounded-lg mb-8">
                <div className="w-16 h-16 bg-black rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-yellow-400 font-bold text-2xl">AI</span>
                </div>
                <h2 className="text-3xl font-bold mb-4 text-black">AI Predictive Maintenance</h2>
                <p className="text-xl text-black mb-6 font-medium">
                  The core engine that powers everything else. Continuous equipment monitoring with 
                  anomaly detection that reduces energy consumption and repair costs.
                </p>
                <ul className="text-black space-y-3 text-lg">
                  <li>• Continuous equipment monitoring with anomaly detection</li>
                  <li>• Predicts failures before they cause downtime</li>
                  <li>• Prioritizes alerts by severity and business impact</li>
                  <li>• Reduces energy consumption and repair costs</li>
                </ul>
              </div>
            </div>

            <section aria-labelledby="before-something-breaks-heading" className="mb-16 rounded-lg border border-white/10 bg-white/5 p-8">
              <div className="max-w-4xl mx-auto">
                <h2 id="before-something-breaks-heading" className="text-3xl font-bold mb-6">
                  What You Actually See Before Something Breaks
                </h2>
                <div className="space-y-6 text-lg leading-relaxed text-gray-300">
                  <p>
                    Most of what gets called "predictive maintenance" is really just a prettier version of a maintenance calendar. Change the filter every 90 days whether it needs it or not. Call the vendor for an annual inspection. That's preventive, not predictive, and it doesn't help you on the week your chiller starts drifting outside normal range for reasons the calendar never saw coming.
                  </p>
                  <p>
                    Here's what an actual alert looks like in AssetGuardian.
                  </p>
                  <p>
                    A rooftop unit's discharge pressure creeps up three psi a day for a week straight. Nothing dramatic, nothing a technician walking past would notice, but the trend is there in the readings. The system flags it, and you get a notification on your phone with the unit ID, the reading history behind it, and a plain description of what's drifting and why it matters. Same thing happens with a compressor pulling slightly higher amp draw each week, or a chiller's superheat climbing a few degrees at a time, the kind of slow pattern that's easy to miss on a monthly walkthrough but obvious once you're looking at three weeks of data side by side.
                  </p>
                  <p>
                    The alert doesn't just sit in an inbox. It creates a work order automatically, tied to that specific piece of equipment, and you can assign it to whichever technician is covering that site. The technician shows up already knowing what to check instead of starting from a cold read of the unit. Once the visit's done, the inspection notes and whatever got repaired or adjusted go into that unit's history, so the next person who looks at it (you, a different tech, an insurance inspector, whoever) sees the whole story, not just a service date.
                  </p>
                  <p>
                    That's the actual mechanism behind "catch it before it fails": readings tracked over time, a threshold or a trend that says something's off, a work order that gets created without someone having to remember to create it, and a record that doesn't disappear into a notebook in somebody's truck. None of this requires new sensors on equipment that doesn't have any, and it doesn't replace your technician. It just means the technician's next call is the one you scheduled on a Tuesday afternoon instead of the one that comes in at 2am on a Saturday.
                  </p>
                  <p>
                    If you're running one site or five, the math is the same. A scheduled repair costs a fraction of an emergency one, and a unit that gets caught mid-drift almost never becomes a full outage. That's the whole case for this, not a bigger one.
                  </p>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link to="/results">
                    <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-4 h-auto font-semibold w-full">
                      See How It Works
                    </Button>
                  </Link>
                  <Link to="/book-demo">
                    <Button size="lg" className="bg-yellow-500 text-black hover:bg-yellow-400 text-lg px-8 py-4 h-auto font-semibold w-full">
                      Book Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </section>

            {/* Digital Twin Technology */}
            <div className="mb-16">
              <div className="bg-white/5 p-8 rounded-lg border border-white/10">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">🔬</span>
                </div>
                <h2 className="text-3xl font-bold mb-4 text-white">Digital Twin Technology</h2>
                <p className="text-xl text-gray-300 mb-6">
                  Every chiller, AHU, or cooling tower in AssetGuardian.ai has a live digital twin — a virtual model continuously updated with sensor data. The twin doesn't just show you equipment health, it predicts failures, simulates outcomes, and guides technicians to resolve issues the first time.
                </p>
                <ul className="text-gray-300 space-y-3 text-lg">
                  <li>• Live, sensor-driven virtual replicas of assets</li>
                  <li>• Predictive modeling to forecast failures</li>
                  <li>• Simulated performance outcomes for planning</li>
                  <li>• Technician-first troubleshooting guidance</li>
                </ul>
              </div>
            </div>

            {/* Other Modules Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Technician Assist Mode */}
              <div className="bg-gray-800 p-8 rounded-lg">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-black font-bold text-xl">🔧</span>
                </div>
                <h2 className="text-2xl font-bold mb-4">Technician Assist Mode</h2>
                <p className="text-gray-300 mb-6">
                  Step-by-step troubleshooting workflows delivered on mobile with real-time sensor overlays 
                  to guide field techs and boost first-time fix rates.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Step-by-step troubleshooting workflows delivered on mobile</li>
                  <li>• Real-time sensor overlays to guide field techs</li>
                  <li>• Boosts first-time fix rates and reduces callbacks</li>
                </ul>
              </div>

              {/* Sensor Hub */}
              <div className="bg-gray-800 p-8 rounded-lg">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-black font-bold text-xl">📡</span>
                </div>
                <h2 className="text-2xl font-bold mb-4">Sensor Hub</h2>
                <p className="text-gray-300 mb-6">
                  Universal connectivity with unified view of chillers, AHUs, RTUs, and cooling towers. 
                  Plug-and-play with existing sensors or new IoT deployments.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Works with BACnet, Modbus, LoRaWAN, and other protocols</li>
                  <li>• Unified view of chillers, AHUs, RTUs, and cooling towers</li>
                  <li>• Plug-and-play with existing sensors or new IoT deployments</li>
                </ul>
              </div>

              {/* Work Order Compliance */}
              <div className="bg-gray-800 p-8 rounded-lg">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-black font-bold text-xl">📝</span>
                </div>
                <h2 className="text-2xl font-bold mb-4">Work Order Compliance</h2>
                <p className="text-gray-300 mb-6">
                  Technicians log work orders directly into AssetGuardian.ai, ensuring accountability 
                  and documentation of every service event.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Technicians log work orders directly into AssetGuardian.ai</li>
                  <li>• Ensures accountability and documentation of every service event</li>
                  <li>• Tracks technician productivity and completion rates</li>
                </ul>
              </div>

              {/* ROI Reports */}
              <div className="bg-gray-800 p-8 rounded-lg">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-black font-bold text-xl">📊</span>
                </div>
                <h2 className="text-2xl font-bold mb-4">ROI Reports</h2>
                <p className="text-gray-300 mb-6">
                  Executive-level dashboards converting kWh into dollars saved with CO₂ reduction 
                  reporting for sustainability metrics.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Executive-level dashboards converting kWh into dollars saved</li>
                  <li>• CO₂ reduction reporting for sustainability metrics</li>
                  <li>• Customizable reports for leadership and compliance</li>
                </ul>
              </div>
            </div>

            {/* Closing CTA Block */}
            <div className="bg-gray-800 p-12 rounded-lg text-center">
              <h2 className="text-4xl font-bold mb-6">AI Predictive Maintenance at the Core</h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Everything else — from Technician Assist to ROI reporting — builds on our predictive AI engine.
              </p>
              <Link to="/book-demo">
                <Button size="lg" className="bg-yellow-500 text-black hover:bg-yellow-400 text-xl px-12 py-6">
                  Book a Demo – See AI in Action
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Product;