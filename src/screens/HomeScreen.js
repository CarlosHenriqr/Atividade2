import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sistema de Time de Futebol</Text>
      <Text style={styles.subtitulo}>Escolha um módulo para gerenciar</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Times")}
      >
        <Text style={styles.cardTitulo}>Times</Text>
        <Text style={styles.cardTexto}>
          Cadastro, edição, listagem e exclusão de times
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Jogadores")}
      >
        <Text style={styles.cardTitulo}>Jogadores</Text>
        <Text style={styles.cardTexto}>
          Gerencie elenco, posição, idade e camisa
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Jogos")}
      >
        <Text style={styles.cardTitulo}>Jogos</Text>
        <Text style={styles.cardTexto}>
          Controle partidas, adversários, datas e resultados
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#0f172a",
  },
  subtitulo: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#475569",
  },
  card: {
    backgroundColor: "#2563eb",
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,
  },
  cardTitulo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  cardTexto: {
    color: "#dbeafe",
    fontSize: 14,
  },
});