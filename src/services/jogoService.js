import { jogos } from "../data/mockJogos";

let listaJogos = [...jogos];

export const jogoService = {
  listar: async () => {
    return [...listaJogos];
  },

  buscarPorId: async (id) => {
    return listaJogos.find((item) => item.id === Number(id));
  },

  listarPorTime: async (id_time) => {
    return listaJogos.filter((item) => item.id_time === Number(id_time));
  },

  criar: async (novoJogo) => {
    if (!novoJogo.id_time) {
      throw new Error("Jogo precisa estar vinculado a um time");
    }

    const novo = {
      id: listaJogos.length ? Math.max(...listaJogos.map((j) => j.id)) + 1 : 1,
      ...novoJogo,
    };

    listaJogos.push(novo);
    return novo;
  },

  atualizar: async (id, dados) => {
    const index = listaJogos.findIndex((item) => item.id === Number(id));
    if (index === -1) throw new Error("Jogo não encontrado");

    listaJogos[index] = { ...listaJogos[index], ...dados };
    return listaJogos[index];
  },

  excluir: async (id) => {
    listaJogos = listaJogos.filter((item) => item.id !== Number(id));
    return true;
  },
};