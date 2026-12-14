# NFS-e — Nota Fiscal de Serviços Eletrônica

Base: Ato Conjunto RFB/CGIBS nº 12/2026, Capítulo IV, arts. 23 a 40.
Voltar ao [índice](../README.md).

## O que é

Documento que registra operações com **bens imateriais, inclusive direitos,
e com serviços**, salvo as operações para as quais o Ato prevê outro
documento obrigatório (art. 23). Registra também (art. 23, parágrafo único):

- os fornecimentos da Lista de Serviços da LC nº 116/2003, incluídos os
  bens materiais respectivos — ressalvadas as exceções sujeitas ao ICMS
  indicadas na lista, que vão de NF-e;
- locação, arrendamento e cessão onerosa de bens **móveis**;
- locação, cessão onerosa, arrendamento de bem **imóvel** e operações
  equiparadas; e
- taxa condominial e demais valores cobrados pelo condomínio.

A **DPS — Declaração de Prestação de Serviços** é o conjunto de informações
transmitido ao emissor para gerar a NFS-e. É etapa prévia e parte
integrante da NFS-e: não tem existência independente e não a substitui. A
obrigação acessória é a emissão da NFS-e (art. 24).

## Quem emite e quando

- Regra: o **fornecedor** transmite a DPS para emissão da NFS-e (art. 25).
- Na importação de bens imateriais e serviços, transmite o intermediário,
  se houver; sem intermediário, o adquirente residente no País ou, se o
  adquirente estiver no exterior, o destinatário residente no País. A
  pessoa física adquirente fora da sua atividade econômica fica dispensada
  (art. 25, §§ 1º e 2º).
- Há hipóteses específicas em que operações de regimes específicos também
  vão de NFS-e (art. 26):
  - pelo fornecedor que, entre as operações dos regimes de serviços
    financeiros, planos de saúde e concursos de prognósticos, só realize:
    assessoria de investimento e/ou consultoria de valores mobiliários
    (art. 269, III, dos regulamentos); intermediação de consórcios,
    seguros, resseguros, previdência complementar ou capitalização
    (art. 269, XV); ou intermediação de planos de assistência à saúde
    (art. 340). As administradoras de benefícios ficam fora dessa
    hipótese: registram na DeRE (§ 2º);
  - pelo correspondente registrado no BCB, nas receitas próprias de
    atendimento a clientes/usuários por conta da instituição contratante
    (arts. 270, § 1º, X, e § 2º, V);
  - nas operações do art. 163 realizadas por optante pelo Simples
    Nacional (exceto quando a DeRE é obrigatória, art. 163, § 2º), MEI,
    pessoa física (salvo nos serviços do art. 163, I, nas condições do
    art. 270, § 2º, VI — aí DeRE com inscrição no CNPJ) ou importador.
    Quem, além dessas, fizer outras operações dos regimes do art. 163
    registra **todas** na DeRE (§ 1º).

A **data de competência** (campo próprio da NFS-e) depende da operação
(art. 27):

| Operação | Data de competência |
|---|---|
| Locação/cessão/arrendamento de imóvel; administração e intermediação imobiliária | Cada pagamento |
| Locação de bem móvel | Entrega ou disponibilização do bem |
| Execução continuada ou fracionada | A primeira entre: exigibilidade da parcela ou pagamento |
| Transporte intramunicipal | Início do transporte |
| Bem imaterial/direito | Instituição, transferência, cessão, concessão, licenciamento ou disponibilização |
| Demais casos | Término do fornecimento |

- **Taxa condominial:** segue a regra de cada pagamento (inciso I),
  ressalvada a consolidação do art. 34, parágrafo único (art. 27, § 2º).
- **Fornecimento não oneroso** nas operações do inciso I: DPS até o
  **quinto dia do mês subsequente**, com competência no último dia do
  mês do fornecimento (art. 27, § 3º).

Em impossibilidade técnica de conexão com o emissor, reconhecida e
divulgada pela RFB e pelo CGIBS, a DPS pode ser transmitida até o sétimo
dia da data de competência, respeitado o limite do quinto dia do mês
seguinte (art. 27, § 4º).

## Para onde vai a DPS (art. 28)

- **Emissor público nacional** ou **emissor local**, conforme a opção do
  Município aderente ao Convênio da NFS-e Nacional. Quem opta pelo emissor
  local deve compartilhar documentos e eventos com o ambiente de dados
  nacional, no leiaute padronizado.
- **Sempre emissor público nacional**, independentemente da opção do
  Município, quando: operação não tributada pelo ISSQN; emitente MEI;
  emitente microempresa ou empresa de pequeno porte optante pelo **Simples
  Nacional**; e NFS-e de ajuste de débito ou crédito na apuração de
  IBS/CBS (art. 28, § 2º).

Para o caso da oficina no Simples Nacional que já emite pelo Emissor
Nacional web: o Ato nº 12 confirma esse caminho — DPS ao emissor público
nacional, sem migração de sistema por causa deste ato.

## Como corrigir — substituição com nova DPS

A correção ou o ajuste de informações da NFS-e é feito **por substituição**:
transmite-se **nova DPS**, gera-se **nova NFS-e** e o sistema registra o
evento automático **Cancelamento de NFS-e por Substituição**, vinculando o
documento substituído ao substituto (arts. 29 e 39, XI).

Não há "editar" a NFS-e emitida nem emitir nota complementar de serviço:
errou, substitui.

