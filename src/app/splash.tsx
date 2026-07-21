
import { View, Text, StyleSheet, ActivityIndicator, ImageBackground } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";

export default function Splash() {

  useEffect(() => {
    // Mantido os 5 segundos para destacar bem a logo e o cenário da splash
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={require("../../assets/images/logo.png")} // Caminho da sua imagem de fundo completa
      style={styles.background}
      resizeMode="cover"
    >
      {/* Container interno para agrupar e posicionar os textos na parte inferior */}
      <View style={styles.contentContainer}>
        
        <Text style={styles.subtitle}>
          Conectando jogadores.
        </Text>

        <Text style={styles.description}>
          Forme sua guilda. Encontre sua mesa.
        </Text>

      </View>

      <ActivityIndicator 
        size="small" 
        color="#C084FC" 
        style={styles.loader} 
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end", // Empurra o conteúdo de texto para a parte inferior da tela
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#0F172A", // Cor de segurança caso a imagem demore um milissegundo para carregar
  },
  contentContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 140, // Espaçamento para os textos ficarem logo abaixo do mapa digital da imagem
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#C084FC", 
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.75)", // Sombra leve para garantir leitura sobre o fundo escuro
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
  description: {
    marginTop: 6,
    color: "#94A3B8", 
    fontSize: 14,
    textAlign: "center",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
  loader: {
    position: "absolute",
    bottom: 60 
  }
});