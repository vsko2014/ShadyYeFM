/* ==========================================================
   ShadyYeFM — LISTA DE PLAYLISTS
   É este o único ficheiro que precisas de editar.
   ========================================================== */

/* ----------------------------------------------------------
   PERFIL DO SPOTIFY (opcional)
   Cola aqui o link do perfil do Imperator205.
   Se deixares vazio (""), o link não aparece no cabeçalho.
   Exemplo: "https://open.spotify.com/user/o_teu_utilizador"
   ---------------------------------------------------------- */
const PROFILE_URL = "";

/* ----------------------------------------------------------
   COMO ADICIONAR UMA PLAYLIST
   1. No Spotify: playlist > "..." > Partilhar > Copiar ligação da playlist.
   2. Copia um dos blocos abaixo e cola-o dentro da lista PLAYLISTS.
   3. Substitui os valores. Só "name" e "url" são obrigatórios.
   4. Não te esqueças da vírgula no fim de cada bloco { ... },

   O campo "url" aceita qualquer destes formatos:
     - URL normal:  "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
     - URL com parâmetros (também funciona):
                    "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc123"
     - Só o ID:     "37i9dQZF1DXcBWIGoYBM5M"

   Bloco para copiar:

   {
     name: "Nome da playlist",
     description: "Descrição curta (opcional)",
     tag: "Mood (opcional)",
     url: "https://open.spotify.com/playlist/ID_DA_PLAYLIST"
   },

   COMO REMOVER: apaga o bloco { ... }, inteiro.
   COMO REORDENAR: muda a posição dos blocos (a primeira aparece primeiro).
   ---------------------------------------------------------- */

const PLAYLISTS = [
  /* ===== COMEÇA A ADICIONAR AQUI ===== */

  // EXEMPLO (playlist pública real, substitui ou apaga):
  {
    name: "Exemplo: Today's Top Hits",
    description: "Substitui este bloco pela primeira playlist do Imperator205.",
    tag: "Exemplo",
    url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
  },

  /* ===== TERMINA AQUI ===== */
];
