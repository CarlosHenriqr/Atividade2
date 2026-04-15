import { times } from "../data/mockTimes";

let listaTimes = [...times];

export const timeService = {
  listar: async () => {
    return [...listaTimes];
  },

  buscarPorId: async (id) => {
    return listaTimes.find((item) => item.id === Number(id));
  },

  criar: async (novoTime) => {
    const novo = {
      id: listaTimes.length ? Math.max(...listaTimes.map((t) => t.id)) + 1 : 1,
      ...novoTime,
    };

    listaTimes.push(novo);
    return novo;
  },

  atualizar: async (id, dados) => {
    const index = listaTimes.findIndex((item) => item.id === Number(id));
    if (index === -1) throw new Error("Time não encontrado");

    listaTimes[index] = { ...listaTimes[index], ...dados };
    return listaTimes[index];
  },

  excluir: async (id) => {
    listaTimes = listaTimes.filter((item) => item.id !== Number(id));
    return true;
  },
};