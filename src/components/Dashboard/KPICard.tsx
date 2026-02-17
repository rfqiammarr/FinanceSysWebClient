import { Card, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import {
  IconCash,
  IconReceipt,
  IconTrendingUp,
  IconWallet,
  IconAlertTriangle,
  IconAlertCircle,
} from '@tabler/icons-react';
import type { KPICardData } from '../../types/dashboard';

const iconMap = {
  revenue: IconCash,
  expense: IconReceipt,
  profit: IconTrendingUp,
  budget: IconWallet,
};

interface KPICardProps {
  data: KPICardData;
}

export default function KPICard({ data }: KPICardProps) {
  const IconComponent = iconMap[data.icon as keyof typeof iconMap] ?? IconCash;
  const hasChange = data.change !== undefined;
  const isNegative = hasChange && data.trend === 'negative';
  const isPositive = hasChange && data.trend === 'positive';
  const showAlert = data.alert === 'critical' || data.alert === 'warning';

  return (
    <Card
      withBorder
      padding="lg"
      radius="md"
      className="stats-card"
      style={{
        borderColor: showAlert ? (data.alert === 'critical' ? 'var(--mantine-color-red-3)' : 'var(--mantine-color-orange-3)') : 'var(--color-border)',
        backgroundColor: 'var(--color-bg-elevated)',
        borderLeftWidth: showAlert ? 4 : 1,
        borderLeftColor: showAlert ? (data.alert === 'critical' ? 'var(--mantine-color-red-6)' : 'var(--mantine-color-orange-6)') : undefined,
      }}
    >
      <Group justify="space-between" wrap="nowrap" gap="sm" mb="xs">
        <Text size="sm" c="dimmed" fw={500} lineClamp={1}>
          {data.title}
        </Text>
        <ThemeIcon
          size="lg"
          radius="md"
          variant="light"
          color={data.alert === 'critical' ? 'red' : data.alert === 'warning' ? 'orange' : 'brand'}
        >
          <IconComponent size={20} />
        </ThemeIcon>
      </Group>
      <Text
        fw={700}
        size="xl"
        style={{
          letterSpacing: '-0.02em',
          color: 'var(--color-text)',
          fontSize: 'clamp(1.125rem, 3.5vw, 1.375rem)',
        }}
      >
        {data.value}
      </Text>
      <Group gap="xs" mt="sm" wrap="nowrap">
        <Text size="xs" c="dimmed">
          {data.subtitle}
        </Text>
        {data.change !== undefined && data.changeLabel && (
          <>
            <Text size="xs" c="dimmed">
              •
            </Text>
            <Text
              size="xs"
              fw={500}
              c={isNegative ? 'red' : isPositive ? 'green' : 'dimmed'}
            >
              {isPositive ? '+' : ''}{data.change}% {data.changeLabel}
            </Text>
          </>
        )}
      </Group>
      {showAlert && (
        <Group gap={6} mt="xs">
          {data.alert === 'critical' ? (
            <IconAlertCircle size={14} color="var(--mantine-color-red-6)" />
          ) : (
            <IconAlertTriangle size={14} color="var(--mantine-color-orange-6)" />
          )}
          <Text size="xs" c={data.alert === 'critical' ? 'red' : 'orange'} fw={500}>
            {data.alert === 'critical' ? 'Requires attention' : 'Above threshold'}
          </Text>
        </Group>
      )}
    </Card>
  );
}
