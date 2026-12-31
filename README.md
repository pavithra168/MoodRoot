# 🌱 MoodRoot

### Your plants can't talk. Their roots can.

MoodRoot is an IoT plant-care app that shows how your plant is doing in real time. It reads sensor data from Firebase, flags when conditions drift, and lets you set the thresholds from your phone.

![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo)
![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Realtime_DB-FFCA28?logo=firebase&logoColor=black)

## ✨ Features

- **Live vitals:** gauges for soil moisture, temperature, humidity and pH.
- **Short-term averages:** readings smoothed over recent samples.
- **Your thresholds:** sliders for soil moisture and temperature, synced to Firebase.
- **Motor status:** see whether the irrigation relay is active.
- **Offline alerts:** get an in-app notification when the device stops sending data.
- **Petal, the plant care assistant:** look up watering, sunlight and fertilizer tips from a built-in plant library.

## 🔄 How it works

```mermaid
flowchart LR
    A[Sensors + controller] -->|readings, relay status| B[(Firebase Realtime DB)]
    B -->|live updates| C[MoodRoot app]
    C -->|thresholds| B
    B --> A
```

The device firmware is not part of this repository.

## 🛠 Tech stack

Expo, React Native, TypeScript, Expo Router, Firebase and React Native SVG.

## 🚀 Getting started

You need Node.js 20.19 or newer, plus Android Studio or Xcode. The app uses native Firebase modules, so it needs a development build rather than Expo Go.

```bash
git clone https://github.com/kalyani0004/Plant-Mood-Monitor.git
cd Plant-Mood-Monitor
npm install
npx expo run:android   # or: npx expo run:ios
```

### Firebase setup

To use your own project, replace the config in:

- `app/(tabs)/firebaseConfig.js`
- `src/firebase/init.tsx`
- `google-services.json` and `GoogleService-Info.plist`

### Data format

The app reads from the `sensor_data` node:

```json
{
  "sensor_data": {
    "soil_moisture": 45,
    "temperature": 28,
    "humidity": 65,
    "ph": 6.8,
    "relay_status": "OFF",
    "moisture_threshold": 50,
    "temperature_threshold": 30
  }
}
```

## 📁 Project structure

```
app/            Screens and navigation
  home.tsx      Live dashboard
  ChatBot.tsx   Petal assistant
  page/         Profile, About, Contact, FAQ
src/firebase/   Auth, database and storage helpers
components/     Shared UI
assets/         Images, fonts and animations
```

## 👩‍💻 Team

| Name | Role |
| --- | --- |
| Kalyani J | IoT Expert |
| Pavithra Praveen | Chatbot Engineer |
| Yahin Anish Simon | Backend Engineer |
| Mereena George | Mobile App Developer |

---

*Grown with care. 🌿*
