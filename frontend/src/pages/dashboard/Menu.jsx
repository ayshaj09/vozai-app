import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Code2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx';
import { Button } from '@/components/ui/button.jsx';
import MenuItemCard from '@/components/dashboard/MenuItemCard.jsx';
import MenuItemFormDialog from '@/components/dashboard/MenuItemFormDialog.jsx';
import SystemPromptDrawer from '@/components/dashboard/SystemPromptDrawer.jsx';
import api from '@/lib/api';

// Mongo's MenuItem.category is free-text (no fixed enum) so this platform
// can serve any kind of restaurant, not just one demo pizzeria -- category
// tabs/options are derived from whatever categories this restaurant's own
// menu items actually use, not a hardcoded global list.
function categoriesFrom(items) {
  const seen = new Set();
  const ordered = [];
  for (const item of items) {
    if (item.category && !seen.has(item.category)) {
      seen.add(item.category);
      ordered.push(item.category);
    }
  }
  return ordered;
}

export default function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [category, setCategory] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [jsonOpen, setJsonOpen] = useState(false);

  const categories = useMemo(() => categoriesFrom(items), [items]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/menu');
        if (cancelled) return;
        const normalized = data.map((item) => ({ ...item, id: item._id }));
        setItems(normalized);
        setCategory((current) => current ?? categoriesFrom(normalized)[0] ?? null);
      } catch (err) {
        if (!cancelled) setLoadError(err?.response?.data?.message || 'Could not load the menu.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === category),
    [items, category]
  );

  const handleToggleStock = async (item) => {
    const { data } = await api.put(`/menu/${item.id}/toggle-stock`);
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...data, id: data._id } : i)));
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const handleSave = async (formData) => {
    if (editingItem) {
      const { data } = await api.put(`/menu/${editingItem.id}`, formData);
      setItems((prev) => prev.map((i) => (i.id === editingItem.id ? { ...data, id: data._id } : i)));
    } else {
      const { data } = await api.post('/menu', formData);
      const created = { ...data, id: data._id };
      setItems((prev) => [...prev, created]);
      setCategory((current) => current ?? created.category);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-neutral-900">Menu &amp; Inventory</h1>
          <p className="text-sm text-muted-foreground">
            Toggle stock instantly — changes push straight to the voice agent.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setJsonOpen(true)}>
            <Code2 className="h-4 w-4" />
            View JSON Payload
          </Button>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4" />
            Add Item
          </Button>
        </div>
      </div>

      {loadError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {loadError}
        </p>
      )}

      {!loading && categories.length > 0 && (
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="flex-wrap">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onToggleStock={handleToggleStock} onEdit={handleEdit} />
        ))}
        {!loading && filteredItems.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
            No items in this category yet.
          </p>
        )}
      </div>

      <MenuItemFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        item={editingItem}
        categories={categories}
        onSave={handleSave}
      />
      <SystemPromptDrawer open={jsonOpen} onOpenChange={setJsonOpen} items={items} />
    </div>
  );
}
