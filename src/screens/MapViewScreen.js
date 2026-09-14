import React, { useState, useRef } from 'react';
import {
  Dimensions,
  FlatList,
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Danh mục chuẩn Figma: Sports, Music, Food, Art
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
    color: '#5669FF',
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
    image: null,
  },
];

// Danh sách sự kiện với vị trí toạ độ chính xác theo Figma
const MAP_EVENTS = [
  {
    id: 'mothers_day',
    title: "Jo Malone London's Mother's Day Presents",
    date: 'Wed, Apr 28 - 5:30 PM',
    location: 'Radius Gallery • Santa Cruz, CA',
    price: '$45.00',
    categoryId: '4', // Art
    color: '#46CDFB',
    image: require('../../img/mothers_day_event.jpg'),
    posX: 0.72,
    posY: 0.44,
  },
  {
    id: 'food_market',
    title: 'Organic Food & Drink Street Market',
    date: 'Thu, Apr 29 - 6:00 PM',
    location: 'Downtown Northup • Bellevue, WA',
    price: 'Free',
    categoryId: '3', // Food
    color: '#29D697',
    image: require('../../img/eventdetail2.png'),
    posX: 0.65,
    posY: 0.25,
  },
  {
    id: 'music_concert',
    title: 'International Band Music Concert',
    date: 'Fri, Apr 30 - 7:00 PM',
    location: '164th Ave NE Music Hall • Bellevue',
    price: '$20.00',
    categoryId: '2', // Music
    color: '#5669FF',
    image: require('../../img/e1.png'),
    posX: 0.24,
    posY: 0.35,
  },
  {
    id: 'sports_marathon',
    title: 'Bellevue Summer 5K Morning Run',
    date: 'Sat, May 01 - 8:00 AM',
    location: 'Kelsey Creek Trail • Bellevue, WA',
    price: '$15.00',
    categoryId: '1', // Sports
    color: '#F0635A',
    image: require('../../img/detailevent1.png'),
    posX: 0.36,
    posY: 0.54,
  },
];

