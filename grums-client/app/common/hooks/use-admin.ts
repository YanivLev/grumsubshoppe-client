'use client';

import { useEffect, useState } from 'react';

export type AdminInfo = { name: string; role: string };

export default function useAdmin() {
  const [admin, setAdmin] = useState<AdminInfo | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/auth/clover/admin');
        const data = await res.json();
        setAdmin(data.admin);
      } catch {
        setAdmin(null);
      }
    }
    load();
  }, []);

  return admin;
}