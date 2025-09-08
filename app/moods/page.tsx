"use client"

import { useEffect, useState } from "react"

type MoodEntry = {
  id: number
  mood: string
  note: string | null
  createdat: string
}

// Mood emoji mapping
const moodEmojis: { [key: string]: string } = {
  happy: "😊",
  sad: "😢",
  excited: "🤗",
  angry: "😠",
  calm: "😌",
  tired: "😴",
  anxious: "😰",
  grateful: "🙏",
  love: "❤️",
  confused: "😕",
  default: "😐"
}

// Predefined mood options
const moodOptions = [
  { value: "happy", label: "Happy" },
  { value: "sad", label: "Sad" },
  { value: "excited", label: "Excited" },
  { value: "angry", label: "Angry" },
  { value: "calm", label: "Calm" },
  { value: "tired", label: "Tired" },
  { value: "anxious", label: "Anxious" },
  { value: "grateful", label: "Grateful" },
  { value: "love", label: "Love" },
  { value: "confused", label: "Confused" }
]

export default function MoodPage() {
  const [moods, setMoods] = useState<MoodEntry[]>([
    {
      id: 1,
      mood: "happy",
      note: "Had a great day with friends today!",
      createdat: new Date().toISOString()
    },
    {
      id: 2, 
      mood: "calm",
      note: "Peaceful evening, feeling relaxed.",
      createdat: new Date(Date.now() - 86400000).toISOString()
    }
  ])
  const [mood, setMood] = useState("")
  const [note, setNote] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editMood, setEditMood] = useState("")
  const [editNote, setEditNote] = useState("")

  // Load data saat page dibuka
  useEffect(() => {
    fetchMoods()
  }, [])

  async function fetchMoods() {
    // Simulated API call - in real app this would be actual API
    // const res = await fetch("/api/moods")
    // const data = await res.json()
    // setMoods(data)
  }

  function addMood(e: React.FormEvent) {
    e.preventDefault()
    if (!mood) return
    
    const newMood: MoodEntry = {
      id: Date.now(),
      mood: mood,
      note: note || null,
      createdat: new Date().toISOString()
    }
    
    setMoods(prev => [newMood, ...prev])
    setMood("")
    setNote("")
  }

  function deleteMood(id: number) {
    setMoods(prev => prev.filter(m => m.id !== id))
  }

  function updateMood(e: React.FormEvent) {
    e.preventDefault()
    if (!editingId || !editMood) return
    
    setMoods(prev => prev.map(m => 
      m.id === editingId 
        ? { ...m, mood: editMood, note: editNote || null }
        : m
    ))
    
    setEditingId(null)
    setEditMood("")
    setEditNote("")
  }

  const getMoodEmoji = (mood: string) => {
    return moodEmojis[mood.toLowerCase()] || moodEmojis.default
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="max-w-2xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Mood Tracker
          </h1>
          <p className="text-slate-600">Track your daily emotions and feelings</p>
        </div>

        {/* Form tambah mood */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-emerald-100">
          <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center">
            <span className="text-2xl mr-2">✨</span>
            How are you feeling today?
          </h2>
          <div onSubmit={addMood} className="space-y-4">
            <div className="relative">
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full border-2 border-emerald-200 rounded-xl p-4 text-lg text-slate-800 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none appearance-none bg-white/80"
                required
              >
                <option value="" className="text-slate-500">Select your mood...</option>
                {moodOptions.map((option) => (
                  <option key={option.value} value={option.value} className="text-slate-800">
                    {getMoodEmoji(option.value)} {option.label}
                  </option>
                ))}
              </select>
              {/* Custom dropdown arrow */}
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <textarea
              placeholder="Catatan (opsional) - Tell us more about your mood..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full border-2 border-emerald-200 rounded-xl p-4 text-lg text-slate-800 placeholder-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none resize-none h-24 bg-white/80"
            />
            <button
              type="button"
              onClick={addMood}
              className="w-full px-6 py-4 bg-gradient-to-r from-emerald-400 to-teal-400 text-white rounded-xl font-semibold text-lg hover:from-emerald-500 hover:to-teal-500 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Tambah Mood
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-emerald-100">
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{moods.length}</div>
              <div className="text-sm text-slate-500">Total Entries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-600">
                {moods.filter(m => new Date(m.createdat).toDateString() === new Date().toDateString()).length}
              </div>
              <div className="text-sm text-slate-500">Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl">
                {moods.length > 0 ? getMoodEmoji(moods[0].mood) : "😐"}
              </div>
              <div className="text-sm text-slate-500">Latest</div>
            </div>
          </div>
        </div>

        {/* List mood */}
        <div className="space-y-4">
          {moods.length === 0 && (
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center border border-emerald-100">
              <div className="text-6xl mb-4">🌿</div>
              <p className="text-slate-500 text-lg">Belum ada mood tercatat.</p>
              <p className="text-slate-400 text-sm mt-2">Start tracking your emotions today!</p>
            </div>
          )}
          {moods.map((m) => (
            <div
              key={m.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-emerald-100 hover:shadow-xl hover:bg-white/80 transition-all duration-200"
            >
              {editingId === m.id ? (
                // Form edit
                <div onSubmit={updateMood} className="space-y-4">
                  <div className="relative">
                    <select
                      value={editMood}
                      onChange={(e) => setEditMood(e.target.value)}
                      className="w-full border-2 border-emerald-200 rounded-xl p-3 text-lg text-slate-800 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none appearance-none bg-white/80"
                      required
                    >
                      <option value="" className="text-slate-500">Select your mood...</option>
                      {moodOptions.map((option) => (
                        <option key={option.value} value={option.value} className="text-slate-800">
                          {getMoodEmoji(option.value)} {option.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  <textarea
                    value={editNote}
                    onChange={(e) => setEditNote(e.target.value)}
                    className="w-full border-2 border-emerald-200 rounded-xl p-3 text-lg text-slate-800 placeholder-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none resize-none h-20 bg-white/80"
                  />
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={updateMood}
                      className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-green-400 text-white rounded-xl font-semibold hover:from-emerald-500 hover:to-green-500 transform hover:scale-[1.02] transition-all duration-200 shadow-md"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="px-6 py-3 bg-gradient-to-r from-slate-400 to-slate-500 text-white rounded-xl font-semibold hover:from-slate-500 hover:to-slate-600 transform hover:scale-[1.02] transition-all duration-200 shadow-md"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                // Tampilan normal
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-3xl mr-3">{getMoodEmoji(m.mood)}</span>
                      <div>
                        <p className="text-xl font-bold text-slate-800 capitalize">{m.mood}</p>
                        <p className="text-sm text-slate-500">
                          {new Date(m.createdat).toLocaleString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    {m.note && (
                      <div className="bg-emerald-50/70 rounded-xl p-4 mt-3 border border-emerald-100">
                        <p className="text-slate-700 leading-relaxed">{m.note}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => {
                        setEditingId(m.id)
                        setEditMood(m.mood)
                        setEditNote(m.note ?? "")
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-amber-400 to-yellow-400 text-white rounded-xl font-semibold hover:from-amber-500 hover:to-yellow-500 transform hover:scale-[1.05] transition-all duration-200 shadow-md"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteMood(m.id)}
                      className="px-4 py-2 bg-gradient-to-r from-rose-400 to-red-400 text-white rounded-xl font-semibold hover:from-rose-500 hover:to-red-500 transform hover:scale-[1.05] transition-all duration-200 shadow-md"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}