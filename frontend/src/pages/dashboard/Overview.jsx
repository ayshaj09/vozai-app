import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { PhoneCall, DollarSign, Timer, AlertTriangle, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table.jsx';
import KpiCard from '@/components/dashboard/KpiCard.jsx';
import StatusBadge from '@/components/dashboard/StatusBadge.jsx';
import { kpis, callVolumeSeries, peakHoursSeries, callLogs } from '@/lib/dummyData.js';
import { formatCurrency, formatDuration, formatRelativeTime } from '@/lib/utils';

const chartTooltipStyle = {
  contentStyle: {
    background: '#121110',
    border: '1px solid #2A2622',
    borderRadius: 10,
    fontSize: 12,
    color: '#E7E5E4',
  },
  labelStyle: { color: '#A8A29E' },
};

export default function Overview() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-stone-100">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Live performance for Bella Fiamma Pizzeria's voice agent.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={PhoneCall}
          label="Total Calls Handled"
          value={kpis.totalCallsHandled.toLocaleString()}
          delta={kpis.totalCallsHandledDelta}
        />
        <KpiCard
          icon={DollarSign}
          label="Revenue via AI"
          value={formatCurrency(kpis.revenueGenerated)}
          delta={kpis.revenueGeneratedDelta}
        />
        <KpiCard
          icon={Timer}
          label="Avg Call Duration"
          value={formatDuration(kpis.avgCallDurationSeconds)}
          delta={kpis.avgCallDurationDelta}
        />
        <KpiCard
          icon={AlertTriangle}
          label="Escalation Rate"
          value={`${kpis.escalationRate}%`}
          delta={kpis.escalationRateDelta}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle>Call volume vs. placed orders</CardTitle>
          </CardHeader>
          <CardContent className="h-72 p-2 pr-5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callVolumeSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2622" vertical={false} />
                <XAxis dataKey="date" stroke="#78716C" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#78716C" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip {...chartTooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="calls"
                  name="Calls"
                  stroke="#78716C"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  name="Orders"
                  stroke="#FF6A34"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Peak calling hours</CardTitle>
          </CardHeader>
          <CardContent className="h-72 p-2 pr-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHoursSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2622" vertical={false} />
                <XAxis dataKey="hour" stroke="#78716C" fontSize={11} tickLine={false} axisLine={false} interval={1} />
                <YAxis stroke="#78716C" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip {...chartTooltipStyle} cursor={{ fill: '#FF6A3411' }} />
                <Bar dataKey="calls" name="Calls" fill="#FF6A34" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Recent activity</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">Live feed of the latest calls</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-accent">
            <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-accent" />
            Live
          </span>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Order Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {callLogs.map((call) => (
                <TableRow key={call.id}>
                  <TableCell className="whitespace-nowrap text-stone-400">
                    {formatRelativeTime(call.createdAt)}
                  </TableCell>
                  <TableCell className="font-mono text-xs sm:text-sm">{call.customerPhone}</TableCell>
                  <TableCell>{call.orderTotal ? formatCurrency(call.orderTotal) : '—'}</TableCell>
                  <TableCell>
                    <StatusBadge status={call.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate('/dashboard/calls', { state: { openCallId: call.id } })}
                    >
                      Inspect
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
