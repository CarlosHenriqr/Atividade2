import { jogadores } from "../data/mockJogadores";

let listaJogadores = [...jogadores];

export const jogadorService = {
  listar: async () => {
    return [...listaJogadores];
  },

  buscarPorId: async (id) => {
    return listaJogadores.find((item) => item.id === Number(id));
  },

  listarPorTime: async (id_time) => {
    return listaJogadores.filter((item) => item.id_time === Number(id_time));
  },

  criar: async (novoJogador) => {
    if (!novoJogador.id_time) {
      throw new Error("Jogador precisa estar vinculado a um time");
    }

    const novo = {
      id: listaJogadores.length
        ? Math.max(...listaJogadores.map((j) => j.id)) + 1
        : 1,
      ...novoJogador,
    };

    listaJogadores.push(novo);
    return novo;
  },

  atualizar: async (id, dados) => {
    const index = listaJogadores.findIndex((item) => item.id === Number(id));
    if (index === -1) throw new Error("Jogador não encontrado");

    listaJogadores[index] = { ...listaJogadores[index], ...dados };
    return listaJogadores[index];
  },

  excluir: async (id) => {
    listaJogadores = listaJogadores.filter((item) => item.id !== Number(id));
    return true;
  },
};