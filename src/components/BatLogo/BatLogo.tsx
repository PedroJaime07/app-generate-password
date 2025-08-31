import React from "react";
import { View, Text, Image } from "react-native";

import { styles } from "./BatLogoStyle";
import batLogo from "../../../assets/bat-logo.png";

export function BatLogo() {
  return (
    <>
      <Text style={styles.title}>BAT PASS GENERATOR</Text>
      <Image
        source={{
          uri: "https://raw.githubusercontent.com/felipeAguiarCode/react-native-bat-pass-generator/refs/heads/main/assets/bat-logo.png",
        }}
        style={{ resizeMode:'contain', height: 180 }}
      />
    </>
  );
}
