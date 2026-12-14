# Guarda do XML e consulta pela chave de acesso

> Regra curta: o documento fiscal é o **XML autorizado** (assinado e com
> protocolo de autorização). DANFE, DANFSe, DACTE e DAMDFE são
> representações auxiliares para acompanhar a mercadoria/carga ou
> facilitar a consulta — em regra, **não substituem o XML**. A guarda é
> de quem emite e, conforme o documento, de quem recebe/contrata; o
> portal do Fisco não guarda por você. Fontes ao final, com URLs exatas
> retornadas na pesquisa.

## 1. Por quanto tempo guardar: “prazo da legislação tributária”

Os Ajustes SINIEF e a Resolução CGNFS-e nº 3/2023 **não escrevem um
número de anos**. A expressão usada é “pelo prazo estabelecido na
legislação tributária” (para guarda dos documentos fiscais). Esse prazo
se constrói pelo Código Tributário Nacional (Lei nº 5.172/1966):

| Dispositivo | Regra |
|---|---|
| CTN, art. 173, I | O direito de a Fazenda constituir o crédito tributário se extingue após **5 anos**, contados do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado |
| CTN, art. 174 | Constituído definitivamente o crédito, a ação de cobrança prescreve em **5 anos** da constituição definitiva |
| CTN, art. 195, parágrafo único | Livros obrigatórios e comprovantes dos lançamentos são conservados **até que ocorra a prescrição** dos créditos tributários das operações a que se referem |
| LC 123/2006, art. 26, II (Simples Nacional) | Manter em boa ordem e guarda os documentos que fundamentaram a apuração e as declarações, enquanto não decorrido o prazo decadencial e não prescritas as ações pertinentes |

Conta prática conservadora (regra geral, sem pendência):

- **Guardar por pelo menos 5 anos contados de 1º de janeiro do ano
  seguinte ao da emissão/fato.** Exemplo: documento de qualquer mês de
  2026 → guardar no mínimo até 31/12/2031; documento de 2027 → até
  31/12/2032. Na prática, a empresa carrega o ano corrente mais cinco
  anos-calendário de arquivo.
- **Não é** “5 anos da data impressa na nota”: a contagem do art. 173, I
  começa no exercício seguinte.
- Se houver lançamento/autuação, fiscalização, processo administrativo
  ou judicial ou parcelamento sobre o período, a guarda se estende até
  a prescrição/encerramento (arts. 174 e 195). Apagar no aniversário de
  5 anos com pendência aberta é o erro a evitar.
- Tributos por homologação têm contagem própria (CTN, art. 150, § 4º:
  5 anos do fato gerador, salvo dolo, fraude ou simulação); usar a
  contagem mais longa (art. 173, I) como piso é a conduta conservadora
  indicada nas fontes consultadas. O caso concreto é do contador.
- Legislação estadual/municipal pode fixar número próprio (exemplos
  oficiais citados nas fontes: RICMS/SP, art. 202 — mínimo de 5 anos ou
  até decisão final de processo pendente; RS — 5 exercícios completos).
  Confira a UF/município do estabelecimento; este manual não lista
  todas as UFs — **não confirmado** para UFs não citadas.
- **Ajuste SINIEF nº 2/2025 (132 meses / 11 anos)**: fixa prazo mínimo
  de guarda/expurgo dos XMLs **pelas administrações tributárias**
  (estados, DF e Receita Federal), contado da autorização. Segundo a
  SEFAZ-SP (Resposta à Consulta 31869/2025, citada nas fontes), ele
  **não alterou** o prazo de guarda do contribuinte. Não confundir os
  dois prazos — e não usar os 132 meses como se o Fisco fosse devolver
  o arquivo perdido.

## 2. Quem guarda, por documento

| Documento | Quem guarda o XML | Base | Exceção do documento auxiliar |
|---|---|---|---|
| NF-e (55) | **Emitente e destinatário**, mesmo que o arquivo fique fora da empresa; apresentar ao Fisco quando solicitado. O destinatário ainda deve verificar validade, autenticidade e existência de autorização de uso | Ajuste SINIEF 07/2005, cláusula décima e § 1º | Destinatário **não credenciado** a emitir NF-e pode manter o **DANFE** no lugar do arquivo (§ 2º) |
| NFC-e (65) | **Emitente** (a loja), pelo prazo da legislação tributária; guardar também, pelo mesmo prazo, o DANFE NFC-e de mercadoria não entregue, com o motivo anotado | Ajuste SINIEF 19/2016, cláusula nona | Consumidor final não é o sujeito desta guarda fiscal; para ele valem prazos de reclamação/garantia, fora deste manual |
| NFS-e (padrão nacional) | **Emitente e destinatário** (tomador), mesmo fora da empresa; destinatário verifica validade e autenticidade | Resolução CGNFS-e nº 3/2023, art. 6º e § 1º | Destinatário que **não** seja contribuinte credenciado para emitir NFS-e **nem** responsável tributário pode guardar o arquivo do **DANFSe** (art. 6º, § 2º) |
| CT-e (57) | **Transportador (emitente) e tomador** do serviço de transporte; tomador verifica validade, autenticidade e autorização antes de aproveitar crédito | Ajuste SINIEF 09/2007, cláusula décima segunda e § 1º | Tomador não credenciado à emissão de documentos fiscais eletrônicos pode manter o **DACTE** (§ 2º) |
| MDF-e (58) | **Emitente** (transportador emitente de CT-e, ou emitente de NF-e em transporte próprio/arrendado ou com transportador autônomo, conforme o caso) | Ajuste SINIEF 21/2010 institui o MDF-e; a cláusula exata de guarda do ajuste **não foi confirmada** nesta pesquisa. Norma distrital consultada reproduz a regra: emitente mantém os MDF-e em arquivo digital pelo prazo da legislação tributária, mesmo fora da empresa | **Não confirmado** nesta pesquisa se há exceção geral equivalente para tomador/destinatário guardar só o DAMDFE; não presumir — guardar o XML |

