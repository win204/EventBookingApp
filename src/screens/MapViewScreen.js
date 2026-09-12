import React, { useState, useRef } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { appColors } from '../constants/appColors';
import { Text, RealMap } from '../components';

const { width } = Dimensions.get('window');

// Danh mục giống hệt HomeScreen để tạo trải nghiệm đồng bộ
const CATEGORIES = [
  {
    id: '1',
    title: 'Sports',
    color: '#F0635A',
    image: require('../../img/ball_icon.png'),
  },
  {
    id: '2',
    title: 'Music',
    color: '#F59762',
    image: require('../../img/music_icon.png'),
  },
  {
    id: '3',
    title: 'Food',
    color: '#29D697',
    image: require('../../img/food_icon.png'),
  },
  {
    id: '4',
    title: 'Art',
    color: '#46CDFB',
    image: null, // Sử dụng icon Art vẽ vector outline đồng bộ HomeScreen
  },
];

// Dữ liệu sự kiện với toạ độ GPS thật trên bản đồ
const MAP_EVENTS = [
  {
    id: 'concert',
    title: 'International Band Music Concert',
    date: '10 JUNE',
    time: '4:00 PM - 9:00 PM',
    location: '36 Guild Street, London',
    price: '$20.00',
    categoryId: '2', // Music
    color: '#5669FF',
    latitude: 51.5145,
    longitude: -0.0910,
  },
  {
    id: 'workshop',
    title: 'Design Workshop & UI Meetup',
    date: '15 JUNE',
    time: '2:00 PM - 5:00 PM',
    location: 'Soho, London',
    price: '$25.00',
    categoryId: '4', // Art
    color: '#46CDFB',
    latitude: 51.5136,
    longitude: -0.1365,
  },
  {
    id: 'food',
    title: 'Food Festival & Night Market',
    date: '18 JUNE',
    time: '6:00 PM - 10:30 PM',
    location: 'Camden Town, London',
    price: 'Free',
    categoryId: '3', // Food
    color: '#29D697',
    latitude: 51.5390,
    longitude: -0.1426,
  },
  {
    id: 'sports',
    title: 'Hyde Park Summer 5K Run',
    date: '20 JUNE',
    time: '7:30 AM - 11:00 AM',
    location: 'Hyde Park, London',
    price: '$15.00',
    categoryId: '1', // Sports
    color: '#F0635A',
    latitude: 51.5073,
    longitude: -0.1657,
  },
  {
    id: 'gala',
    title: 'Joash Gala Music Festival 2026',
    date: '25 JUNE',
    time: '5:00 PM - 11:00 PM',
    location: 'Covent Garden, London',
    price: '$30.00',
    categoryId: '2', // Music
    color: '#F59762',
    latitude: 51.5117,
    longitude: -0.1235,
  },
];

const INITIAL_REGION = {
  latitude: 51.5180,
  longitude: -0.1280,
  latitudeDelta: 0.075,
  longitudeDelta: 0.075,
};

