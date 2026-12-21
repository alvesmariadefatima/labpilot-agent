# Hints
1. Conceitual: pense em quebrar o texto em pedacos independentes, cada um com numero + unidade, e em uma tabela de multiplicadores.
2. Estrutural: valide o tipo primeiro; divida por espacos; para cada parte valide o formato; acumule um total e controle quais unidades ja apareceram.
3. Cirurgica: no loop, rejeite (RangeError) a parte que nao casar com digitos+uma letra conhecida ou cuja unidade ja foi vista; entrada vazia tambem e RangeError.