Observações que valem para todos:

- **Quem recebe também guarda** (NF-e, NFS-e, CT-e): XML de entrada
  sustenta custo, estoque e crédito. Com a reforma, o crédito de
  IBS/CBS fica condicionado a documento fiscal eletrônico idôneo
  (LC 214/2025, art. 47, citado na fonte consultada).
- A obrigação é da **empresa** (emitente/destinatário/tomador), ainda
  que o arquivo fique no ERP, na nuvem ou no escritório de
  contabilidade. Trocar de sistema não apaga a obrigação: migrar o
  arquivo.
- O emitente da NF-e deve encaminhar ou disponibilizar o XML e o
  protocolo de autorização ao destinatário logo após a autorização
  (Ajuste SINIEF 07/2005, cláusula sétima, § 7º, citado na fonte).
  Quem recebe não deve depender só de baixar depois no portal.

## 3. O que guardar (não é só “a nota”)

Guarde, junto com cada documento, pelo mesmo prazo:

- **XML autorizado completo**: arquivo assinado **com o protocolo de
  autorização de uso**. XML de envio, sem protocolo, não prova
  autorização. Não abrir e salvar em editor de texto: qualquer
  alteração, até quebra de linha, invalida a assinatura. Guardar o
  arquivo exatamente como gerado/recebido; PDF do auxiliar pode ir
  junto, como conveniência, sem substituir o XML.
- **Eventos vinculados**: cancelamento, carta de correção (NF-e),
  manifestação do destinatário, EPEC/contingência, substituição
  (NFS-e), encerramento e inclusão de condutor (MDF-e) e demais
  eventos registrados. Nota cancelada continua existindo: o
  cancelamento é um evento sobre ela, não um apagamento — guardar a
  nota **e** o XML do evento é a prova de que a operação não entrou no
  faturamento.
- **Inutilização de numeração**: XML do pedido homologado, que explica
  lacunas na sequência.
- **Denegadas** (quando houver retorno formal): XML/retorno que explica
  o número sem documento válido.
- Arquivos de escrituração (SPED/EFD) e recibos **não substituem** os
  XMLs que lhes deram origem.

Organização mínima recomendada: separar entradas e saídas, por ano/mês,
nomeando/índiceando pela chave de acesso, eventos junto da nota, duas
cópias em lugares diferentes e conferência mensal de quantidade contra
numeração emitida e compras recebidas.

## 4. Consulta pela chave de acesso

A chave identifica o documento e permite conferir existência, situação
(autorizado, cancelado, denegado, encerrado) e dados resumidos. Ela
está impressa no documento auxiliar (junto ao código de barras/QR Code)
e dentro do XML.

