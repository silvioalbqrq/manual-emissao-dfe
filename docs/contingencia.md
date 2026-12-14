# Contingência — quando o autorizador ou a internet caem

Voltar ao [índice](../README.md).

## De onde vem cada regra

Contingência é, em regra, matéria dos **Ajustes SINIEF e do MOC de cada
documento**, não do Ato Conjunto RFB/CGIBS nº 12/2026. O Ato nº 12 só toca
no tema em três pontos:

- o **documento auxiliar deve ser impresso** quando o documento fiscal é
  emitido em contingência (art. 205, § 1º, I) — DANFE, DANFE-NFC-e, DANFSE,
  DACTE e DAMDFE impressos, não só eletrônicos;
- o **cancelamento da NFC-e que ficou sem resposta** antes da contingência,
  quando outra NFC-e em contingência registrou a mesma operação: até
  **168 horas da autorização**, referenciando a NFC-e de contingência
  (art. 22). Esse prazo não está na exceção do art. 208, ou seja, vale
  desde a vigência do ato, em 14/12/2026 — diferente dos prazos de
  cancelamento uniformizados, que só produzem efeitos em 01/01/2028; e
- a **impossibilidade técnica de transmitir a DPS** da NFS-e (art. 27,
  § 4º), tratada na seção da NFS-e abaixo.

As modalidades (SVC, EPEC, formulário de segurança, off-line), os prazos de
transmissão posterior e o tratamento da rejeição vêm dos Ajustes SINIEF
nº 07/05 (NF-e), nº 19/16 (NFC-e), nº 09/07 (CT-e) e nº 21/10 (MDF-e), com
o leiaute no MOC de cada documento. O Ato nº 12 também não muda as datas de
obrigatoriedade do grupo IBS/CBS do Ato Conjunto nº 4/2026 alterado pelo
nº 7/2026: entrar em contingência não antecipa nem adia essas datas.

## Regras que se repetem

- Contingência é para **problema técnico** que impede transmitir o documento
  ou obter a resposta da Autorização de Uso. Erro de preenchimento,
  rejeição por regra de validação ou certificado vencido não são
  contingência: corrige-se a causa e transmite-se no fluxo normal.
- O documento emitido em contingência sem autorização prévia nasce com
  **condição resolutória**: só se confirma com a Autorização de Uso obtida
  na transmissão posterior. Sem transmitir no prazo, ele não se sustenta.
- Transmitir **imediatamente após a cessação do problema**, respeitado o
  prazo máximo de cada documento — o prazo é teto, não meta.
- É **vedado reutilizar em contingência número já transmitido com tipo de
  emissão normal** (NF-e, NFC-e, CT-e e MDF-e têm essa vedação expressa).
- Documento transmitido antes da queda e **pendente de retorno**: depois que
  o serviço volta, conferir o resultado de cada um. Se foi autorizado e a
  operação já foi acobertada por documento de contingência (ou não se
  efetivou), cancelar o duplicado pelas regras de cada documento; se não
  foi autorizado, tratar a numeração conforme o documento.
- **Rejeição na transmissão posterior** não se resolve mudando a operação:
  regera-se o arquivo com a **mesma numeração e série**, sanando a
  irregularidade sem alterar variáveis que determinam o valor do imposto,
  dados que impliquem mudança das partes nem data de emissão/saída, e
  pede-se nova Autorização de Uso. Se a correção do DANFE/DACTE mudar o
  impresso, entregar a nova via ao destinatário/tomador.

## Prazos de transmissão posterior — resumo

| Documento | Modalidade | Prazo |
|---|---|---|
| NF-e (55) | SVC | Sem transmissão posterior do emitente: a nota já sai autorizada na SVC |
| NF-e (55) | EPEC ou FS-DA | Até **168 horas da emissão** (Ajuste SINIEF nº 07/05, cláusula décima primeira, § 7º) |
| NF-e (55) | Geração prévia (off-line), só no DANFE Simplificado – Tipo 2 | Até o **primeiro dia útil subsequente** à emissão (§ 7º-A) |
| NFC-e (65) | Off-line (geração prévia) | Até o **primeiro dia útil subsequente** à emissão (Ajuste SINIEF nº 19/16, cláusula décima primeira) |
| NFC-e (65) | EPEC, onde a unidade federada adotar | 168 horas da emissão — ver ressalvas na seção da NFC-e, inclusive a revogação anunciada com efeitos a partir de 05/04/2027, não conferida no texto oficial nesta rodada |
| NFS-e | Impossibilidade técnica reconhecida e divulgada pela RFB e pelo CGIBS | DPS até o **sétimo dia da data de competência**, respeitado o limite do **quinto dia do mês seguinte** (Ato nº 12, art. 27, § 4º) |
| CT-e (57) | SVC | Sem transmissão posterior do emitente: o CT-e já sai autorizado na SVC |
| CT-e (57) | Off-line | Imediatamente após cessar o problema, respeitado o **prazo máximo definido no MOC** (Ajuste SINIEF nº 09/07, cláusula décima terceira, V, "b") — ver ressalva na seção do CT-e |
| MDF-e (58) | Contingência (DAMDFE impresso) | Até **168 horas da emissão** (Ajuste SINIEF nº 21/10, cláusula décima segunda, II) |

