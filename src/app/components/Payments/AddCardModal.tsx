import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (method: {
    userId: string;
    provider: string;
    providerId: string;
    last4: string;
    brand: string;
    expMonth: number;
    expYear: number;
    isDefault: boolean;
  }) => void;
};

export function AddCardModal({ open, onClose, onAdd }: Props) {
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [exp, setExp] = useState('12/25');
  const [cvc, setCvc] = useState('123');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // In a real implementation, call Stripe.js to tokenize the card and send the token to server.
    // Here we simulate tokenization and return a providerId.
    const providerId = `pm_fake_${Date.now()}`;
    const last4 = cardNumber.replace(/\s+/g, '').slice(-4);
    const [expMonthStr, expYearStr] = exp.split('/');

    onAdd({
      userId: 'user_1',
      provider: 'stripe',
      providerId,
      last4,
      brand: 'Visa',
      expMonth: Number(expMonthStr) || 0,
      expYear: 2000 + (Number(expYearStr) || 0),
      isDefault: true,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <form onSubmit={handleSubmit} className="bg-background p-6 rounded-lg w-96">
        <h3 className="text-lg font-semibold mb-4">Add Card</h3>
        <div className="space-y-3">
          <div>
            <Label>Card Number</Label>
            <Input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>Expiry (MM/YY)</Label>
              <Input value={exp} onChange={(e) => setExp(e.target.value)} />
            </div>
            <div>
              <Label>CVC</Label>
              <Input value={cvc} onChange={(e) => setCvc(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Card</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
