import { Card, Table, Text, Badge, Group } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import type { PendingApproval } from '../../types/dashboard';

interface PendingApprovalsTableProps {
  approvals: PendingApproval[];
}

export default function PendingApprovalsTable({ approvals }: PendingApprovalsTableProps) {
  const rows = approvals.map((a) => (
    <Table.Tr
      key={a.id}
      style={{
        transition: 'background-color 0.1s ease',
        backgroundColor: a.alert ? 'var(--mantine-color-orange-0)' : undefined,
      }}
    >
      <Table.Td>
        <Group gap="xs">
          {a.alert && <IconAlertCircle size={16} color="var(--mantine-color-orange-6)" />}
          <Text size="sm" fw={600} style={{ color: 'var(--color-text)' }}>
            {a.reference}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{a.type}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" fw={500}>
          Rp {a.amount > 0 ? a.amount.toLocaleString('id-ID') : '-'}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed">
          {a.requestedBy}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed">
          {a.requestedDate}
        </Text>
      </Table.Td>
      <Table.Td>
        <Badge
          size="sm"
          variant="light"
          color={a.daysPending >= 5 ? 'red' : a.daysPending >= 3 ? 'orange' : 'gray'}
          radius="sm"
        >
          {a.daysPending}d pending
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
          Pending Approvals
        </Text>
        <Text size="xs" c="dimmed" mt={4}>
          Awaiting your approval
        </Text>
      </Card.Section>

      <Table.ScrollContainer minWidth={640} type="scrollarea">
        <Table
          striped
          highlightOnHover
          style={{
            '--table-striped-color': 'var(--color-border-subtle)',
          } as React.CSSProperties}
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Reference</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Amount</Table.Th>
              <Table.Th>Requested By</Table.Th>
              <Table.Th>Date</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Card>
  );
}
