# CT-e — Conhecimento de Transporte Eletrônico, modelo 57

Base: Ato Conjunto RFB/CGIBS nº 12/2026, Capítulo V, arts. 41 a 61.
Voltar ao [índice](../README.md).

## O que é

Documento que registra o **serviço de transporte de carga** rodoviário,
ferroviário, aquaviário, aéreo ou dutoviário, intermunicipal, interestadual
ou internacional (art. 41).

Papéis definidos no art. 42: transportador (quem se obriga a transportar
mediante contraprestação), remetente (quem promove a saída inicial da
carga), destinatário (a quem a carga se destina), adquirente (quem paga
pelo serviço, inclusive por conta e ordem de terceiro), expedidor e
recebedor, além das figuras da subcontratação e do redespacho. **Veículo
próprio** (inciso X): o de propriedade do possuidor (CRLV ou equivalente)
ou sob posse contínua com poderes inerentes à propriedade. As definições
do art. 42 **não se aplicam** à Seção V (dutoviário).

## Quem emite e quando

- O **transportador** emite o CT-e **antes do início do transporte**
  (art. 43), ressalvado o transporte dutoviário de gás natural (arts. 59 e
  60: um CT-e para a capacidade de entrada e outro para a de saída, até o
  quinto dia do mês seguinte ao transporte).
- A emissão é obrigatória também na **subcontratação e no redespacho**,
  ainda que intermediários; no **transporte multimodal** e no serviço a ele
  vinculado; quando há **múltiplos adquirentes, remetentes ou
  destinatários**; e no transporte realizado por **TAC ou MEI** (art. 44).
- Remetente e destinatário do CT-e devem ser os mesmos do documento fiscal
  da mercadoria transportada (art. 45), exceto: CT-e Simplificado
  (art. 47, parágrafo único — informa Municípios de início/término de
  cada fornecimento e dispensa remetente/destinatário); CT-e do trecho
  no multimodal (art. 48, § 2º); redespacho intermediário com expedidor/
  recebedor transportadores de carga não própria (art. 53); e transporte
  dutoviário de gás natural (Seção V).
- **Subcontratação:** quem subcontrata emite o CT-e do trajeto integral; o
  subcontratado emite o seu, referenciando o do subcontratante (arts. 49 e
  50). **Redespacho:** quem contrata emite para todo o trajeto antes do
  início; o redespachado emite o da sua parte, referenciando o anterior
  (arts. 51 a 53).
- **CT-e Simplificado:** um único CT-e agregando fornecimentos de vários
  remetentes ou destinatários para um único adquirente, se a carga tiver
  bens de ao menos dois remetentes ou dois destinatários, registrados em
  NF-e, com início em um mesmo Estado, término em um mesmo Estado e mesmo
  código de classificação tributária (arts. 46 e 47).
- **CT-e Multimodal:** o Operador de Transporte Multimodal emite pelo valor
  total, sem dispensar o CT-e de quem executa cada trecho (art. 48). No
  CT-e do trecho (§ 2º), referencia-se o Multimodal no lugar dos dados
  dos documentos da carga, dispensando remetente/destinatário.
- **Dutoviário de gás natural** (arts. 59 e 60): um CT-e para o adquirente
  da capacidade de entrada (local da operação = Município do
  estabelecimento principal do transportador) e outro para o da saída
  (local = Município do estabelecimento principal do adquirente da
  saída) — ainda que seja a mesma pessoa ou contrato ponto a ponto.
  Emissão até o 5º dia do mês subsequente ao transporte, referenciando
  início e fim.

## Como corrigir

### CT-e substituto (arts. 54 a 57)

Quando o erro é percebido e **não é mais possível cancelar**, emite-se
CT-e substituto para:

1. **redução do valor** da operação;
2. **alteração do adquirente**; ou
3. modificação de outras informações **sem efeito na tributação**.

Procedimento nas hipóteses 1 e 2 (art. 55):