export const MapViewScreen = ({ onNavigateHome, onEventPress }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(MAP_EVENTS[0]);
  const [currentRegion, setCurrentRegion] = useState(INITIAL_REGION);
  const mapRef = useRef(null);

  // Lọc sự kiện theo danh mục và tìm kiếm từ khoá
  const filteredEvents = MAP_EVENTS.filter((ev) => {
    const matchesCategory = selectedCategory ? ev.categoryId === selectedCategory : true;
    const matchesQuery = query.trim()
      ? ev.title.toLowerCase().includes(query.toLowerCase()) ||
        ev.location.toLowerCase().includes(query.toLowerCase())
      : true;
    return matchesCategory && matchesQuery;
  });

  // Chọn danh mục: bấm để lọc, bấm lại danh mục đang chọn để bỏ chọn (hiển thị tất cả)
  const handleCategoryPress = (catId) => {
    const nextCategory = selectedCategory === catId ? null : catId;
    setSelectedCategory(nextCategory);

    const matchingEvents = nextCategory
      ? MAP_EVENTS.filter((e) => e.categoryId === nextCategory)
      : MAP_EVENTS;

    if (matchingEvents.length > 0) {
      const target = matchingEvents[0];
      setSelectedEvent(target);
      animateToCoords(target.latitude, target.longitude);
    }
  };

  // Chọn sự kiện từ marker
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    animateToCoords(event.latitude, event.longitude);
  };

  // Di chuyển camera bản đồ mượt mà
  const animateToCoords = (lat, lng, zoomLevel = 0.04) => {
    const nextRegion = {
      latitude: lat,
      longitude: lng,
      latitudeDelta: zoomLevel,
      longitudeDelta: zoomLevel,
    };
    setCurrentRegion(nextRegion);
    mapRef.current?.animateToRegion(nextRegion, 600);
  };

  // Phóng to bản đồ (+)
  const handleZoomIn = () => {
    const nextRegion = {
      ...currentRegion,
      latitudeDelta: Math.max(0.008, currentRegion.latitudeDelta * 0.55),
      longitudeDelta: Math.max(0.008, currentRegion.longitudeDelta * 0.55),
    };
    setCurrentRegion(nextRegion);
    mapRef.current?.animateToRegion(nextRegion, 400);
  };

  // Thu nhỏ bản đồ (-)
  const handleZoomOut = () => {
    const nextRegion = {
      ...currentRegion,
      latitudeDelta: Math.min(0.25, currentRegion.latitudeDelta * 1.6),
      longitudeDelta: Math.min(0.25, currentRegion.longitudeDelta * 1.6),
    };
    setCurrentRegion(nextRegion);
    mapRef.current?.animateToRegion(nextRegion, 400);
  };

  // Căn giữa sự kiện đang chọn hoặc toàn bộ bản đồ
  const handleCenter = () => {
    if (selectedEvent) {
      animateToCoords(selectedEvent.latitude, selectedEvent.longitude);
    } else {
      animateToCoords(INITIAL_REGION.latitude, INITIAL_REGION.longitude, INITIAL_REGION.latitudeDelta);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Bản đồ thật (Real Map: native MapView trên iOS/Android, interactive Leaflet trên Web) */}
      <RealMap
        ref={mapRef}
        region={INITIAL_REGION}
        events={filteredEvents}
        selectedEvent={selectedEvent}
        onSelectEvent={handleSelectEvent}
      />

      {/* Lớp overlay chứa Tìm kiếm, Thanh Categories và Bộ điều khiển */}
      <SafeAreaView pointerEvents="box-none" style={styles.overlay}>
        {/* Hàng 1: Nút Back, Ô tìm kiếm và Nút định vị */}
        <View style={styles.searchRow}>
          <TouchableOpacity
            style={styles.roundControl}
            onPress={onNavigateHome}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../img/back.png')}
              style={styles.headerIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View style={styles.searchBox}>
            <Text
              text="🔍"
              size={14}
              style={styles.searchPrefix}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search events or places..."
              placeholderTextColor="#9A9BA7"
              style={styles.searchInput}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text text="✕" size={12} color="#9A9BA7" />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.roundControl}
            onPress={handleCenter}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../img/Navigation.png')}
              style={styles.headerIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Hàng 2: Thanh thể CATEGORIES giống hệt bên HomeScreen */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const iconTintColor = isSelected ? appColors.white : cat.color;

              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => handleCategoryPress(cat.id)}
                  activeOpacity={0.8}
                  style={[
                    styles.categoryItem,
                    {
                      backgroundColor: isSelected ? cat.color : appColors.white,
                    },
                  ]}
                >
                  {cat.image ? (
                    <Image
                      source={cat.image}
                      style={{
                        width: 17,
                        height: 17,
                        marginRight: 6,
                        tintColor: iconTintColor,
                      }}
                      resizeMode="contain"
                    />
                  ) : (
                    /* Art Icon vector vẽ theo style outline tối giản đồng bộ HomeScreen */
                    <View style={styles.artIconContainer}>
                      <View
                        style={[
                          styles.artPalette,
                          { borderColor: iconTintColor },
                        ]}
                      >
                        <View
                          style={[
                            styles.artHole,
                            { backgroundColor: iconTintColor },
                          ]}
                        />
                      </View>
                    </View>
                  )}
                  <Text
                    text={cat.title}
                    size={14}
                    weight="500"
                    color={isSelected ? appColors.white : '#8A8D9F'}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Bộ nút điều khiển zoom (+ / -) và định vị nổi trên bản đồ */}
        <View style={styles.mapControls}>
          <TouchableOpacity
            style={styles.mapControl}
            onPress={handleZoomIn}
            activeOpacity={0.75}
          >
            <Text text="+" size={22} weight="600" color={appColors.text} />
          </TouchableOpacity>
          <View style={styles.controlDivider} />
          <TouchableOpacity
            style={styles.mapControl}
            onPress={handleZoomOut}
            activeOpacity={0.75}
          >
            <Text text="−" size={22} weight="600" color={appColors.text} />
          </TouchableOpacity>
          <View style={styles.controlDivider} />
          <TouchableOpacity
            style={styles.mapControl}
            onPress={handleCenter}
            activeOpacity={0.75}
          >
            <Image
              source={require('../../img/Navigation.png')}
              style={{ width: 18, height: 18, tintColor: appColors.primary }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Thẻ tóm tắt thông tin sự kiện được chọn */}
      {selectedEvent && (
        <View style={styles.eventCard}>
          <View
            style={[
              styles.dateBadge,
              { backgroundColor: selectedEvent.color || appColors.primary },
            ]}
          >
            <Text
              text={selectedEvent.date.split(' ')[0]}
              size={17}
              weight="700"
              color={appColors.white}
            />
            <Text
              text={selectedEvent.date.split(' ')[1]}
              size={9}
              weight="700"
              color={appColors.white}
            />
          </View>
          <View style={styles.eventInfo}>
            <Text
              text={selectedEvent.title}
              size={14}
              weight="700"
              color={appColors.text}
              numberOfLines={1}
            />
            <View style={styles.locationRow}>
              <Image
                source={require('../../img/Location.png')}
                style={{ width: 11, height: 11, tintColor: appColors.textSecondary, marginRight: 4 }}
                resizeMode="contain"
              />
              <Text
                text={selectedEvent.location}
                size={12}
                color={appColors.textSecondary}
                numberOfLines={1}
                style={{ flex: 1 }}
              />
            </View>
            <Text
              text={selectedEvent.price}
              size={13}
              weight="700"
              color={appColors.primary}
            />
          </View>
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => onEventPress?.(selectedEvent)}
            activeOpacity={0.82}
          >
            <Text text="View" size={12} weight="700" color={appColors.primary} />
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Navigation đồng bộ giao diện với HomeScreen */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={onNavigateHome}
          activeOpacity={0.7}
        >
          <Image
            source={require('../../img/compass.png')}
            style={[styles.navTabIcon, { tintColor: '#8A8D9F' }]}
            resizeMode="contain"
          />
          <Text text="Explore" size={11} color="#8A8D9F" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Image
            source={require('../../img/Calendar.png')}
            style={[styles.navTabIcon, { tintColor: '#8A8D9F' }]}
            resizeMode="contain"
          />
          <Text text="Events" size={11} color="#8A8D9F" />
        </TouchableOpacity>

        <View style={styles.addButton}>
          <Text text="+" size={26} color={appColors.white} />
        </View>

        <View style={styles.navItem}>
          <Image
            source={require('../../img/Location.png')}
            style={[styles.navTabIcon, { tintColor: appColors.primary }]}
            resizeMode="contain"
          />
          <Text text="Map" size={11} weight="700" color={appColors.primary} />
        </View>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Image
            source={require('../../img/Profile.png')}
            style={[styles.navTabIcon, { tintColor: '#8A8D9F' }]}
            resizeMode="contain"
          />
          <Text text="Profile" size={11} color="#8A8D9F" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FD',
  },
  overlay: {
    flex: 1,
  },
  // Nút Back, Tìm kiếm, Định vị
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 18,
    marginTop: Platform.OS === 'android' ? 36 : 10,
    gap: 10,
  },
  roundControl: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: appColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3F456E',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  headerIcon: {
    width: 20,
    height: 20,
    tintColor: appColors.primary,
  },
  searchBox: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: appColors.white,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#3F456E',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchPrefix: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: appColors.text,
    fontSize: 13,
    height: '100%',
  },
  // Thanh Categories ngang floating
  categoryContainer: {
    marginTop: 12,
  },
  categoryScroll: {
    paddingHorizontal: 18,
    gap: 10,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  artIconContainer: {
    width: 17,
    height: 17,
    marginRight: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  artPalette: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderWidth: 1.8,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    padding: 2,
  },
  artHole: {
    width: 3.5,
    height: 3.5,
    borderRadius: 2,
  },
  // Nút điều khiển Zoom và Vị trí bên phải
  mapControls: {
    position: 'absolute',
    right: 18,
    top: '46%',
    width: 44,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: appColors.white,
    shadowColor: '#3F456E',
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  mapControl: {
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlDivider: {
    height: 1,
    backgroundColor: '#ECEEF5',
    marginHorizontal: 8,
  },
  // Thẻ thông tin sự kiện
  eventCard: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: Platform.OS === 'ios' ? 100 : 86,
    minHeight: 90,
    borderRadius: 18,
    padding: 12,
    backgroundColor: appColors.white,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#252B59',
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 8,
  },
  dateBadge: {
    width: 54,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventInfo: {
    flex: 1,
    marginHorizontal: 12,
    justifyContent: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  detailsButton: {
    borderRadius: 9,
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  // Bottom Navigation Bar
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: Platform.OS === 'ios' ? 82 : 70,
    paddingBottom: Platform.OS === 'ios' ? 12 : 0,
    backgroundColor: appColors.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#202450',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTabIcon: {
    width: 20,
    height: 20,
    marginBottom: 3,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginTop: -22,
    backgroundColor: appColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: appColors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 9,
    elevation: 6,
  },
});

export default MapViewScreen;
