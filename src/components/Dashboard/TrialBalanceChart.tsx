import { Card, Text } from '@mantine/core';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { TrialBalanceItem } from '../../types/dashboard';

const DEFAULT_COLORS = ['#2383e2', '#6f6e6b', '#2e7d32', '#1565c0', '#c62828'];

interface TrialBalanceChartProps {
  data: TrialBalanceItem[];
}

function formatAxis(value: number): string {
  if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(0)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(0)}K`;
  return String(value);
}

export default function TrialBalanceChart({ data }: TrialBalanceChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    totalDisplay: formatAxis(d.total),
  }));

  return (
    <Card
      withBorder
      padding="lg"
      radius="md"
      className="app-card"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-bg-elevated)',
        minHeight: 320,
      }}
    >
      <Text fw={700} size="lg" mb="md" style={{ letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
        Trial Balance Summary
      </Text>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={chartData}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--color-border)' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatAxis}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={44}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-bg-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-md)',
            }}
            labelStyle={{ color: 'var(--color-text)' }}
            formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Total']}
            labelFormatter={(label) => label}
          />
          <Bar dataKey="total" radius={[4, 4, 0, 0]} maxBarSize={56}>
            {chartData.map((_, index) => (
              <Cell key={index} fill={DEFAULT_COLORS[index % DEFAULT_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
