# NF-e — Nota Fiscal Eletrônica, modelo 55

Base: Ato Conjunto RFB/CGIBS nº 12/2026, Capítulo II, arts. 2º a 16.
Voltar ao [índice](../README.md).

## O que é

Documento que registra operações com **bens materiais móveis** (art. 2º).
Também registra energias com valor econômico e arquivos digitais de livros,
audiolivros, fonogramas, vídeos e videofonogramas (art. 2º, § 1º). Não se
aplica às operações para as quais o Ato prevê outro documento obrigatório
(art. 2º, § 2º). Pode registrar, ainda, operações de consumo final que
também caberiam na NFC-e (art. 2º, § 3º).

## Quem emite e quando

Regra central (art. 3º):

- **Antes da saída real ou simbólica dos bens**, pelo fornecedor; pelo
  titular, nas transferências entre estabelecimentos; pelo remetente, no
  trânsito promovido por sujeito passivo ou pelas pessoas referidas nos
  arts. 115, VI, dos regulamentos da CBS/IBS (ressalvada a DC-e do
  Capítulo XIII do Ato); e pelo adquirente de óleo
  lubrificante usado ou contaminado, como rerrefinador ou coletor autorizado.
- **Energia elétrica não sujeita à NF3e:** pelo fornecedor, na primeira
  entre a exigibilidade da parcela da contraprestação e o pagamento da
  obrigação (art. 3º, II).
- **Na entrada real ou simbólica**, pelo adquirente contribuinte, quando o
  bem chega desacompanhado de documento fiscal (inclusive por falta da
  nota de quem devia emitir na saída), em certas compras de
  produtor rural (abaixo) e no excedente de energia elétrica.
- **Na importação**, na entrega ou na liberação dos bens, o que ocorrer
  primeiro, pelo importador ou pelo adquirente de mercadoria entrepostada.
  Em regra, uma NF-e para cada Duimp, referenciando a Duimp (art. 3º, § 1º,
  I e II). Exceções (§ 1º, III a V): mesma Duimp com entregas no mesmo
  local — NF-e na liberação e uma a cada entrega, referenciando a da
  liberação; mesma Duimp para mais de um local — uma NF-e por local (e,
  se a liberação anteceder as entregas, também NF-e na liberação).
- **Dispensa na importação por pessoa física** (art. 3º, § 2º): fica
  dispensada a NF-e de importação do importador (Duimp) ou do adquirente
  (DIR) quando a pessoa física for contribuinte só pela hipótese de
  importação, ou contribuinte em bens sem relação com sua atividade
  econômica, não for pessoa do art. 25, IV, VI e VII, dos regulamentos, e
  a Duimp/DIR trouxer identificação do adquirente, descrição do bem,
  local da importação, base de cálculo e valor de CBS/IBS.
- **Compra de produtor rural com nota do adquirente** (art. 3º, § 3º):
  o adquirente emite na entrada quando o produtor rural **contribuinte**
  estiver no mesmo Estado e a quantidade/valor/descrição dependerem de
  pesagem, medição, classificação ou avaliação dele após a saída; ou
  quando o produtor rural **não contribuinte** estiver no mesmo Estado,
  em qualquer hipótese. A nota registra a entrada com quantidade/valor
  apurados pelo adquirente, referencia a NF-e do produtor rural e sai
  **sem destaque** de CBS/IBS, com classificação que a exclui da apuração.
- **Arquivos digitais:** no momento da instituição, transferência, cessão,
  concessão, licenciamento ou disponibilização.
- **Transporte de bens próprios:** a NF-e registra o trânsito quando o
  fornecedor ou o destinatário, como titular, transporta por sua conta e
  risco, em veículo próprio ou sob sua posse, sem cobrar como serviço de
  transporte autônomo — inclusive na venda fora do estabelecimento (art. 11).

Casos com regra própria no capítulo: NF-e com valor aproximado do produtor
rural (art. 4º) e regras transitórias do produtor rural (arts. 13 a 16).

## Como corrigir — não existe NF-e substituta

O capítulo da NF-e **não prevê documento substituto**. A correção depois da
emissão usa uma nota nova que **referencia a NF-e original**, conforme o
tipo de erro:

