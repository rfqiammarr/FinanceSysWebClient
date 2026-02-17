import {
  Grid,
  Card,
  Group,
  Stack,
  Text,
  Badge,
  ThemeIcon,
} from '@mantine/core';
import { IconArrowUpRight, IconArrowDownLeft } from '@tabler/icons-react';
import type { DashboardCard } from '../../types/dashboard';

interface StatsGridProps {
  cards: DashboardCard[];
}

export default function StatsGrid({ cards }: StatsGridProps) {
  return (
    <Grid gutter="md">
      {cards.map((card) => (
        <Grid.Col key={card.id} span={{ base: 12, xs: 6, md: 3 }}>
          <Card
            withBorder
            padding="lg"
            radius="md"
            className="stats-card"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-bg-elevated)',
            }}
          >
            <Group justify="space-between" wrap="nowrap" gap="sm" mb="xs">
              <Stack gap={2} style={{ minWidth: 0 }}>
                <Text size="sm" c="dimmed" fw={500} lineClamp={1}>
                  {card.title}
                </Text>
                <Text
                  fw={700}
                  size="xl"
                  style={{
                    letterSpacing: '-0.02em',
                    color: 'var(--color-text)',
                    fontSize: 'clamp(1.125rem, 4vw, 1.25rem)',
                  }}
                >
                  {card.value}
                </Text>
              </Stack>
              {card.change !== undefined && card.changeType && (
                <ThemeIcon
                  color={
                    card.changeType === 'positive'
                      ? 'green'
                      : card.changeType === 'negative'
                        ? 'red'
                        : 'gray'
                  }
                  radius="md"
                  variant="light"
                  size="lg"
                  style={{ flexShrink: 0 }}
                >
                  {card.changeType === 'positive' ? (
                    <IconArrowUpRight size={20} />
                  ) : (
                    <IconArrowDownLeft size={20} />
                  )}
                </ThemeIcon>
              )}
            </Group>
            <Group justify="space-between" wrap="nowrap" gap="xs" mt="sm">
              <Text size="xs" c="dimmed" lineClamp={1} style={{ minWidth: 0 }}>
                {card.description}
              </Text>
              {card.change !== undefined && (
                <Badge
                  color={
                    card.changeType === 'positive'
                      ? 'green'
                      : card.changeType === 'negative'
                        ? 'red'
                        : 'gray'
                  }
                  variant="light"
                  size="sm"
                  radius="sm"
                  style={{ flexShrink: 0 }}
                >
                  {card.changeType === 'positive' ? '+' : ''}
                  {card.change}%
                </Badge>
              )}
            </Group>
          </Card>
        </Grid.Col>
      ))}
    </Grid>
  );
}
