'use client';

import { useState } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

function createHMACSHA256Sign(secretKey: string, message: string): string {
  // This will be handled by the Rust backend via Tauri command
  return '';
}

export default function Home() {
  const [authKey, setAuthKey] = useState('');
  const [postData, setPostData] = useState('');
  const [result, setResult] = useState<{
    cleanPostData: string;
    xtimestamp: string;
    xsign: string;
    signature: string;
  } | null>(null);
  const [error, setError] = useState('');

  const handleGenerateSignature = async () => {
    try {
      if (!authKey || !postData) {
        setError('Please fill in both Auth/API Key and PostData fields');
        return;
      }

      // Call the Rust backend via Tauri invoke
      const { invoke } = await import('@tauri-apps/api/core');
      const res = await invoke('generate_signature', {
        authKey,
        postData,
      });

      setResult(res as typeof result);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate signature');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Signature Generator
        </h1>

        <div className="bg-gray-800 rounded-lg shadow-xl p-6 space-y-6">
          <div>
            <label htmlFor="authKey" className="block text-sm font-medium text-gray-300 mb-2">
              Auth/API Key
            </label>
            <input
              type="password"
              id="authKey"
              value={authKey}
              onChange={(e) => setAuthKey(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your Auth/API Key"
            />
          </div>

          <div>
            <label htmlFor="postData" className="block text-sm font-medium text-gray-300 mb-2">
              PostData (JSON)
            </label>
            <textarea
              id="postData"
              value={postData}
              onChange={(e) => setPostData(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder='{"key": "value"}'
            />
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-500 rounded-md p-4">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          <button
            onClick={handleGenerateSignature}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-200"
          >
            Generate Signature
          </button>

          {result && (
            <div className="mt-6 space-y-4">
              <div className="bg-gray-700 rounded-md p-4">
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Results:</h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">Clean PostData:</p>
                    <pre className="text-sm text-green-400 overflow-x-auto mt-1">
                      {result.cleanPostData}
                    </pre>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">X-Timestamp:</p>
                    <pre className="text-sm text-yellow-400 overflow-x-auto mt-1">
                      {result.xtimestamp}
                    </pre>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">X-Sign:</p>
                    <pre className="text-sm text-cyan-400 overflow-x-auto mt-1">
                      {result.xsign}
                    </pre>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">X-IGR-Signature:</p>
                    <pre className="text-sm text-purple-400 overflow-x-auto mt-1 break-all">
                      {result.signature}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