1. o adquirente — mesmo não contribuinte — registra o evento **Prestação
   de Serviço em Desacordo com o Informado no CT-e** em até **45 dias** da
   autorização de uso do CT-e com erro; e
2. depois desse registro, o transportador emite o CT-e substituto,
   referenciando o original, em até **60 dias** da mesma autorização.

Na troca de adquirente, o desacordo é registrado pelo adquirente indicado
no CT-e original, e o novo adquirente precisa ter sido referenciado no
original como remetente, destinatário, expedidor ou recebedor, com
estabelecimento no mesmo Estado do adquirente original (art. 56).

Limites: cada CT-e só pode ser substituído **uma única vez**, e o
substituto **não pode ser cancelado** (art. 57). É vedado substituir para
alterar emitente, remetente, destinatário, datas, modal e dados de
identificação do CT-e (art. 54, § 2º). Para o CT-e Simplificado, o
substituto também serve para acréscimo de valor e ajuste a maior de
tributos (art. 54, § 1º).

### CT-e complementar (art. 58)

Para **acréscimo de valor** (erro ou ajuste de quantidade transportada ou
do preço do frete) e **ajuste a maior de tributos** (erro de cálculo ou de
classificação). Referencia um único CT-e. É vedado para o CT-e
Simplificado.

## Carta de correção eletrônica (CC-e)

A CC-e **não é criação do Ato nº 12**: o texto integral do ato não menciona
"carta de correção" nem "CC-e". É regra vigente do **Ajuste SINIEF nº 09/07,
cláusula décima sexta**, observados os limites do art. 58-B do Convênio
SINIEF nº 06/89, e do leiaute do MOC.

Depois da Autorização de Uso, o emitente pode sanar erro em campo específico
do CT-e por evento de CC-e transmitido à administração tributária da sua
unidade federada, assinado digitalmente e no leiaute do MOC (cláusula
décima sexta, § 1º). A CC-e não altera o XML original e não substitui o
CT-e. Carta de correção em papel é vedada (§ 8º), o protocolo de recepção
**não valida o conteúdo** da correção (§ 6º) e o arquivo da CC-e deve ser
disponibilizado ao tomador do serviço (§ 7º).

**O que a CC-e não corrige** (Convênio SINIEF nº 06/89, art. 58-B):

1. variáveis que determinam o valor do imposto — base de cálculo, alíquota,
   diferença de preço, **quantidade**, valor da prestação;
2. dado cadastral que implique **mudança do emitente, do tomador, do
   remetente ou do destinatário**; e
3. **data de emissão ou de saída**.

Fora dessas vedações, a CC-e serve para o erro de campo que não mexe em
valor do frete, tributo, partes nem data. Havendo mais de uma CC-e para o
mesmo CT-e, a última deve **consolidar todas as informações já retificadas**
(cláusula décima sexta, § 4º).

Prazo e quantidade: o Ajuste SINIEF nº 09/07 **não fixa prazo** para a CC-e
— a antiga regra de validação de 30 dias foi retirada por nota técnica do
Portal do CT-e. O limite de cartas por documento é regra de leiaute do MOC
(sequencial do evento); não foi conferido no MOC oficial nesta rodada —
confirmar no emissor antes de contar com um número máximo.

**Efeito sobre o cancelamento:** emitida CC-e para um CT-e, ele **não pode
mais ser cancelado** (Ajuste SINIEF nº 09/07, cláusula décima quarta, § 7º),
mesmo que o transporte ainda não tenha começado. Antes de registrar a CC-e,
conferir se o caso não era de cancelamento e nova emissão.

