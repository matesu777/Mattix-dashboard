import type { Metrics } from "../types/metrics"

const API = "http://localhost:8080"

export async function getMetrics(): Promise<Metrics> {
  const response = await fetch(`${API}/metrics`)

  if (!response.ok) {
    throw new Error("Erro ao buscar métricas")
  }

  return response.json()
}
