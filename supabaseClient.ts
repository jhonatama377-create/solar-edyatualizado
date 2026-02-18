import { createClient } from '@supabase/supabase-js'

// URL do projeto Supabase.
const supabaseUrl = 'https://iehheavzhergoehruhmr.supabase.co'

// Chave anônima (public) do projeto Supabase, fornecida pelo usuário.
// Esta chave está no formato correto (JWT).
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImllaGhlYXZ6aGVyZ29laHJ1aG1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNTY5MzUsImV4cCI6MjA4NjkzMjkzNX0.IF1roTzxHMMe9GwTbIg0VIzjEntnfNJBiF4QzeaonOI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
