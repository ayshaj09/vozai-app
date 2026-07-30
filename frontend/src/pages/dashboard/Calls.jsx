import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input.jsx';
import { Select } from '@/components/ui/select.jsx';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table.jsx';
import { Button } from '@/components/ui/button.jsx';
import StatusBadge from '@/components/dashboard/StatusBadge.jsx';
import TranscriptDrawer from '@/components/dashboard/TranscriptDrawer.jsx';
import api from '@/lib/api';
import { formatCurrency, formatDuration, formatClockTime } from '@/lib/utils';

export default function Calls() {
  const location = useLocation();
  const [callLogs, setCallLogs] = useState([]);
  const [loadError, setLoadError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCall, setSelectedCall] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // CallLog has no orderTotal of its own (only Order does, linked via
        // callLogId) -- fetch both and join client-side so the table can
        // still show a per-call total, same as before.
        const [callsRes, ordersRes] = await Promise.all([api.get('/calls'), api.get('/orders')]);
        if (cancelled) return;
        const totalByCallLogId = new Map(
          ordersRes.data.filter((o) => o.callLogId).map((o) => [o.callLogId, o.totalAmount])
        );
        const normalized = callsRes.data.map((call) => ({
          ...call,
          id: call._id,
          orderTotal: totalByCallLogId.get(call._id) || 0,
        }));
        setCallLogs(normalized);
      } catch (err) {
        if (!cancelled) setLoadError(err?.response?.data?.message || 'Could not load call logs.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const openCallId = location.state?.openCallId;
    if (openCallId) {
      const call = callLogs.find((c) => c.id === openCallId);
      if (call) {
        setSelectedCall(call);
        setDrawerOpen(true);
      }
    }
  }, [location.state, callLogs]);

  const filtered = useMemo(() => {
    return callLogs.filter((call) => {
      const matchesSearch = (call.customerPhone || '').toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || call.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [callLogs, search, statusFilter]);

  const openCall = (call) => {
    setSelectedCall(call);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-neutral-900">Call Logs &amp; Transcripts</h1>
        <p className="text-sm text-muted-foreground">Every call VOZ AI has handled for your line.</p>
      </div>

      {loadError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {loadError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by phone number…"
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-48">
          <option value="all">All statuses</option>
          <option value="completed">Completed</option>
          <option value="transferred">Transferred</option>
          <option value="failed">Missed</option>
        </Select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Order Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((call) => (
              <TableRow key={call.id}>
                <TableCell className="whitespace-nowrap text-neutral-500">
                  {formatClockTime(call.createdAt)}
                </TableCell>
                <TableCell className="font-mono text-xs sm:text-sm">{call.customerPhone}</TableCell>
                <TableCell>{formatDuration(call.durationSeconds)}</TableCell>
                <TableCell>{call.orderTotal ? formatCurrency(call.orderTotal) : '—'}</TableCell>
                <TableCell>
                  <StatusBadge status={call.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => openCall(call)}>
                    Transcript
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                  No calls match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <TranscriptDrawer open={drawerOpen} onOpenChange={setDrawerOpen} call={selectedCall} />
    </div>
  );
}
