import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vyjcfqalnzhlfpiifsoo.supabase.co'
const supabaseKey = 'sb_publishable_VllKwvAsbC4ijCeZ40YF7A_11M_DKvm'

export const supabase = createClient(supabaseUrl, supabaseKey)