| Situação | Documento | Quem emite | Artigo |
|---|---|---|---|
| Valor da operação a menor (erro ou ajuste de quantidade/preço) ou tributo a menor (erro de cálculo ou de classificação) | NF-e complementar | Fornecedor | 5º |
| Tributo destacado a maior, quantidade maior que a que saiu, ou valor dependente de aferição/classificação pelo adquirente | NF-e de crédito, uma para cada nota corrigida | Fornecedor | 10 |
| Cancelamento da operação fora do prazo do evento de cancelamento | NF-e de crédito no valor cancelado | Fornecedor | 8º |
| Devolução, quando o adquirente emite NF-e | NF-e de débito | Adquirente | 6º, II, e 9º, § 1º |
| Devolução, quando o adquirente não emite NF-e | NF-e de crédito no valor devolvido | Fornecedor | 9º |
| Perda de bem do estoque (perecimento, deterioração, roubo, furto, extravio) ou roubo/furto de bem do imobilizado que gerou crédito | NF-e de débito, emitente e destinatário sendo a própria empresa | Quem adquiriu o bem | 6º, I |
| Crédito presumido de IBS sobre o saldo devedor na Zona Franca de Manaus | NF-e de crédito | Fornecedor | 7º, III |

Detalhes que pegam:

- **Aceite de débito:** quando a NF-e de crédito reduz IBS/CBS de uma
  operação que gerou crédito para o adquirente, o fornecedor só efetiva a
  apropriação depois que o adquirente registra o evento **Aceite de Débito
  na Apuração por Emissão de Nota de Crédito** (art. 10, § 2º; evento no
  art. 12, II, "k").
- **Confirmação bloqueia o cancelamento por crédito:** é vedada a NF-e de
  crédito de cancelamento se o destinatário já registrou **Confirmação da
  Operação** (art. 8º, § 2º).
- **Cancelamento parcial com retorno documentado:** se o adquirente é
  contribuinte do ICMS e emite documento de retorno dos bens, o fornecedor
  não emite NF-e de crédito; registra o evento de aceite de débito
  (art. 8º, § 1º).
- A NF-e de crédito de cancelamento ou devolução deve informar o
  destinatário, a NF-e original e, no parcial, quantidade e valor exatos
  (arts. 8º, § 3º, e 9º, § 2º).
- **Aceite também na NF-e de não contribuinte:** o procedimento do art.
  10, § 2º, aplica-se à NF-e emitida por não contribuinte em operação que
  gere crédito ao adquirente (art. 10, § 3º).
- **NF-e de débito por perda (art. 6º, §§ 1º a 3º):** uma nota por NF-e
  de aquisição corrigida; no roubo/furto de imobilizado, o débito é
  proporcional à vida útil restante e à taxa de depreciação dos Anexos I
  dos regulamentos. Os valores de CBS/IBS da aquisição vão discriminados
  e cada item referencia o documento da aquisição (inclusive NFS-e de
  serviços incorporados ao custo, indicada nas informações
  complementares); sem identificação direta, observar o art. 48, § 2º,
  dos regulamentos.

## Produtor rural: valor aproximado e regras transitórias

**Valor aproximado (art. 4º):** se na saída o produtor rural não conhece
quantidade, valor ou descrição (operação dependente de aferição da
quantidade ou classificação pelo adquirente), a NF-e pode sair com
valores aproximados — obrigatórias depois a NF-e complementar (art. 5º)
e a de crédito de redução (art. 7º, IV).

**Transitórias** — dependem da regra estadual vigente em **31/10/2026**,
só para operações no território do respectivo Estado:

- **Dispensa até 31/12/2028** (art. 13): se o Estado dispensava o produtor
  rural **não contribuinte** de emitir na saída e exigia a nota do
  adquirente na entrada, segue dispensada a do produtor não contribuinte
  — e o evento Solicitação de Apropriação de Crédito Presumido
  (art. 12, II, "g") é registrado na NF-e do adquirente.
- **Dispensa até 31/12/2028** (art. 14): se o Estado não exigia a nota do
  adquirente na entrada e exigia a do produtor rural na saída, segue
  dispensada a do adquirente.
- **Emissão consolidada até 31/12/2027** (arts. 15 e 16): onde o Estado
  autorizava consolidar (na saída, pelo produtor rural; ou na entrada,
  pelo adquirente), vale até 31/12/2027, com no mínimo uma NF-e por
  mês-calendário, emitida até o **quinto dia do mês subsequente**
  indicando o último dia do período em "data da emissão" e "data da
  entrada". É vedado consolidar fornecimentos/aquisições de Municípios
  de origem ou destino diferentes — e, na nota de entrada, também de
  fornecedores diferentes.

