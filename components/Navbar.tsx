'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Navbar() {
  const [userCoins, setUserCoins] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user.id) {
          const { data, error } = await supabase
            .from('users')
            .select('coins')
            .eq('id', session.user.id)
            .single();

          if (!error && data) {
            setUserCoins(data.coins);
          }
        }
      } catch (err) {
        console.error('Failed to fetch coins:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-purple-500/20 bg-gradient-to-r from-slate-900/80 to-purple-900/80">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            MiniHub
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/leaderboard" className="text-gray-300 hover:text-white transition-colors">
            Leaderboard
          </Link>
          <Link href="/profile" className="text-gray-300 hover:text-white transition-colors">
            Profile
          </Link>
        </div>

        {/* Coin Display */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg px-4 py-2 flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="font-bold text-white">
              {loading ? '...' : (userCoins?.toLocaleString() || '0')}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
