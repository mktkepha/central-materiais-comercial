// Configuração do Supabase da Central de Materiais do Comercial.
// Pegue os dois valores em: Supabase > Project Settings > API.
// A chave "anon public" pode ficar no código: quem controla o acesso são as regras do schema.sql.
window.CENTRAL_CONFIG = {
  url: "https://quazocajmmmaevdithxp.supabase.co",       // ex.: https://abcdefgh.supabase.co
  anonKey: "sb_publishable_xD18NdXBtutuke-30DLlpg_c8pgkfiC", // chave publishable (pode ficar na página)
  bucket: "materiais",
  maxMB: 50          // tamanho máximo por arquivo, em MB. Plano Free do Supabase: 50. Plano Pro: pode subir (ex.: 2048 = 2 GB)
};
