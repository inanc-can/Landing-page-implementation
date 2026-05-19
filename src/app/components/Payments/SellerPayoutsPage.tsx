import { useState } from 'react';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

export function SellerPayoutsPage() {
  const [iban, setIban] = useState('');
  const [status, setStatus] = useState<'connected' | 'pending' | 'verification_required' | 'not_connected'>('not_connected');

  const handleConnect = () => {
    // Stub: open Stripe Connect flow
    alert('Connect to Stripe (stub)');
  };

  const handleSave = () => {
    // Stub: save payout preferences
    alert('Payout settings saved (stub)');
  };

  return (
    <div className="p-4 lg:p-6 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Payout Settings</CardTitle>
          <CardDescription>Configure how you receive payouts from sales.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Payout Provider</Label>
            <div className="flex items-center gap-3">
              <div className="text-sm text-muted-foreground">Stripe Connect</div>
              <div className="ml-auto">
                <Button onClick={handleConnect} size="sm">Connect</Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Status: <span className="font-medium">{status}</span></p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="iban">IBAN (optional)</Label>
            <Input id="iban" value={iban} onChange={(e) => setIban(e.target.value)} placeholder="DE12 3456 7890 1234 5678 90" />
            <p className="text-xs text-muted-foreground">Optional: used for direct bank transfers when needed.</p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="ghost" asChild>
              <Link to="/seller/settings">Back</Link>
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
