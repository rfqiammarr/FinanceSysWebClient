import { useState } from 'react';
import {
  Container,
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Anchor,
  Stack,
  Box,
} from '@mantine/core';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Password tidak sesuai');
      return;
    }

    setLoading(true);
    try {
      if (
        formData.fullName &&
        formData.email &&
        formData.password &&
        formData.confirmPassword
      ) {
        navigate('/login');
      }
    } catch {
      setError('Gagal melakukan registrasi');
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
        style={{ paddingLeft: 16, paddingRight: 16 }}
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
          Buat akun
        </Title>
        <Text c="dimmed" size="sm" ta="center" mb={24}>
          Sudah punya akun?{' '}
          <Anchor to="/login" component={Link} size="sm" fw={500}>
            Login di sini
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
                {error && (
                  <Text c="red" size="sm">
                    {error}
                  </Text>
                )}

                <TextInput
                  label="Nama Lengkap"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.currentTarget.value)}
                  required
                />

                <TextInput
                  label="Email"
                  placeholder="nama@perusahaan.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.currentTarget.value)}
                  required
                />

                <PasswordInput
                  label="Password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.currentTarget.value)}
                  required
                />

                <PasswordInput
                  label="Konfirmasi Password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    handleChange('confirmPassword', e.currentTarget.value)
                  }
                  required
                />

                <Button
                  fullWidth
                  type="submit"
                  loading={loading}
                  mt="sm"
                  size="md"
                  style={{ fontWeight: 600, minHeight: 44 }}
                >
                  Daftar
                </Button>
              </Stack>
            </form>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