Relação com o Ato nº 12: redução de valor e troca de adquirente são caso de
CT-e substituto (arts. 54 a 57, com o evento de desacordo em até 45 dias e
o substituto em até 60 dias), e acréscimo de valor ou ajuste a maior de
tributos é caso de CT-e complementar (art. 58) — nenhum dos dois se resolve
por CC-e, e a CC-e não serve para contornar a janela de 45/60 dias. O
substituto do Ato nº 12 também alcança modificação de informação sem efeito
na tributação (art. 54); quando o erro couber nas vedações acima, nenhum
dos dois caminhos resolve sem conferir a regra do caso concreto. Para a
NFC-e (modelo 65) a carta de correção é vedada, e a NFS-e nacional não tem
CC-e — nela, a correção é por substituição (art. 29 do Ato nº 12).

## Cancelamento

- Evento **Cancelamento** pelo emitente: em até **168 horas da autorização
  de uso**, desde que o **serviço de transporte não tenha sido iniciado**
  (art. 61, I, "a").
- **Esse prazo só produz efeitos a partir de 01/01/2028** (art. 208, IV).
  Até 31/12/2027, seguir o prazo atualmente praticado; o Ato nº 12 não fixa
  o prazo do período intermediário.
- Iniciado o transporte ou passado o prazo, a correção segue por CT-e
  substituto ou complementar, conforme o erro.
- Depois da inscrição em dívida ativa dos créditos, não cabe cancelar,
  substituir nem complementar (art. 204).

## Eventos relevantes (art. 61)

Do emitente: Cancelamento; Registro do Multimodal; Comprovante de Entrega
do CT-e e seu cancelamento; Insucesso na Entrega do CT-e e seu
cancelamento; Vinculação da Transação de Pagamento e seu cancelamento.

Do adquirente: **Prestação de Serviço em Desacordo com o Informado no
CT-e** e o seu cancelamento — é o evento que destrava o CT-e
substituto para redução de valor e troca de adquirente (art. 55); e
**Solicitação de Apropriação de Crédito Presumido** (inciso II, "c"),
na aquisição de serviço de TAC não contribuinte ou MEI.

Da administração pública: Manifestação do Fisco e Registro de Passagem
(via MDF-e). E as **marcações automáticas** do autorizador (inciso IV):
Autorizado CT-e de Substituição; Autorizado/Cancelado CT-e Complementar;
MDF-e Autorizado/Cancelado no CT-e; Registro de Passagem e seu
cancelamento; Registro de Passagem Automático; e Autorizado CT-e com
Serviço Vinculado ao Multimodal.

## Documento auxiliar — DACTE

O **DACTE** é a representação auxiliar do CT-e: acompanha a prestação
para conferência do transporte e traz a chave de acesso para consulta,
de forma eletrônica ou impressa; impresso, obrigatoriamente, na
contingência ou quando solicitado (regra comum do art. 205 do Ato
nº 12; na contingência off-line, em papel comum com a expressão e o
código bidimensional próprios — ver [contingência](contingencia.md)).
O DACTE **não substitui o CT-e eletrônico** autorizado.

## Erros comuns no fechamento do mês

- Emitir o CT-e depois do início do transporte (art. 43).
- Remetente/destinatário do CT-e diferentes dos da NF-e da carga, fora das
  exceções (art. 45).
- Perder a janela do desacordo: sem o evento do adquirente em até 45 dias,
  não sai o substituto de redução de valor ou troca de adquirente; e o
  substituto tem limite de 60 dias da autorização original (art. 55).
- Tentar substituir o mesmo CT-e duas vezes, ou cancelar o substituto —
  vedado (art. 57).
- Usar CT-e complementar para reduzir valor: redução é por substituto;
  complementar é só para acréscimo e ajuste a maior (art. 58).
- Emitir CT-e complementar de CT-e Simplificado — vedado (art. 58, § 2º).
- Na subcontratação/redespacho, um dos transportadores deixar de emitir o
  seu CT-e referenciando o anterior (arts. 49 a 53).
- Aplicar já em 2027 o prazo de cancelamento de 168 horas como regra
  vigente: ele só produz efeitos em 01/01/2028.
