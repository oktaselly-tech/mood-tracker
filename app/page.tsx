import Link from 'next/link'
import { CheckCircle, Heart, Calendar, TrendingUp, Smile, ListTodo } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-green-400/20 to-teal-400/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-4">
              Mood Tracker
            </h1>
            <p className="text-lg md:text-xl text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              Track your daily moods and accomplish your goals with our beautiful and intuitive app
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mood Tracker Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl">
                  <Smile className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-emerald-800 ml-4">Mood Tracker</h2>
              </div>
              <p className="text-emerald-700 mb-6 leading-relaxed">
                Monitor your emotional well-being daily. Track patterns, identify triggers, and maintain better mental health with our intuitive mood tracking system.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-emerald-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Daily mood logging</span>
                </div>
                <div className="flex items-center text-emerald-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Visual mood patterns</span>
                </div>
                <div className="flex items-center text-emerald-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Emotional insights</span>
                </div>
              </div>
              <Link href="/moods">
                <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-emerald-600 hover:to-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Start Tracking Moods
                </button>
              </Link>
            </div>
          </div>

          {/* Todo List Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-200 to-emerald-200 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm border border-green-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-xl">
                  <ListTodo className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-green-800 ml-4">Todo List</h2>
              </div>
              <p className="text-green-700 mb-6 leading-relaxed">
                Stay organized and productive with our smart todo management system. Create, prioritize, and complete tasks efficiently to achieve your goals.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Task organization</span>
                </div>
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Priority management</span>
                </div>
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>Progress tracking</span>
                </div>
              </div>
              <Link href="/todos">
                <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Manage Your Todos
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-emerald-500/10 via-green-500/10 to-teal-500/10 rounded-3xl p-8 mb-16 border border-emerald-200">
          <h3 className="text-2xl font-semibold text-emerald-800 text-center mb-8">Why Choose Our App?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-emerald-800 mb-2">Track Progress</h4>
              <p className="text-emerald-700">Monitor your emotional journey and productivity trends over time</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-green-800 mb-2">Daily Insights</h4>
              <p className="text-green-700">Get meaningful insights about your daily patterns and habits</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-teal-800 mb-2">Better Wellbeing</h4>
              <p className="text-teal-700">Improve your mental health and productivity with data-driven insights</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-emerald-500/5 via-green-500/5 to-teal-500/5 rounded-2xl p-12 border border-emerald-100">
            <h3 className="text-3xl font-bold text-emerald-800 mb-4">Start Your Journey Today</h3>
            <p className="text-emerald-700 mb-8 max-w-2xl mx-auto">
              Take the first step towards better mental health and productivity. Choose what matters most to you right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link href="/moods" className="flex-1">
                <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-emerald-600 hover:to-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Track Moods
                </button>
              </Link>
              <Link href="/todos" className="flex-1">
                <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Manage Todos
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-50 to-teal-50 border-t border-emerald-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-2 rounded-full">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="ml-2 text-lg font-semibold text-emerald-800">Mood Tracker</span>
            </div>
            <p className="text-emerald-600">
              © 2024 Mood Tracker. Built with ❤️ for better wellbeing and productivity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}