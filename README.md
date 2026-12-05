# Cybersec AI Agent

Repositório contendo o meu agente de IA especialista em Cibersegurança, criado com base no DIO Agent.

---

## ✨ Três palavras para começar

- 🧠 **Agente de IA:** um chatbot responde perguntas. Um *agente* vai além: lê, planeja e executa passos para ajudar você a alcançar um objetivo. É a diferença entre alguém que explica o caminho e alguém que caminha junto com você.
- 🖥️ **Harness:** é o programa onde o agente roda. O agente é o mentor, e o harness é a sala onde vocês se encontram. O mesmo mentor atende em salas diferentes, por isso o Cybersec AI Agent funciona em vários harnesses.
- 🧩 **Skill:** é uma habilidade do agente, descrita em um guia passo a passo. Você não precisa chamar a skill: o agente percebe o que você precisa e usa a certa sozinho.

Esses e outros termos estão no [Glossário](docs/glossary.md).

---

## 🚀 Comece em 3 passos

### 1️⃣ Instale um harness

Recomendamos o **Claude Code** e o **Google Antigravity**, onde o Claude Code é considerado o melhor Harness e o Antigravity que tem limites de uso generosos para quem está começando (sem custos). Mas qualquer harness da lista funciona: escolha um e siga a instalação da documentação oficial dele.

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
