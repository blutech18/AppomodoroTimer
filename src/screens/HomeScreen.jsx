import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleStart = () => {
    navigation.navigate('Start New Pomodoro');
  };

  return (
    <View style={styles.frame}>
      <ImageBackground
        source={require('../../assets/img/bg.png')}
        style={styles.backgroundImage}
        imageStyle={styles.imageStyle}
        resizeMode="cover"
      >
        <View style={styles.content}>
          <View style={styles.imageHomeContainer}>
            <Image
              source={require('../../assets/img/homelogo.png')}
              style={styles.imageHome}
            />
          </View>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.welcomeText}>Appomodoro Timer</Text>
          </View>
          <Pressable onPress={handleStart} style={styles.startButton}>
            <Text style={styles.startButtonText}>START</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    backgroundColor: '#FFE1BD',
    padding: 12,
  },
  backgroundImage: {
    flex: 1,
    overflow: 'hidden',
  },
  imageStyle: {
    borderRadius: 20,
  },
  imageHomeContainer: {
    marginBottom: 6,
  },
  imageHome: {
    width: 210,
    height: 210,
    resizeMode: 'contain',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeContainer: {
    marginTop: 20,
    marginBottom: 50,
  },
  welcomeText: {
    fontSize: 35,
    textAlign: 'center',
    color: '#3E2723',
    fontFamily: 'PixelifySans-Bold',
    lineHeight: 45,
  },
  startButton: {
    width: 240,
    height: 54,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#ED5345',
    backgroundColor: '#FFE4E4',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  startButtonText: {
    color: '#8F2A1E',
    fontFamily: 'PixelifySans-Bold',
    fontSize: 24,
    letterSpacing: 2,
  },
});
