import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdviceCard from './components/AdviceCard'

export default function App() {
  const [advice, setAdvice] = useState(null)
  const [originalAdvice, setOriginalAdvice] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true')
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('dark', dark)
  }, [dark])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  async function translateText(text, targetLang) {
    if (targetLang === 'en') return text    
    try {
      const response = await axios.get(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|id`
      )
      return response.data.responseData.translatedText || text
    } catch (err) {
      console.error('Translation error:', err)
      return text
    }
  }

  async function fetchAdvice() {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get('/api/api/random')
      const quoteData = res.data[0]      
      const adviceData = {
        id: Math.random().toString(36).substr(2, 9),
        advice: quoteData.q,
        author: quoteData.a
      }
      
      setOriginalAdvice(adviceData)      
      if (language === 'id' && adviceData.advice) {
        const translatedAdvice = await translateText(adviceData.advice, 'id')
        setAdvice({
          ...adviceData,
          advice: translatedAdvice
        })
      } else {
        setAdvice(adviceData)
      }
    } catch (err) {
      console.error('API Error:', err)
      try {
        const fallbackRes = await axios.get('https://quotes.rest/qod?category=inspire')
        const fallbackData = fallbackRes.data.contents.quotes[0]        
        const adviceData = {
          id: Math.random().toString(36).substr(2, 9),
          advice: fallbackData.quote,
          author: fallbackData.author
        }
        
        setOriginalAdvice(adviceData)        
        if (language === 'id' && adviceData.advice) {
          const translatedAdvice = await translateText(adviceData.advice, 'id')
          setAdvice({
            ...adviceData,
            advice: translatedAdvice
          })
        } else {
          setAdvice(adviceData)
        }
      } catch (fallbackErr) {
        console.error('Fallback API Error:', fallbackErr)
        try {
          const secondFallbackRes = await axios.get('https://api.adviceslip.com/advice')
          const secondFallbackData = secondFallbackRes.data.slip
          
          const adviceData = {
            id: secondFallbackData.id,
            advice: secondFallbackData.advice,
            author: "Wisdom"
          }
          
          setOriginalAdvice(adviceData)        
          if (language === 'id' && adviceData.advice) {
            const translatedAdvice = await translateText(adviceData.advice, 'id')
            setAdvice({
              ...adviceData,
              advice: translatedAdvice
            })
          } else {
            setAdvice(adviceData)
          }
        } catch (secondFallbackErr) {
          setError(language === 'id' ? 'Gagal mengambil kutipan. Coba lagi.' : 'Failed to fetch quotes. Try again.')
        }
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleLanguageChange(newLanguage) {
    setLanguage(newLanguage)    
    if (!originalAdvice) return    
    if (newLanguage === 'id') {
      try {
        const translatedAdvice = await translateText(originalAdvice.advice, 'id')
        setAdvice({
          ...originalAdvice,
          advice: translatedAdvice
        })
      } catch (err) {
        console.error('Translation error:', err)
        setAdvice(originalAdvice)
      }
    } else {
      setAdvice(originalAdvice)
    }
  }

  useEffect(() => {
    fetchAdvice()
  }, [])

  const SunIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
    </svg>
  )

  const MoonIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
    </svg>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center p-4 transition-all duration-500">
      <div className="w-full max-w-xl">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-700 to-gray-400 bg-clip-text text-transparent">
            {language === 'id' ? 'Kutipan Inspiratif' : 'Inspirational Quotes'}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => handleLanguageChange(language === 'en' ? 'id' : 'en')}
              className="px-4 py-2 rounded-lg bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-sm transition-all duration-300 font-medium hover:bg-white dark:hover:bg-gray-600 shadow-sm hover:shadow-md"
              title={language === 'en' ? 'Switch to Indonesian' : 'Ganti ke Bahasa Inggris'}
            >
              {language === 'en' ? 'ID' : 'ENG'}
            </button>
            <button
              onClick={() => setDark(d => !d)}
              className="p-2 rounded-lg bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-600 transition-all duration-300 shadow-sm hover:shadow-md"
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </header>

        <main>
          <AdviceCard 
            advice={advice} 
            loading={loading} 
            error={error} 
            onFetch={fetchAdvice}
            language={language}
          />
        </main>
      </div>
    </div>
  )
}