# Histórico de alterações

Todas as alterações relevantes deste manual são registradas aqui, da mais
recente para a mais antiga. Voltar ao [índice](README.md).

## 24/12/2026 — Calendário novo: Ato Conjunto nº 27/2026 e Comunicado Conjunto

- Calendário de obrigatoriedade atualizado pelo **Ato Conjunto
  RFB/CGIBS nº 27, de 22/12/2026** (publicado no CGIBS em 23/12/2026) e
  pelo **Comunicado Conjunto RFB/CGIBS de 23/12/2026**: Simples Nacional
  não optante pelo regime regular (Simples puro) com **data única de
  01/03/2027** para emitir documentos com CBS/IBS — superada a divisão
  anterior (NFS-e das alíneas “d” a “h” em 01/01/2027) — e alíneas
  “e”, “f” e “g” do inciso III também em 01/03/2027 no regime regular.
  Cobrança de CBS/IBS só a partir de 01/03/2027, destaque em teste até
  28/02/2027 e exceção expressa do Simples puro nesse período.
- README, capítulo de calendário e fontes revisados e datados
  (“Atualizado em 24/12/2026” na página inicial, nos capítulos e no
  README), com links para as análises do
  [Ato nº 27](https://silvioalbqrq.github.io/ato-rfb-cgibs/atos-conjuntos/ato-conjunto-27.html)
  e do
  [Comunicado Conjunto](https://silvioalbqrq.github.io/ato-rfb-cgibs/comunicados/comunicado-conjunto-adiamento-23-12-2026.html).
- Lacunas mantidas: prazo de cancelamento até 31/12/2027, DAS de
  janeiro/fevereiro de 2027, `regApIBSCBSSN`/`cAtvSN`, Release 4 da
  NT 009, MEI e data do DOU do Ato nº 27.

## 14/12/2026 — Melhorias web (modern-web-guidance)

- Páginas `docs/`: `_config.yml` com `lang: pt-BR` e título do site;
  layout próprio sobre o primer com um só `<h1>`, landmarks
  (`header/main/footer`), skip-link, favicon, `color-scheme: light`,
  `prefers-reduced-motion`, foco visível e `anchor-js` com `defer`.
  Script leve adiciona `caption`, `scope="col"` e rolagem por teclado
  às tabelas (o kramdown do Jekyll não os emite).
- Página inicial: `aria-pressed` nos seletores de seção/capítulo/caso,
  `aria-expanded` no acordeão "Como corrigir", ícones decorativos com
  `aria-hidden`, busca com `type="search"` + `<label for/id>`, skip-link
  para o `<main id="conteudo">`, título da aba atualizado por capítulo,
  tabela comparativa com `caption`, `scope="col"` e wrapper rolável
  por teclado, botão dourado com contraste AA (`--gold-soft`) e logo
  do rodapé com dimensões + `loading="lazy"`.
- Links "voltar ao índice" dos capítulos apontam para a raiz do site,
  não para o Markdown cru.

## 14/12/2026 — Auditoria contra o texto do Ato nº 12

- Página inicial: "Ciência da Emissão" (não "da Operação"); ressalva de
  que os prazos de cancelamento só produzem efeitos a partir de
  01/01/2028 repetida nos cards de NF-e, NFC-e e NFS-e, no comparativo
  e no decisor; redação do Aceite de Débito ajustada ao art. 10, § 2º.
- NF-e: detalhados o art. 3º, II (energia), §§ 1º a 3º (Duimp, dispensa
  da pessoa física e nota do adquirente na compra de produtor rural),
  arts. 6º, §§ 2º–3º, 7º, III, 10, § 3º e 13 a 16 (transitórias do
  produtor rural), e a lista de eventos do art. 12 (inclusive FAT-e/PLAC).
- NFS-e: detalhados arts. 26, 27, §§ 2º–3º, 31, 33 a 38 e os ajustes dos
  arts. 198 a 202.
- CT-e: veículo próprio (art. 42, X), exceções do art. 45, art. 48, § 2º,
  dutoviário (arts. 59–60) e eventos do art. 61, II, "c", e IV.
- NFC-e: adquirente sem CPF (art. 19, § 2º). MDF-e: encerramento do
  art. 83, III–IV, e eventos financeiros do art. 82, IV.
- Correções: rótulos da linha da NF-e na tabela comparativa e regras
  comuns arts. 203 e 206.

## 14/12/2026 — Complemento

- Carta de correção eletrônica (CC-e): seção nos capítulos da NF-e e do
  CT-e e linha na tabela comparativa, separando a regra dos Ajustes
  SINIEF/MOC do Ato Conjunto nº 12/2026.
- Novo capítulo de contingência: autorizador/internet fora do ar,
  documento auxiliar impresso, transmissão posterior e rejeição na
  transmissão, por documento.
- Novo capítulo de calendário de obrigatoriedade do grupo IBS/CBS por
  documento e regime, conforme o Ato Conjunto nº 4/2026 alterado pelo
  nº 7/2026.
- Seção de documento auxiliar em cada capítulo (DANFE, DANFE NFC-e,
  DANFSE, DACTE e DAMDFE).
- Novo capítulo de guarda e consulta: XML, prazo, quem guarda e consulta
  pela chave de acesso.
- Glossário de siglas, licença CC BY 4.0, seção "Como contribuir" e este
  histórico.

## 14/12/2026 — Versão inicial

- Publicação do manual com cinco capítulos (NF-e, NFC-e, NFS-e, CT-e e
  MDF-e), tabela comparativa de correções, cancelamentos e substituições
  e página de fontes.
- Base: Ato Conjunto RFB/CGIBS nº 12, de 9 de dezembro de 2026, publicado
  em 14/12/2026, com vigência geral na publicação e prazos uniformizados
  de cancelamento com efeitos somente a partir de 01/01/2028.
