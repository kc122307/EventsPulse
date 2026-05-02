import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { categoryColors } from '../utils/categoryColors';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom category marker
const createCategoryIcon = (category, isSelected) => L.divIcon({
  html: `<div style="
    width: 36px; height: 36px; border-radius: 50%;
    background: ${categoryColors[category]?.color || '#7c3aed'};
    border: ${isSelected ? '3px solid white' : '2px solid rgba(255,255,255,0.4)'};
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
    transition: all 0.2s ease;
  ">${categoryColors[category]?.icon || '📍'}</div>`,
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -40],
});

// FlyTo component
const FlyToMarker = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 14, { duration: 1.2 });
  }, [position, map]);
  return null;
};

const MapView = ({ events, selectedEventId, onMarkerClick, userLocation }) => {
  const selectedEvent = events.find(e => e._id === selectedEventId);

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-white/5 relative bg-dark-800">
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {selectedEvent && (
          <FlyToMarker position={[selectedEvent.latitude, selectedEvent.longitude]} />
        )}

        {userLocation?.lat && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={L.divIcon({
              html: `<div class="relative">
                <div class="absolute -inset-2 bg-blue-500/30 rounded-full animate-ping"></div>
                <div style="width:16px;height:16px;border-radius:50%;background:#3b82f6;border:3px solid white;box-shadow:0 0 10px rgba(59,130,246,0.5)"></div>
              </div>`,
              className: '', iconSize: [16, 16], iconAnchor: [8, 8]
            })}
          >
            <Popup><span style={{ color: '#111' }}>You are here</span></Popup>
          </Marker>
        )}

        <MarkerClusterGroup chunkedLoading>
          {events.map(event => (
            <Marker
              key={event._id}
              position={[event.latitude, event.longitude]}
              icon={createCategoryIcon(event.category, event._id === selectedEventId)}
              eventHandlers={{ 
                click: () => onMarkerClick && onMarkerClick(event._id) 
              }}
            >
              <Popup className="custom-popup">
                <div className="min-w-[200px] p-2">
                  <img 
                    src={event.image || '/placeholder-event.jpg'} 
                    alt={event.title}
                    className="w-full h-24 object-cover rounded-lg mb-2"
                  />
                  <h4 className="text-white font-bold text-sm mb-1 leading-tight">{event.title}</h4>
                  <p className="text-gray-400 text-[10px] mb-2">{event.city}</p>
                  <a 
                    href={`/events/${event._id}`} 
                    className="text-accent-purple-light text-xs font-bold hover:underline"
                  >
                    View Details →
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default MapView;
