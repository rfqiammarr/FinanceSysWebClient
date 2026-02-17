import { useState } from 'react';
import {
  Container,
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Group,
  Anchor,
  Stack,
  Box,
} from '@mantine/core';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (email && password) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      style={{
        minHeight: '100vh',
        minHeight: '100dvh',
        background: 'var(--color-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))',
      }}
    >
      <Container
        size={420}
        w="100%"
        style={{
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        <Title
          ta="center"
          mb={8}
          style={{
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            fontSize: 'clamp(1.5rem, 5vw, 1.75rem)',
          }}
        >
          Welcome back
        </Title>
        <Text c="dimmed" size="sm" ta="center" mb={24}>
          Belum punya akun?{' '}
          <Anchor to="/register" component={Link} size="sm" fw={500}>
            Daftar di sini
          </Anchor>
        </Text>

        <Paper
          p="md"
          radius="md"
          className="app-card"
          style={{
            border: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-bg-elevated)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <Box style={{ padding: 16 }}>
            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <TextInput
                  label="Email"
                  placeholder="nama@perusahaan.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.currentTarget.value)}
                  required
                />

                <PasswordInput
                  label="Password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.currentTarget.value)}
                  required
                />

                <Group justify="flex-end" mt="xs">
                  <Anchor component="button" type="button" c="dimmed" size="xs">
                    Lupa password?
                  </Anchor>
                </Group>

                <Button
                  fullWidth
                  type="submit"
                  loading={loading}
                  mt="sm"
                  size="md"
                  style={{ fontWeight: 600, minHeight: 44 }}
                >
                  Masuk
                </Button>
              </Stack>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
