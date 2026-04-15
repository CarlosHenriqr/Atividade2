import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { timeService } from "../services/timeService";

export default function TimesScreen({ navigation }) {
  const [times, setTimes] = useState([]);

  const carregarTimes = async () => {
    const dados = await timeService.listar();
    setTimes(dados);
  };

  useFocusEffect(
    useCallback(() => {
      carregarTimes();
    }, [])
  );

  const excluirTime = (id) => {
    Alert.alert("Excluir time", "Deseja realmente excluir este time?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await timeService.excluir(id);
          carregarTimes();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botaoNovo}
        onPress={() => navigation.navigate("TimeForm")}
      >
        <Text style={styles.botaoNovoTexto}>Cadastrar Time</Text>
      </TouchableOpacity>

      <FlatList
        data={times}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.info}>Cidade: {item.cidade}</Text>
            <Text style={styles.info}>Técnico: {item.tecnico}</Text>
            <Text style={styles.info}>Ano de fundação: {item.ano_fundacao}</Text>

            <View style={styles.acoes}>
              <TouchableOpacity
                style={[styles.botaoAcao, styles.editar]}
                onPress={() => navigation.navigate("TimeForm", { id: item.id })}
              >
                <Text style={styles.botaoTexto}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoAcao, styles.excluir]}
                onPress={() => excluirTime(item.id)}
              >
                <Text style={styles.botaoTexto}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum time cadastrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8fafc",
  },
  botaoNovo: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  botaoNovoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#0f172a",
  },
  info: {
    fontSize: 14,
    marginBottom: 4,
    color: "#334155",
  },
  acoes: {
    flexDirection: "row",
    marginTop: 14,
    gap: 10,
  },
  botaoAcao: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  editar: {
    backgroundColor: "#16a34a",
  },
  excluir: {
    backgroundColor: "#dc2626",
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
  vazio: {
    textAlign: "center",
    marginTop: 40,
    color: "#64748b",
  },
});