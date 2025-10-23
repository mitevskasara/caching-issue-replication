'use client';

import { useEffect, useState } from 'react';

export default function Profile() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setSubmittedName(storedName);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedName(name);
    localStorage.setItem('userName', name);
    setName('');
  };

  return (
    <main className="flex flex-col min-h-screen bg-gray-100">
      <div className="flex flex-col items-center justify-center flex-grow">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center bg-white p-8 rounded-2xl shadow-md"
        >
          <label className="text-lg font-medium mb-2" htmlFor="username">
            Enter your name:
          </label>
          <input
            id="username"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="border border-gray-300 rounded-md p-2 mb-4 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Submit
          </button>
        </form>

        {submittedName && (
          <p className="mt-6 text-2xl font-semibold text-gray-800">
            Hello, {submittedName}! 👋
          </p>
        )}
      </div>
    </main>
  );
}
