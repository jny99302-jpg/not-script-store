"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthUser } from "@/lib/auth";

export default function AdminLoginPage() {
  const auth = useAuthUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await auth.signIn(email, password);
      router.push("/admin");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "فشل تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md ns-surface rounded-3xl p-8">
      <h2 className="text-2xl font-black text-white">تسجيل دخول لوحة التحكم</h2>
      <p className="mt-2 text-sm text-white/70">
        استخدم حساب Firebase Auth (Email/Password).
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block">
          <span className="text-xs font-bold text-white/70">الإيميل</span>
          <input
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white/30"
            placeholder="admin@example.com"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold text-white/70">كلمة المرور</span>
          <input
            dir="ltr"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white/30"
            required
          />
        </label>

        {error ? <div className="text-sm text-white/80">خطأ: {error}</div> : null}

        <button
          disabled={loading}
          className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-black text-black disabled:opacity-60"
        >
          {loading ? "جاري الدخول…" : "دخول"}
        </button>
      </form>

      <div className="mt-6 text-sm text-white/70">
        <Link className="font-black text-white underline" href="/admin">
          رجوع
        </Link>
      </div>
    </div>
  );
}

