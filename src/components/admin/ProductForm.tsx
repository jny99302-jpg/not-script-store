"use client";

import { FormEvent, useMemo, useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirebaseStorage } from "@/lib/firebase/client";

export type ProductFormValue = {
  title: string;
  description: string;
  priceSar: number;
  active: boolean;
  imageUrl?: string;
};

export function ProductForm({
  initial,
  productId,
  onSave,
  saving,
}: {
  initial?: Partial<ProductFormValue>;
  productId: string;
  saving: boolean;
  onSave: (value: ProductFormValue) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [priceSar, setPriceSar] = useState<number>(initial?.priceSar ?? 0);
  const [active, setActive] = useState<boolean>(initial?.active ?? true);
  const [imageUrl] = useState<string | undefined>(initial?.imageUrl);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => title.trim().length > 1 && priceSar >= 0, [title, priceSar]);

  const uploadIfNeeded = async (): Promise<string | undefined> => {
    if (!file) return imageUrl;
    const storagePath = `products/${productId}/${Date.now()}-${file.name}`;
    const r = ref(getFirebaseStorage(), storagePath);
    const snap = await uploadBytes(r, file);
    return getDownloadURL(snap.ref);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);
    try {
      const nextImageUrl = await uploadIfNeeded();
      await onSave({
        title: title.trim(),
        description: description.trim(),
        priceSar: Number(priceSar),
        active,
        imageUrl: nextImageUrl,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "فشل الحفظ");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="text-xs font-bold text-white/70">اسم المنتج</span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white/30"
          placeholder="مثال: تيشيرت Not script"
          required
        />
      </label>

      <label className="block">
        <span className="text-xs font-bold text-white/70">الوصف</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white/30"
          placeholder="وصف مختصر…"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold text-white/70">السعر (SAR)</span>
          <input
            dir="ltr"
            type="number"
            step="0.01"
            value={priceSar}
            onChange={(e) => setPriceSar(Number(e.target.value))}
            className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white/30"
            required
          />
        </label>

        <label className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          <span className="text-sm font-black text-white">مفعّل</span>
        </label>
      </div>

      <div className="ns-surface rounded-3xl p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-black text-white">صورة المنتج</div>
            <div className="mt-1 text-xs text-white/60">رفع صورة إلى Firebase Storage.</div>
          </div>
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt="preview" className="h-16 w-16 rounded-2xl object-cover" />
          ) : null}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="mt-3 w-full text-sm text-white/70 file:mr-4 file:rounded-xl file:border-0 file:bg-white file:px-4 file:py-2 file:text-xs file:font-black file:text-black"
        />
      </div>

      {error ? <div className="text-sm text-white/80">خطأ: {error}</div> : null}

      <button
        disabled={!canSubmit || saving}
        className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-black text-black disabled:opacity-60"
      >
        {saving ? "جاري الحفظ…" : "حفظ"}
      </button>
    </form>
  );
}
