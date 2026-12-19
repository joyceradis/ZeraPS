# Medição local de esforço

Componente isolado da demonstração. O núcleo recebe tempo monotônico em milissegundos, visibilidade e três categorias fechadas de interação. Não depende do DOM, de SDKs ou de um servidor. O módulo é o mesmo trecho compilado incorporado ao HTML. Rode `node --test zera/medicao/meter.test.cjs` na raiz para verificar o contrato.

```js
require('./meter.cjs')
const session = globalThis.Effort.create()
session.start(0, true)
session.record('activation')
session.visibility(100, false)
session.stop(600)
console.log(session.read(600)) // 100 ms visíveis, uma ativação
session.clear()
```

| Medida | Definição |
|---|---|
| activation | Clique ou ativação pelo teclado de botão, detalhe, link ou caixa de seleção. Exclui comandos do próprio medidor e de limpeza global. |
| edit | Evento change em entrada, área de texto editável ou seletor. Sem contar teclas ou guardar valores. |
| switch | Subconjunto das ativações que troca o módulo. Não somar às ativações. |
| milliseconds | Intervalos visíveis com medição ativa, descontando a aba oculta e diálogos globais. |

Uma sessão pode incluir mais de um módulo. O componente mantém apenas totais na memória e ignora categorias desconhecidas. Não há histórico de cliques, nomes de campos, textos, buscas, endereço da página, identificadores ou exportação. Zerar ou limpar a sessão remove as contagens. Tempo visível inclui pausas e não mede atenção, produtividade ou economia. Para comparação, use a mesma tarefa fictícia e observe erros separadamente.
