import { useEffect, useState } from 'react';
import type { PaymentMethod } from '../types';

export function usePayments(userId?: string) {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);

  useEffect(() => {
    // Load saved methods (stub). Replace with API call.
    const demo: PaymentMethod[] = [
      {
        id: 'local_pm_1',
        userId: userId || 'user_1',
        provider: 'stripe',
        providerId: 'pm_1_fake',
        last4: '4242',
        brand: 'Visa',
        expMonth: 12,
        expYear: 2025,
        isDefault: true,
        createdAt: new Date(),
      },
    ];
    setMethods(demo);
  }, [userId]);

  const addMethod = (m: Omit<PaymentMethod, 'id' | 'createdAt'>) => {
    const newMethod: PaymentMethod = {
      ...m,
      id: `local_pm_${Date.now()}`,
      createdAt: new Date(),
    };
    setMethods((s) => [newMethod, ...s.map((x) => ({ ...x, isDefault: false }))]);
    return newMethod;
  };

  const removeMethod = (id: string) => {
    setMethods((s) => s.filter((m) => m.id !== id));
  };

  const setDefault = (id: string) => {
    setMethods((s) => s.map((m) => ({ ...m, isDefault: m.id === id })));
  };

  return { methods, addMethod, removeMethod, setDefault } as const;
}
