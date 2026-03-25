import Link from 'next/link';
import { GoogleSignInButton } from '@/components/shared/GoogleSignInButton';
import { BookOpen, BrainCircuit, Target, CheckCircle2, LineChart, MessageSquare } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#1a3c5e] font-sans">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-[#FF9933]">LokSewaAI</div>
        <Link href="/signin" className="text-sm font-medium hover:text-[#FF9933] transition-colors">
          Sign In
        </Link>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-16 pb-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Nepal's Most Intelligent <br className="hidden md:block" />
          <span className="text-[#FF9933]">Lok Sewa Exam Mentor</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-4 max-w-2xl mx-auto">
          AI-powered notes, quizzes, mock tests, and personal mentor. Replace your coaching center — at a fraction of the cost.
        </p>
        <p className="text-xl font-medium text-[#1a3c5e] mb-10">
          लोक सेवा परीक्षाको तैयारी अब AI संग
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <div className="w-full sm:w-auto">
            <GoogleSignInButton text="Start Free with Google" />
          </div>
          <a href="#features" className="w-full sm:w-auto px-6 py-2.5 rounded-md border border-gray-300 font-medium hover:bg-gray-50 transition-colors text-center">
            See How It Works
          </a>
        </div>
        
        <div className="mt-12 text-sm text-gray-500 font-medium">
          <span className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            5,000+ Aspirants Trust LokSewaAI
          </span>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Everything you need to crack the exam</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Target className="w-8 h-8 text-[#FF9933]" />}
              title="AI Study Plan"
              description="Personalized daily schedules based on your exam date and weak areas."
            />
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8 text-[#FF9933]" />}
              title="Smart Notes"
              description="Short, detailed, or exam-focused notes generated instantly for any topic."
            />
            <FeatureCard 
              icon={<BrainCircuit className="w-8 h-8 text-[#FF9933]" />}
              title="Flashcards"
              description="Spaced repetition (SM-2) flashcards to memorize facts and dates."
            />
            <FeatureCard 
              icon={<CheckCircle2 className="w-8 h-8 text-[#FF9933]" />}
              title="Mock Tests"
              description="Full-length simulated exams with detailed AI performance analysis."
            />
            <FeatureCard 
              icon={<MessageSquare className="w-8 h-8 text-[#FF9933]" />}
              title="AI Mentor"
              description="24/7 chat support to explain complex concepts in Nepali or English."
            />
            <FeatureCard 
              icon={<LineChart className="w-8 h-8 text-[#FF9933]" />}
              title="Analytics"
              description="Track your progress, identify weak subjects, and improve your score."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Step number="1" title="Select Syllabus" desc="Choose your target exam (e.g., Section Officer)." />
            <Step number="2" title="Get Study Plan" desc="AI creates your personalized daily routine." />
            <Step number="3" title="Learn & Practice" desc="Read notes, take quizzes, and review flashcards." />
            <Step number="4" title="Analyze & Improve" desc="Take mock tests and fix your weak areas." />
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-[#1a3c5e] text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why choose LokSewaAI?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-4 px-4">Feature</th>
                  <th className="py-4 px-4 text-[#FF9933]">LokSewaAI</th>
                  <th className="py-4 px-4 text-gray-400">Coaching Center</th>
                  <th className="py-4 px-4 text-gray-400">Self-Study</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700">
                  <td className="py-4 px-4">Cost</td>
                  <td className="py-4 px-4 text-[#FF9933]">Affordable</td>
                  <td className="py-4 px-4 text-gray-400">Expensive</td>
                  <td className="py-4 px-4 text-gray-400">Free</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4 px-4">Personalization</td>
                  <td className="py-4 px-4 text-[#FF9933]">High (AI-driven)</td>
                  <td className="py-4 px-4 text-gray-400">Low (One-size-fits-all)</td>
                  <td className="py-4 px-4 text-gray-400">None</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4 px-4">Availability</td>
                  <td className="py-4 px-4 text-[#FF9933]">24/7</td>
                  <td className="py-4 px-4 text-gray-400">Fixed hours</td>
                  <td className="py-4 px-4 text-gray-400">24/7</td>
                </tr>
                <tr>
                  <td className="py-4 px-4">Feedback</td>
                  <td className="py-4 px-4 text-[#FF9933]">Instant AI Analysis</td>
                  <td className="py-4 px-4 text-gray-400">Delayed</td>
                  <td className="py-4 px-4 text-gray-400">None</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} LokSewaAI. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="#" className="hover:text-[#FF9933]">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#FF9933]">Terms of Service</Link>
            <Link href="#" className="hover:text-[#FF9933]">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-[#FF9933] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}
