export interface Metrics {
  hostname: string
  uptime: number
  cpu: {
    usage: number
    cores: number
  }
  memory: {
    total: number
    used: number
    free: number
  }
  disk: {
    total: number
    used: number
    free: number
  }
  network: {
    name: string
    ipv4: string
    mac: string
    rx_bytes: number
    tx_bytes: number
    rx_speed: number
    tx_speed: number
  }
}
