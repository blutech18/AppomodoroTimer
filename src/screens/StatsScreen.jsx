import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width;

export default function StatsScreen() {
  const [recentPomodoros, setRecentPomodoros] = useState([]);
  const [favoritePomodoro, setFavoritePomodoro] = useState(null);
  const [weeklyStats, setWeeklyStats] = useState({
    focused: 0,
    breaks: 0,
    streak: 0,
    daily: [0, 0, 0, 0, 0, 0, 0], // Sun-Sat
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const recent = await AsyncStorage.getItem('recentPomodoros');
      const favorite = await AsyncStorage.getItem('favoritePomodoro');
      const weekly = await AsyncStorage.getItem('weeklyStats');

      if (recent) {
        setRecentPomodoros(JSON.parse(recent));
      }
      if (favorite) {
        setFavoritePomodoro(JSON.parse(favorite));
      }
      if (weekly) {
        setWeeklyStats(JSON.parse(weekly));
      }
    } catch (error) {
      console.log('Error loading stats:', error);
    }
  };

  const formatTime = date => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  const getDayLabel = index => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[index];
  };

  const getMaxValue = arr => {
    return Math.max(...arr, 1);
  };

  const maxMinutes = getMaxValue(weeklyStats.daily);

  // Sample data for demonstration
  const sampleRecent = [
    { emoji: '🧠', title: 'Math Review', time: '2:10 PM', minutes: 25 },
    { emoji: '🎨', title: 'UI mockups', time: '1:40 PM', minutes: 25 },
    { emoji: '📖', title: 'Reading', time: '1:10 PM', minutes: 25 },
    { emoji: '🪲', title: 'Bug fixing', time: '8:40 PM', minutes: 25 },
    { emoji: '✉️', title: 'Emails', time: '7:55 PM', minutes: 15 },
  ];

  const displayRecent = recentPomodoros.length > 0 ? recentPomodoros : sampleRecent;

  return (
    <View style={styles.frame}>
      <ScrollView contentContainerStyle={styles.scrollViewStyle}>
        <View style={styles.title}>
          <Image
            source={require('../../assets/img/statstomato.png')}
            style={styles.logoStyle}
          />
          <Text style={styles.titleText}>Stats / History</Text>
        </View>

        {/* Recent Pomodoros */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Recent pomodoros</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                last <Text style={styles.numText}>5</Text>
              </Text>
            </View>
          </View>

          <View style={styles.recentList}>
            {displayRecent.slice(0, 5).map((item, index) => (
              <View key={index} style={styles.recentRow}>
                <View style={styles.recentLeft}>
                  <Text style={styles.emoji}>{item.emoji}</Text>
                  <View>
                    <Text style={styles.recentTitle}>{item.title}</Text>
                    <Text style={styles.recentMeta}>
                      Today <Text style={styles.numSmall}>{item.time}</Text>
                    </Text>
                  </View>
                </View>
                <Text style={styles.recentMins}>
                  <Text style={styles.numSmall}>{item.minutes}</Text> m
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Favorite Pomodoro */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Favourite pomodoro</Text>
          <View style={styles.favContainer}>
            <View style={styles.favLeft}>
              <Text style={styles.favTitle}>
                "Deep Work – 📚 Study"
              </Text>
              <Text style={styles.favMeta}>
                <Text style={styles.numText}>25</Text> min focus •{' '}
                <Text style={styles.numText}>5</Text> min break • repeats x
                <Text style={styles.numText}>4</Text>
              </Text>
            </View>
            <Text style={styles.favStar}>⭐</Text>
          </View>
        </View>

        {/* Weekly Stats */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Weekly stats</Text>
            <View style={styles.streakBadge}>
              <Text style={styles.streakText}>
                Streak: <Text style={styles.numText}>3</Text>🔥
              </Text>
            </View>
          </View>

          <View style={styles.chartBox}>
            <View style={styles.barsContainer}>
              {weeklyStats.daily.map((minutes, index) => {
                const height = (minutes / maxMinutes) * 100;
                return (
                  <View key={index} style={styles.bar}>
                    <View style={[styles.barFill, { height: `${height}%` }]} />
                    <Text style={styles.barLabel}>{getDayLabel(index)}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={styles.totals}>
            <Text style={styles.totalsText}>
              Focused: <Text style={styles.totalsBold}>440 min</Text> Breaks:{' '}
              <Text style={styles.totalsBold}>89 min</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    backgroundColor: '#FFE1BD',
    padding: 12,
  },
  scrollViewStyle: {
    flexGrow: 1,
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#fff6e7',
    padding: 10,
    borderRadius: 12,
    marginBottom: 14,
  },
  logoStyle: {
    width: 50,
    height: 50,
  },
  titleText: {
    fontSize: 30,
    color: '#000000',
    fontFamily: 'PixelifySans-Bold',
  },
  card: {
    backgroundColor: '#fff6e7',
    borderRadius: 12,
    padding: 20,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#E7B983',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    color: '#5a341a',
    fontFamily: 'PixelifySans-Bold',
  },
  badge: {
    marginLeft: 'auto',
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#ffe9d7',
    borderWidth: 2,
    borderColor: '#E7B983',
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 13,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
  },
  streakBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ffe9d7',
    borderWidth: 2,
    borderColor: '#E7B983',
    borderRadius: 10,
  },
  streakText: {
    fontSize: 13,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
  },
  numText: {
    fontFamily: 'PressStart2P-Regular',
    fontSize: 13,
  },
  numSmall: {
    fontFamily: 'PressStart2P-Regular',
    fontSize: 11,
  },
  recentList: {
    gap: 12,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#E7B983',
    borderRadius: 14,
    padding: 12,
  },
  recentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  emoji: {
    fontSize: 20,
  },
  recentTitle: {
    fontSize: 22,
    fontFamily: 'PixelifySans-Bold',
    color: '#3E2723',
  },
  recentMeta: {
    fontSize: 12,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
    opacity: 0.8,
    marginTop: 3,
  },
  recentMins: {
    fontSize: 18,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
  },
  favContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E7B983',
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },
  favLeft: {
    flex: 1,
  },
  favTitle: {
    fontSize: 20,
    fontFamily: 'PixelifySans-Bold',
    color: '#3E2723',
    marginBottom: 6,
  },
  favMeta: {
    fontSize: 13,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
    opacity: 0.8,
  },
  favStar: {
    fontSize: 22,
    color: '#ffcc45',
  },
  chartBox: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#E7B983',
    borderRadius: 14,
    padding: 16,
    marginTop: 10,
    marginBottom: 18,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 210,
    gap: 16,
  },
  bar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  barFill: {
    width: 28,
    minHeight: 8,
    backgroundColor: '#FF8D6B',
    borderWidth: 3,
    borderColor: '#D49C63',
    borderRadius: 10,
    marginBottom: 4,
  },
  barLabel: {
    fontSize: 15,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
    marginTop: 4,
  },
  totals: {
    marginTop: 16,
  },
  totalsText: {
    fontSize: 16,
    fontFamily: 'PixelifySans-Regular',
    color: '#3E2723',
  },
  totalsBold: {
    fontFamily: 'PixelifySans-Bold',
  },
});
