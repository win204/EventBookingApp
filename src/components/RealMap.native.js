import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { appColors } from '../constants/appColors';

export const RealMap = forwardRef(({
  region,
  events = [],
  selectedEvent,
  onSelectEvent,
  onRegionChangeComplete,
  style,
}, ref) => {
  const mapRef = useRef(null);

  useImperativeHandle(ref, () => ({
    animateToRegion: (newRegion, duration = 600) => {
      mapRef.current?.animateToRegion(newRegion, duration);
    },
  }));

  return (
    <MapView
      ref={mapRef}
      provider={PROVIDER_DEFAULT}
      style={style || StyleSheet.absoluteFillObject}
      initialRegion={region}
      onRegionChangeComplete={onRegionChangeComplete}
      showsUserLocation={false}
      showsCompass={false}
      showsMyLocationButton={false}
      rotateEnabled={true}
      pitchEnabled={true}
    >
      {events.map((event) => {
        const isSelected = selectedEvent?.id === event.id;
        return (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.latitude,
              longitude: event.longitude,
            }}
            title={event.title}
            description={`${event.location} • ${event.price}`}
            onPress={() => onSelectEvent?.(event)}
          >
            <View
              style={[
                styles.marker,
                { backgroundColor: event.color || appColors.primary },
                isSelected && styles.markerSelected,
              ]}
            >
              <View style={[styles.markerDot, isSelected && styles.markerDotSelected]} />
            </View>
          </Marker>
        );
      })}
    </MapView>
  );
});

const styles = StyleSheet.create({
  marker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#242A55',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  markerSelected: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    transform: [{ scale: 1.15 }],
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 9,
  },
  markerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  markerDotSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
});

export default RealMap;
