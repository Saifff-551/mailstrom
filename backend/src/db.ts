import { createClient, SupabaseClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

export interface Signature {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  state: string;
  college?: string;
  reason?: string;
  created_at?: string;
}

export interface Stats {
  emails_prepared: number;
  petition_signatures: number;
  campaign_shares: number;
  daily_visitors: number;
  countries_reached: number;
}

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

const isSupabaseEnabled = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

const JSON_DB_DIR = path.join(__dirname, '..', 'data');
const JSON_DB_PATH = path.join(JSON_DB_DIR, 'db.json');

// Initialize local JSON DB if needed
function initLocalDb() {
  if (!fs.existsSync(JSON_DB_DIR)) {
    fs.mkdirSync(JSON_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(JSON_DB_PATH)) {
    const defaultDb = {
      signatures: [] as Signature[],
      stats: {
        emails_prepared: 1420,
        campaign_shares: 850,
        daily_visitors: 3410,
        countries_reached: 12
      }
    };
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(defaultDb, null, 2));
  }
}

let supabase: SupabaseClient | null = null;
if (isSupabaseEnabled) {
  supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
  console.log('Supabase DB Client initialized.');
} else {
  initLocalDb();
  console.log('Local JSON DB initialized at:', JSON_DB_PATH);
}

export async function getStats(): Promise<Stats> {
  if (isSupabaseEnabled && supabase) {
    try {
      // Fetch stats from supabase
      const { count: sigCount, error: sigError } = await supabase
        .from('signatures')
        .select('*', { count: 'exact', head: true });
      
      const { data: statsData, error: statsError } = await supabase
        .from('stats')
        .select('*');
      
      if (sigError) console.error('Error counting signatures:', sigError);
      if (statsError) console.error('Error fetching stats:', statsError);

      const statsMap: Record<string, number> = {
        emails_prepared: 1420,
        campaign_shares: 850,
        daily_visitors: 3410,
        countries_reached: 12
      };
      
      if (statsData) {
        statsData.forEach((row: { key: string; value: number }) => {
          statsMap[row.key] = row.value;
        });
      }
      
      return {
        emails_prepared: statsMap.emails_prepared,
        petition_signatures: sigCount || 0,
        campaign_shares: statsMap.campaign_shares,
        daily_visitors: statsMap.daily_visitors,
        countries_reached: statsMap.countries_reached
      };
    } catch (err) {
      console.error('Failed to load stats from Supabase, returning defaults:', err);
      return {
        emails_prepared: 1420,
        petition_signatures: 0,
        campaign_shares: 850,
        daily_visitors: 3410,
        countries_reached: 12
      };
    }
  } else {
    // Read from local JSON
    try {
      const data = JSON.parse(fs.readFileSync(JSON_DB_PATH, 'utf-8'));
      return {
        emails_prepared: data.stats.emails_prepared,
        petition_signatures: data.signatures.length,
        campaign_shares: data.stats.campaign_shares,
        daily_visitors: data.stats.daily_visitors,
        countries_reached: data.stats.countries_reached
      };
    } catch (err) {
      console.error('Error reading local db, returning default stats:', err);
      return {
        emails_prepared: 1420,
        petition_signatures: 0,
        campaign_shares: 850,
        daily_visitors: 3410,
        countries_reached: 12
      };
    }
  }
}

export async function addSignature(sig: Signature): Promise<Signature> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('signatures')
      .insert([sig])
      .select()
      .single();
    if (error) {
      throw error;
    }
    return data;
  } else {
    const data = JSON.parse(fs.readFileSync(JSON_DB_PATH, 'utf-8'));
    const newSig = {
      ...sig,
      id: Math.random().toString(36).substring(2, 11),
      created_at: new Date().toISOString()
    };
    data.signatures.push(newSig);
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
    return newSig;
  }
}

export async function incrementStat(key: keyof Omit<Stats, 'petition_signatures'>): Promise<number> {
  if (isSupabaseEnabled && supabase) {
    const { data, error: selectError } = await supabase
      .from('stats')
      .select('value')
      .eq('key', key)
      .single();
    
    let newValue = 1;
    if (data) {
      newValue = data.value + 1;
      const { error: updateError } = await supabase
        .from('stats')
        .update({ value: newValue })
        .eq('key', key);
      if (updateError) throw updateError;
    } else {
      const { error: insertError } = await supabase
        .from('stats')
        .insert([{ key, value: newValue }]);
      if (insertError) throw insertError;
    }
    return newValue;
  } else {
    const data = JSON.parse(fs.readFileSync(JSON_DB_PATH, 'utf-8'));
    if (!data.stats[key]) {
      data.stats[key] = 0;
    }
    data.stats[key] += 1;
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2));
    return data.stats[key];
  }
}
