import { Card, Table, Badge, Text, Stack } from '@mantine/core';
import type { Transaction } from '../../types/dashboard';

interface TransactionListProps {
  transactions: Transaction[];
  title?: string;
}

export default function TransactionList({
  transactions,
  title = 'Transaksi Terbaru',
}: TransactionListProps) {
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Pendapatan: 'green',
      Belanja: 'blue',
      Tabungan: 'purple',
      Utilitas: 'orange',
      Hiburan: 'pink',
      Kesehatan: 'red',
    };
    return colors[category] || 'gray';
  };

  const rows = transactions.map((transaction) => (
    <Table.Tr
      key={transaction.id}
      style={{ transition: 'background-color 0.1s ease' }}
    >
      <Table.Td>
        <Stack gap={2}>
          <Text fw={500} size="sm" style={{ color: 'var(--color-text)' }} lineClamp={1}>
            {transaction.description}
          </Text>
          <Text size="xs" c="dimmed">
            {transaction.date}
          </Text>
        </Stack>
      </Table.Td>
      <Table.Td>
        <Badge color={getCategoryColor(transaction.category)} variant="light" size="sm" radius="sm">
          {transaction.category}
        </Badge>
      </Table.Td>
      <Table.Td align="right">
        <Text
          fw={600}
          size="sm"
          color={transaction.type === 'income' ? 'green' : 'red'}
        >
          {transaction.type === 'income' ? '+' : '-'}
          Rp {Math.abs(transaction.amount).toLocaleString('id-ID')}
        </Text>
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
      }}
    >
      <Card.Section
        className="app-card-header"
        withBorder
        inheritPadding
        py="md"
      >
        <Text fw={700} size="lg" style={{ letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
          {title}
        </Text>
      </Card.Section>

      <Table.ScrollContainer minWidth={320} type="scrollarea">
        <Table
          striped
          highlightOnHover
          style={{
            '--table-striped-color': 'var(--color-border-subtle)',
          } as React.CSSProperties}
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Deskripsi</Table.Th>
              <Table.Th>Kategori</Table.Th>
              <Table.Th align="right">Jumlah</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Card>
  );
}
