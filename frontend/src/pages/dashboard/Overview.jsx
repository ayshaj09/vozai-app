import React, { useEffect, useMemo, useState } from 'react';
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
import api from '@/lib/api';
import { formatCurrency, formatDuration, formatRelativeTime } from '@/lib/utils';

const chartTooltipStyle = {
  contentStyle: {
    background: '#FCFCFB',
    border: '1px solid #E1E0D9',
    borderRadius: 12,
    fontSize: 12,
    color: '#0B0B0B',
  },
  labelStyle: { color: '#52514E' },
};

const CALLS_COLOR = '#2a78d6';
const ORDERS_COLOR = '#eb6834';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function hourLabel(hour) {
  const h = hour % 12 || 12;
  return `${h}${hour < 12 ? 'am' : 'pm'}`;
}

// Real per-restaurant call volume is currently too low for a meaningful
// week-over-week delta, so KPI cards show the raw totals without a fake
// percentage change (the dummy data's "+12.4%" etc. was fabricated).
function computeKpis(calls, orders) {
  const totalCallsHandled = calls.length;
  const revenueGenerated = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const avgCallDurationSeconds = calls.length
    ? calls.reduce((sum, c) => sum + (c.durationSeconds || 0), 0) / calls.length
    : 0;
  const escalations = calls.filter((c) => c.status === 'transferred' || c.status === 'failed').length;
  const escalationRate = calls.length ? (escalations / calls.length) * 100 : 0;
  return { totalCallsHandled, revenueGenerated, avgCallDurationSeconds, escalationRate };
}

function computeCallVolumeSeries(calls, orders) {
  const callsByDay = new Array(7).fill(0);
  const ordersByDay = new Array(7).fill(0);
  for (const call of calls) {
    callsByDay[new Date(call.createdAt).getDay()] += 1;
  }
  for (const order of orders) {
    ordersByDay[new Date(order.createdAt).getDay()] += 1;
  }
  // Show Mon-Sun rather than Sun-Sat, matching the original layout.
  return [1, 2, 3, 4, 5, 6, 0].map((day) => ({
    date: WEEKDAY_LABELS[day],
    calls: callsByDay[day],
    orders: ordersByDay[day],
  }));
}

function computePeakHoursSeries(calls) {
  const callsByHour = new Array(24).fill(0);
  for (const call of calls) {
    callsByHour[new Date(call.createdAt).getHours()] += 1;
  }
  return callsByHour.map((count, hour) => ({ hour: hourLabel(hour), calls: count }));
}

export default function Overview() {
  const navigate = useNavigate();
  const [calls, setCalls] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [callsRes, ordersRes] = await Promise.all([api.get('/calls'), api.get('/orders')]);
        if (cancelled) return;
        setCalls(callsRes.data.map((c) => ({ ...c, id: c._id })));
        setOrders(ordersRes.data.map((o) => ({ ...o, id: o._id })));
      } catch (err) {
        if (!cancelled) setLoadError(err?.response?.data?.message || 'Could not load overview data.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const kpis = useMemo(() => computeKpis(calls, orders), [calls, orders]);
  const callVolumeSeries = useMemo(() => computeCallVolumeSeries(calls, orders), [calls, orders]);
  const peakHoursSeries = useMemo(() => computePeakHoursSeries(calls), [calls]);
  const recentCalls = useMemo(
    () => [...calls].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8),
    [calls]
  );
  const totalByCallLogId = useMemo(
    () => new Map(orders.filter((o) => o.callLogId).map((o) => [o.callLogId, o.totalAmount])),
    [orders]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-neutral-900">Overview</h1>
        <p className="text-sm text-muted-foreground">Live performance for your voice agent.</p>
      </div>

      {loadError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {loadError}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <KpiCard
          icon={PhoneCall}
          label="Total Calls Handled"
          value={kpis.totalCallsHandled.toLocaleString()}
          tone="blue"
        />
        <KpiCard
          icon={DollarSign}
          label="Revenue via AI"
          value={formatCurrency(kpis.revenueGenerated)}
          card="black"
          sparkline={callVolumeSeries.map((d) => d.orders)}
        />
        <KpiCard
          icon={Timer}
          label="Avg Call Duration"
          value={formatDuration(kpis.avgCallDurationSeconds)}
          tone="orange"
          ringPercent={Math.min(100, Math.round((kpis.avgCallDurationSeconds / 180) * 100))}
          ringCaption="of 3 min target"
        />
        <KpiCard
          icon={AlertTriangle}
          label="Escalation Rate"
          value={`${kpis.escalationRate.toFixed(1)}%`}
          card="yellow"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="rounded-3xl lg:col-span-8">
          <CardHeader>
            <CardTitle className="text-base text-neutral-900">Call volume vs. placed orders</CardTitle>
            <div className="mt-1 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: CALLS_COLOR }} />
                Calls
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: ORDERS_COLOR }} />
                Orders
              </span>
            </div>
          </CardHeader>
          <CardContent className="h-64 p-2 pr-5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callVolumeSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E0D9" vertical={false} />
                <XAxis dataKey="date" stroke="#898781" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#898781" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip {...chartTooltipStyle} />
                <Line type="monotone" dataKey="calls" name="Calls" stroke={CALLS_COLOR} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="orders" name="Orders" stroke={ORDERS_COLOR} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-3xl lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-base text-neutral-900">Peak calling hours</CardTitle>
          </CardHeader>
          <CardContent className="h-64 p-2 pr-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHoursSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E0D9" vertical={false} />
                <XAxis dataKey="hour" stroke="#898781" fontSize={11} tickLine={false} axisLine={false} interval={1} />
                <YAxis stroke="#898781" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip {...chartTooltipStyle} cursor={{ fill: '#2a78d611' }} />
                <Bar dataKey="calls" name="Calls" fill={CALLS_COLOR} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base text-neutral-900">Recent activity</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">Live feed of the latest calls</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-emerald-500" />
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
              {recentCalls.map((call) => {
                const orderTotal = totalByCallLogId.get(call.id) || 0;
                return (
                  <TableRow key={call.id}>
                    <TableCell className="whitespace-nowrap text-neutral-500">
                      {formatRelativeTime(call.createdAt)}
                    </TableCell>
                    <TableCell className="font-mono text-xs sm:text-sm">{call.customerPhone}</TableCell>
                    <TableCell>{orderTotal ? formatCurrency(orderTotal) : '—'}</TableCell>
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
                );
              })}
              {recentCalls.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                    No calls yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
