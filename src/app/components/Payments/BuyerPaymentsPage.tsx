import { useState } from 'react';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { AddCardModal } from './AddCardModal';
import { usePayments } from '../../hooks/usePayments';

export function BuyerPaymentsPage() {
  const { methods, addMethod, removeMethod, setDefault } = usePayments('user_1');
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = () => setShowAdd(true);

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
          <CardDescription>Manage saved cards and payment methods for your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {methods.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{m.brand} •••• {m.last4}</div>
                  <div className="text-xs text-muted-foreground">{m.isDefault ? 'Default' : ''}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => removeMethod(m.id)}>Remove</Button>
                  {!m.isDefault && (
                    <Button size="sm" onClick={() => setDefault(m.id)}>Set default</Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <Button onClick={handleAdd}>Add Card</Button>
          </div>
        </CardContent>
      </Card>

      <AddCardModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={(m) => {
          addMethod({
            userId: m.userId,
            provider: m.provider,
            providerId: m.providerId,
            last4: m.last4,
            brand: m.brand,
            expMonth: m.expMonth,
            expYear: m.expYear,
            isDefault: true,
          });
        }}
      />
    </div>
  );
}
