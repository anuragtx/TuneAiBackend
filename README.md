# TuneAi - Music Discovery App

TuneAi is a mobile application built with React Native that allows you to discover music in a variety of ways. Whether you hear a song you like but don't know the name of, or you're looking for music that matches your mood, TuneAi has you covered.

## 🎵 About The Project

This project is a fully-featured music discovery app that includes song detection, mood-based playlists, and a personal library of your liked songs and detection history. The app is designed with a sleek, dark-themed UI for a modern user experience.

## ✨ Features

* **User Authentication**: Secure user registration and login functionality.
* **Song Detection**: Identify songs by recording audio from your surroundings.
* **Mood Playlists**: Get a curated playlist of songs based on your current mood (Happy, Sad, Energetic, etc.).
* **Liked Songs**: Save your favorite discovered songs to a personal "Liked Songs" list.
* **Detection History**: Keep a history of all the songs you've identified.
* **Audio Previews**: Listen to 30-second previews of songs within the app.
* **Spotify Integration**: Open the full song on Spotify with a single tap.
* **Profile Management**: View your stats and manage your profile information.

## 💻 Tech Stack

* **Frontend**: React Native with Expo
* **Navigation**: React Navigation
* **State Management**: React Context API
* **UI Components**: React Native core components
* **Icons**: Ionicons
* **Local Storage**: AsyncStorage
* **HTTP Client**: Axios

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v16 or later)
* npm or yarn
* Expo CLI (`npm install -g expo-cli`)

### Installation

1.  Clone the repo
    ```sh
    git clone [https://github.com/your-username/TuneAi.git](https://github.com/your-username/TuneAi.git)
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
    or
    ```sh
    yarn install
    ```
3.  Start the app
    ```sh
    npm start
    ```
    or
    ```sh
    expo start
    ```

## 📂 Project Structure

    .
    ├── src
    │   ├── components          # Reusable components (e.g., AudioPreview)
    │   ├── config              # App configuration (e.g., constants)
    │   ├── contexts            # Global state management (e.g., AuthContext)
    │   ├── navigation          # Navigation stack and tab bar
    │   ├── screens             # App screens (auth, main)
    │   ├── services            # API calls and other services
    └── App.tsx                 # Main app entry point

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
