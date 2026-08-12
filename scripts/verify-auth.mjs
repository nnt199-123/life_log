import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) throw new Error('Missing Supabase environment values.');

const store = new Map();
const storage = {
  getItem: async (itemKey) => store.get(itemKey) ?? null,
  setItem: async (itemKey, value) => store.set(itemKey, value),
  removeItem: async (itemKey) => store.delete(itemKey),
};
const createTestClient = () => createClient(url, key, {
  auth: { storage, persistSession: true, autoRefreshToken: false, detectSessionInUrl: false },
});

const email = `lifelog-auth-check-${Date.now()}@example.com`;
const password = 'LifeLogAuthCheck!2026';
const client = createTestClient();

const signUp = await client.auth.signUp({ email, password });
if (signUp.error || !signUp.data.session) throw new Error('Sign Up verification failed.');

const initialSignOut = await client.auth.signOut();
if (initialSignOut.error) throw new Error('Initial Sign Out verification failed.');

const signIn = await client.auth.signInWithPassword({ email, password });
if (signIn.error || !signIn.data.session) throw new Error('Sign In verification failed.');

const restoredClient = createTestClient();
const restored = await restoredClient.auth.getSession();
if (!restored.data.session || restored.data.session.user.email !== email) {
  throw new Error('Session restoration verification failed.');
}

const finalSignOut = await restoredClient.auth.signOut();
if (finalSignOut.error) throw new Error('Final Sign Out verification failed.');

console.log('Supabase Sign Up, Sign In, session restoration, and Sign Out verified.');