## NF-e — modelo 55

Regra do Ajuste SINIEF nº 07/05, cláusula décima primeira. São quatro
alternativas:

1. **SVC — Sefaz Virtual de Contingência** (inciso I): a NF-e é transmitida
   para ambiente autorizador alternativo, usando infraestrutura da RFB ou
   de outra unidade federada, e sai **autorizada na hora**, com DANFE em
   papel comum. A SVC transmite a nota à unidade federada do emitente
   (§ 2º); o emitente não retransmite depois. A SVC depende de ativação
   pela administração de origem — se não estiver ativa, não é caminho.
2. **EPEC — Evento Prévio de Emissão em Contingência** (inciso II): registra-se
   previamente o evento na RFB e imprime-se o DANFE em no mínimo duas vias,
   com a expressão "DANFE impresso em contingência - EPEC regularmente
   recebido pela Secretaria da Receita Federal do Brasil" (§ 3º). Sem a
   recepção regular do EPEC, o DANFE presume-se inábil (§ 4º). A NF-e
   completa vai à administração de origem em até **168 horas da emissão**
   (§ 7º). **Atenção à mudança de 2026:** o EPEC não se aplica aos Estados
   da **Paraíba e do Paraná** (cláusula décima primeira, § 19, acrescentado
   pelo Ajuste SINIEF nº 25/2026, com efeitos a partir de 01/10/2026) —
   emitente desses Estados usa SVC, FS-DA ou, se couber, a geração prévia
   do inciso IV.
3. **FS-DA — formulário de segurança** (inciso III): DANFE impresso em
   Formulário de Segurança para Impressão de Documento Auxiliar de
   Documento Fiscal Eletrônico, em no mínimo duas vias, com a expressão
   "DANFE em Contingência - impresso em decorrência de problemas técnicos"
   (§ 5º). Transmissão posterior em até **168 horas da emissão** (§ 7º).
   Exige formulário de segurança adquirido previamente — não se improvisa
   na queda.
4. **Geração prévia com autorização posterior (off-line)** (inciso IV,
   redação dos Ajustes SINIEF nº 12/2025 e nº 13/2026, efeitos a partir de
   03/08/2026): **não é contingência off-line geral da NF-e**. Só cabe na
   hipótese do § 5º-D da cláusula nona — contribuinte que **opta por emitir
   NF-e em operação prevista para NFC-e**, com DANFE Simplificado – Tipo 2
   (na redação atual, operação de valor total inferior a R$ 200.000,00).
   Transmissão até o **primeiro dia útil subsequente** à emissão (§ 7º-A),
   com segunda via do DANFE impressa até a transmissão e autorização
   (§ 18). Fora dessa hipótese, NF-e de mercadoria em trânsito não tem
   off-line: é SVC, EPEC (onde couber) ou FS-DA.

Nas modalidades EPEC e FS-DA, motivo da contingência e data/hora do início
fazem parte do arquivo e são impressos no DANFE (§ 11). Considera-se
emitida a NF-e em contingência, sob condição resolutória, na recepção do
EPEC ou na impressão do DANFE em FS-DA (§ 12).

Rejeição na transmissão posterior de EPEC/FS-DA: regerar com mesma
numeração e série, sem alterar variáveis do imposto, dados que mudem
remetente/destinatário nem data de emissão/saída; pedir nova autorização;
imprimir o DANFE no mesmo tipo de papel e entregar ao destinatário se algo
mudou no impresso (§ 8º). Para a rejeição da NF-e de geração prévia do
inciso IV, a cláusula não traz regra expressa equivalente — seguir o MOC e
a orientação do emissor, sem alterar a operação (não confirmado nesta
rodada).

Pendente de retorno: cancelar a NF-e autorizada que não se efetivou e foi
acobertada por NF-e de contingência, e inutilizar a numeração das não
autorizadas (cláusula décima primeira-A). Na geração prévia do inciso IV, o
cancelamento da duplicada pode ser pedido em até **168 horas da
autorização**, desde que outra NF-e em contingência tenha acobertado a
mesma operação (cláusula décima segunda-A).

## NFC-e — modelo 65

Regra do Ajuste SINIEF nº 19/16, cláusula décima primeira. As alternativas
são adotadas **a critério da unidade federada** — o menu do Estado pode ser
menor que o nacional:

