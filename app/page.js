'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchStations() {
      try {
        const { data, error } = await supabase
          .from('stations')
          .select('*')
          .limit(5);

        if (error) throw error;
        setStations(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStations();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dine The Lines — Phase 2 Test</h1>

      {loading && <p>Loading stations...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {!loading && stations.length > 0 && (
        <div>
          <p className="mb-4">✅ Connected to Supabase! Found {stations.length} stations (showing first 5):</p>
          <ul className="space-y-2">
            {stations.map((station) => (
              <li key={station.id} className="p-2 bg-gray-100 rounded">
                <strong>{station.name}</strong> • {station.city}, {station.state} • Lines: {station.lines.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}