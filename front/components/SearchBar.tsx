'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center">
      <svg
        className="absolute left-4 w-5 h-5 text-[#6a6a6a] pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="O que você quer ouvir?"
        className="w-full pl-12 pr-32 py-4 rounded-full bg-[#242424] text-white placeholder-[#6a6a6a] outline-none focus:ring-2 focus:ring-[#1DB954] text-base transition-all"
      />
      <button
        type="submit"
        disabled={!value.trim() || loading}
        className="absolute right-2 px-5 py-2.5 rounded-full bg-[#1DB954] text-black font-bold text-sm disabled:opacity-40 hover:bg-[#1ed760] active:scale-95 transition-all"
      >
        {loading ? (
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : (
          'Buscar'
        )}
      </button>
    </form>
  );
}
