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
    name: "Darth Oliver",
    description: "Playlist brabissima de Don Toliver",
    tag: "Don",
    url: "https://open.spotify.com/playlist/0vb0APuI9YDgb4WPXDNx04?si=264ec7d5bd554a59"
  },
  {
    name: "Dúvidas",
    description: "Há melhor playlist que esta?",
    tag: "EM - Kendrick - Ye - Travis - Tyler",
    url: "https://open.spotify.com/playlist/4irCc5SLj5Vsbv2OT8YXzt?si=2e6a7092e37a42f0"
  },
  {
    name: "Travis Scott",
    description: "It´s Time to Rageeeeeee",
    tag: "Travis",
    url: "https://open.spotify.com/playlist/0SiDk9RYoa9xWxawQidfG2?si=8154f79d99824488"
  },
  {
    name: "The Eminem Show",
    description: "Melhor Álbum de Rap e Melhor Videoclipe - 2003 Grammy's",
    tag: "EM",
    url: "https://open.spotify.com/intl-pt/album/2cWBwpqMsDJC1ZUwz813lo?si=r41HgTTTRO-guyPYYl079Q"
  },

  /* ===== TERMINA AQUI ===== */
];
