import React, { useEffect, useState } from 'react';
import { Inbox, Flame, PackageCheck } from 'lucide-react';
import OrderCard from '@/components/dashboard/OrderCard.jsx';
import api from '@/lib/api';

const columns = [
  { key: 'new', title: 'New Orders', icon: Inbox },
  { key: 'preparing', title: 'Preparing', icon: Flame },
  { key: 'completed', title: 'Ready for Pickup', icon: PackageCheck },
];

export default function Kitchen() {
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/orders');
        if (!cancelled) setOrders(data.map((o) => ({ ...o, id: o._id })));
      } catch (err) {
        if (!cancelled) setLoadError(err?.response?.data?.message || 'Could not load orders.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const advance = async (id, status) => {
    const { data } = await api.patch(`/orders/${id}/status`, { status });
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...data, id: data._id } : o)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Kitchen Display System</h1>
        <p className="text-sm text-muted-foreground">
          Orders transcribed by VOZ AI, sorted by stage.
        </p>
      </div>

      {loadError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {loadError}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {columns.map((col) => {
          const columnOrders = orders.filter((o) => o.status === col.key);
          return (
            <div key={col.key} className="flex flex-col gap-3 rounded-3xl border border-white/60 bg-white/40 p-3 backdrop-blur-xl">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <col.icon className="h-4 w-4 text-accent" />
                  {col.title}
                </div>
                <span className="rounded-full bg-black/5 px-2 py-0.5 text-xs text-muted-foreground">
                  {columnOrders.length}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {columnOrders.map((order) => (
                  <OrderCard key={order.id} order={order} onAdvance={advance} />
                ))}
                {columnOrders.length === 0 && (
                  <p className="py-8 text-center text-xs text-muted-foreground">No orders here.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
