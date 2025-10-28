import React, { useState } from 'react'

export default function AdviceCard({ advice, loading, error, onFetch, language }) {
  const [copied, setCopied] = useState(false)

  function copyToClipboard() {
    if (!advice) return
    navigator.clipboard.writeText(advice.advice || '').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // SVG Icons untuk tombol
  const RefreshIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  )

  const CopyIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  )

  const translations = {
    en: {
      adviceNumber: 'Quotes',
      getAdvice: 'Get Quotes',
      copy: 'Copy',
      copied: 'Copied to clipboard!',
      loading: 'Loading...'
    },
    id: {
      adviceNumber: 'Kutipan',
      getAdvice: 'Dapatkan Kutipan',
      copy: 'Salin',
      copied: 'Tersalin ke clipboard!',
      loading: 'Memuat...'
    }
  }

  const t = translations[language] || translations.en

  return (
    <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 shadow-xl transform transition duration-300 border border-white/20 dark:border-gray-700/20">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 mb-4">
            <svg className="animate-spin h-16 w-16 text-gray-600 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center font-medium">{t.loading}</p>
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-6 font-medium">{error}</div>
      ) : (
        <>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">
            {t.adviceNumber} #{advice?.id}
          </p>
          <blockquote
            key={advice?.id}
            className="text-xl md:text-2xl font-medium mb-8 text-center leading-relaxed text-gray-800 dark:text-gray-200"
          >
            "{advice?.advice}"
          </blockquote>
          {advice?.author && advice.author !== "Wisdom" && (
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6 italic">
              — {advice.author}
            </p>
          )}

          <div className="flex gap-3 justify-center">
            <button
              onClick={onFetch}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gray-600 to-gray-400 text-white text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              title={t.getAdvice}
            >
              <RefreshIcon />
              <span>{t.getAdvice}</span>
            </button>
            <button
              onClick={copyToClipboard}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm border border-gray-200 dark:border-gray-600 text-sm font-medium hover:bg-white dark:hover:bg-gray-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              title={t.copy}
            >
              <CopyIcon />
              <span>{t.copy}</span>
            </button>
          </div>
        </>
      )}

      {copied && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white text-sm px-4 py-3 rounded-lg shadow-lg animate-fadeIn backdrop-blur-sm">
          {t.copied}
        </div>
      )}
    </div>
  )
}