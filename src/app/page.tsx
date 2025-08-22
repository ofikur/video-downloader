'use client';

import { useState, Fragment } from 'react';

// Definisikan tipe data untuk hasil yang kita harapkan
interface DownloadResult {
  status: 'tunnel' | 'redirect' | 'picker';
  url?: string;
  filename?: string;
  picker?: Array<{ type: string; url: string }>;
  error?: any;
}

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DownloadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (mode: 'video' | 'audio') => {
    if (!url) {
      setError('Please enter a valid URL to begin.');
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, mode }),
      });

      const data: DownloadResult = await response.json();

      if (!response.ok || data.error) {
         throw new Error(data.error?.message || 'Failed to process your request.');
      }
      
      setResult(data);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };
  
  const getDownloadLink = () => {
    if (!result || !result.url) return null;
    return result.url;
  };

  return (
    <Fragment>
      <div className="fixed inset-0 z-[-2] bg-gradient-to-br from-gray-950 via-gray-900 to-black"></div>

      <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-3xl text-center">
          
          {/* Header */}
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 pb-2">
            FastSaver
          </h1>
          <p className="text-lg text-gray-400 mt-2 mb-10">
            The fastest way to download videos from your favorite platforms.
          </p>

          {/* Main Card */}
          <div className="bg-gray-900/50 border border-gray-700/60 rounded-xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="relative flex w-full mb-4">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
              </svg>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your video link here..."
                className="w-full p-4 pl-12 bg-gray-800/60 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleSubmit('video')}
                disabled={loading}
                className="group p-4 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-white hover:scale-105 transition-transform active:scale-95 disabled:bg-gray-600 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
                {loading ? 'Processing...' : 'Download Video'}
              </button>
              <button
                onClick={() => handleSubmit('audio')}
                disabled={loading}
                className="group p-4 flex items-center justify-center gap-2 bg-gray-800/80 border border-gray-700 rounded-lg font-semibold text-white hover:border-pink-500 hover:text-pink-400 transition-colors active:scale-95 disabled:bg-gray-600 disabled:border-gray-600 disabled:hover:text-white disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
                </svg>
                {loading ? 'Processing...' : 'Convert to Audio'}
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="mt-8">
            {loading && (
              <div className="flex items-center justify-center gap-2 text-lg text-gray-400">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Hang on, grabbing your file...</span>
              </div>
            )}
            {error && (
              <div className="bg-red-900/50 border border-red-500/30 text-red-300 p-4 rounded-lg flex items-center justify-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                  </svg>
                  <span>{error}</span>
              </div>
            )}
            {result && getDownloadLink() && (
              <div className="bg-gray-900/50 border border-gray-700/60 rounded-xl p-6 text-left animate-fade-in">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-500/20 text-green-300 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-white">Download Ready!</h2>
                </div>
                <p className="text-gray-400 mb-5 break-words bg-gray-800/60 p-3 rounded-md font-mono text-sm">{result.filename}</p>
                <a
                  href={getDownloadLink()!}
                  download={result.filename}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center block p-4 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg font-semibold text-white hover:scale-105 transition-transform active:scale-95"
                >
                  Click Here to Download
                </a>
              </div>
            )}
            {result && result.status === 'picker' && (
               <div className="bg-gray-900/50 border border-gray-700/60 rounded-xl p-6 text-left animate-fade-in">
                 <h2 className="text-xl font-semibold mb-4 text-white">Multiple Files Found</h2>
                 <p className="text-gray-400 mb-4">This link contains multiple items. Please choose which one to download:</p>
                 <div className="flex flex-col gap-3">
                  {result.picker?.map((item, index) => (
                    <a key={index} href={item.url} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors text-white text-center">
                      Download {item.type} #{index + 1}
                    </a>
                  ))}
                 </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
}