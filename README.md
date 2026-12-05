# Cybersec AI Agent

Repositório contendo o meu agente de IA especialista em Cibersegurança, criado com base no DIO Agent.

---

## Entrega DIO

Por meio de pesquisas nas bases online da OWASP Top 10, pude chegar à uma espécie de manual de conhecimentos e verificações providas pela mesma organização à respeito de segurança de aplicações, intitulado como Application Security Verification Standard (em tradução livre, Padrão de Verificação de Segurança de aplicações).

Dito isso, optei por tornar algumas partes dessa documentação (aplicando o devido licenciamento) como base de conhecimento do agente devido à sua riqueza de conceitos e detalhes. Ressalto que realizei um filtro nos conhecimentos, deixando o que considerei pertinente até o momento para a construção deste agente.

Além disso, utilizei-me de conhecimentos prévios, como o uso da ferramenta MarkItDown da Microsoft para realizar a conversão (em ambiente seguro) do arquivo PDF para Markdown, o que facilitou parte do processo e otimiza a leitura pelos agentes de IA e distintos Harnesses. Houve o tratamento e formatação da informação de minha parte, visando uma organização apropriada e legível, também para nós seres-humanos.

### Especialização

Este agente desenvolvido, possui especialização em DevSecOps e AppSec, pois considero uma área muito importante e crucial para o desenvolvimento de softwares.

Escolhi tal especialização, visando a utilização por mim mesmo em âmbito profissional e acadêmico. Também optei por popular com bases de conhecimento com foco levemente maior em APIs por enquanto, dado que sou um desenvolvedor FullStack com viés maior em backend.

Dito isso, acredito que a utilidade do agente poderá fazer a diferença, no quesito segurança, daqui em diante.

### Arquivos alterados

A maioria das alterações podem ser acompanhadas no histórico de commits do repositório, com breve motivações das mesmas.

De forma geral, conforme a aula do curso da DIO, criei o arquivo `SKILL.md` em `security-analysis`, utilizando como base outra skill do DIO Agent, agregando o passo de validação de entendimento do prompt com intuito de aprimorar a expectativa entre o desenvolvedor/estudante e o LLM/IA utilizada, o que através de tal técnica fechamos ou mitigamos janelas e divergências de entendimentos.

Realizei a criação da pasta `images/` no repositório contendo prints, que elucidam um caso de uso do agente desenvolvido, por meio do Harness Antigravity do Google. O que nos auxilia a constatar o devido uso dos arquivos e ferramentas disponibilizados.

A execução do agente e skill foi focada no arquivo `insecure.js` que possui rotas de APIs com algumas falhas conhecidas, elencadas nos comentário, com reprodução parecida à mostrada em aula. E em `secure.js` está o resultado de uma execução e alterações pelo agente desenvolvido. (tais pontos elucidados também na pasta `images`).

Realizei a remoção de algumas skills, em comparação com o DIO Agent, porque não considerei pertinentes ao meu objetivo com este.

Referente às bases de dados/conhecimento, realizei diversas inserções e ao longo do mesmo, pude identificar, por exemplo no item 1.2.3, que algumas orientações já preveem ou auxiliam na mitigação de ataques como Man-in-the-Middle e correlatos.

Nos arquivos acrescentados, houveram preocupações de segurança referentes à ataques de injeção, ataques provenientes de dados malformados e seu tratamento e claro, não menos importante, os conceitos básicos de segurança da informação.

### Próximos passos

- Agregar à base de dados conhecimentos pertinentes ao desenvolvimento seguro de aplicações frontend web;
- Agregar ferramentas como o Google Modern Web Guidance;

---

## ✨ Três palavras para começar

- 🧠 **Agente de IA:** um chatbot responde perguntas. Um *agente* vai além: lê, planeja e executa passos para ajudar você a alcançar um objetivo. É a diferença entre alguém que explica o caminho e alguém que caminha junto com você.
- 🖥️ **Harness:** é o programa onde o agente roda. O agente é o mentor, e o harness é a sala onde vocês se encontram. O mesmo mentor atende em salas diferentes, por isso o Cybersec AI Agent funciona em vários harnesses.
- 🧩 **Skill:** é uma habilidade do agente, descrita em um guia passo a passo. Você não precisa chamar a skill: o agente percebe o que você precisa e usa a certa sozinho.

Esses e outros termos estão no [Glossário](docs/glossary.md).

---

## 🚀 Comece em 3 passos

### 1️⃣ Instale um harness

