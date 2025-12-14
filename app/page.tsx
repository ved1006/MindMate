import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react'

export default async function Home() {
  const session = await getSession()

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-4xl font-bold md:text-6xl mb-6">Your Mental Wellness Companion</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Take control of your mental health with professional assessments, AI-powered support, and secure tracking.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            {session ? (
              <Link href="/dashboard" className="px-8 py-3 font-semibold text-blue-700 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link href="/auth/signup" className="px-8 py-3 font-semibold text-blue-700 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                  Get Started
                </Link>
                <Link href="/auth/login" className="px-8 py-3 font-semibold text-white border border-white rounded-lg hover:bg-white/10 transition-colors">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Activity className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Professional Assessments</h3>
            <p className="text-gray-600">Scientifically backed tests to help you understand your mental state.</p>
          </div>
          <div className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-gray-600">Your data is encrypted and secure. We prioritize your privacy above all.</p>
          </div>
          <div className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <HeartPulse className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Companion</h3>
            <p className="text-gray-600">Chat with our supportive AI tailored to listen and guide you.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
