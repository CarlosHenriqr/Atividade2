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
import { jogoService } from "../services/jogoService";
import { timeService } from "../services/timeService";

export default function JogosScreen({ navigation }) {
  const [jogos, setJogos] = useState([]);

  const carregarDados = async () => {
    const listaJogos = await jogoService.listar();
    const listaTimes = await timeService.listar();

    const jogosComTime = listaJogos.map((jogo) => {
      const time = listaTimes.find((t) => t.id === jogo.id_time);
      return {
        ...jogo,
        nome_time: time ? time.nome : "Sem time",
      };
    });

    setJogos(jogosComTime);
  };

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const excluirJogo = (id) => {
    Alert.alert("Excluir jogo", "Deseja realmente excluir este jogo?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await jogoService.excluir(id);
          carregarDados();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botaoNovo}
        onPress={() => navigation.navigate("JogoForm")}
      >
        <Text style={styles.botaoNovoTexto}>Cadastrar Jogo</Text>
      </TouchableOpacity>

      <FlatList
        data={jogos}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>Adversário: {item.adversario}</Text>
            <Text style={styles.info}>Data: {item.data_jogo}</Text>
            <Text style={styles.info}>Local: {item.local_jogo}</Text>
            <Text style={styles.info}>Resultado: {item.resultado}</Text>
            <Text style={styles.info}>Time: {item.nome_time}</Text>

            <View style={styles.acoes}>
              <TouchableOpacity
                style={[styles.botaoAcao, styles.editar]}
                onPress={() => navigation.navigate("JogoForm", { id: item.id })}
              >
                <Text style={styles.botaoTexto}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoAcao, styles.excluir]}
                onPress={() => excluirJogo(item.id)}
              >
                <Text style={styles.botaoTexto}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum jogo cadastrado.</Text>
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
    fontSize: 18,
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