Regras vizinhas que afetam o valor: repasses a terceiros e reembolsos
entram como **ajustes da base de cálculo na DPS**, com documentação
comprobatória indicada, e a NFS-e sai pelo valor total (arts. 36 a 38):

- **Repasse — corretor de imóvel a outro corretor** (art. 36, § 1º, I):
  o ajuste só vale com a NFS-e do corretor beneficiário (a comprovação)
  e coincidência exata de valor entre ela e o ajuste da DPS (§ 2º).
- **Repasse — agência de turismo** (§ 1º, II): comprovação é o documento
  do fornecedor intermediado ou, no serviço prestado no exterior por
  quem não emite documento, a própria DPS da agência (§ 3º).
- **Reembolso** (art. 37): valores por conta e ordem ou em nome de
  terceiro — inclusive agência de propaganda/publicidade em produção
  externa e mídia — só com documento fiscal emitido em nome do terceiro.
- A comprovação indicada na DPS deve permitir identificar o documento,
  vinculá-lo à operação, apurar total e valor do ajuste e identificar
  fornecedor e terceiro (art. 38).

## Cancelamento

- Evento **Cancelamento de NFS-e** pelo emitente: até o **quinto dia do mês
  seguinte ao da emissão**, tornando a nota sem efeitos, **desde que o
  fornecimento não tenha ocorrido** (art. 39, I).
- **Esse prazo só produz efeitos a partir de 01/01/2028** (art. 208, III).
  Até 31/12/2027, seguir a regra atualmente praticada; o Ato nº 12 não fixa
  o prazo do período intermediário.
- Se o fornecimento ocorreu e há erro de informação, o caminho não é o
  cancelamento puro, e sim a **substituição** (art. 29).
- Depois da inscrição em dívida ativa dos créditos, não cabe cancelar nem
  substituir (art. 204).

## Eventos relevantes (art. 39)

- Cancelamento de NFS-e (inciso I) e Cancelamento por Substituição
  (inciso XI, automático).
- **Manifestações de confirmação e rejeição** do fornecedor, do adquirente
  e do intermediário (incisos II a VII), a anulação da rejeição (inciso
  VIII) e a **confirmação tácita** automática na ausência de manifestação
  (inciso XII).
- Bloqueio e desbloqueio de NFS-e por ofício para outros eventos
  (incisos IX e X).

## Particularidades

- **Condomínio edilício:** arts. 33 a 35 conforme o enquadramento nos
  arts. 25, § 4º, I ou II, dos regulamentos — sempre DPS nas operações
  com terceiros de emissão obrigatória; na taxa condominial, o do
  inciso I (art. 33) emite; o do inciso II (art. 34) emite **sem destaque**
  de CBS/IBS, podendo consolidar por período de apuração até o 5º dia do
  mês seguinte (competência no último dia do mês). Condomínio **não
  contribuinte** é dispensado (art. 35). Dispensa transitória até
  31/12/2028 para o art. 34, II (art. 40).
- **Transporte público coletivo urbano:** DPS consolidada ao final do ciclo
  diário de viagens (art. 32).
- **Locação de imóvel em copropriedade:** cada coproprietário transmite a
  DPS da sua parcela, proporcional ao percentual, indicando o total
  (art. 30). Uma única DPS para várias unidades só com mesmo fornecedor,
  mesma data de pagamento, mesmo adquirente, imóveis no mesmo Município
  e mesmo percentual de copropriedade — individualizando cada unidade
  (art. 31).
- **Ajustes na apuração** (arts. 198 a 202, sempre pelo emissor nacional —
  art. 28, § 2º, IV): **débito** na anulação de crédito por operação
  imune/isenta que veda a manutenção (documento até o último dia útil do
  mês seguinte ao período, emitente = destinatário, art. 199), na
  transferência em sucessão (sucedida emite indicando a sucessora,
  art. 200) e do cooperado à cooperativa (cooperado emite, art. 201);
  **crédito** na sucessão quando a sucedida está baixada/inapta
  (sucessora emite, sucedida como destinatária, art. 202).

## Documento auxiliar — DANFSE

O **DANFSE** é a representação auxiliar da NFS-e, disponibilizada ao
tomador de forma eletrônica ou impressa; impresso, obrigatoriamente, na
contingência ou quando o adquirente solicitar (regra comum do art. 205
do Ato nº 12). Ele facilita a conferência e traz os dados para consulta,
mas **não substitui a NFS-e eletrônica** gerada a partir da DPS
(art. 24), nem a DPS é a nota.

## Erros comuns no fechamento do mês

- Tratar a DPS como se fosse a nota: a obrigação é a NFS-e gerada a partir
  dela (art. 24).
- Usar a data de emissão no lugar da **data de competência** correta de
  cada tipo de operação (art. 27) — erro clássico em serviço continuado,
  locação e intermediação imobiliária.
- Tentar cancelar NFS-e de serviço já prestado em vez de substituir com
  nova DPS (arts. 29 e 39, I).
- Emitir pelo emissor local sendo MEI ou Simples Nacional, quando a DPS
  deve ir ao emissor público nacional (art. 28, § 2º).
- Lançar repasse ou reembolso reduzindo o valor da nota, em vez de informar
  o ajuste da base de cálculo na DPS com o documento comprobatório
  (arts. 36 a 38).
- Ignorar manifestação de rejeição do adquirente ou do intermediário.
- Aplicar já em 2027 o prazo de cancelamento até o quinto dia do mês
  seguinte como regra vigente: ele só produz efeitos em 01/01/2028.
