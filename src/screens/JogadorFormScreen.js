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
import { jogadorService } from "../services/jogadorService";
import { timeService } from "../services/timeService";

export default function JogadorFormScreen({ route, navigation }) {
  const id = route.params?.id;

  const [times, setTimes] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    numero_camisa: "",
    posicao: "",
    idade: "",
    id_time: "",
  });

  useEffect(() => {
    carregarTimes();
    if (id) carregarJogador();
  }, [id]);

  const carregarTimes = async () => {
    const dados = await timeService.listar();
    setTimes(dados);
  };

  const carregarJogador = async () => {
    const dados = await jogadorService.buscarPorId(id);
    if (!dados) return;

    setForm({
      nome: dados.nome || "",
      numero_camisa: String(dados.numero_camisa || ""),
      posicao: dados.posicao || "",
      idade: String(dados.idade || ""),
      id_time: String(dados.id_time || ""),
    });
  };

  const salvar = async () => {
    if (!form.nome.trim()) {
      Alert.alert("Erro", "O nome do jogador é obrigatório.");
      return;
    }

    if (!form.numero_camisa.trim()) {
      Alert.alert("Erro", "O número da camisa é obrigatório.");
      return;
    }

    if (!form.id_time) {
      Alert.alert("Erro", "Selecione um time para o jogador.");
      return;
    }

    const payload = {
      ...form,
      numero_camisa: Number(form.numero_camisa),
      idade: Number(form.idade),
      id_time: Number(form.id_time),
    };

    if (id) {
      await jogadorService.atualizar(id, payload);
    } else {
      await jogadorService.criar(payload);
    }

    navigation.goBack();
  };

  const selecionarTime = (idSelecionado) => {
    setForm({ ...form, id_time: String(idSelecionado) });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nome do jogador"
        value={form.nome}
        onChangeText={(text) => setForm({ ...form, nome: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Número da camisa"
        keyboardType="numeric"
        value={form.numero_camisa}
        onChangeText={(text) => setForm({ ...form, numero_camisa: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Posição"
        value={form.posicao}
        onChangeText={(text) => setForm({ ...form, posicao: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Idade"
        keyboardType="numeric"
        value={form.idade}
        onChangeText={(text) => setForm({ ...form, idade: text })}
      />

      <Text style={styles.label}>Selecione o time</Text>
      <View style={styles.listaTimes}>
        {times.map((time) => {
          const selecionado = Number(form.id_time) === time.id;

          return (
            <TouchableOpacity
              key={time.id}
              style={[
                styles.timeOpcao,
                selecionado && styles.timeOpcaoSelecionada,
              ]}
              onPress={() => selecionarTime(time.id)}
            >
              <Text
                style={[
                  styles.timeTexto,
                  selecionado && styles.timeTextoSelecionado,
                ]}
              >
                {time.nome}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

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
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0f172a",
  },
  listaTimes: {
    marginBottom: 20,
  },
  timeOpcao: {
    backgroundColor: "#fff",
    padding: 12,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    marginBottom: 8,
  },
  timeOpcaoSelecionada: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  timeTexto: {
    color: "#0f172a",
  },
  timeTextoSelecionado: {
    color: "#fff",
    fontWeight: "bold",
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