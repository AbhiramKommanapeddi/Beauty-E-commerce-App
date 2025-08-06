# 🌸 GlowCart – Beauty E-commerce App

A minimal cosmetic shopping app built with **React Native CLI**, designed to deliver a seamless mobile shopping experience. Inspired by a sleek and modern UI with screens like Onboarding, Login, Register, Product List, Product Details, and Profile.

---

## 📱 Screens Implemented

- ✅ **Onboarding** – Welcome screen with image, tagline, and Get Started button
- ✅ **Login** – Email & password fields, social login UI, and Register navigation
- ✅ **Register** – Full name, email, password, and confirm password fields
- ✅ **Product List (Home)** – Products fetched from `https://dummyjson.com/products`
- ✅ **Product Details** – Detailed view with title, description, rating, price, highlights
- ✅ **Profile** – Mock user info and menu items (Order History, Language, Logout, etc.)

---

## 🚀 Getting Started

This is a [React Native CLI](https://reactnative.dev/docs/environment-setup) project, bootstrapped using `npx react-native init GlowCart`.

### ✅ Prerequisites

Make sure your environment is set up for React Native:

- Node.js
- Java JDK
- Android Studio / Xcode (for emulator)
- CocoaPods (iOS only)
- Watchman (macOS only)

Follow the full setup here: [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)

---

## ⚙️ Installation & Running the App

### 1. Clone the Repo

```bash
git clone https://github.com/yourusername/glowcart.git
cd glowcart
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Start Metro Server

```bash
npm start
# or
yarn start
```

### 4. Run on Android

```bash
npm run android
# or
yarn android
```

### 5. Run on iOS (macOS only)

```bash
cd ios
pod install
cd ..
npm run ios
# or
yarn ios
```

---

## 🧪 Features

- Clean UI replication from Figma design
- API integration using `axios`
- Navigation with `@react-navigation/native`
- State management using React Context (or any choice)
- FlatList for efficient product rendering
- Modular components: `ProductCard`, `Header`, `Button`, etc.

---

## 🕓 Time Taken

Approx. **5 hours**  
(Includes UI design, API integration, and basic navigation setup)

---

## 🧩 Known Issues / Improvements

- 🔐 **No backend authentication** – Currently only UI for Login/Register
- 🛒 **Cart functionality not implemented** – “Add to Bag” is a placeholder
- 📱 **No animations or dark mode** – Could be added as future enhancements
- ✨ UI responsiveness may vary across devices – best tested on standard emulators

---

## 📸 Screenshots

> _Add these after development_

- Onboarding Screen
- Login / Register
- Product List
- Product Details
- Profile

_(You can use emulator screenshots or Expo Go recordings)_

---

## 💡 Bonus Ideas (Future Scope)

- Use **TypeScript** for type safety
- Add **animations** using Reanimated or Lottie
- Implement a working **cart & checkout flow**
- Add **dark/light mode toggle**
- Use **Zustand / Redux Toolkit** for global state

---

## 🔍 Learn More

- [React Native Documentation](https://reactnative.dev)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)
- [Axios GitHub](https://github.com/axios/axios)
- [DummyJSON Products API](https://dummyjson.com/products)

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).
