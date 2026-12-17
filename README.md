# Fusão de Rankings

Combine resultados de buscas lexical e vetorial com Reciprocal Rank Fusion ponderado.

[**Abrir demonstração**](https://danielbosco5.github.io/fusao-de-rankings/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Use IDs únicos em cada ranking. Mude os pesos para dar preferência a uma das buscas. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Documentos | 5
Fontes | 2
Em várias fontes | 3

## Como funciona

Para cada ID, a pontuação final soma peso / (constante + posição) nas listas em que ele ocorre. As posições começam em 1. Como o cálculo usa apenas a ordem, as buscas podem ter escalas de similaridade diferentes.

Uma ausência contribui com zero. Em caso de empate, prevalece a ordem de entrada.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