1. **Geração prévia com autorização posterior (off-line)**: o caixa gera,
   assina e imprime o DANFE-NFC-e em contingência, com motivo e data/hora
   do início no arquivo, e transmite quando o problema cessa, até o
   **primeiro dia útil subsequente** à emissão. Considera-se emitida na
   impressão do DANFE-NFC-e, sob condição resolutória da autorização. Uma
   via fica à disposição do fisco no estabelecimento até a autorização, e
   é vedada a inutilização de numeração emitida em contingência.
2. **Equipamento ECF ou SAT**, onde ainda existir e a unidade federada
   adotar.
3. **EPEC da NFC-e**, onde a unidade federada adotar, com transmissão
   posterior em 168 horas. **Atenção à mudança anunciada:** resumos da
   publicação de dezembro de 2026 indicam que o Ajuste SINIEF nº 43/2026
   revoga os dispositivos do EPEC da NFC-e com efeitos a partir de
   **05/04/2027** — em dezembro de 2026 ele ainda consta da regra nacional,
   mas a rotina não deve ser montada sobre ele. Essa revogação, o prazo de
   168 horas do EPEC da NFC-e e a adoção por cada Estado não foram
   conferidos no texto consolidado oficial nesta rodada; confirmar na
   unidade federada antes de usar.

Rejeição na transmissão posterior: regerar com mesmo número e série,
sanando a irregularidade sem alterar variáveis do imposto, dados que mudem
a identidade do emitente ou do consumidor nem data/hora de emissão, e
pedir nova autorização. A NFC-e não tem carta de correção (Ajuste SINIEF
nº 19/16, cláusula oitava, § 1º): erro na nota autorizada não se corrige
por CC-e.

Duplicidade: NFC-e transmitida antes da queda, sem resposta, e depois
autorizada, com a mesma operação registrada em NFC-e de contingência —
cancelamento em até **168 horas da autorização**, referenciando a NFC-e de
contingência (Ato nº 12, art. 22; ver o capítulo da NFC-e).

## NFS-e

A NFS-e **não tem modalidade off-line com documento auxiliar de
contingência** no Ato nº 12: sem transmitir a DPS ao emissor (público
nacional ou local), não há NFS-e gerada, e a DPS não substitui a nota
(art. 24).

O que o Ato nº 12 prevê é prazo para transmitir depois, numa hipótese
estreita: **impossibilidade de conexão com o emissor por problema técnico,
reconhecida e divulgada pela RFB e pelo CGIBS** — a DPS vai até o **sétimo
dia contado da data de competência**, respeitado o limite do **quinto dia
do mês seguinte** (art. 27, § 4º). Queda de internet só no estabelecimento,
sem reconhecimento e divulgação pela RFB e pelo CGIBS, não está descrita
nessa regra: não presumir prorrogação automática e conferir a orientação
vigente antes de deixar a DPS para depois.

Rejeição da DPS pelo emissor não é contingência: corrige-se o dado e
transmite-se nova DPS; a obrigação só se cumpre com a NFS-e gerada. Regra
nacional detalhada de rejeição e de guarda de DPS pendente não foi
conferida nesta rodada.

## CT-e — modelo 57

Regra do Ajuste SINIEF nº 09/07, cláusula décima terceira, com mudança
recente relevante. Em dezembro de 2026, as alternativas são:

1. **SVC — Sefaz Virtual de Contingência** (inciso IV): o CT-e é transmitido
   ao ambiente alternativo e sai autorizado, com DACTE em papel comum, sem
   transmissão posterior do emitente à origem. Depende de ativação pela
   unidade federada de origem.
2. **Contingência off-line** (inciso V, acrescentado pelo Ajuste SINIEF
   nº 26/2026, com efeitos a partir de **05/10/2026**): gera-se o CT-e
   indicando o tipo de emissão como contingência off-line, imprime-se o
   DACTE em **papel comum** com a expressão "EMITIDO EM CONTINGÊNCIA
   OFF-LINE" e com código bidimensional de autenticação digital que
   identifique a autoria (cláusula décima primeira, § 9º), e transmite-se
   **imediatamente após cessar o problema, respeitado o prazo máximo
   definido no MOC**. Considera-se emitido na impressão do DACTE, sob
   condição resolutória da autorização (cláusula décima terceira, § 13,
   III). Motivo, data/hora do início e alternativa utilizada fazem parte
   do arquivo (§ 15).

**O que acabou:** o **EPEC do CT-e foi revogado** pelo Ajuste SINIEF
nº 26/2026, com efeitos a partir de 05/10/2026 (inciso I e cláusula décima
terceira-A revogados), e o **FS-DA** já tinha sido revogado pelo Ajuste
SINIEF nº 12/2023, com efeitos a partir de 01/01/2024. Rotina antiga de
"EPEC ou formulário de segurança" para o CT-e não vale mais: é SVC ou
off-line. O MOC mantém o tipo de emissão EPEC apenas para conciliar eventos
já registrados.

