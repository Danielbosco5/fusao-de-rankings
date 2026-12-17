'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({ constante, fontes }) {
  exigir(Number.isFinite(constante) && constante >= 0 && constante <= 10000, 'Constante inválida.');
  const totais = new Map();
  for (const {nome, peso, ids} of lista(fontes,'Fontes',20)) {
    exigir(texto(nome) && Number.isFinite(peso) && peso > 0 && peso <= 10000, 'Revise nomes e pesos positivos.');
    exigir(lista(ids,'IDs').every(texto) && new Set(ids).size === ids.length, 'Use IDs de texto únicos por fonte.');
    ids.forEach((id, i) => {
      const doc = totais.get(id) || { valor:0, origens:[] };
      doc.valor += peso / (constante + i + 1);
      doc.origens.push(nome + ' #' + (i + 1));
      totais.set(id, doc);
    });
  }
  const ordem = [...totais].sort((a,b) => b[1].valor - a[1].valor);
  const linhas = ordem.map(([id, doc], i) => [i + 1, id, arredondar(doc.valor), doc.origens.join(' · ')]);
  return {
    indicadores:[['Documentos',linhas.length],['Fontes',fontes.length],['Em várias fontes',ordem.filter(([,d]) => d.origens.length > 1).length]],
    barras:linhas.slice(0,6).map(([,id,valor]) => [id,valor]),
    colunas:['Posição','ID','Escore','Origens'], linhas
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
