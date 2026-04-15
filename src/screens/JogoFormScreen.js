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
import { jogoService } from "../services/jogoService";
import { timeService } from "../services/timeService";

export default function JogoFormScreen({ route, navigation }) {
  const id = route.params?.id;

  const [times, setTimes] = useState([]);
  const [form, setForm] = useState({
    data_jogo: "",
    adversario: "",
    local_jogo: "",
    resultado: "",
    id_time: "",
  });

  useEffect(() => {
    carregarTimes();
    if (id) carregarJogo();
  }, [id]);

  const carregarTimes = async () => {
    const dados = await timeService.listar();
    setTimes(dados);
  };

  const carregarJogo = async () => {
    const dados = await jogoService.buscarPorId(id);
    if (!dados) return;

    setForm({
      data_jogo: dados.data_jogo || "",
      adversario: dados.adversario || "",
      local_jogo: dados.local_jogo || "",
      resultado: dados.resultado || "",
      id_time: String(dados.id_time || ""),
    });
  };

  const salvar = async () => {
    if (!form.data_jogo.trim()) {
      Alert.alert("Erro", "A data do jogo é obrigatória.");
      return;
    }

    if (!form.id_time) {
      Alert.alert("Erro", "Selecione um time para o jogo.");
      return;
    }

    const payload = {
      ...form,
      id_time: Number(form.id_time),
    };

    if (id) {
      await jogoService.atualizar(id, payload);
    } else {
      await jogoService.criar(payload);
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
        placeholder="Data do jogo (YYYY-MM-DD)"
        value={form.data_jogo}
        onChangeText={(text) => setForm({ ...form, data_jogo: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Adversário"
        value={form.adversario}
        onChangeText={(text) => setForm({ ...form, adversario: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Local do jogo"
        value={form.local_jogo}
        onChangeText={(text) => setForm({ ...form, local_jogo: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Resultado"
        value={form.resultado}
        onChangeText={(text) => setForm({ ...form, resultado: text })}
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