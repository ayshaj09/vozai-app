import React, { useMemo, useState } from 'react';
import { Plus, Code2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx';
import { Button } from '@/components/ui/button.jsx';
import MenuItemCard from '@/components/dashboard/MenuItemCard.jsx';
import MenuItemFormDialog from '@/components/dashboard/MenuItemFormDialog.jsx';
import SystemPromptDrawer from '@/components/dashboard/SystemPromptDrawer.jsx';
import { menuCategories, menuItems as initialMenuItems } from '@/lib/dummyData.js';

export default function Menu() {
  const [items, setItems] = useState(initialMenuItems);
  const [category, setCategory] = useState(menuCategories[0]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [jsonOpen, setJsonOpen] = useState(false);

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === category),
    [items, category]
  );

  const handleToggleStock = (item) => {
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, isAvailable: !i.isAvailable } : i))
    );
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const handleSave = (data) => {
    if (editingItem) {
      setItems((prev) => prev.map((i) => (i.id === editingItem.id ? { ...i, ...data } : i)));
    } else {
      setItems((prev) => [...prev, { ...data, id: `itm_${Date.now()}` }]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-stone-100">Menu &amp; Inventory</h1>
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

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="flex-wrap">
          {menuCategories.map((cat) => (
            <TabsTrigger key={cat} value={cat}>
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} onToggleStock={handleToggleStock} onEdit={handleEdit} />
        ))}
        {filteredItems.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
            No items in this category yet.
          </p>
        )}
      </div>

      <MenuItemFormDialog open={formOpen} onOpenChange={setFormOpen} item={editingItem} onSave={handleSave} />
      <SystemPromptDrawer open={jsonOpen} onOpenChange={setJsonOpen} items={items} />
    </div>
  );
}
