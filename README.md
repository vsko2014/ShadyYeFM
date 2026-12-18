# ShadyYeFM

Mini-website estático com as playlists públicas do Spotify de Imperator205.
HTML + CSS + JavaScript simples. Sem build, sem dependências, sem API do Spotify.

## Ficheiros

| Ficheiro | Função |
|---|---|
| `index.html` | Estrutura da página |
| `style.css` | Estilos e responsividade |
| `playlists.js` | **Lista de playlists (o único ficheiro que precisas de editar)** |

## Adicionar uma playlist (3 passos)

1. No Spotify, abre a playlist (tem de ser **pública**) e escolhe **Partilhar > Copiar ligação da playlist**.
2. Abre `playlists.js` e copia um bloco dentro da lista `PLAYLISTS`:

   ```js
   {
     name: "Late Night Drive",
     description: "Para conduzir depois da meia-noite.",
     tag: "Chill",
     url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
   },
   ```

3. Guarda, faz commit e push. Em cerca de um minuto o site é atualizado.

O campo `url` aceita o URL normal (mesmo com `?si=...`) ou apenas o ID da playlist.
`description` e `tag` são opcionais. Para remover, apaga o bloco inteiro.

## Perfil do Spotify no cabeçalho

Em `playlists.js`, preenche `PROFILE_URL` com o link do perfil. Se ficar vazio, o link não aparece.

## Publicar no GitHub Pages

1. Cria um repositório **público** no GitHub e envia estes ficheiros para a raiz (`index.html` na raiz).
2. No repositório, vai a **Settings > Pages**.
3. Em **Build and deployment > Source**, escolhe **Deploy from a branch**.
4. Seleciona a branch `main` e a pasta `/ (root)`, e clica em **Save**.
5. Após cerca de 1 a 2 minutos, o site fica disponível em `https://utilizador.github.io/nome-do-repo/`.

## Testar localmente

Abre o `index.html` no browser. Os players do Spotify precisam de internet.
