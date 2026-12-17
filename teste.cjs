const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const fonte = {nome:'A', peso:1, ids:['a','b']};
  const fontes = [fonte, {nome:'B',peso:2,ids:['b']}];
  assert.deepEqual(analisar({constante:0,fontes}).linhas[0].slice(0,3),[1,'b',2.5]);
  assert.throws(() => analisar({constante:1,fontes:[{...fonte,ids:['a','a']}]}));
});