## Carta de correção eletrônica (CC-e)

A CC-e **não é criação do Ato nº 12**: o texto integral do ato não menciona
"carta de correção" nem "CC-e". É regra vigente do **Ajuste SINIEF nº 07/05,
cláusula décima quarta-A** (e do leiaute do MOC), que continua valendo ao
lado das correções do Ato nº 12.

Depois da Autorização de Uso, o emitente pode sanar erro em campo específico
da NF-e por evento de CC-e transmitido à administração tributária da sua
unidade federada, assinado digitalmente e no leiaute do MOC (cláusula décima
quarta-A, § 1º). A CC-e não altera o XML original, não gera número novo e
não é documento substituto — a NF-e continua sem substituta. Carta de
correção em papel é vedada (§ 7º), e o protocolo de recepção **não valida o
conteúdo** da correção (§ 6º): registrar uma CC-e fora dos limites abaixo
não regulariza o erro.

**O que a CC-e não corrige** (cláusula décima quarta-A, incisos I a V):

1. variáveis que determinam o valor do imposto — base de cálculo, alíquota,
   diferença de preço, **quantidade**, valor da operação ou da prestação;
2. dado cadastral que implique **mudança do remetente ou do destinatário**;
3. **data de emissão ou de saída**;
4. campos da NF-e de exportação informados na Declaração Única de Exportação
   (DU-E); e
5. inclusão ou alteração de **parcelas de vendas a prazo**.

Fora dessas vedações, a CC-e serve para o erro de campo que não mexe em
valor, tributo, quantidade, partes nem data — por exemplo, dado de
transporte ou informação complementar digitada errada, sem trocar o
destinatário. Havendo mais de uma CC-e para a mesma NF-e, a última deve
**consolidar todas as informações já retificadas** (§ 4º).

Prazo e quantidade: a cláusula décima quarta-A **não fixa prazo** para a
CC-e. O limite de cartas por documento é regra de leiaute do MOC
(sequencial do evento); não foi conferido no MOC oficial nesta rodada —
confirmar no emissor antes de contar com um número máximo. Não aplicar por
conta própria o antigo prazo de 720 horas que ainda circula em materiais
desatualizados.

Relação com o Ato nº 12: erro de valor, tributo ou quantidade não é caso de
CC-e, e sim dos documentos da seção "Como corrigir" — NF-e complementar
(art. 5º), NF-e de crédito (arts. 8º a 10) ou NF-e de débito (art. 6º),
conforme o caso. A CC-e também não registra ajuste de IBS/CBS na apuração.
Efeito sobre o cancelamento: diferente do CT-e, o Ajuste SINIEF nº 07/05
não traz vedação expressa de cancelar NF-e que tenha CC-e; o cancelamento
segue as condições próprias da seção seguinte. Para a NFC-e (modelo 65) a
carta de correção é vedada, e a NFS-e nacional não tem CC-e — nela, a
correção é por substituição (art. 29 do Ato nº 12).

## Cancelamento

- Evento **Cancelamento** pelo emitente: em até **24 horas da autorização
  de uso**, desde que a operação não tenha ocorrido e não haja vinculação a
  duplicata escritural (art. 12, I, "a").
- **Esse prazo só produz efeitos a partir de 01/01/2028** (art. 208, I).
  Até 31/12/2027, seguir o prazo atualmente praticado e a orientação da
  administração tributária; o Ato nº 12 não fixa o prazo do período
  intermediário.
- Passado o prazo do evento, o cancelamento da operação se registra com
  NF-e de crédito (art. 8º), respeitada a vedação do § 2º acima.
- Depois da inscrição em dívida ativa dos créditos da nota, não cabe
  cancelar, substituir nem complementar (art. 204).

## Eventos relevantes (art. 12)

Do **emitente**, entre outros (art. 12, I): Cancelamento; Comprovante de
Entrega e seu cancelamento; Insucesso na Entrega da NF-e e seu
cancelamento; Conciliação Financeira e seu cancelamento; **Informação de
Efetivo Pagamento Integral para Liberar Crédito Presumido do
Destinatário** ("h"); Perecimento, Perda, Roubo ou Furto durante o
transporte contratado pelo fornecedor ("i"); Fornecimento Não Realizado
com Pagamento Antecipado ("j"); **Importação em ALC/ZFM Não Convertida
em Isenção** ("k"); **Não Internamento em Área Incentivada** ("l", IBS
que seria devido sem a redução a zero, em 120 dias da emissão);
Vinculação da Transação de Pagamento e seu cancelamento ("m"/"n");
Atualização da Data de Previsão de Entrega ("o").

