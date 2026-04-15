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
import { jogadorService } from "../services/jogadorService";
import { timeService } from "../services/timeService";

export default function JogadoresScreen({ navigation }) {
  const [jogadores, setJogadores] = useState([]);

  const carregarDados = async () => {
    const listaJogadores = await jogadorService.listar();
    const listaTimes = await timeService.listar();

    const jogadoresComTime = listaJogadores.map((jogador) => {
      const time = listaTimes.find((t) => t.id === jogador.id_time);
      return {
        ...jogador,
        nome_time: time ? time.nome : "Sem time",
      };
    });

    setJogadores(jogadoresComTime);
  };

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const excluirJogador = (id) => {
    Alert.alert("Excluir jogador", "Deseja realmente excluir este jogador?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await jogadorService.excluir(id);
          carregarDados();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botaoNovo}
        onPress={() => navigation.navigate("JogadorForm")}
      >
        <Text style={styles.botaoNovoTexto}>Cadastrar Jogador</Text>
      </TouchableOpacity>

      <FlatList
        data={jogadores}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.info}>Camisa: {item.numero_camisa}</Text>
            <Text style={styles.info}>Posição: {item.posicao}</Text>
            <Text style={styles.info}>Idade: {item.idade}</Text>
            <Text style={styles.info}>Time: {item.nome_time}</Text>

            <View style={styles.acoes}>
              <TouchableOpacity
                style={[styles.botaoAcao, styles.editar]}
                onPress={() =>
                  navigation.navigate("JogadorForm", { id: item.id })
                }
              >
                <Text style={styles.botaoTexto}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoAcao, styles.excluir]}
                onPress={() => excluirJogador(item.id)}
              >
                <Text style={styles.botaoTexto}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum jogador cadastrado.</Text>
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