import {
  IconPencil,
  IconNotebook,
  IconHighlight,
  IconRulerMeasure,
} from "@tabler/icons-react";

export const products = [
  {
    id: 1,
    name: "Kit canetas coloridas",
    price: 24.9,
    icon: IconPencil,
  },
  {
    id: 2,
    name: "Caderno inteligente A5",
    price: 39.9,
    icon: IconNotebook,
  },
  {
    id: 3,
    name: "Marca-texto pastel kit 6",
    price: 18.5,
    icon: IconHighlight,
  },
  {
    id: 4,
    name: "Kit régua e organizadores",
    price: 29.9,
    icon: IconRulerMeasure,
  },
];

export const ebooks = [
  {
    id: 1,
    title: "Resumo de Contabilidade Empresarial",
    pages: 32,
    price: 14.9,
  },
  {
    id: 2,
    title: "Direito nas Organizações: guia rápido",
    pages: 28,
    price: 12.9,
  },
];

export const posts = [
  {
    id: 1,
    title: "5 jeitos de organizar a rotina de estudos sem se afogar",
    minutes: 3,
    color: "#E8B4A8",
  },
  {
    id: 2,
    title: "Como fazer mapas mentais que você realmente vai usar",
    minutes: 5,
    color: "#C9667A",
  },
  {
    id: 3,
    title: "Caderno físico ou resumo digital: o que vale mais a pena?",
    minutes: 4,
    color: "#9C8189",
  },
];

export function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
