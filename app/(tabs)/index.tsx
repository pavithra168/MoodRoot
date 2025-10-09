import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const WelcomeScreen= () => {
  const router = useRouter(); 
  const [isChecked, setIsChecked] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState<'terms' | 'privacy' | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  
  const images = [
    require('../../assets/bg.jpg'),
    require('../../assets/bg2.jpg'), 
    require('../../assets/bg3.jpg'),
  ];

  const currentImageOpacity = useRef(new Animated.Value(1)).current;
  const nextImageOpacity = useRef(new Animated.Value(0)).current;
  const currentImageScale = useRef(new Animated.Value(1)).current;
  const nextImageScale = useRef(new Animated.Value(1.05)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      changeImage();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentImageIndex]);

  const changeImage = () => {
    const nextIndex = (currentImageIndex + 1) % images.length;
    setNextImageIndex(nextIndex);
    nextImageScale.setValue(1.05);
    
    Animated.parallel([
      Animated.timing(currentImageOpacity, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(nextImageOpacity, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(currentImageScale, {
        toValue: 0.95,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(nextImageScale, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    ]).start(() => {
      setCurrentImageIndex(nextIndex);
      currentImageOpacity.setValue(1);
      nextImageOpacity.setValue(1);
      currentImageScale.setValue(1);
      Animated.timing(currentImageScale, {
        toValue: 1.05,
        duration: 4000,
        useNativeDriver: true,
      }).start();
    });
  };

  const showModal = (contentType: 'terms' | 'privacy') => {
    setModalContent(contentType);
    setModalVisible(true);
  };

  const hideModal = () => {
    setModalVisible(false);
    setModalContent(null);
  };

  const handleGetStarted = () => {
    if (isChecked) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(async () => {
        await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
        router.push('/dashboard');
      });
    } else {
      Alert.alert('Agreement Required', 'Please agree to continue by checking the box.');
    }
  };

  const renderModalContent = () => {
    if (modalContent === 'terms') {
      return (
        <ScrollView style={styles.modalContent}>
          <Text style={styles.modalTitle}>Terms of Service</Text>
          <Text style={styles.modalText}>Last Updated: {new Date().toLocaleDateString()}</Text>
          <Text style={styles.modalSubtitle}>1. Acceptance of Terms</Text>
          <Text style={styles.modalText}>
            By accessing or using the ChloroDynamics Smart Plant Care Solution ("Service"), you agree to be bound by these Terms of Service.
          </Text>
          <Text style={styles.modalSubtitle}>2. Description of Service</Text>
          <Text style={styles.modalText}>
            ChloroDynamics provides a smart plant care solution that monitors soil moisture, temperature,humidity and pH levels to help optimize plant growth.
          </Text>
          <Text style={styles.modalSubtitle}>3. User Responsibilities</Text>
          <Text style={styles.modalText}>
            - You must provide accurate registration information{"\n"}
            - You are responsible for maintaining the confidentiality of your account{"\n"}
            - You agree to use the Service only for lawful purposes
          </Text>
          <Text style={styles.modalSubtitle}>4. Intellectual Property</Text>
          <Text style={styles.modalText}>
            All content and technology included on the Service are the property of Z-Tech and protected by intellectual property laws.
          </Text>
          <Text style={styles.modalSubtitle}>5. Limitation of Liability</Text>
          <Text style={styles.modalText}>
            ChloroDynamics shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service.
          </Text>
          <Text style={styles.modalSubtitle}>6. Privacy Policy</Text>
          <Text style={styles.modalText}>
            Please review our privacy policy for more information on how we collect, use, and protect your personal data.
          </Text>
        </ScrollView>
      );
    } else if (modalContent === 'privacy') {
      return (
        <ScrollView style={styles.modalContent}>
          <Text style={styles.modalTitle}>Privacy Policy</Text>
          <Text style={styles.modalText}>Last Updated: {new Date().toLocaleDateString()}</Text>
          <Text style={styles.modalSubtitle}>1. Information We Collect</Text>
          <Text style={styles.modalText}>
            We collect personal information you provide when registering, including username, email address, and password (hashed for security).
          </Text>
          <Text style={styles.modalSubtitle}>2. How We Use Your Information</Text>
          <Text style={styles.modalText}>
            - To provide and maintain our Service{"\n"}
            - To notify you about changes to our Service{"\n"}
            - To allow you to participate in interactive features{"\n"}
            - To provide customer support
          </Text>
          <Text style={styles.modalSubtitle}>3. Data Security</Text>
          <Text style={styles.modalText}>
            We implement appropriate technical and organizational measures to protect your personal information. Passwords are hashed and never stored in plain text.
          </Text>
          <Text style={styles.modalSubtitle}>4. Data Retention</Text>
          <Text style={styles.modalText}>
            We retain your personal information only for as long as necessary to provide you with our services and as described in this Privacy Policy.
          </Text>
          <Text style={styles.modalSubtitle}>5. Your Rights</Text>
          <Text style={styles.modalText}>
            You have the right to access, correct, or delete your personal data. You may also request a copy of your data or withdraw consent at any time.
          </Text>
        </ScrollView>
      );
    }
    return null;
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <StatusBar style="light" backgroundColor="transparent" translucent />
      
      <Animated.Image
        source={images[currentImageIndex]}
        style={[
          styles.backgroundImage, 
          { 
            opacity: currentImageOpacity,
            transform: [{ scale: currentImageScale }]
          }
        ]}
        resizeMode="cover"
      />
      
      <Animated.Image
        source={images[nextImageIndex]}
        style={[
          styles.backgroundImage, 
          { 
            opacity: nextImageOpacity,
            transform: [{ scale: nextImageScale }]
          }
        ]}
        resizeMode="cover"
      />
      
      <View style={styles.overlay} />
      
      <SafeAreaView style={styles.contentContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.logoText}>
            <Text style={styles.logoZ}>Chloro</Text>
            <Text style={styles.logoTech}>Dynamics</Text>
          </Text>
          <Text style={styles.subtitle}>
            Your Plant,{'\n'}On Autopilot
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.getStartedButton}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.agreeButton}
            onPress={() => setIsChecked(!isChecked)}
          >
            <View style={styles.checkboxContainer}>
              <View style={[styles.checkbox, { backgroundColor: isChecked ? '#4CD964' : 'transparent', borderColor: '#fff', borderWidth: 1 }]}>
                {isChecked && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.agreeText}>
                I agree to the {' '}
                <Pressable onPress={() => showModal('terms')}>
                  <Text style={styles.linkText}>Terms</Text>
                </Pressable> {' '}
                & {' '}
                <Pressable onPress={() => showModal('privacy')}>
                  <Text style={styles.linkText}>Privacy Policy</Text>
                </Pressable>
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={hideModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={hideModal} style={styles.modalCloseButton}>
                <Text style={styles.modalCloseText}>×</Text>
              </TouchableOpacity>
            </View>
            {renderModalContent()}
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundImage: {
    position: 'absolute',
    width: width,
    height: '100%',
    top: 0,
    left: 0,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoText: {
    flexDirection: 'row',
    fontSize: 38,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  logoZ: {
    color: '#4CD964',
    fontWeight: 'bold',
    fontSize: 38,
  },
  logoHyphen: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 38,
  },
  logoTech: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 38,
  },
  subtitle: {
    color: '#fff',
    fontSize: 18,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 1,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  getStartedButton: {
    backgroundColor: '#4CD964',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  getStartedText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  agreeButton: {
    marginTop: 4,
    alignItems: 'center',
    flexDirection: 'row',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  agreeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
  },
  linkText: {
    color: '#4CD964',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '90%',
    maxHeight: '85%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalCloseButton: {
    padding: 4,
  },
  modalCloseText: {
    fontSize: 28,
    color: '#888',
    fontWeight: 'bold',
  },
  modalContent: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#222',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 4,
    color: '#333',
  },
  modalText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default WelcomeScreen;
