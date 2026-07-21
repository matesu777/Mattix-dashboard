# Mattix Dashboard

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

> Um dashboard web moderno para o agente de monitoramento Mattix.

O Mattix Dashboard é uma interface de monitoramento leve construída com **React**, **TypeScript** e **Tailwind CSS**. Ele consome métricas expostas pelo Agente Mattix e as exibe em uma interface limpa, moderna e responsiva inspirada no Grafana.

> **Nota**
> Este projeto requer que o **Agente Mattix** esteja em execução.

---

## Funcionalidades

- Monitoramento de sistema em tempo real
- Uso de CPU
- Uso de memória
- Uso de disco
- Estatísticas de rede
- Tempo de atividade (Uptime) do sistema
- Interface responsiva
- Atualização automática
- Modo escuro

---

## Pré-visualização

> Pré-visualização do dashboard em breve.
![Preview](./screenshots/dashboard-preview.png)

---

## Tecnologias Utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- TanStack Query
- Recharts (Pendente)
- Lucide React

---

## Primeiros Passos

### Clone o repositório

```bash
git clone [https://github.com/your-user/mattix-dashboard](https://github.com/your-user/mattix-dashboard)

cd mattix-dashboard

```

### Instale as dependências

```bash
npm install

```

### Inicie o servidor de desenvolvimento

```bash
npm run dev

```

Abra no navegador:

```
http://localhost:5173

```

---

## Requisitos

O dashboard se comunica com o Agente Mattix.

Por padrão, o agente deve estar rodando em:

```
http://localhost:8080

```

---

## Roadmap

### Dashboard

- [x] Exibir métricas atuais
- [ ] Gráfico de histórico de CPU
- [ ] Gráfico de histórico de memória
- [ ] Gráfico de histórico de rede
- [ ] Gráfico de uso de disco
- [ ] Informações do host
- [ ] Múltiplos hosts
- [ ] Pesquisa de hosts
- [ ] Página de configurações
- [ ] Tema claro
- [ ] Autenticação

---

## Desenvolvimento

Executar o servidor de desenvolvimento:

```bash
npm run dev

```

Compilar para produção:

```bash
npm run build

```

Visualizar a versão compilada de produção:

```bash
npm run preview

```

---

## Projetos Relacionados

- [Mattix agent](https://github.com/matesu777/Mattix-agent)

---

## Inspiração

- Grafana
- Prometheus
- Zabbix
- Netdata

---

### Linguas
- [English](/README.md)