Prazo do off-line: o Ajuste remete ao prazo máximo do MOC, sem fixar o
número na cláusula. No MOC, o CT-e off-line transmitido depois de 168 horas
da emissão retorna autorizado fora de prazo, e não rejeitado por data
atrasada — ou seja, 168 horas funciona como referência técnica, não como
autorização para esperar. O prazo máximo exato do MOC não foi confirmado em
fonte oficial nesta rodada; transmitir assim que o serviço voltar e
confirmar o limite no emissor.

Rejeição na transmissão posterior do off-line: regerar com mesma numeração
e série, sem alterar variáveis do imposto, dados que mudem emitente,
tomador, remetente ou destinatário nem data de emissão/saída; pedir nova
autorização; imprimir o DACTE no mesmo tipo de papel se o impresso mudar e
entregar ao tomador (cláusula décima terceira, § 7º). Pendente de retorno
autorizado e acobertado por CT-e de contingência: pedir o cancelamento
(§ 14, I), observada a condição de o transporte não ter começado.

## MDF-e — modelo 58

Regra do Ajuste SINIEF nº 21/10, cláusula décima segunda. A cláusula prevê
uma forma de contingência, sem listar SVC nem EPEC:

- gerar novo arquivo indicando o tipo de emissão como contingência;
- imprimir o **DAMDFE em papel comum** com a expressão "Contingência" no
  corpo — na contingência, o DAMDFE impresso é a regra, não o eletrônico;
- transmitir **imediatamente após cessar o problema, em até 168 horas
  contadas da emissão**; e
- se rejeitado, sanar a irregularidade e regerar com **mesma numeração e
  série, mantendo o mesmo tipo de emissão**, pedindo nova Autorização de
  Uso.

Considera-se emitido o MDF-e em contingência na impressão do DAMDFE, sob
condição resolutória da autorização (§ 1º). A viagem pode começar com o
DAMDFE de contingência, mas o manifesto só se confirma com a autorização
posterior — e o encerramento e os eventos da viagem dependem desse
documento autorizado. Erro de carga ou de frete não se corrige no MDF-e:
corrige-se na NF-e ou no CT-e de origem (ver o capítulo do MDF-e).

## Erros comuns

- Tratar rejeição, certificado vencido ou erro de cadastro como
  contingência, em vez de corrigir a causa.
- Emitir em contingência e esquecer a transmissão posterior, ou deixar para
  o fim do prazo: sem autorização, o documento não se sustenta.
- Reutilizar em contingência número já transmitido no fluxo normal.
- Não conferir os pendentes de retorno e ficar com dois documentos
  autorizados para a mesma operação.
- Na rejeição posterior, "aproveitar" e mudar valor, quantidade, parte ou
  data: a regeração é só para sanar a irregularidade, com o mesmo número.
- Contar com off-line geral da NF-e: fora do DANFE Simplificado – Tipo 2,
  NF-e é SVC, EPEC (exceto Paraíba e Paraná) ou FS-DA.
- Montar rotina de CT-e sobre EPEC ou FS-DA, revogados; e de NFC-e sobre o
  EPEC, cuja revogação foi anunciada com efeitos a partir de 05/04/2027
  (não conferida no texto oficial nesta rodada).
- Presumir que queda de internet da empresa prorroga a DPS da NFS-e: a
  regra do art. 27, § 4º, exige impossibilidade reconhecida e divulgada
  pela RFB e pelo CGIBS.
- Circular com documento auxiliar só eletrônico na contingência: o Ato
  nº 12 exige o auxiliar impresso (art. 205, § 1º, I).

## Ressalvas — o que não foi confirmado

- Prazo máximo exato da contingência off-line do CT-e no MOC (o Ajuste
  SINIEF nº 09/07 remete ao MOC; a referência técnica de 168 horas não foi
  confirmada como prazo legal em fonte oficial nesta rodada).
- Prazo de 168 horas do EPEC da NFC-e, quais unidades federadas o adotam
  em dezembro de 2026 e a revogação anunciada pelo Ajuste SINIEF
  nº 43/2026 com efeitos a partir de 05/04/2027 — nenhum dos três foi
  conferido no texto oficial consolidado nesta rodada.
- Regra expressa de rejeição na transmissão posterior da NF-e de geração
  prévia do inciso IV e regra nacional detalhada de rejeição de DPS da
  NFS-e.
- Leiautes, tipos de emissão, códigos de rejeição e ativação da SVC por
  Estado estão no MOC e nas notas técnicas de cada documento e mudam sem
  alterar o Ajuste: confirmar no emissor e no portal do documento antes de
  montar a rotina. Em divergência, vale o texto oficial do Ajuste SINIEF
  publicado no Diário Oficial.
