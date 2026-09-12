import React, { forwardRef, useImperativeHandle, useRef, useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

export const RealMap = forwardRef(({
  region = { latitude: 51.5150, longitude: -0.1280, latitudeDelta: 0.08, longitudeDelta: 0.08 },
  events = [],
  selectedEvent,
  onSelectEvent,
  style,
}, ref) => {
  const iframeRef = useRef(null);

  useImperativeHandle(ref, () => ({
    animateToRegion: (newRegion) => {
      try {
        iframeRef.current?.contentWindow?.postMessage({
          type: 'SET_VIEW',
          lat: newRegion.latitude,
          lng: newRegion.longitude,
          zoom: 14,
        }, '*');
      } catch (e) {
        console.warn('Error sending view to web map:', e);
      }
    },
  }));

  // Handle messages from iframe (e.g. marker clicks)
  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data && e.data.type === 'EVENT_CLICKED') {
        const found = events.find((ev) => ev.id === e.data.id);
        if (found) {
          onSelectEvent?.(found);
        }
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('message', handleMessage);
      return () => window.removeEventListener('message', handleMessage);
    }
  }, [events, onSelectEvent]);

  // Generate self-contained Leaflet HTML with OpenStreetMap tiles
  const htmlContent = useMemo(() => {
    const eventsJson = JSON.stringify(events.map(ev => ({
      id: ev.id,
      title: ev.title,
      location: ev.location,
      price: ev.price,
      color: ev.color || '#5669FF',
      lat: ev.latitude,
      lng: ev.longitude,
    })));

    const selectedId = selectedEvent ? selectedEvent.id : '';

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { box-sizing: border-box; }
    body, html, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #F2F1EA; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .custom-marker {
      width: 36px;
      height: 36px;
      border-radius: 18px;
      border: 3px solid #FFFFFF;
      box-shadow: 0 4px 10px rgba(36, 42, 85, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .custom-marker:hover {
      transform: scale(1.18);
    }
    .custom-marker.selected {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      border: 4px solid #FFFFFF;
      transform: scale(1.2);
      box-shadow: 0 6px 16px rgba(36, 42, 85, 0.5);
    }
    .marker-dot {
      width: 10px;
      height: 10px;
      border-radius: 5px;
      background: #FFFFFF;
    }
    .custom-marker.selected .marker-dot {
      width: 12px;
      height: 12px;
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const events = ${eventsJson};
    let selectedId = "${selectedId}";
    
    const map = L.map('map', {
      zoomControl: false,
      attributionControl: false
    }).setView([${region.latitude}, ${region.longitude}], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    const markersMap = {};

    function renderMarkers() {
      events.forEach(ev => {
        const isSelected = ev.id === selectedId;
        const icon = L.divIcon({
          className: '',
          html: '<div class="custom-marker ' + (isSelected ? 'selected' : '') + '" style="background-color: ' + ev.color + '"><div class="marker-dot"></div></div>',
          iconSize: [isSelected ? 44 : 36, isSelected ? 44 : 36],
          iconAnchor: [isSelected ? 22 : 18, isSelected ? 22 : 18]
        });

        const marker = L.marker([ev.lat, ev.lng], { icon: icon }).addTo(map);
        marker.on('click', () => {
          selectedId = ev.id;
          window.parent.postMessage({ type: 'EVENT_CLICKED', id: ev.id }, '*');
        });
        markersMap[ev.id] = marker;
      });
    }

    renderMarkers();

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'SET_VIEW') {
        map.flyTo([e.data.lat, e.data.lng], e.data.zoom || 14, { duration: 0.8 });
      }
    });
  </script>
</body>
</html>`;
  }, [events, selectedEvent, region]);

  return (
    <View style={[styles.container, style]}>
      <iframe
        ref={iframeRef}
        srcDoc={htmlContent}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          outline: 'none',
        }}
        title="Real Map"
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F2F1EA',
  },
});

export default RealMap;
