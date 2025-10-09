import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const FAQ = () => {
  const router = useRouter();

  const faqItems = [
  {
    question: "How does the automated irrigation system work?",
    answer: "Our system continuously monitors soil moisture levels. When the moisture drops below your set threshold, it automatically activates the water pump to irrigate your plants.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z",
  },
  {
    question: "What should I do if my IoT device goes offline?",
    answer: "The system will notify you if the device disconnects. You can check your WiFi connection or access the device directly via its Access Point mode by connecting to its network and entering your WiFi credentials again.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z",
  },
  {
    question: "How often is sensor data updated?",
    answer: "Sensor data is collected continuously, with average values calculated and stored in Firebase every 60 seconds. The mobile app displays these real-time updates.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z",
  },
  {
    question: "Can I use the system without internet connection?",
    answer: "Yes, the IoT device can operate in Access Point mode when offline. You can connect directly to the device via WiFi to monitor and control it locally.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z",
  },
  {
    question: "What power options are available for the IoT device?",
    answer: "The device can be powered by a rechargeable battery pack, 12V DC power supply, or through solar charging for sustainable operation.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z",
  },
  {
    question: "How can I reset my IoT device?",
    answer: "Press and hold the reset button for 10 seconds. The device will restart and return to setup mode, allowing you to reconnect it to a new WiFi network.",
    icon: "M19 13H5v-2h14v2z",
  },
  {
    question: "How does the chatbot assist me?",
    answer: "The PlantMood chatbot provides care tips, helps identify plant issues, and suggests solutions based on your sensor data and camera inputs.",
    icon: "M12 22c1.1 0 2-.9 2-2H10c0 1.1.9 2 2 2zm6-6V9c0-3.07-1.63-5.64-4.5-6.32V2h-3v.68C7.63 3.36 6 5.92 6 9v7l-2 2v1h16v-1l-2-2z",
  },
  {
    question: "Can I manually control the sprinkler system?",
    answer: "Yes. You can manually start or stop the water pump anytime using the app dashboard, regardless of the automation mode.",
    icon: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
  },
  {
    question: "How do I view my plant’s past sensor data?",
    answer: "You can view daily, weekly, or monthly reports in the 'Analytics' section. The app retrieves stored data from Firebase and visualizes it as charts.",
    icon: "M3 17h2v-7H3v7zm4 0h2V7H7v10zm4 0h2V4h-2v13zm4 0h2V10h-2v7zm4 0h2V13h-2v4z",
  },
  {
    question: "What happens if my Firebase data is lost?",
    answer: "All data is backed up in real-time on Firebase’s secure cloud. If you reinstall the app or change devices, just log in again to restore everything.",
    icon: "M12 4a8 8 0 0 0-8 8h2a6 6 0 1 1 6 6v2a8 8 0 0 0 0-16z",
  },
  {
    question: "Does the app send notifications?",
    answer: "Yes. The app sends alerts for low soil moisture, high temperature, or if any sensor goes offline, ensuring you never miss important updates.",
    icon: "M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2zM18 16v-5a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2z",
  },
];


  return (
    <View style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
      <ScrollView>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          Frequently Asked Questions
        </Text>

        {faqItems.map((item, index) => (
          <View
            key={index}
            style={{
              backgroundColor: "#f5f5f5",
              borderRadius: 12,
              padding: 16,
              marginBottom: 15,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 3,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <MaterialIcons name={item.icon as any} size={24} color="#4CAF50" />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  marginLeft: 8,
                  color: "#333",
                }}
              >
                {item.question}
              </Text>
            </View>
            <Text style={{ fontSize: 14, color: "#555" }}>{item.answer}</Text>
          </View>
        ))}

        <TouchableOpacity
          onPress={() => router.push("/home")}
          style={{
            backgroundColor: "#4CAF50",
            padding: 14,
            borderRadius: 10,
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default FAQ;