/*
  CONFIGURAÇÃO DO SUPABASE
  1. Crie um projeto em https://supabase.com/
  2. Em Project Settings > API, copie Project URL e a chave publishable.
  3. Cole os valores abaixo.
  IMPORTANTE: use somente a chave publishable/anon no navegador.
  NUNCA coloque service_role ou outra chave secreta neste arquivo.
*/
const SUPABASE_URL = "https://bjgxsdnobxikdmbkrvrd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Hwgj0Crp0i-jKdKSTQLXuw_lKZeV0yh";

if (!window.supabase) {
  console.error("Biblioteca Supabase não carregada.");
} else if (
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("COLE_AQUI") &&
  !SUPABASE_PUBLISHABLE_KEY.includes("COLE_AQUI")
) {
  window.studiiusSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
} else {
  console.warn("Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY em js/config.js.");
}