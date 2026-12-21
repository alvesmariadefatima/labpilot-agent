# LAB_SPEC: parseDuration
Projeto LabPilot. Problema central: implementar `parseDuration(text)` que converte strings como `"1h 30m 5s"` em segundos.
- Pre-requisitos: strings, regex basica, erros (throw), Number.
- Tempo estimado: 30-40 min.
- Contrato: entrada string; unidades `d`,`h`,`m`,`s` (86400/3600/60/1); partes separadas por espaco, qualquer ordem, cada unidade no maximo uma vez; inteiros nao negativos. Saida: inteiro (segundos).
- Erros: `TypeError` se nao for string; `RangeError` se vazia, formato invalido, unidade desconhecida ou repetida.
- Rubrica: caso feliz 40%, bordas 25%, erros 25%, anti-cheating 10%.
