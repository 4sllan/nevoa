import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | null = null

export function useSupabase(): SupabaseClient | null {
  if (!import.meta.client) return null
  if (!client) {
    const { supabaseUrl, supabasePublishableKey } = useRuntimeConfig().public
    if (!supabaseUrl || !supabasePublishableKey) return null
    client = createClient(supabaseUrl, supabasePublishableKey)
  }
  return client
}