| Documento | Chave | Onde consultar | Limites |
|---|---|---|---|
| NF-e (55) | **44 dígitos** | Portal Nacional da NF-e — endereço citado nas fontes: `nfe.fazenda.gov.br`, menu Serviços → Consultar NF-e, informando a chave e a verificação de segurança | Consulta pública mostra resumo e **não** entrega o XML a terceiros; download do XML completo é de quem participou da operação, com certificado digital. Consulta completa garantida por **no mínimo 180 dias** (Ajuste SINIEF 07/2005, cláusula décima quinta); depois, o Fisco pode manter só informações parciais pelo prazo decadencial |
| NFC-e (65) | **44 dígitos** (+ QR Code no DANFE NFC-e) | Portal da SEFAZ da UF do emitente / leitura do QR Code do cupom | Não foi confirmado nesta pesquisa um portal nacional único de consulta de NFC-e equivalente ao da NF-e — **não confirmado**; usar a SEFAZ estadual indicada no próprio documento. Regra de consulta mínima de 180 dias tem equivalente na cláusula décima sétima do Ajuste SINIEF 19/2016, citada na fonte |
| NFS-e (padrão nacional) | **50 posições** (não são 44 — não confundir com NF-e) | Consulta Pública do Portal Nacional da NFS-e, por chave de acesso ou por dados da DPS; área logada do Emissor Nacional para prestador/tomador (notas emitidas e recebidas, com XML). Portal institucional citado nas fontes: https://www.gov.br/nfse/pt-br | Consulta pública entrega existência, situação e DANFSe, com visualização limitada por sigilo; o XML se baixa na área logada/API de distribuição de quem é parte. **Prazo** pelo qual a consulta/ADN mantém o documento disponível para o contribuinte: **não confirmado** nas fontes oficiais lidas — baixar e guardar o XML no mês da emissão/recebimento, sem contar com o repositório |
| CT-e (57) | **44 dígitos** | Portal Nacional do CT-e — endereço citado nas fontes: https://www.cte.fazenda.gov.br, opção Consultar CT-e, com chave e captcha | Resumo público; consulta completa/download exige ser parte e usar certificado digital. Fonte secundária indica disponibilidade no portal nacional por até 180 dias — tratar o limite exato como a confirmar na cláusula décima oitava do Ajuste SINIEF 09/2007 |
| MDF-e (58) | **44 dígitos** (+ QR Code no DAMDFE) | Consulta pública do Ambiente Nacional do MDF-e, por digitação da chave ou QR Code do DAMDFE; estrutura de endereço citada na fonte técnica: `dfe-portal.svrs.rs.gov.br/MDFe/consulta` | Consulta resumida mostra dados gerais e eventos (cancelamento, encerramento, inclusão de condutor); consulta completa exige certificado ICP-Brasil de ator relacionado no XML (emitente, contratante ou autorizado em `autXML`) |

Regras de uso da consulta:

- Consulta **confere**; não **arquiva**. Se o XML se perder, a SEFAZ não
  o devolve como arquivo de guarda do contribuinte, e banco de dados do
  sistema emissor não substitui o XML (orientação do Portal da NF-e
  citada nas fontes).
- Antes de lançar crédito ou pagar, conferir na consulta a situação
  atual: documento cancelado/denegado não sustenta entrada nem crédito,
  ainda que o PDF recebido pareça válido.
- Não digitar chave em site que não termine no domínio oficial esperado
  (`fazenda.gov.br` / `gov.br` / SEFAZ da UF). URLs acima são apenas as
  retornadas nas fontes desta pesquisa; não foram inventados endereços
  de portal.

## 5. Não confirmado

- Cláusula exata de guarda do MDF-e no Ajuste SINIEF 21/2010 e eventual
  exceção de DAMDFE para tomador/destinatário.
- Prazo de disponibilidade da NFS-e no ADN/Emissor Nacional para
  consulta e download pelo contribuinte, e prazo específico de guarda
  da NFS-e além da remissão genérica à legislação tributária (as fontes
  oficiais lidas não fixam número próprio; vale a conta do CTN da
  seção 1).
- Portal nacional único de consulta de NFC-e.
- Prazos estaduais/municipais de guarda fora dos exemplos citados
  (SP e RS) e regras de NFS-e de sistema municipal próprio, fora do
  padrão nacional.

## Fontes

- Guarda do XML, Ajustes SINIEF 07/2005 e 19/2016, CTN e consulta de
  180 dias (PegaXML):
  https://pegaxml.com.br/nf-e/guarda-do-xml-por-5-anos
- Prazos por documento, CTN arts. 173/174/195, LC 123/2006 art. 26,
  Resolução CGNFS-e 3/2023 art. 6º e exemplos estaduais (BNOTAS):
  https://bnotas.com.br/blog/quanto-tempo-guardar-nota-fiscal
- Resolução CGNFS-e nº 3/2023, art. 6º e art. 13 (PDF oficial gov.br):
  https://www.gov.br/nfse/pt-br/biblioteca/portarias-e-resolucoes-cgnfs-e/resolucaocgnfsen330082023.pdf
- Ajuste SINIEF 09/2007, cláusula décima segunda (CT-e), texto
  reproduzido:
  https://www.contabeis.com.br/legislacao/138743/ajuste-sinief-9-2007/
- NFS-e nacional: chave de 50 posições, ADN, guarda prática de 5 anos e
  eventos (Fiscalo):
  https://fiscalo.com.br/nfse-nacional
- Consulta NF-e pela chave de 44 dígitos no Portal Nacional (WebBusca):
  https://www.webbusca.com.br/como-consultar-nota-fiscal
- Consulta CT-e pela chave no Portal Nacional do CT-e (ZettaCTE):
  https://zettacte.com.br/blog/guia-consulta-cte
- MDF-e: QR Code, consulta pública resumida/completa e estrutura de
  endereço (MOC online, SEFAZ/PR):
  https://moc.sped.fazenda.pr.gov.br/MDFe/QRCodeConsultaPublica.html
- Ajuste SINIEF 21/2010 (MDF-e), texto reproduzido:
  https://www.legisweb.com.br/legislacao/?id=240
- Ajuste SINIEF nº 2/2025, 132 meses para administrações tributárias e
  SEFAZ-SP RC 31869/2025 (Contmatic):
  https://simplifique.contmatic.com.br/blogs/prazo-de-guarda-de-xml-11-anos
