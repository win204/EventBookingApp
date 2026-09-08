import React, { useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { appColors } from '../constants/appColors';
import { Text } from '../components';

const DEFAULT_EVENT = {
  title: 'International Band Music Concert',
  date: '10 JUNE',
  time: '4:00 PM - 9:00 PM',
  location: '36 Guild Street London, UK',
  joinedCount: 20,
  price: '$20.00',
  tag: 'Music',
  bgGradient: '#4A54F1',
};

export const EventDetailScreen = ({ event = DEFAULT_EVENT, onNavigateBack, onBookTicket }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const data = { ...DEFAULT_EVENT, ...event };
  const day = data.date.split(' ')[0];
  const month = data.date.split(' ')[1] || 'JUNE';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={data.bgGradient} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Image
            source={require('../../img/e1.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <SafeAreaView style={styles.safeArea}>
            <View style={styles.topBar}>
              <TouchableOpacity style={styles.roundButton} onPress={() => onNavigateBack?.()} activeOpacity={0.8}>
                <Text text="‹" size={34} color={appColors.white} style={styles.backIcon} />
              </TouchableOpacity>
              <View style={styles.topActions}>
                <TouchableOpacity style={styles.roundButton} activeOpacity={0.8}>
                  <Text text="↗" size={22} color={appColors.white} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.roundButton} onPress={() => setIsSaved(!isSaved)} activeOpacity={0.8}>
                  <Text text={isSaved ? '♥' : '♡'} size={24} color={appColors.white} />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>

          {false && (<View style={styles.heroArtwork}>
            <View style={styles.lightBeamOne} />
            <View style={styles.lightBeamTwo} />
            <View style={styles.stageCircle}>
              <Text text="♫" size={70} color="rgba(255,255,255,0.92)" />
            </View>
            <Text text={data.tag.toUpperCase()} size={12} weight="700" color="rgba(255,255,255,0.82)" style={styles.heroTag} />
          </View>)}
        </View>

        <View style={styles.detailCard}>
          <View style={styles.dateTile}>
            <Text text={day} size={25} weight="700" color="#F0635A" />
            <Text text={month} size={11} weight="700" color="#F0635A" />
          </View>
          <Text text={data.title} size={25} weight="700" color={appColors.text} style={styles.title} />
          <Text text="Saturday, June 10 • 4:00 PM" size={14} weight="500" color={appColors.primary} style={styles.dateText} />

          <View style={styles.organizerRow}>
            <View style={styles.organizerAvatar}><Text text="E" size={20} weight="700" color={appColors.white} /></View>
            <View style={styles.organizerInfo}>
              <Text text="EventHub Organizer" size={14} weight="700" color={appColors.text} />
              <Text text="Organizer" size={12} color={appColors.textSecondary} />
            </View>
            <TouchableOpacity style={styles.followButton} activeOpacity={0.8}>
              <Text text="Follow" size={13} weight="700" color={appColors.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}><Text text="▣" size={18} color={appColors.primary} /></View>
            <View>
              <Text text="Tuesday, 10 June" size={15} weight="700" color={appColors.text} />
              <Text text={data.time} size={13} color={appColors.textSecondary} />
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}><Text text="⌖" size={23} color={appColors.primary} /></View>
            <View style={styles.locationContent}>
              <Text text={data.location} size={15} weight="700" color={appColors.text} numberOfLines={1} />
              <Text text="London, United Kingdom" size={13} color={appColors.textSecondary} />
            </View>
            <TouchableOpacity activeOpacity={0.7}><Text text="View Map" size={12} weight="700" color={appColors.primary} /></TouchableOpacity>
          </View>

          <View style={styles.goingRow}>
            <View style={styles.avatarStack}>
              {['#F0635A', '#29D697', '#F59762'].map((color, index) => (
                <View key={color} style={[styles.guestAvatar, { backgroundColor: color, marginLeft: index ? -9 : 0 }]}>
                  <Image source={require('../../img/Profile.png')} style={styles.profileIcon} />
                </View>
              ))}
            </View>
            <Text text={`+${data.joinedCount || 20} Going`} size={14} weight="700" color={appColors.primary} style={styles.goingText} />
            <TouchableOpacity style={styles.inviteButton} activeOpacity={0.8}><Text text="Invite" size={12} weight="700" color={appColors.primary} /></TouchableOpacity>
          </View>

          <View style={styles.divider} />
          <Text text="About Event" size={19} weight="700" color={appColors.text} />
          <Text
            text={isExpanded ? 'Enjoy a magical evening of live music with leading international bands. Meet fellow music lovers, discover incredible performances, and create memories together. Your ticket includes access to the main concert area and the festival experience.' : 'Enjoy a magical evening of live music with leading international bands. Meet fellow music lovers, discover incredible performances, and create memories together.'}
            size={14}
            color={appColors.textSecondary}
            style={styles.description}
          />
          <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)} activeOpacity={0.7}>
            <Text text={isExpanded ? 'Read Less' : 'Read More'} size={14} weight="700" color={appColors.primary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View><Text text="Ticket price" size={12} color={appColors.textSecondary} /><Text text={data.price || '$20.00'} size={20} weight="700" color={appColors.text} /></View>
        <TouchableOpacity style={styles.bookButton} onPress={() => onBookTicket && onBookTicket(data)} activeOpacity={0.85}>
          <Text text="Book Now" size={16} weight="700" color={appColors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appColors.white }, content: { paddingBottom: 104 },
  hero: { height: 310, overflow: 'hidden' }, heroImage: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' }, safeArea: { paddingTop: Platform.OS === 'android' ? 20 : 0 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 22, paddingTop: 10 },
  topActions: { flexDirection: 'row', gap: 10 }, roundButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(24,31,93,0.24)', alignItems: 'center', justifyContent: 'center' }, backIcon: { marginTop: -5 },
  heroArtwork: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 24 }, stageCircle: { width: 126, height: 126, borderRadius: 63, backgroundColor: 'rgba(255,255,255,0.16)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center' }, heroTag: { marginTop: 14, letterSpacing: 2 }, lightBeamOne: { position: 'absolute', width: 210, height: 420, backgroundColor: 'rgba(0,248,255,0.13)', transform: [{ rotate: '35deg' }], left: -85, top: -90 }, lightBeamTwo: { position: 'absolute', width: 180, height: 380, backgroundColor: 'rgba(255,255,255,0.1)', transform: [{ rotate: '-28deg' }], right: -55, top: -50 },
  detailCard: { marginTop: -24, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: appColors.white, paddingHorizontal: 24, paddingTop: 27 }, dateTile: { position: 'absolute', right: 24, top: -33, width: 66, height: 66, borderRadius: 12, backgroundColor: appColors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#3D468F', shadowOpacity: 0.15, shadowRadius: 10, elevation: 4 }, title: { paddingRight: 60, lineHeight: 32 }, dateText: { marginTop: 9 },
  organizerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 24, marginBottom: 26 }, organizerAvatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#7B61FF', alignItems: 'center', justifyContent: 'center' }, organizerInfo: { flex: 1, marginLeft: 12 }, followButton: { paddingHorizontal: 16, paddingVertical: 9, backgroundColor: '#EEF0FF', borderRadius: 9 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 }, infoIcon: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#EEF0FF', justifyContent: 'center', alignItems: 'center', marginRight: 13 }, locationContent: { flex: 1 },
  goingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 }, avatarStack: { flexDirection: 'row' }, guestAvatar: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: appColors.white }, profileIcon: { width: 14, height: 14, tintColor: appColors.white }, goingText: { marginLeft: 8, flex: 1 }, inviteButton: { borderWidth: 1, borderColor: '#D8DCFF', borderRadius: 8, paddingHorizontal: 13, paddingVertical: 7 },
  divider: { height: 1, backgroundColor: '#EEF0F5', marginVertical: 25 }, description: { lineHeight: 22, marginTop: 11, marginBottom: 8 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: Platform.OS === 'ios' ? 92 : 78, paddingHorizontal: 24, paddingBottom: Platform.OS === 'ios' ? 20 : 12, paddingTop: 12, backgroundColor: appColors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#30364F', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 14, elevation: 10 }, bookButton: { backgroundColor: appColors.primary, height: 52, paddingHorizontal: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});

export default EventDetailScreen;
