# ZERA · PS, APS e Ambulatório

[Baixar a demonstração em HTML](https://github.com/joyceradis/ZeraPS/raw/refs/heads/demo/zera-integrado/zera/index.html)

Abra o arquivo baixado em um navegador atualizado. Os três módulos funcionam na mesma aba, inclusive sem conexão. Se o navegador bloquear arquivos locais, use `python3 -m http.server 4173 --bind 127.0.0.1 --directory zera` na raiz do projeto e abra http://127.0.0.1:4173/.

**Somente dados fictícios.** Demonstração sem autenticação, uso clínico, emissão de documentos, agendamento ou acesso a sistemas de saúde. Use **Limpar sessão** para restaurar os exemplos dos três módulos. Recarregar a página também descarta o trabalho.

## Percurso sugerido

1. **PS** — abra PS-103, mude a etapa para Alta e confira a passagem de caso. A pendência permanece visível até resolução explícita. Abra um atendimento fictício, registre uma reavaliação e veja a evolução. A história de admissão fica protegida após a primeira reavaliação.
2. **APS** — combine HAS e Diabetes, consulte o campo no PEC e abra os detalhes. A base contém 25 critérios documentais em C3, C4, C5 e C7. Marcação de conferência não indica execução, elegibilidade ou pontuação. Verificar vigência e pertinência antes de qualquer uso institucional.
3. **Ambulatório** — AM-104 aguarda revisão médica de um laudo. Registre uma revisão e depois uma retificação em Outras ações. A nova versão exige nova revisão. AM-103 exemplifica devolução e AM-102, falta. Acompanhe as mudanças nas perspectivas operacional e analítica.

## Privacidade e medição

A aplicação usa memória temporária. Não lê registros locais de outros aplicativos, não grava atendimentos em armazenamento do navegador e não envia eventos a servidores. Links oficiais da APS abrem sites externos somente por ação do usuário. A cópia de referências usa a área de transferência do dispositivo e imprimir pode gerar cópia externa. Limpar a sessão não remove essas cópias.

[Medição de esforço](medicao/) é opcional, desligada no início. Conta interações agregadas e tempo de aba visível. Não identifica usuários nem mede ganho clínico.

## Origem e limites

O [plantão de referência](https://github.com/joyceradis/ZeraPS/tree/aaaee4f/work-version) fornece o formato de evolução. A [base documental e consulta](https://github.com/joyceradis/Zera-APS/tree/1a1b829) da APS foram integradas com escopo próprio de busca e detalhes. A consulta puerperal não herda exemplos de códigos de consulta gestacional. A interface desta pasta funciona independentemente das páginas da raiz. O escopo do PS é o plantão, sem as demais variantes experimentais.

Publicação de demonstração, sem homologação clínica, permissão de uso assistencial ou alteração das licenças de origem.
