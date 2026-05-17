import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { MapPin, ExternalLink } from 'lucide-react';

interface LocationMapProps {
  latitude: number;
  longitude: number;
  onLocationChange: (lat: number, lng: number) => void;
}

export function LocationMap({ latitude, longitude, onLocationChange }: LocationMapProps) {
  const handleLatitudeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= -90 && value <= 90) {
      onLocationChange(value, longitude);
    }
  };

  const handleLongitudeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= -180 && value <= 180) {
      onLocationChange(latitude, value);
    }
  };

  const openInMaps = () => {
    window.open(`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`, '_blank');
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser. Please enter coordinates manually or use the "View on Map" button.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationChange(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        let message = 'Unable to get your location. ';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            message += 'Location permission was denied. Please enable location access in your browser settings or enter coordinates manually.';
            break;
          case error.POSITION_UNAVAILABLE:
            message += 'Location information is unavailable. Please enter coordinates manually.';
            break;
          case error.TIMEOUT:
            message += 'The request timed out. Please try again or enter coordinates manually.';
            break;
          default:
            message += 'Please enter coordinates manually or use the "View on Map" button.';
            break;
        }

        alert(message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="latitude">
            Latitude <span className="text-destructive">*</span>
          </Label>
          <Input
            id="latitude"
            type="number"
            step="0.000001"
            min="-90"
            max="90"
            value={latitude}
            onChange={handleLatitudeChange}
            placeholder="e.g., 48.135125"
            required
          />
          <p className="text-xs text-muted-foreground">
            Range: -90 to 90
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="longitude">
            Longitude <span className="text-destructive">*</span>
          </Label>
          <Input
            id="longitude"
            type="number"
            step="0.000001"
            min="-180"
            max="180"
            value={longitude}
            onChange={handleLongitudeChange}
            placeholder="e.g., 11.582010"
            required
          />
          <p className="text-xs text-muted-foreground">
            Range: -180 to 180
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={getCurrentLocation}
          className="flex-1"
        >
          <MapPin className="mr-2 h-4 w-4" />
          Use My Current Location
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={openInMaps}
          className="flex-1"
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          View on Map
        </Button>
      </div>

      <div className="rounded-lg border-2 border-muted-foreground/30 p-4 bg-muted/30">
        <p className="text-sm text-muted-foreground">
          <strong>How to find your coordinates:</strong>
        </p>
        <ol className="text-sm text-muted-foreground mt-2 space-y-1 list-decimal list-inside">
          <li>Click "Use My Current Location" if you're at your stand</li>
          <li>Or click "View on Map" to open OpenStreetMap</li>
          <li>Find your stand location on the map</li>
          <li>Right-click and select "Show address" to see coordinates</li>
          <li>Copy the coordinates back here</li>
        </ol>
      </div>
    </div>
  );
}
