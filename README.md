# Astral
Mapa astral, saju (quatro pilares) e ciclos da lua em PWA, com previsões do ano para o seu mapa. Supabase Auth e RLS por usuário na tabela `astral_state`. Os dados de nascimento ficam só na conta, nunca no repositório.

- Posições dos planetas, fases da lua e eclipses: [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT), incluído em `astronomy.min.js`. Casas Placidus (Porfírio em latitudes extremas).
- Saju em hora solar local, meses pelos termos solares e grandes ciclos (대운) pelo sentido do ano e do sexo informado.
- Busca de cidades: API de geocodificação do Open-Meteo.

Publicação: Settings > Pages > Deploy from a branch > main / (root). Autorize https://ventinjadi.github.io/Astral/ e https://ventinjadi.github.io/Astral/index.html em Supabase Auth Redirect URLs para o login Google.
