# Mattix Dashboard

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

> A modern web dashboard for the Mattix monitoring agent.

Mattix Dashboard is a lightweight monitoring interface built with **React**, **TypeScript**, and **Tailwind CSS**. It consumes metrics exposed by the Mattix Agent and displays them in a clean, modern, and responsive interface inspired by Grafana.

> **Note**
> This project requires the **Mattix Agent** to be running.

---

## Features

- Real-time system monitoring
- CPU usage
- Memory usage
- Disk usage
- Network statistics
- System uptime
- Responsive interface
- Automatic refresh
- Dark mode

---

## Preview

> Dashboard preview coming soon.
![Preview](./screenshots/dashboard-preview.png)

---

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- TanStack Query
- Recharts (Not done)
- Lucide React

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/your-user/mattix-dashboard

cd mattix-dashboard
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## Requirements

The dashboard communicates with the Mattix Agent.

By default the agent should be running on:

```
http://localhost:8080
```

---

## Roadmap

### Dashboard

- [x] Display current metrics
- [ ] CPU history graph
- [ ] Memory history graph
- [ ] Network history graph
- [ ] Disk usage chart
- [ ] Host information
- [ ] Multiple hosts
- [ ] Search hosts
- [ ] Settings page
- [ ] Light theme
- [ ] Authentication

---

## Development

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Related Projects

- [Mattix agent](https://github.com/matesu777/Mattix-agent)

---

## Inspiration

- Grafana
- Prometheus
- Zabbix
- Netdata

---

### Languages
- [Portuguese](/README.pt-BR.md)
