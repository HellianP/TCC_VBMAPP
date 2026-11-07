# VB-MAPP Nível 1 — Avaliação Digital

Aplicação web 100% client-side para registro digital e monitoramento longitudinal da Tabela 1 (Nível 1, 0–18 meses) do protocolo **VB-MAPP** (Verbal Behavior Milestones Assessment and Placement Program).

## 🚀 Execução Local

Não é necessário instalar nenhuma dependência. Basta abrir o arquivo `index.html` diretamente no navegador.

### Opção 1 — Abrir diretamente
Dê duplo-clique no arquivo `index.html` ou arraste-o para o navegador.

### Opção 2 — Live Server (VS Code)
1. Instale a extensão **Live Server** no VS Code
2. Clique com botão direito em `index.html` → **Open with Live Server**

### Opção 3 — Servidor local via terminal
```bash
# Python 3
cd vbmapp-web
python -m http.server 8080

# Node.js (npx)
npx serve .
```
Acesse `http://localhost:8080` no navegador.

## 📁 Estrutura

```
vbmapp-web/
├── index.html          # Layout principal (HTML5 semântico)
├── css/
│   └── styles.css      # Design system clínico, responsivo, dark mode
├── js/
│   ├── vbmappData.js   # 45 marcos do Nível 1 (9 domínios × 5 marcos)
│   ├── app.js          # Estado, renderização, cronômetro, localStorage
│   └── charts.js       # Gráficos radar/barras (Chart.js 4.x)
└── README.md
```

## ✨ Funcionalidades (Fase 1)

| Funcionalidade | Descrição |
|---|---|
| **Pontuação Rápida** | Botões 0 / ½ / 1 para pontuação ágil |
| **Checklist Guiado** | Critérios completos com radio buttons |
| **4 Avaliações** | Acompanhamento longitudinal com cores distintas |
| **Matriz VB-MAPP** | Grid visual 5×9 idêntico à folha oficial |
| **Gráfico em tempo real** | Radar ou Barras com Chart.js |
| **Cronômetro** | Play/Pause/Reset nos marcos com Tempo de Observação |
| **Auto-save** | Persistência automática via localStorage |
| **Dark Mode** | Adapta-se ao tema do sistema operacional |
| **Responsivo** | Funciona em desktop, tablet e celular |

## 🔒 Privacidade (LGPD)

- Nenhum dado é transmitido pela internet
- Todos os dados ficam exclusivamente no `localStorage` do navegador
- Utilize códigos/iniciais em vez de nomes completos para anonimização
- Limpar dados do navegador remove permanentemente os registros

## 📋 Próximas Fases

- **Fase 2**: Exportação .xlsx (ExcelJS), Relatório PDF, Visão Longitudinal comparativa
- **Fase 3**: Níveis 2 e 3 do VB-MAPP, Barreiras, Transição

## 📄 Licença

O código-fonte deste protótipo acadêmico (TCC — UNIVASF) é disponibilizado sob a **Licença MIT** (veja `LICENSE.md`). O conteúdo do protocolo VB-MAPP é propriedade intelectual de Mark L. Sundberg / AVB Press, utilizado com base na adaptação acadêmica do Projeto APRENDE/UFPA para fins de pesquisa.
