# Estudos BNB

PWA para acompanhar os estudos do concurso de Analista Bancário do Banco do Nordeste.

- 110 conteúdos de Português, Matemática e Conhecimentos Bancários, com base no edital de 2024
- Aba com os conteúdos de TI da Caixa e do Banco do Brasil
- Selo nos conteúdos que caem nos três concursos
- Lista completa do edital do BNB para consulta
- Estrela nos conteúdos mais cobrados pela FGV
- Evolução por matéria e por dia
- Grade semanal com duas disciplinas por dia
- Modo dia e modo noite
- Funciona sem internet e sincroniza entre aparelhos

## Rodar no computador

```bash
python3 -m http.server 8000
```

Abra <http://localhost:8000>.

## Sincronização

As marcações ficam no navegador e, ao conectar, em um Gist secreto da própria conta do GitHub. A chave de acesso precisa só da permissão `gist` e fica salva apenas no navegador. Nunca coloque a chave no código.

## Mudar os conteúdos

A lista está em `app.js`, na constante `C`. A posição de cada item identifica o que já foi marcado, por isso acrescente itens novos sempre no fim.

Fonte: Figtree (SIL Open Font License, em `fonts/`).
