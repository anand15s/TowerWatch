import { render, screen } from '@testing-library/react'
import StatsBar from '@/components/StatsBar'

describe('StatsBar', () => {
  const mockTowers = [
    { status: 'online' },
    { status: 'online' },
    { status: 'offline' },
  ]

  const mockTraps = [
    { severity: 'critical' },
    { severity: 'critical' },
    { severity: 'warning' },
    { severity: 'info' },
  ]

  test('renders total tower count', () => {
    render(<StatsBar towers={mockTowers} traps={mockTraps} />)
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Total Towers')).toBeInTheDocument()
  })

  test('renders online tower count', () => {
    render(<StatsBar towers={mockTowers} traps={mockTraps} />)
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('Online')).toBeInTheDocument()
  })

  test('renders offline tower count', () => {
    render(<StatsBar towers={mockTowers} traps={mockTraps} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Offline')).toBeInTheDocument()
  })

  test('renders critical alert count', () => {
    render(<StatsBar towers={mockTowers} traps={mockTraps} />)
    expect(screen.getByText('Critical Alerts')).toBeInTheDocument()
  })

  test('renders with empty arrays', () => {
    render(<StatsBar towers={[]} traps={[]} />)
    expect(screen.getByText('Total Towers')).toBeInTheDocument()
  })
})