export const MapViewScreen = ({ onNavigateHome, onEventPress }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(MAP_EVENTS[0]);
  const [bookmarkedIds, setBookmarkedIds] = useState(['mothers_day']);
  const mapRef = useRef(null);
  const cardListRef = useRef(null);

  // Lọc sự kiện theo danh mục và tìm kiếm từ khoá
  const filteredEvents = MAP_EVENTS.filter((ev) => {
    const matchesCategory = selectedCategory
      ? ev.categoryId === selectedCategory
      : true;
    const matchesQuery = query.trim()
      ? ev.title.toLowerCase().includes(query.toLowerCase()) ||
        ev.location.toLowerCase().includes(query.toLowerCase())
      : true;
    return matchesCategory && matchesQuery;
  });

  // Chọn danh mục: lọc pins và trỏ đến pin đầu tiên
  const handleCategoryPress = (catId) => {
    const nextCategory = selectedCategory === catId ? null : catId;
    setSelectedCategory(nextCategory);

    const matchingEvents = nextCategory
      ? MAP_EVENTS.filter((e) => e.categoryId === nextCategory)
      : MAP_EVENTS;

    if (matchingEvents.length > 0) {
      const target = matchingEvents[0];
      handleSelectEvent(target);
    }
  };

  // Chọn sự kiện từ marker trên bản đồ
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    mapRef.current?.animateToEvent(event);

    const index = filteredEvents.findIndex((e) => e.id === event.id);
    if (index >= 0 && cardListRef.current) {
      cardListRef.current.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5,
      });
    }
  };

  // Bật/tắt bookmark sự kiện
  const toggleBookmark = (eventId) => {
    setBookmarkedIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  // Nút nổi bộ lọc ở góc phải dưới
  const handleFloatingFilterPress = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory('4'); // Chọn Art / Featured
    }
    mapRef.current?.recenter();
  };

  const CARD_ITEM_WIDTH = SCREEN_WIDTH - 56;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Nền bản đồ dự phòng đảm bảo hiển thị ngay lập tức */}
      <Image
        source={require('../../img/map_background.jpg')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* Bản đồ nền Silver Google Maps chuẩn Figma, hỗ trợ vuốt kéo và zoom */}
      <RealMap
        ref={mapRef}
        events={filteredEvents}
        selectedEvent={selectedEvent}
        onSelectEvent={handleSelectEvent}
      />

      {/* Lớp Thanh tìm kiếm & Thanh danh mục cố định trên cùng (Floating Header) */}
      <View style={styles.topHeaderContainer} pointerEvents="box-none">
        {/* Hàng 1: Nút Back, Ô tìm kiếm chuẩn Figma và Nút định vị */}
        <View style={styles.searchRow}>
          <TouchableOpacity
            style={styles.roundControl}
            onPress={onNavigateHome}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../img/back.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View style={styles.searchBox}>
            <Text text="🔍" size={14} style={styles.searchPrefix} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#9A9BA7"
              style={styles.searchInput}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity
                onPress={() => setQuery('')}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Text text="✕" size={12} color="#9A9BA7" />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.roundControl}
            onPress={() => mapRef.current?.recenter()}
            activeOpacity={0.8}
          >
            <Image
              source={require('../../img/Navigation.png')}
              style={styles.targetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Hàng 2: Thanh danh mục lướt ngang chuẩn Figma */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;

              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => handleCategoryPress(cat.id)}
                  activeOpacity={0.8}
                  style={[
                    styles.categoryItem,
                    isSelected && {
                      borderColor: cat.color,
                      borderWidth: 1.5,
                      backgroundColor: '#FFFFFF',
                    },
                  ]}
                >
                  {cat.image ? (
                    <Image
                      source={cat.image}
                      style={[
                        styles.catIcon,
                        { tintColor: cat.color },
                      ]}
                      resizeMode="contain"
                    />
                  ) : (
                    /* Art Icon */
                    <View style={styles.artIconContainer}>
                      <View
                        style={[
                          styles.artPalette,
                          { borderColor: cat.color },
                        ]}
                      >
                        <View
                          style={[
                            styles.artHole,
                            { backgroundColor: cat.color },
                          ]}
                        />
                      </View>
                    </View>
                  )}
                  <Text
                    text={cat.title}
                    size={14}
                    weight="500"
                    color={isSelected ? cat.color : '#747688'}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Bộ nút điều khiển zoom (+ / −) và định vị ở bên phải */}
      <View style={styles.mapControls}>
        <TouchableOpacity
          style={styles.mapControl}
          onPress={() => mapRef.current?.zoomIn()}
          activeOpacity={0.75}
        >
          <Text text="+" size={22} weight="600" color={appColors.text} />
        </TouchableOpacity>
        <View style={styles.controlDivider} />
        <TouchableOpacity
          style={styles.mapControl}
          onPress={() => mapRef.current?.zoomOut()}
          activeOpacity={0.75}
        >
          <Text text="−" size={22} weight="600" color={appColors.text} />
        </TouchableOpacity>
        <View style={styles.controlDivider} />
        <TouchableOpacity
          style={styles.mapControl}
          onPress={() => mapRef.current?.recenter()}
          activeOpacity={0.75}
        >
          <Image
            source={require('../../img/Navigation.png')}
            style={{ width: 17, height: 17, tintColor: appColors.primary }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Nút nổi hình tròn màu xanh có 3 sọc bộ lọc chuẩn Figma góc phải dưới */}
      <TouchableOpacity
        style={styles.floatingFilterBtn}
        onPress={handleFloatingFilterPress}
        activeOpacity={0.85}
      >
        <View style={styles.filterIconBars}>
          <View style={[styles.filterBar, { width: 18 }]} />
          <View style={[styles.filterBar, { width: 13 }]} />
          <View style={[styles.filterBar, { width: 8 }]} />
        </View>
      </TouchableOpacity>

      {/* Thẻ sự kiện carousel lướt ngang chuẩn Figma */}
      <View style={styles.bottomCardsContainer}>
        <FlatList
          ref={cardListRef}
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_ITEM_WIDTH + 14}
          decelerationRate="fast"
          contentContainerStyle={styles.cardListContent}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x / (CARD_ITEM_WIDTH + 14)
            );
            if (filteredEvents[index]) {
              const ev = filteredEvents[index];
              setSelectedEvent(ev);
              mapRef.current?.animateToEvent(ev);
            }
          }}
          renderItem={({ item }) => {
            const isBookmarked = bookmarkedIds.includes(item.id);

            return (
              <TouchableOpacity
                activeOpacity={0.92}
                onPress={() => onEventPress?.(item)}
                style={[styles.eventCard, { width: CARD_ITEM_WIDTH }]}
              >
                {/* Ảnh sự kiện góc trái bo tròn */}
                <Image
                  source={item.image}
                  style={styles.eventImage}
                  resizeMode="cover"
                />

                {/* Thông tin sự kiện bên phải */}
                <View style={styles.eventDetails}>
                  {/* Hàng trên: Ngày giờ màu xanh & Bookmark đỏ */}
                  <View style={styles.eventHeaderRow}>
                    <Text
                      text={item.date}
                      size={12.5}
                      weight="600"
                      color="#5669FF"
                      style={{ flex: 1 }}
                    />
                    <TouchableOpacity
                      onPress={() => toggleBookmark(item.id)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      activeOpacity={0.8}
                      style={styles.bookmarkBtn}
                    >
                      <View
                        style={[
                          styles.bookmarkRibbon,
                          {
                            backgroundColor: isBookmarked
                              ? '#EB5757'
                              : '#D0D2DE',
                          },
                        ]}
                      >
                        <View style={styles.bookmarkCutout} />
                      </View>
                    </TouchableOpacity>
                  </View>

                  {/* Tiêu đề sự kiện */}
                  <Text
                    text={item.title}
                    size={14}
                    weight="700"
                    color="#120D26"
                    numberOfLines={2}
                    style={styles.eventTitle}
                  />

                  {/* Địa điểm kèm icon định vị xám */}
                  <View style={styles.locationRow}>
                    <Image
                      source={require('../../img/Location.png')}
                      style={styles.locationPinIcon}
                      resizeMode="contain"
                    />
                    <Text
                      text={item.location}
                      size={12}
                      color="#747688"
                      numberOfLines={1}
                      style={{ flex: 1 }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Bottom Navigation đồng bộ giao diện */}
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
    backgroundColor: '#F3F4F6',
  },
  topHeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight || 28) + 12,
    zIndex: 999,
    elevation: 25,
  },
  // Nút Back, Tìm kiếm, Định vị
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 18,
    gap: 10,
  },
  roundControl: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: appColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#202652',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: '#120D26',
  },
  targetIcon: {
    width: 20,
    height: 20,
    tintColor: '#5669FF',
  },
  searchBox: {
    flex: 1,
    height: 44,
    borderRadius: 24,
    paddingHorizontal: 14,
    backgroundColor: appColors.white,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#202652',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchPrefix: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    color: '#120D26',
    fontSize: 13,
    height: '100%',
  },
  // Thanh Categories ngang chuẩn Figma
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
    backgroundColor: appColors.white,
    shadowColor: '#202652',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  catIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
  },
  artIconContainer: {
    width: 18,
    height: 18,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  artPalette: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.8,
    padding: 2,
  },
  artHole: {
    width: 3.5,
    height: 3.5,
    borderRadius: 2,
  },
  // Nút điều khiển Zoom và Vị trí
  mapControls: {
    position: 'absolute',
    right: 18,
    top: Platform.OS === 'ios' ? 210 : 180,
    width: 44,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: appColors.white,
    shadowColor: '#202652',
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 10,
    zIndex: 900,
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
  // Nút nổi bộ lọc góc phải dưới chuẩn Figma
  floatingFilterBtn: {
    position: 'absolute',
    right: 18,
    bottom: Platform.OS === 'ios' ? 190 : 176,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 10,
    elevation: 10,
    zIndex: 900,
  },
  filterIconBars: {
    alignItems: 'center',
    gap: 3.5,
  },
  filterBar: {
    height: 2.2,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  // Carousel Thẻ sự kiện
  bottomCardsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Platform.OS === 'ios' ? 92 : 78,
    zIndex: 900,
    elevation: 10,
  },
  cardListContent: {
    paddingHorizontal: 20,
    gap: 14,
  },
  eventCard: {
    borderRadius: 18,
    padding: 10,
    backgroundColor: appColors.white,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#252B59',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 7,
  },
  eventImage: {
    width: 78,
    height: 78,
    borderRadius: 14,
  },
  eventDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  eventHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  bookmarkBtn: {
    padding: 2,
  },
  bookmarkRibbon: {
    width: 14,
    height: 17,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  bookmarkCutout: {
    position: 'absolute',
    bottom: -4,
    left: 2,
    width: 10,
    height: 8,
    backgroundColor: appColors.white,
    transform: [{ rotate: '45deg' }],
  },
  eventTitle: {
    lineHeight: 19,
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationPinIcon: {
    width: 12,
    height: 12,
    tintColor: '#747688',
    marginRight: 4,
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
    elevation: 25,
    zIndex: 999,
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
