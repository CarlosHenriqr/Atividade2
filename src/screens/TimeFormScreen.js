import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { timeService } from "../services/timeService";

export default function TimeFormScreen({ route, navigation }) {
  const id = route.params?.id;

  const [form, setForm] = useState({
    nome: "",
    cidade: "",
    tecnico: "",
    ano_fundacao: "",
  });

  useEffect(() => {
    if (id) {
      carregarTime();
    }
  }, [id]);

  const carregarTime = async () => {
    const dados = await timeService.buscarPorId(id);
    if (!dados) return;

    setForm({
      nome: dados.nome || "",
      cidade: dados.cidade || "",
      tecnico: dados.tecnico || "",
      ano_fundacao: String(dados.ano_fundacao || ""),
    });
  };

  const salvar = async () => {
    if (!form.nome.trim()) {
      Alert.alert("Erro", "O nome do time é obrigatório.");
      return;
    }

    const payload = {
      ...form,
      ano_fundacao: Number(form.ano_fundacao),
    };

    if (id) {
      await timeService.atualizar(id, payload);
    } else {
      await timeService.criar(payload);
    }

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nome do time"
        value={form.nome}
        onChangeText={(text) => setForm({ ...form, nome: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Cidade"
        value={form.cidade}
        onChangeText={(text) => setForm({ ...form, cidade: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Técnico"
        value={form.tecnico}
        onChangeText={(text) => setForm({ ...form, tecnico: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Ano de fundação"
        keyboardType="numeric"
        value={form.ano_fundacao}
        onChangeText={(text) => setForm({ ...form, ano_fundacao: text })}
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTexto}>{id ? "Atualizar" : "Salvar"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f8fafc",
    flexGrow: 1,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
  },
  botao: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});