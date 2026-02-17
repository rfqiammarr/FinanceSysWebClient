import { Card, Table, Text, Badge } from '@mantine/core';
import type { JournalEntry } from '../../types/dashboard';

interface RecentJournalsTableProps {
  journals: JournalEntry[];
}

export default function RecentJournalsTable({ journals }: RecentJournalsTableProps) {
  const rows = journals.map((j) => (
    <Table.Tr key={j.id} style={{ transition: 'background-color 0.1s ease' }}>
      <Table.Td>
        <Text size="sm" fw={600} style={{ color: 'var(--color-text)' }}>
          {j.journalNo}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" lineClamp={2}>
          {j.description}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed">
          {j.date}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" fw={500}>
          Rp {Math.abs(j.amount).toLocaleString('id-ID')}
        </Text>
      </Table.Td>
      <Table.Td>
        <Badge size="sm" variant="light" color="green" radius="sm">
          {j.status}
        </Badge>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card
      withBorder
      padding={0}
      radius="md"
      className="app-card"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-bg-elevated)',
        overflow: 'hidden',
      }}
    >
      <Card.Section withBorder inheritPadding className="app-card-header" py="md">
        <Text fw={700} size="lg" style={{ letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
          Recent Journals
        </Text>
        <Text size="xs" c="dimmed" mt={4}>
          Last 10 posted journals
        </Text>
      </Card.Section>

      <Table.ScrollContainer minWidth={600} type="scrollarea">
        <Table
          striped
          highlightOnHover
          style={{
            '--table-striped-color': 'var(--color-border-subtle)',
          } as React.CSSProperties}
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Journal No</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Date</Table.Th>
              <Table.Th>Amount</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Card>
  );
}