Recomendo o **Claude Code** e o **Google Antigravity**, onde o Claude Code é considerado o melhor Harness e o Antigravity que tem limites de uso generosos para quem está começando (sem custos). Mas qualquer harness da lista funciona: escolha um e siga a instalação da documentação oficial dele.

| Harness | Documentação oficial |
|---------|----------------------|
| Google Antigravity (recomendado) | https://antigravity.google/docs |
| Claude Code (recomendado) | https://code.claude.com/docs |
| Codex | https://developers.openai.com/codex |
| OpenCode | https://opencode.ai/docs |
| Hermes | https://hermes-agent.nousresearch.com/docs |

### 2️⃣ Baixe o Cybersec AI Agent e abra no harness

Baixe este repositório do jeito mais simples para você:

- **Com Git:** no terminal, rode `git clone https://github.com/Alexz96/cibersec-ai-agent.git`
- **Sem Git:** no topo desta página, clique no botão verde **Code**, depois em **Download ZIP**, e extraia a pasta.

Depois, abra no harness a pasta do projeto, a que tem o arquivo `AGENTS.md` (pelo Git, ela se chama `cibersec-ai-agent`; pelo .zip, `cibersec-ai-agent-main`). O harness lê esse arquivo sozinho, e o agente já sabe quem é: o seu especialista de cibersegurança da DIO.

### 3️⃣ Converse

Fale naturalmente, com as suas palavras. Nas primeiras vezes, vale usar um dos [modelos de prompt](#-modelos-de-prompt) abaixo: quanto mais contexto você dá, melhor o agente ajuda.

---

## 🧩 As skills do agente

| Skill | Para que serve | Experimente pedir |
|-------|----------------|-------------------|
| [Explicar conceito](skills/explain-concept/SKILL.md) | Explica conceitos de forma simples, com analogias e exemplos | "Não entendi o que é uma API." |
| [Pesquisa na web](skills/web-search/SKILL.md) | Responde dúvidas atuais (versões, lançamentos, mercado) com fontes citadas | "Qual a versão estável do Node hoje?" |
| [Análise de vulnerabilidades](skills/vulnerability-analysis/SKILL.md) | Inicia uma análise de vulnerabilidades em um arquivo ou projeto | "Verifique as vulnerabilidades atuais do projeto." |

A pesquisa na web usa a busca do seu harness. Se ele não tiver busca própria, veja [como conectar o You.com](docs/youcom-mcp.md), que tem uma opção gratuita.

---

## 📝 Modelos de prompt

Copie, preencha o que está entre colchetes e envie. Não precisa de formato perfeito: o agente pede mais detalhes se precisar.

### 💡 Explicar conceito**

```text
Me explica o conceito de [ex: API, laço de repetição, herança].
- Meu nível: [nunca vi, já ouvi falar, quero aprofundar]
```

---

## 🔄 Mantenha o Cybersec AI Agent atualizado

O Cybersec AI Agent evolui com o tempo. Se você usou Git, rode `git pull` no terminal, dentro da pasta (ou peça para o próprio agente rodar). Se baixou o .zip, baixe de novo.

---

## 🗂️ Estrutura do repositório

```text
dio-agent/
├── README.md                Este guia
├── AGENTS.md                Definição do agente (lida pelo harness)
├── CLAUDE.md                Atalho para o Claude Code
├── agent/
│   ├── persona.md           A personalidade e o tom do agente
│   └── knowledge/           O que o agente sabe sobre a DIO
├── skills/                  Uma pasta por skill, cada uma com o seu SKILL.md
└── docs/
    ├── glossary.md          Glossário de termos
    └── youcom-mcp.md        Como conectar a busca do You.com
```

---

## 🤝 Contribua

Tem uma ideia de skill? Veja [como criar uma skill](skills/README.md) e abra um pull request.

---

## Licenciamento e Atribuições

**Código-fonte do Agente:** Licenciado sob a [Licença Apache 2.0](./LICENSE)
**Base de Conhecimento (OWASP):** Os documentos armazenados em `./agent/knowledge/*` são materiais da **The OWASP Foundation** (`Copyright © 2008‑2025`), disponibilizados sob a licença **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**. Consulte o arquivo [LICENSE-OWASP.md](./agent/knowledge/LICENSE-OWASP.md) para mais detalhes.

## Referências

- [DIO Agent](https://github.com/digitalinnovationone/dio-agent);

## Agradecimentos

- Santander (Santander Open Academy);
- DIO;
- Time de Devs da DIO;