Do **destinatário** (manifestação):

- **Ciência da Emissão** — opcional, em até **10 dias** da autorização, sem
  confirmar nem rejeitar (art. 12, II, "a").
- **Confirmação da Operação** — em até **90 dias** da autorização
  (art. 12, II, "b").
- **Operação Não Realizada** — em até **90 dias** (art. 12, II, "c").
- **Desconhecimento da Operação** — em até **90 dias**, quando a
  identificação do destinatário foi usada sem solicitação, autorização ou
  conhecimento (art. 12, II, "d").
- **Aceite de Débito na Apuração por Emissão de Nota de Crédito**
  (art. 12, II, "k") — ver "Como corrigir".
- Solicitações de apropriação de crédito: bens/serviços que dependem da
  atividade do destinatário ("e"), combustível ("f") e crédito presumido
  ("g" — ressalvado o registro na nota de entrada do art. 13,
  parágrafo único); Manifestação sobre pedido de transferência de
  crédito de IBS e de CBS em sucessão ("h"/"i"); **Imobilização de Item**
  ("j").
- Transporte contratado pelo adquirente: **Perecimento, Perda, Roubo ou
  Furto** ("l").
- Área incentivada: Declaração de IBS Devido na Entrada ("m");
  Solicitação de Apropriação de Crédito Presumido do IBS de Área
  Incentivada ("n"); Estorno desse presumido na revenda/transferência
  para fora da área ("o"); e Solicitação de Apropriação de Crédito
  Presumido do IBS pela indústria da ZFM sobre bem intermediário ("p").

Há ainda o evento do transportador (**Ator Interessado na NF-e**,
inciso III), o **Cancelamento de Evento** pelo respectivo autor
(inciso IV) e os da administração pública (inciso V: Vistoria, Não
Internamento, Internamento e Desinternamento Suframa — prazos de 120
dias, 5 anos para desinternar —, Apresentação (60 dias) e Conclusão do
Desembaraço Fiscal em Área Incentivada, Documento Fiscal Inidôneo e seu
cancelamento, Manifestação do Fisco, alertas de simulação/mercadoria sem
origem e seus cancelamentos, Aviso de Irregularidade, Visto Eletrônico
do Fisco e Registro de Passagem). Por fim, o inciso VI traz as
**marcações automáticas** propagadas de CT-e/MDF-e (autorizado/cancelado,
comprovante/insucesso do CT-e, registro de passagem, averbação de
exportação, NF-e referenciada em outra NF-e) e o inciso VII, os eventos
das instituições financeiras/registradoras sobre a FAT-e na PLAC
(Consulta FAT-e, Recebível em Avaliação, cessão/transferência de parcela
e envio para cobrança judicial).

## Documento auxiliar — DANFE

O **DANFE** é a representação auxiliar e simplificada da NF-e: acompanha
o trânsito da mercadoria, traz a chave de acesso de 44 dígitos para
consulta e é disponibilizado ao destinatário de forma eletrônica ou
impressa; impresso, obrigatoriamente, na contingência ou quando o
adquirente solicitar (regra comum do art. 205 do Ato nº 12). Em regra,
só transita após a autorização de uso, salvo hipóteses de contingência.
O DANFE **não é a NF-e nem a substitui**: o documento fiscal é o XML
autorizado, e imprimir DANFE não regulariza operação sem NF-e.

## Erros comuns no fechamento do mês

- Tentar "substituir" NF-e: o caminho é complementar, crédito ou débito,
  sempre referenciando a original.
- Emitir NF-e de crédito de cancelamento depois que o cliente confirmou a
  operação — vedado (art. 8º, § 2º).
- Contar com a redução de IBS/CBS da NF-e de crédito antes do aceite de
  débito do adquirente (art. 10, § 2º).
- Deixar a manifestação do destinatário passar dos 90 dias, ou confirmar
  operação que não ocorreu como descrito.
- Esquecer a NF-e de débito de perda de estoque/imobilizado que gerou
  crédito, no período de apuração da perda (art. 6º, I).
- Aplicar já em 2027 o prazo de cancelamento de 24 horas como se fosse a
  regra vigente: ele só produz efeitos em 01/01/2028.
- Emitir a nota depois da saída dos bens, em vez de antes (art. 3º, I).
