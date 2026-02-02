import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Activity, ShieldCheck, HeartPulse, Stethoscope } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center space-y-8 py-16 md:py-24">
        <div className="bg-blue-50 p-4 rounded-full animate-in zoom-in duration-500">
          <Activity className="w-16 h-16 text-blue-600" />
        </div>
        
        <div className="space-y-4 max-w-3xl animate-in slide-in-from-bottom-8 duration-700 delay-150">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 leading-tight">
            Your Health History, <br/>
            <span className="text-gradient">Secure & Accessible.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            CareTrack empowers you to manage your medical records, prescriptions, and health history in one secure digital dashboard.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-300">
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/20 hover:-translate-y-1 transition-all">
              Create Free Account
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-lg px-8 h-14 rounded-full border-slate-300 hover:border-blue-300 hover:bg-blue-50 text-slate-700 hover:text-blue-700">
              Patient Login
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 group">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
            <ShieldCheck className="w-6 h-6 text-blue-600 group-hover:text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">Secure Storage</h3>
          <p className="text-slate-500 leading-relaxed">
            Enterprise-grade security to keep your sensitive medical data private and protected.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-cyan-100 hover:shadow-xl transition-all duration-300 group">
          <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors duration-300">
            <HeartPulse className="w-6 h-6 text-cyan-600 group-hover:text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">Complete History</h3>
          <p className="text-slate-500 leading-relaxed">
            Track diagnoses, prescriptions, and doctor visits over time in one unified timeline.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-indigo-100 hover:shadow-xl transition-all duration-300 group">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300">
            <Stethoscope className="w-6 h-6 text-indigo-600 group-hover:text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">Doctor Friendly</h3>
          <p className="text-slate-500 leading-relaxed">
            Easily share your history with new healthcare providers for better, faster care.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm">
        © {new Date().getFullYear()} CareTrack Health Systems. All rights reserved.
      </footer>
    </div>
  );
}
