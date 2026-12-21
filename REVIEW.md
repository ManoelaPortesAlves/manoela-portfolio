# Revisão de engenharia

- Sourcewise AI passa a aparecer entre os projetos, com código e avaliação vinculados.
- Link do Currículo Match corrigido e tipagem do layout independente de arquivos gerados.
- Instalação reproduzível, lint, tipos e build em CI. As informações de carreira originais foram preservadas.

## Verificação reproduzível

Os comandos do README e do workflow de CI registram o escopo verificado. Build e testes de lógica não substituem validação manual de acessibilidade, implantação, integrações com serviços externos ou revisão de conteúdo. Nenhum segredo foi incluído nas configurações de CI.

## Dependências de execução

Auditoria npm com `--omit=dev` nesta revisão: nenhuma vulnerabilidade conhecida reportada. O resultado é uma consulta ao registro na data da revisão, não uma certificação de segurança.
