import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';

export interface CardStatProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  color?: 'primary' | 'success' | 'error' | 'info' | 'warning';
  /** Optional progress indicator (0-100) */
  progress?: number;
  /** Custom onClick handler */
  onClick?: () => void;
}

/**
 * Reusable stat card component for displaying financial metrics
 * Used in Dashboard and other summary views
 */
export default function CardStat({
  title,
  value,
  subtitle,
  icon,
  color = 'primary',
  progress,
  onClick,
}: CardStatProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        height: '100%',
        borderRadius: 3,
        boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': onClick
          ? {
              transform: 'translateY(-2px)',
              boxShadow: '0px 6px 24px rgba(0,0,0,0.12)',
            }
          : {},
      }}
    >
      <CardContent sx={{ pb: progress != null ? 1.5 : 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography color="text.secondary" variant="body2" gutterBottom sx={{ fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700} sx={{ letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: `${color}.main`,
              color: 'white',
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        </Box>
        {progress != null && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress
              variant="determinate"
              value={Math.min(100, progress)}
              sx={{ height: 8, borderRadius: 4 }}
              color={color}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
