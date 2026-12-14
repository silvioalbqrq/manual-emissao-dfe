# MDF-e — Manifesto Eletrônico de Documentos Fiscais, modelo 58

Base: Ato Conjunto RFB/CGIBS nº 12/2026, Capítulo VIII, arts. 77 a 83.
Voltar ao [índice](../README.md).

## O que é

Documento que registra, de forma agregada, a **vinculação da unidade de
carga ou do veículo** utilizado no transporte (art. 77):

- aos **CT-e** emitidos para o serviço de transporte de cargas; ou
- às **NF-e** das operações com os bens transportados, quando o transporte
  é feito pelo próprio fornecedor.

Também assegura a **rastreabilidade da carga** (art. 77, parágrafo único).
O MDF-e não é nota de venda nem de frete: ele amarra carga, veículo e
documentos da viagem.

## Quem emite e quando

Emite-se **imediatamente após o término do carregamento** (art. 78):

- o **transportador emitente do CT-e**; ou
- o **fornecedor de bens, emitente de NF-e**, cujo transporte seja realizado
  em veículos próprios ou em sua posse.

Regras de responsabilidade:

- Se o transportador estiver dispensado do CT-e, emite o MDF-e o
  **adquirente do serviço de transporte emitente de NF-e** (art. 78, § 1º).
- Na **subcontratação**, emite exclusivamente o transportador responsável
  pelo gerenciamento do serviço — quem detém as informações do veículo, da
  carga, da documentação, do condutor e da logística (art. 78, § 2º).
- No transporte por **TAC**, a carga pode estar registrada ao mesmo tempo
  no MDF-e do TAC e no do adquirente (art. 78, § 3º).
- Exceções de momento: transporte aéreo, até três horas após a decolagem;
  cabotagem, após a partida e antes da próxima atracação; ferroviário de
  bens fungíveis para lote de exportação no Porto Organizado de Santos,
  durante o transporte ou na chegada (art. 78, § 4º).

## Um MDF-e por Estado de descarregamento

Emite-se um MDF-e distinto para **cada Estado de descarregamento**,
agregando os documentos das cargas a descarregar naquele Estado. É vedado
mais de um MDF-e por Estado de descarregamento, salvo carga própria em
NF-e junto com carga de terceiros em CT-e, ou MDF-e de adquirentes
distintos para os bens por eles adquiridos (art. 80).

## Quando emitir novo MDF-e (art. 79)

Também se emite MDF-e em: transbordo; redespacho ou subcontratação;
substituição do veículo ou do contêiner; retenção parcial da carga;
inclusão de novos bens; e inclusão de novos documentos fiscais.

Exceção: se no início do transporte ainda não havia documento fiscal
vinculado e depois se inclui documento, registra-se o evento **Inclusão de
Documento Fiscal Eletrônico** — é vedado emitir novo MDF-e nessa hipótese
(art. 79, parágrafo único).

## Dispensa (art. 81)

Não se emite MDF-e:

- no transporte de veículo novo não emplacado que é o próprio meio de
  transporte, inclusive carregando outro veículo novo não emplacado do
  mesmo adquirente; e
- quando o adquirente do serviço de transporte e o transportador não forem
  emitentes de NF-e ou CT-e.

## Como corrigir

O capítulo do MDF-e **não prevê documento substituto nem complementar**. A
correção da viagem se faz por eventos e, quando a operação muda
(transbordo, troca de veículo, novos bens ou documentos), por **novo
MDF-e** nas hipóteses do art. 79. Erro no documento da carga ou do frete se
corrige no documento de origem — NF-e ou CT-e — pelos caminhos próprios
daqueles capítulos.

## Cancelamento e encerramento

- Evento **Cancelamento** pelo emitente: em até **24 horas da autorização
  de uso**, desde que o **serviço de transporte não tenha sido iniciado**
  (art. 82, I, "a").
- **Esse prazo só produz efeitos a partir de 01/01/2028** (art. 208, VII).
  Até 31/12/2027, seguir o prazo atualmente praticado; o Ato nº 12 não fixa
  o prazo do período intermediário.
- Evento **Encerramento** (art. 83): ao término do último descarregamento;
  nas hipóteses do art. 79, I a IV (transbordo, redespacho/subcontratação,
  troca de veículo/contêiner, retenção parcial); na inclusão de novos
  bens (art. 79, V) **destinados ao mesmo Estado** de descarregamento; e
  na inclusão de novos documentos (art. 79, VI) quando houver documento
  vinculado ao MDF-e. O encerramento **impede o cancelamento dos
  documentos fiscais vinculados** ao MDF-e (art. 83, § 1º) — encerrar antes
  da hora trava a correção dos documentos da viagem.
- Se o emitente não encerrar, o transportador declarado no MDF-e pode
  registrar o Encerramento pelo Transportador, respondendo pelos efeitos
  do evento (art. 83, § 2º). Há ainda o Encerramento do Fisco quando o
  contribuinte deixa de encerrar no fim do percurso (art. 82, III, "a").
- Depois da inscrição em dívida ativa dos créditos, não cabe cancelar
  (art. 204).

## Eventos relevantes (art. 82)

Do emitente: Cancelamento; Encerramento; Inclusão de Condutor; Inclusão de
Documento Fiscal Eletrônico; Pagamento da Operação de Transporte e sua
alteração (frete com TAC-agregado ou equiparado).

Do adquirente do serviço: **Confirmação do Serviço de Transporte**.

Da administração pública: Encerramento do Fisco e Registro de Passagem.
Do ambiente autorizador: Registro de Passagem Automático. E os eventos
das instituições financeiras/registradoras (inciso IV): Registro de
Cessão Ônus Gravame de DF-e e seu cancelamento; Pagamento Total de DF-e
e seu cancelamento; Baixa de Ativo Financeiro em Garantia e seu
cancelamento — ônus/gravame e direitos creditórios vinculados ao MDF-e.

## Documento auxiliar — DAMDFE

O **DAMDFE** é a representação auxiliar do MDF-e e acompanha a viagem
para conferência da carga, do veículo e dos documentos vinculados, de
forma eletrônica ou impressa; impresso, obrigatoriamente, na
contingência ou quando solicitado (regra comum do art. 205 do Ato
nº 12). Ele **não substitui o MDF-e eletrônico** nem os CT-e/NF-e
vinculados: erro no manifesto se corrige por evento ou novo MDF-e, não
no papel.

## Erros comuns no fechamento do mês

- Sair com a carga sem MDF-e, ou emitir muito depois do carregamento, fora
  das exceções do art. 78, § 4º.
- Um único MDF-e para descarregamentos em Estados diferentes, em vez de um
  por Estado (art. 80).
- Não emitir novo MDF-e em transbordo, troca de veículo/contêiner ou
  inclusão de novos bens (art. 79) — ou, ao contrário, emitir novo MDF-e
  quando o correto era o evento de inclusão de documento fiscal.
- Esquecer o **encerramento** ao fim do último descarregamento, deixando
  MDF-e aberto e travando operações seguintes.
- Encerrar cedo demais e depois precisar cancelar documento vinculado —
  o encerramento impede esse cancelamento (art. 83, § 1º).
- Na subcontratação, emitir MDF-e por quem não gerencia o transporte
  (art. 78, § 2º).
- Aplicar já em 2027 o prazo de cancelamento de 24 horas como regra
  vigente: ele só produz efeitos em 01/01/2028.
