import React from 'react';
import { Badge } from '@/components/ui/badge.jsx';

const statusConfig = {
  completed: { variant: 'success', label: 'Completed' },
  transferred: { variant: 'warning', label: 'Transferred' },
  failed: { variant: 'destructive', label: 'Missed' },
  new: { variant: 'success', label: 'New' },
  preparing: { variant: 'highlight', label: 'Preparing' },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || { variant: 'secondary', label: status };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
