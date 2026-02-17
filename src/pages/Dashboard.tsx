import { Container, Grid, Stack, Text } from '@mantine/core';
import AppLayout from '../components/Layout/AppLayout';
import KPICard from '../components/Dashboard/KPICard';
import TrialBalanceChart from '../components/Dashboard/TrialBalanceChart';
import BudgetUtilizationChart from '../components/Dashboard/BudgetUtilizationChart';
import RecentJournalsTable from '../components/Dashboard/RecentJournalsTable';
import PendingApprovalsTable from '../components/Dashboard/PendingApprovalsTable';
import {
  kpiCards,
  trialBalanceData,
  budgetUtilizationData,
  recentJournals,
  pendingApprovals,
} from '../data/dashboardData';

export default function Dashboard() {
  return (
    <AppLayout>
      <Container size="xl" py="md" px={0} className="page-container" fluid>
        <Text
          component="h1"
          fw={700}
          size="xl"
          mb="lg"
          style={{
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
          }}
        >
          Finance Dashboard
        </Text>

        <Stack gap="xl">
          {/* Row 1: KPI cards */}
          <Grid gutter="md">
            {kpiCards.map((card) => (
              <Grid.Col key={card.id} span={{ base: 12, xs: 6, lg: 3 }}>
                <KPICard data={card} />
              </Grid.Col>
            ))}
          </Grid>

          {/* Row 2: Trial Balance + Budget Utilization */}
          <Grid gutter="md">
            <Grid.Col span={{ base: 12, lg: 7 }}>
              <TrialBalanceChart data={trialBalanceData} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 5 }}>
              <BudgetUtilizationChart data={budgetUtilizationData} />
            </Grid.Col>
          </Grid>

          {/* Row 3: Recent Journals + Pending Approvals */}
          <Grid gutter="md">
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <RecentJournalsTable journals={recentJournals} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <PendingApprovalsTable approvals={pendingApprovals} />
            </Grid.Col>
          </Grid>
        </Stack>
      </Container>
    </AppLayout>
  );
}
