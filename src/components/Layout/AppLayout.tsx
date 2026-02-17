import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import {
  AppShell,
  Group,
  NavLink,
  Stack,
  Avatar,
  Menu,
  Box,
  Text,
  Button,
  ThemeIcon,
  Tooltip,
  Divider,
  Burger,
} from '@mantine/core';
import {
  IconLogout,
  IconHome2,
  IconExchange,
  IconChartBar,
  IconDatabaseCog,
  IconSettings2,
  IconSearch,
  IconBell,
  IconChevronRight,
  IconCreditCard,
} from '@tabler/icons-react';
import classes from './AppLayout.module.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  icon: React.ComponentType<Record<string, unknown>>;
  label: string;
  link: string;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isDesktop = useMediaQuery('(min-width: 48em)');
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] =
    useDisclosure(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { icon: IconHome2, label: 'Dashboard', link: '/dashboard' },
    { icon: IconExchange, label: 'Transaksi', link: '/transactions' },
    { icon: IconChartBar, label: 'Laporan', link: '/reports' },
    { icon: IconDatabaseCog, label: 'Masterdata', link: '/masterdata' },
  ];

  const settingsItems: NavItem[] = [
    { icon: IconSettings2, label: 'Pengaturan', link: '/settings' },
  ];

  const isActive = (link: string) => location.pathname === link;

  const handleLogout = () => {
    navigate('/login');
  };

  const handleNavClick = (link: string) => {
    navigate(link);
    closeMobile();
  };

  const NavItemComponent = ({ icon: Icon, label, link }: NavItem) => {
    const active = isActive(link);

    return (
      <Tooltip label={label} position="right" disabled={!sidebarCollapsed}>
        <NavLink
          key={link}
          label={sidebarCollapsed ? undefined : label}
          leftSection={<Icon size={20} />}
          rightSection={
            active && !sidebarCollapsed ? (
              <IconChevronRight size={16} />
            ) : undefined
          }
          onClick={() => handleNavClick(link)}
          active={active}
          className={classes.navLink}
          classNames={{
            root: `${classes.navLinkRoot} ${active ? classes.navLinkActive : ''}`,
            label: classes.navLinkLabel,
          }}
          styles={{
            root: {
              padding: sidebarCollapsed ? '8px' : '10px 14px',
              borderRadius: '6px',
              marginBottom: '2px',
              borderLeft: active
                ? `3px solid var(--color-accent, #2383e2)`
                : '3px solid transparent',
            },
            label: {
              fontSize: '14px',
              fontWeight: 500,
              color: active ? 'var(--color-accent)' : 'var(--color-text)',
            },
          }}
        />
      </Tooltip>
    );
  };

  const burgerOpened = isDesktop ? !sidebarCollapsed : mobileOpened;
  const handleBurgerClick = () => {
    if (isDesktop) {
      setSidebarCollapsed((v) => !v);
    } else {
      toggleMobile();
    }
  };

  return (
    <AppShell
      padding="0"
      layout="alt"
      header={{ height: { base: 56, sm: 60 } }}
      navbar={{
        width: { base: 280, sm: 260, md: 280 },
        breakpoint: 'sm',
        collapsed: { mobile: !mobileOpened, desktop: sidebarCollapsed },
      }}
      transitionDuration={300}
      transitionTimingFunction="ease"
    >
      {/* Header */}
      <AppShell.Header className={classes.header}>
        <div className={classes.headerInner}>
          <div className={classes.headerLeft}>
            <Box className={classes.burgerWrapper}>
              <Burger
                opened={burgerOpened}
                onClick={handleBurgerClick}
                size="sm"
                aria-label="Toggle navigation"
              />
            </Box>
            <Text component="span" size="lg" className={classes.logoText}>
              Finance System
            </Text>
          </div>

          <div className={classes.headerRight}>
            <Tooltip label="Cari">
              <ThemeIcon
                variant="light"
                size="lg"
                radius="md"
                className={classes.headerIcon}
                aria-hidden
              >
                <IconSearch size={18} />
              </ThemeIcon>
            </Tooltip>

            <Tooltip label="Notifikasi">
              <ThemeIcon
                variant="light"
                size="lg"
                radius="md"
                className={classes.headerIcon}
                aria-hidden
              >
                <IconBell size={18} />
              </ThemeIcon>
            </Tooltip>

            <Menu shadow="md" width={260} position="bottom-end" closeOnClickOutside closeOnEscape>
              <Menu.Target>
                <Group gap="sm" className={classes.userMenu}>
                  <Box className={classes.userMenuName}>
                    <Text fw={500} size="sm" lineClamp={1}>
                      Abdullah Ibraheem
                    </Text>
                    <Text size="xs" c="dimmed">
                      Admin
                    </Text>
                  </Box>
                  <Avatar
                    src="https://avatars.githubusercontent.com/u/1?v=4"
                    alt="User"
                    radius="xl"
                    size="md"
                  />
                </Group>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item disabled>
                  <Text fw={600} size="sm">
                    Abdullah.Ibr@example.com
                  </Text>
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item leftSection={<Avatar size={24} radius="xl" />}>
                  Profil
                </Menu.Item>
                <Menu.Item leftSection={<IconSettings2 size={16} />}>
                  Pengaturan Akun
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  leftSection={<IconLogout size={16} />}
                  onClick={handleLogout}
                  color="red"
                >
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>
        </div>
      </AppShell.Header>

      {/* Sidebar */}
      <AppShell.Navbar
        className={classes.navbar}
        p={sidebarCollapsed ? '8px' : '12px'}
      >
        <Stack gap="md" h="100%">
          {/* Main Menu */}
          <Stack gap={4}>
            <Text
              size="xs"
              fw={700}
              px="md"
              py="xs"
              className={sidebarCollapsed ? classes.hidden : classes.sidebarSectionLabel}
            >
              Menu
            </Text>
            {navItems.map((item) => (
              <NavItemComponent key={item.link} {...item} />
            ))}
          </Stack>

          {/* Settings Menu */}
          <Stack gap={4}>
            <Text
              size="xs"
              fw={700}
              px="md"
              py="xs"
              className={sidebarCollapsed ? classes.hidden : classes.sidebarSectionLabel}
            >
              Settings
            </Text>
            {settingsItems.map((item) => (
              <NavItemComponent key={item.link} {...item} />
            ))}
          </Stack>

          {/* Footer Section */}
          <Stack gap={4} mt="auto">
            <Divider />
            <Box
              p="md"
              className={sidebarCollapsed ? classes.hidden : classes.upgradeCard}
            >
              <Group justify="space-between" mb="xs">
                <Text fw={600} size="sm" c="var(--color-accent)">
                  Pro Plan
                </Text>
                <IconCreditCard size={16} style={{ color: 'var(--color-accent)' }} />
              </Group>
              <Text size="xs" c="dimmed" mb="md">
                Upgrade untuk fitur unlimited
              </Text>
              <Button
                size="xs"
                fullWidth
                variant="filled"
                onClick={() => navigate('/upgrade')}
              >
                Upgrade Sekarang
              </Button>
            </Box>
            <Text mt={20} size="xs" c="dimmed" fw={500}>
              &copy; Rifqi Ammar Ramadhan 2026
            </Text>
          </Stack>
        </Stack>
      </AppShell.Navbar>

      {/* Main Content */}
      <AppShell.Main className={classes.main} style={{ padding: 0, margin: 0 }}>
        <div className={classes.mainContent}>{children}</div>
      </AppShell.Main>

      {/* Footer */}
      <AppShell.Footer className={classes.footer}>
        <Group justify="center" h="100%" className={classes.footerInner}>
          <Text size="xs" c="dimmed" ta="center">
            &copy; 2026 Finance System
          </Text>
        </Group>
      </AppShell.Footer>
    </AppShell>
  );
}
