import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
} from '@/components/ui/dialog.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';

function emptyItem(defaultCategory) {
  return {
    name: '',
    description: '',
    price: '',
    category: defaultCategory || '',
    isAvailable: true,
    modifiers: [],
  };
}

export default function MenuItemFormDialog({ open, onOpenChange, item, categories = [], onSave }) {
  const [form, setForm] = useState(() => emptyItem(categories[0]));

  useEffect(() => {
    setForm(item ? { ...item } : emptyItem(categories[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, open]);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const updateModifier = (idx, key, value) => {
    setForm((f) => {
      const modifiers = [...f.modifiers];
      modifiers[idx] = { ...modifiers[idx], [key]: value };
      return { ...f, modifiers };
    });
  };

  const addModifier = () => {
    setForm((f) => ({ ...f, modifiers: [...f.modifiers, { name: '', priceDelta: 0 }] }));
  };

  const removeModifier = (idx) => {
    setForm((f) => ({ ...f, modifiers: f.modifiers.filter((_, i) => i !== idx) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      price: parseFloat(form.price) || 0,
      modifiers: form.modifiers
        .filter((m) => m.name)
        .map((m) => ({ name: m.name, priceDelta: parseFloat(m.priceDelta) || 0 })),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)} className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{item ? 'Edit menu item' : 'Add menu item'}</DialogTitle>
          <DialogDescription>
            Changes sync to the live menu and the voice agent's system prompt instantly.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <DialogBody className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-500">Name</label>
              <Input value={form.name} onChange={update('name')} placeholder="Margherita Pizza" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-500">Description</label>
              <Textarea
                value={form.description}
                onChange={update('description')}
                placeholder="San Marzano tomato, fresh mozzarella, basil."
                className="min-h-[70px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-500">Price ($)</label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={update('price')}
                  placeholder="14.00"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-500">Category</label>
                <Input
                  list="menu-category-options"
                  value={form.category}
                  onChange={update('category')}
                  placeholder="Pizza"
                  required
                />
                <datalist id="menu-category-options">
                  {categories.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-500">Flavor/variant group (optional)</label>
                <Input
                  value={form.variantGroup || ''}
                  onChange={update('variantGroup')}
                  placeholder="Pepperoni Pizza"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-500">Size (optional)</label>
                <Input value={form.size || ''} onChange={update('size')} placeholder="Large" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              For items that come in multiple sizes/flavors (e.g. a pizza in Small/Medium/Large),
              create one menu item per size and give them the same flavor/variant group -- the
              voice agent will ask the caller which size they want.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-neutral-500">
                  Modifiers / Add-ons
                </label>
                <Button type="button" variant="ghost" size="sm" onClick={addModifier}>
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </Button>
              </div>
              {form.modifiers.length === 0 && (
                <p className="text-xs text-muted-foreground">No modifiers added yet.</p>
              )}
              <div className="space-y-2">
                {form.modifiers.map((mod, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Input
                      value={mod.name}
                      onChange={(e) => updateModifier(idx, 'name', e.target.value)}
                      placeholder="Extra Cheese"
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      step="0.01"
                      value={mod.priceDelta}
                      onChange={(e) => updateModifier(idx, 'priceDelta', e.target.value)}
                      placeholder="1.50"
                      className="w-24"
                    />
                    <button
                      type="button"
                      onClick={() => removeModifier(idx)}
                      className="rounded-md p-2 text-muted-foreground hover:bg-black/5 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{item ? 'Save changes' : 'Add item'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
