import { Card, Text, Progress, Stack, Group } from '@mantine/core';
import type { BudgetUtilizationItem } from '../../types/dashboard';

interface BudgetUtilizationChartProps {
  data: BudgetUtilizationItem[];
}

export default function BudgetUtilizationChart({ data }: BudgetUtilizationChartProps) {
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
        Budget Utilization by Cost Center
      </Text>
      <Stack gap="md">
        {data.map((item) => (
          <div key={item.costCenter}>
            <Group justify="space-between" mb={4}>
              <Text size="sm" fw={500} c="var(--color-text)">
                {item.costCenter}
              </Text>
              <Text
                size="sm"
                fw={600}
                c={item.alert ? 'orange' : item.percentage > 90 ? 'red' : 'dimmed'}
              >
                {item.percentage}%
              </Text>
            </Group>
            <Progress
              value={item.percentage}
              size="md"
              radius="xl"
              color={item.alert || item.percentage > 90 ? (item.percentage >= 95 ? 'red' : 'orange') : 'brand'}
            />
          </div>
        ))}
      </Stack>
    </Card>
  );
}
