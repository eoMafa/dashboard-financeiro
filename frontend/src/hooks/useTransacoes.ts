import { useEffect, useState } from "react";

import { api } from "@/services/api";
import type { Transacao } from "@/types/transacao";

function converterValores(lista: Transacao[]) {
  return lista.map((item) => ({ ...item, amount: Number(item.amount) }));
}

export function useTransacoes() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  useEffect(() => {
    api
      .get<Transacao[]>("/transactions")
      .then((resposta) => setTransacoes(converterValores(resposta.data)))
      .catch((erro) => console.log(erro));
  }, []);

  async function recarregar() {
    const resposta = await api.get<Transacao[]>("/transactions");
    setTransacoes(converterValores(resposta.data));
  }

  return { transacoes, recarregar };
}
