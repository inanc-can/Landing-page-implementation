import { useState, useRef, useEffect } from 'react';
import { Star, MapPin, Package, X, ZoomIn, ZoomOut } from 'lucide-react';

interface Listing {
  id: string;
  name: string;
  image: string;
  quality: 'A' | 'B' | 'C';
  pricePerKg: number;
  quantityRemaining: number;
  unit: string;
  pickupDeadline: Date;
  seller: {
    name: string;
    rating: number;
  };
  category: string;
  distance: number;
  isGroupBuy: boolean;
  location: { lat: number; lng: number };
}

interface MapViewProps {
  listings: Listing[];
}

const TILE_SIZE = 256;
const INITIAL_ZOOM = 12;

export function MapView({ listings }: MapViewProps) {
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [zoom, setZoom] = useState(INITIAL_ZOOM);
  const [center, setCenter] = useState({ lat: 48.1351, lng: 11.5820 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const mapRef = useRef<HTMLDivElement>(null);

  const latToY = (lat: number, zoom: number) => {
    const latRad = (lat * Math.PI) / 180;
    return (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * Math.pow(2, zoom) * TILE_SIZE;
  };

  const lngToX = (lng: number, zoom: number) => {
    return ((lng + 180) / 360) * Math.pow(2, zoom) * TILE_SIZE;
  };

  const getMarkerPosition = (lat: number, lng: number) => {
    if (!mapRef.current) return { x: 0, y: 0 };

    const mapWidth = mapRef.current.clientWidth;
    const mapHeight = mapRef.current.clientHeight;

    const centerX = lngToX(center.lng, zoom);
    const centerY = latToY(center.lat, zoom);

    const pointX = lngToX(lng, zoom);
    const pointY = latToY(lat, zoom);

    const x = mapWidth / 2 + (pointX - centerX);
    const y = mapHeight / 2 + (pointY - centerY);

    return { x, y };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    const scale = Math.pow(2, zoom);
    const dlng = -dx / (scale * TILE_SIZE / 360);
    const newLat = center.lat + (dy / (scale * TILE_SIZE)) * 360;
    const dlat = newLat - center.lat;

    setCenter({
      lat: center.lat + dlat,
      lng: center.lng + dlng,
    });

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 1, 18));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 1, 8));
  };

  const getTileUrl = (x: number, y: number, z: number) => {
    return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  };

  const getTilesToRender = () => {
    if (!mapRef.current) return [];

    const mapWidth = mapRef.current.clientWidth;
    const mapHeight = mapRef.current.clientHeight;

    const centerTileX = Math.floor(lngToX(center.lng, zoom) / TILE_SIZE);
    const centerTileY = Math.floor(latToY(center.lat, zoom) / TILE_SIZE);

    const tilesX = Math.ceil(mapWidth / TILE_SIZE) + 2;
    const tilesY = Math.ceil(mapHeight / TILE_SIZE) + 2;

    const tiles = [];
    for (let i = -Math.floor(tilesX / 2); i < Math.ceil(tilesX / 2); i++) {
      for (let j = -Math.floor(tilesY / 2); j < Math.ceil(tilesY / 2); j++) {
        const tileX = centerTileX + i;
        const tileY = centerTileY + j;

        const maxTile = Math.pow(2, zoom);
        if (tileX >= 0 && tileX < maxTile && tileY >= 0 && tileY < maxTile) {
          tiles.push({ x: tileX, y: tileY, z: zoom });
        }
      }
    }

    return tiles;
  };

  const getTilePosition = (tileX: number, tileY: number) => {
    if (!mapRef.current) return { left: 0, top: 0 };

    const mapWidth = mapRef.current.clientWidth;
    const mapHeight = mapRef.current.clientHeight;

    const centerX = lngToX(center.lng, zoom);
    const centerY = latToY(center.lat, zoom);

    const tileCenterX = (tileX + 0.5) * TILE_SIZE;
    const tileCenterY = (tileY + 0.5) * TILE_SIZE;

    return {
      left: mapWidth / 2 + (tileCenterX - centerX) - TILE_SIZE / 2,
      top: mapHeight / 2 + (tileCenterY - centerY) - TILE_SIZE / 2,
    };
  };

  const tiles = getTilesToRender();

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 border-b">
        <h3 className="text-xl font-semibold text-gray-900 mb-1">Munich Market Area</h3>
        <p className="text-sm text-gray-600">Drag to pan, use controls to zoom</p>
      </div>
      <div
        ref={mapRef}
        className="relative h-[600px] overflow-hidden bg-gray-100 cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Map tiles */}
        {tiles.map((tile) => {
          const pos = getTilePosition(tile.x, tile.y);
          return (
            <img
              key={`${tile.z}-${tile.x}-${tile.y}`}
              src={getTileUrl(tile.x, tile.y, tile.z)}
              alt=""
              className="absolute pointer-events-none select-none"
              style={{
                left: `${pos.left}px`,
                top: `${pos.top}px`,
                width: `${TILE_SIZE}px`,
                height: `${TILE_SIZE}px`,
              }}
              draggable={false}
            />
          );
        })}

        {/* Markers */}
        {listings.map((listing) => {
          const pos = getMarkerPosition(listing.location.lat, listing.location.lng);
          return (
            <button
              key={listing.id}
              onClick={() => setSelectedListing(listing)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group transition-transform hover:scale-110 z-10"
              style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
            >
              <div
                className={`w-10 h-10 rounded-full border-3 shadow-lg flex items-center justify-center ${
                  listing.isGroupBuy
                    ? 'bg-purple-500 border-white'
                    : 'bg-blue-500 border-white'
                }`}
              >
                <Package className="w-5 h-5 text-white" />
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 text-sm">
                <div className="font-semibold">{listing.name}</div>
                <div className="text-xs text-gray-300">€{listing.pricePerKg}/kg • {listing.seller.name}</div>
              </div>
            </button>
          );
        })}

        {/* Zoom controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <button
            onClick={handleZoomIn}
            className="bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
          >
            <ZoomIn className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={handleZoomOut}
            className="bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
          >
            <ZoomOut className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Selected listing popup */}
        {selectedListing && (
          <div className="absolute bottom-6 left-6 right-6 bg-white rounded-lg shadow-2xl p-4 max-w-md mx-auto z-30">
            <button
              onClick={() => setSelectedListing(null)}
              className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex gap-4">
              <img
                src={selectedListing.image}
                alt={selectedListing.name}
                className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 mb-2 pr-6">{selectedListing.name}</h4>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-2xl font-bold text-gray-900">
                    €{selectedListing.pricePerKg.toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-600">/kg</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Seller:</span>
                    <span className="font-medium text-gray-900">{selectedListing.seller.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-gray-900">{selectedListing.seller.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Distance:</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-gray-600" />
                      <span className="font-medium text-gray-900">{selectedListing.distance} km</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Remaining:</span>
                    <span className="font-medium text-gray-900">
                      {selectedListing.quantityRemaining} {selectedListing.unit}
                    </span>
                  </div>
                  {selectedListing.isGroupBuy && (
                    <div className="mt-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-xs font-medium text-center">
                      Group Buy Available
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
