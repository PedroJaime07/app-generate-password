import React, { useState } from "react";
import { View, KeyboardAvoidingView, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "../Home/Style";
import { BatLogo } from "../../components/BatLogo/BatLogo";
import { BatTextInput } from "../../components/BatTextInput/BatTextInput";
import { BatButton } from "../../components/BatButton/BatButton";

export default function Home() {
  const [pass, setPass] = useState("");

  function handleGenerateButton() {
    setPass("olá");
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.appContainer}>
        <View style={styles.logoContainer}>
          <BatLogo />
        </View>
        <View style={styles.inputContainer}>
          <BatButton />
        </View>
        <StatusBar style="light" />
      </View>
    </KeyboardAvoidingView>
  );
}
