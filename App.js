import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Pressable, 
  Linking,
  ScrollView,
  Animated,  
  Dimensions,
  StatusBar,
  Vibration,
  Modal
} from 'react-native';

const { width, height } = Dimensions.get('window');

const safePositions = [
  { top: 70, left: 15 },
  { top: 130, right: 15 },
  { bottom: 40, left: 15 },
  { bottom: 40, right: 15 },
  { top: height * 0.45, left: 10 },
  { top: height * 0.45, right: 10 },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return '🌅 Buenos días';
  if (hour < 18) return '☀️ Buenas tardes';
  return '🌙 Buenas noches';
};

const curiosidades = [
  "🚀 Dato curioso: Toca para descubrir más sobre mí...",
  "🏃‍♂️ Sobreviví a mi primer 5K y ahora corro de los bugs en producción.",
  "🏋️‍♂️ Entreno pesas para tener suficiente fuerza y levantar servidores caídos.",
  "🍕 Mi código está compuesto por 50% lógica y 50% pizza o pollo teriyaki.",
  "👾 En mi tiempo libre trasteo con IA locales y Raspberry Pi.",
  "🐉 Si mi código compila a la primera sin errores, asumo que reencarné en un Slime."
];

// --- LISTADO DE SOUNDTRACKS (Enlaces Oficiales Estables) ---
const soundtracks = [
  { id: 1, title: '🎧 Lofi para Codear (1 A.M Session)', url: 'https://www.youtube.com/watch?v=5qap5aO4i9A' },
  { id: 2, title: '🏋️‍♂️ Phonk de Gym (Murder In My Mind)', url: 'https://www.youtube.com/watch?v=w-sQRS-Lc9k' },
  { id: 3, title: '🐉 Anime OP (Kaikai Kitan - JJK)', url: 'https://www.youtube.com/watch?v=v8bZVdTgXoY' },
  { id: 4, title: 'Todo my brother🗣️‼️‼️Name: Jujutsu Kaisen Modul', url: 'https://www.youtube.com/watch?v=iEm6AiSSXA4' },
  { id: 5, title: '🤞🏻 ¿Quién es Gojo? (Gojo Theme)', url: 'https://www.youtube.com/watch?v=9MapjbN0ELA' },
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [musicModalVisible, setMusicModalVisible] = useState(false);
  
  const [posIndex, setPosIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(50)).current;
  const imageScale = useRef(new Animated.Value(0)).current;
  const flipAnim = useRef(new Animated.Value(0)).current; 
  
  const gengarFloatY = useRef(new Animated.Value(0)).current; 
  const gengarActionScale = useRef(new Animated.Value(1)).current; 
  const gengarActionY = useRef(new Animated.Value(0)).current; 
  const grassShake = useRef(new Animated.Value(0)).current; 
  const zoneOpacity = useRef(new Animated.Value(1)).current; 

  const blob1Translate = useRef(new Animated.Value(0)).current;
  const blob2Translate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(cardOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(cardTranslateY, { toValue: 0, tension: 30, friction: 8, useNativeDriver: true }),
      Animated.spring(imageScale, { toValue: 1, tension: 40, friction: 5, delay: 400, useNativeDriver: true })
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(gengarFloatY, { toValue: -8, duration: 1500, useNativeDriver: true }),
        Animated.timing(gengarFloatY, { toValue: 0, duration: 1500, useNativeDriver: true })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(blob1Translate, { toValue: 1, duration: 4000, useNativeDriver: true }),
        Animated.timing(blob1Translate, { toValue: 0, duration: 4000, useNativeDriver: true })
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob2Translate, { toValue: 1, duration: 5000, useNativeDriver: true }),
        Animated.timing(blob2Translate, { toValue: 0, duration: 5000, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const handleProfileTap = () => {
    Vibration.vibrate(30);
    Animated.sequence([
      Animated.timing(flipAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(flipAnim, { toValue: 0, duration: 300, useNativeDriver: true })
    ]).start();
  };

  const handleGengarPress = () => {
    if (isAnimating) return; 
    setIsAnimating(true);
    Vibration.vibrate(50); 

    Animated.sequence([
      Animated.parallel([
        Animated.timing(gengarActionScale, { toValue: 0.3, duration: 200, useNativeDriver: true }),
        Animated.timing(gengarActionY, { toValue: 30, duration: 200, useNativeDriver: true })
      ]),
      Animated.delay(500),
      Animated.sequence([
        Animated.timing(grassShake, { toValue: 1, duration: 80, useNativeDriver: true }),
        Animated.timing(grassShake, { toValue: -1, duration: 80, useNativeDriver: true }),
        Animated.timing(grassShake, { toValue: 0, duration: 80, useNativeDriver: true }),
      ]),
      Animated.timing(zoneOpacity, { toValue: 0, duration: 200, useNativeDriver: true })
    ]).start(() => {
      
      let nextPos = Math.floor(Math.random() * safePositions.length);
      while(nextPos === posIndex) {
        nextPos = Math.floor(Math.random() * safePositions.length);
      }
      setPosIndex(nextPos);

      setTimeout(() => {
        Animated.sequence([
          Animated.timing(zoneOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
          Animated.sequence([
            Animated.timing(grassShake, { toValue: 1, duration: 80, useNativeDriver: true }),
            Animated.timing(grassShake, { toValue: -1, duration: 80, useNativeDriver: true }),
            Animated.timing(grassShake, { toValue: 0, duration: 80, useNativeDriver: true }),
          ]),
          Animated.delay(200),
          Animated.parallel([
            Animated.spring(gengarActionScale, { toValue: 1, tension: 50, friction: 4, useNativeDriver: true }),
            Animated.spring(gengarActionY, { toValue: 0, tension: 50, friction: 4, useNativeDriver: true })
          ])
        ]).start(() => setIsAnimating(false));
      }, 800); 
    });
  };

  const blob1Y = blob1Translate.interpolate({ inputRange: [0, 1], outputRange: [0, 30] });
  const blob2Y = blob2Translate.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
  const grassRotation = grassShake.interpolate({ inputRange: [-1, 1], outputRange: ['-10deg', '10deg'] });
  
  const flipInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  const theme = {
    background: isDarkMode ? '#111827' : '#F3F4F6',
    cardBg: isDarkMode ? 'rgba(31, 41, 55, 0.85)' : 'rgba(255, 255, 255, 0.95)',
    textPrimary: isDarkMode ? '#F9FAFB' : '#1F2937',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    blob1: isDarkMode ? 'rgba(79, 70, 229, 0.25)' : '#E0E7FF',
    blob2: isDarkMode ? 'rgba(236, 72, 153, 0.2)' : '#FCE7F3',
    cardBorder: isDarkMode ? 'rgba(255,255,255,0.1)' : 'transparent',
    modalBg: isDarkMode ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.5)',
  };

  const handleContact = () => Linking.openURL('tel:+18492529935');
  const handlePortfolio = () => Linking.openURL('https://github.com/OverL0rk/Trafico-RD-');
  const handleLinkedIn = () => Linking.openURL('https://www.linkedin.com/in/eudys-de-jesus-ramirez/');
  
  const handlePlayMusic = (url) => {
    Linking.openURL(url);
    setMusicModalVisible(false);
  };

  const handleNextFact = () => { Vibration.vibrate(50); setFactIndex((prev) => (prev + 1) % curiosidades.length); };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <Pressable style={styles.themeToggle} onPress={() => setIsDarkMode(!isDarkMode)}>
        <Text style={{ fontSize: 24 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
      </Pressable>

      <Animated.View style={[styles.shapeTopRight, { backgroundColor: theme.blob1, transform: [{ translateY: blob1Y }] }]} />
      <Animated.View style={[styles.shapeBottomLeft, { backgroundColor: theme.blob2, transform: [{ translateY: blob2Y }] }]} />

      <Animated.View style={[styles.pokemonZone, safePositions[posIndex], { opacity: zoneOpacity }]}>
        <Animated.View style={{ zIndex: 1, transform: [{ scale: gengarActionScale }, { translateY: gengarActionY }] }}>
          <Pressable onPress={handleGengarPress}>
            <Animated.Image
              source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-ii/crystal/transparent/94.png' }}
              style={[styles.gengarImg, { transform: [{ translateY: gengarFloatY }] }]}
            />
          </Pressable>
        </Animated.View>
        <Animated.Image 
          source={require('./hierba.png')} 
          style={[styles.customGrass, { transform: [{ rotate: grassRotation }] }]} 
        />
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Animated.View style={[
            styles.card, 
            { backgroundColor: theme.cardBg, borderColor: theme.cardBorder, borderWidth: isDarkMode ? 1 : 0, opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] }
          ]}>
          
          <Text style={styles.greetingText}>{getGreeting()}</Text>

          <Animated.View style={{ transform: [{ scale: imageScale }, { rotateY: flipInterpolate }] }}>
            <Pressable onPress={handleProfileTap}>
              <View style={[styles.imageContainer, { backgroundColor: isDarkMode ? '#374151' : '#FFFFFF' }]}>
                <Image source={require('./assets/Foto Formal.JPG')} style={styles.profileImage} />
              </View>
            </Pressable>
          </Animated.View>

          <View style={styles.infoContainer}>
            <Text style={[styles.name, { color: theme.textPrimary }]}>Eudys Ramirez</Text>
            <Text style={styles.title}>Desarrollador Móvil</Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              Especializado en código eficiente, directo y funcional. Apasionado por la automatización y soluciones digitales elegantes.
            </Text>
          </View>

          <Pressable style={({pressed}) => [styles.factContainer, pressed && { opacity: 0.7 }]} onPress={handleNextFact}>
            <Text style={styles.factText}>{curiosidades[factIndex]}</Text>
          </Pressable>

          <View style={styles.buttonsRow}>
            <Pressable style={({pressed}) => [styles.button, styles.btnPrimary, pressed && styles.btnPressed]} onPress={handleContact}>
              <Text style={styles.buttonTextLight}>📞 Contactar</Text>
            </Pressable>
            <Pressable style={({pressed}) => [styles.button, styles.btnSecondary, pressed && styles.btnPressed]} onPress={handlePortfolio}>
              <Text style={styles.buttonTextDark}>💻 GitHub</Text>
            </Pressable>
          </View>

          <View style={styles.buttonsRow}>
            <Pressable style={({pressed}) => [styles.button, styles.btnOutline, pressed && styles.btnPressed]} onPress={handleLinkedIn}>
              <Text style={[styles.buttonTextOutline, { color: theme.textPrimary }]}>🔗 LinkedIn</Text>
            </Pressable>
            <Pressable style={({pressed}) => [styles.button, styles.btnMusic, pressed && styles.btnPressed]} onPress={() => setMusicModalVisible(true)}>
              <Text style={[styles.buttonTextOutline, { color: '#8B5CF6' }]}>🎧 Soundtrack</Text>
            </Pressable>
          </View>

        </Animated.View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={musicModalVisible}
        onRequestClose={() => setMusicModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalContent, { backgroundColor: theme.cardBg }]}>
            <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>Elige tu Vibe 🎵</Text>
            
            <ScrollView style={{ width: '100%', maxHeight: 300 }} showsVerticalScrollIndicator={false}>
              {soundtracks.map((track) => (
                <Pressable 
                  key={track.id} 
                  style={({pressed}) => [styles.trackButton, pressed && { opacity: 0.7 }]}
                  onPress={() => handlePlayMusic(track.url)}
                >
                  <Text style={styles.trackText}>{track.title}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Pressable style={styles.closeModalButton} onPress={() => setMusicModalVisible(false)}>
              <Text style={styles.closeModalText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  themeToggle: { position: 'absolute', top: 50, right: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(128,128,128,0.2)', borderRadius: 30 },
  shapeTopRight: { position: 'absolute', width: width * 0.9, height: width * 0.9, borderRadius: width * 0.45, top: -width * 0.2, right: -width * 0.3 },
  shapeBottomLeft: { position: 'absolute', width: width * 0.8, height: width * 0.8, borderRadius: width * 0.4, bottom: -width * 0.2, left: -width * 0.3 },
  
  pokemonZone: { position: 'absolute', width: 75, height: 90, zIndex: 15, alignItems: 'center', justifyContent: 'flex-end' },
  gengarImg: { width: 75, height: 75 },
  customGrass: { position: 'absolute', bottom: -10, width: 80, height: 40, resizeMode: 'contain', zIndex: 10 },
  
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 80, paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 420, padding: 30, alignItems: 'center', borderRadius: 30, shadowColor: "#000", shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.2, shadowRadius: 25, elevation: 12 },
  greetingText: { fontSize: 14, fontWeight: '700', color: '#6B7280', marginBottom: 15, textTransform: 'uppercase', letterSpacing: 1 },
  imageContainer: { padding: 5, borderRadius: 75, marginBottom: 20, elevation: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10 },
  profileImage: { width: 130, height: 130, borderRadius: 65 },
  infoContainer: { alignItems: 'center', marginBottom: 20 },
  name: { fontSize: 30, fontWeight: '900', marginBottom: 5, letterSpacing: -0.5 },
  title: { fontSize: 16, fontWeight: '800', color: '#4F46E5', marginBottom: 12 },
  description: { fontSize: 15, textAlign: 'center', lineHeight: 24, paddingHorizontal: 10 },
  
  factContainer: { backgroundColor: 'rgba(79, 70, 229, 0.1)', padding: 15, borderRadius: 15, width: '100%', marginBottom: 25, borderWidth: 1, borderColor: 'rgba(79, 70, 229, 0.2)' },
  factText: { fontSize: 14, fontStyle: 'italic', color: '#4F46E5', textAlign: 'center', fontWeight: '600' },
  
  buttonsRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginBottom: 12, width: '100%' },
  button: { paddingVertical: 14, paddingHorizontal: 15, borderRadius: 25, alignItems: 'center', flex: 1, justifyContent: 'center' },
  btnPressed: { opacity: 0.6, transform: [{ scale: 0.96 }] },
  btnPrimary: { backgroundColor: '#4F46E5' },
  btnSecondary: { backgroundColor: '#EEF2FF' },
  btnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#6B7280' },
  btnMusic: { backgroundColor: 'rgba(139, 92, 246, 0.1)', borderWidth: 1, borderColor: '#8B5CF6' },
  buttonTextLight: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  buttonTextDark: { color: '#4F46E5', fontWeight: 'bold', fontSize: 14 },
  buttonTextOutline: { fontWeight: 'bold', fontSize: 14 },

  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { width: '100%', maxWidth: 350, padding: 25, borderRadius: 20, alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 15 },
  modalTitle: { fontSize: 22, fontWeight: '900', marginBottom: 20 },
  trackButton: { width: '100%', backgroundColor: 'rgba(139, 92, 246, 0.1)', paddingVertical: 15, paddingHorizontal: 10, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(139, 92, 246, 0.3)', alignItems: 'center' },
  trackText: { color: '#8B5CF6', fontWeight: '700', fontSize: 14, textAlign: 'center' },
  closeModalButton: { marginTop: 15, paddingVertical: 10, paddingHorizontal: 30, borderRadius: 20, backgroundColor: '#E5E7EB' },
  closeModalText: { color: '#4B5563', fontWeight: 'bold' }
});