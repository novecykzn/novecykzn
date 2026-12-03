"use client";

import { useState } from "react";
import { removeLineItem, updateLineQuantity } from "../actions";

type Item = {
  id: string;
  name: string;
  quantity: number;
  unit: number;
  total: number;
};

function formatZar(cents: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  }).format(cents / 100);
}

export function CartClient({ items }: { items: Item[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((i) => (
        <Line key={i.id} item={i} />
      ))}
    </ul>
  );
}

function Line({ item }: { item: Item }) {
  const [qty, setQty] = useState(item.quantity);
  const [busy, setBusy] = useState(false);

  async function saveQty() {
    setBusy(true);
    await updateLineQuantity(item.id, qty);
    setBusy(false);
  }

  async function remove() {
    setBusy(true);
    await removeLineItem(item.id);
    setBusy(false);
  }

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-[color:var(--color-border)] bg-white px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:py-3">
      <div className="min-w-0">
        <p className="font-medium text-novecy-navy">{item.name}</p>
        <p className="text-xs text-novecy-grey">Unit {formatZar(item.unit)}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--color-border)] pt-3 sm:justify-end sm:border-0 sm:pt-0">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-16 rounded border border-[color:var(--color-border)] px-2 py-1.5 text-sm"
          />
          <button
            type="button"
            disabled={busy}
            onClick={saveQty}
            className="rounded-full border border-[color:var(--color-border)] px-3 py-1.5 text-sm font-medium text-novecy-navy hover:border-novecy-navy hover:text-novecy-blue"
          >
            Update
          </button>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm font-semibold text-novecy-navy">{formatZar(item.total)}</p>
          <button
            type="button"
            disabled={busy}
            onClick={remove}
            className="text-sm text-red-700 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
