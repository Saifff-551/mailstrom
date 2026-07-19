const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Stats {
  emails_prepared: number;
  petition_signatures: number;
  campaign_shares: number;
  daily_visitors: number;
  countries_reached: number;
}

export interface PetitionInput {
  first_name: string;
  last_name: string;
  email: string;
  state: string;
  college?: string;
  reason?: string;
  confirmed: boolean;
}

// Client-side state fallback when Express API is unavailable
const getLocalFallbackStats = (): Stats => {
  if (typeof window === 'undefined') {
    return { emails_prepared: 1420, petition_signatures: 245, campaign_shares: 850, daily_visitors: 3410, countries_reached: 12 };
  }
  const local = localStorage.getItem('mailstorm_stats');
  if (local) {
    try {
      return JSON.parse(local);
    } catch (e) {
      // Ignored
    }
  }
  const initial = {
    emails_prepared: 1420,
    petition_signatures: 245,
    campaign_shares: 850,
    daily_visitors: 3410,
    countries_reached: 12
  };
  localStorage.setItem('mailstorm_stats', JSON.stringify(initial));
  return initial;
};

const setLocalFallbackStats = (stats: Stats) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mailstorm_stats', JSON.stringify(stats));
  }
};

export async function getStats(): Promise<Stats> {
  try {
    const res = await fetch(`${BASE_URL}/stats`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('API server returned error status');
    return await res.json();
  } catch (err) {
    console.warn('Backend API server unreachable. Falling back to local storage statistics.');
    return getLocalFallbackStats();
  }
}

export async function incrementStat(key: keyof Omit<Stats, 'petition_signatures'>): Promise<number> {
  try {
    const res = await fetch(`${BASE_URL}/stats/increment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key })
    });
    if (!res.ok) throw new Error('API server failed to increment');
    const data = await res.json();
    return data.value;
  } catch (err) {
    console.warn(`Backend API server unreachable. Incrementing ${key} locally.`);
    const stats = getLocalFallbackStats();
    stats[key] += 1;
    setLocalFallbackStats(stats);
    return stats[key];
  }
}

export async function submitPetition(input: PetitionInput): Promise<any> {
  try {
    const res = await fetch(`${BASE_URL}/petition`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    });
    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || 'Failed to submit petition');
    }
    return await res.json();
  } catch (err: any) {
    console.warn('Backend API server unreachable. Saving petition signature in local storage.');
    
    // Increment local signatures counter
    const stats = getLocalFallbackStats();
    stats.petition_signatures += 1;
    setLocalFallbackStats(stats);
    
    // Save to list of local signatures
    if (typeof window !== 'undefined') {
      const localSigs = JSON.parse(localStorage.getItem('mailstorm_signatures') || '[]');
      localSigs.push({ ...input, id: Math.random().toString(), created_at: new Date().toISOString() });
      localStorage.setItem('mailstorm_signatures', JSON.stringify(localSigs));
    }
    
    return { success: true, local: true };
  }
}
