# Projeto Final — Sistema de Controle de Recebimentos e Pagamentos

**Alunos:**  
- Maicon Ferreira Machado  
- Giovana Santos  

**Data de início:** 01/12/2025  

## 📑 Sumário
1. Sobre o Projeto  
   1.1 Estrutura do Projeto  
   1.2 Ferramentas Utilizadas  

2. Sobre a Solução  
   2.1 Protótipo *early-version*  
   2.2 Protótipo *final-version*  

3. Construção da Solução  

4. Observações e Conclusões  
   4.1 Finalização  

## 1.0 Sobre o Projeto

O problema inicial trata de um comerciante local que deseja **automatizar o processo de controle financeiro de seu negócio**, visando crescimento e melhor organização.

Atualmente, o comerciante realiza o controle de:
- Contas a pagar (fornecedores)
- Contas a receber (clientes que compram fiado)

Esse controle é feito manualmente em um caderno, o que acaba gerando:
- Perda de prazos
- Dificuldade no controle de valores
- Erros no cálculo de juros
- Falta de controle sobre pagamentos parciais

O contratante, **Cláudio**, deseja implementar um sistema que:
- Registre clientes e fornecedores
- Controle datas de vencimento
- Calcule juros automaticamente após o vencimento
- Permita pagamentos parciais
- Centralize todas as informações de forma segura

Os juros podem variar de acordo com a **a data de vencimento e a data da compra**, sendo definidos pelo próprio comerciante.


## 1.1 Estrutura do Projeto

### 📌 Visão do Projeto
**“Cláudio quer automatizar as planilhas”**

### 👤 Cliente
- Nome do cliente   
- Forma de pagamento  
- Parcelamento (quantidade de parcelas)   
- Valor da compra  
- Itens comprados  
- Pagamento pendente (sim/não)  
 
### 🏭 Fornecedor
- Nome do fornecedor  
- Produto comprado  
- Data da compra  
- Quantidade  
- Forma de pagamento  
- Data de vencimento  
- Pagamento pendente (sim/não)  
- Valor a pagar  
- Juros  
- Lembretes automáticos  
  - 10 dias antes do vencimento  
  - 2 dias antes do vencimento  

### 📊 Casos de Uso
- Cadastro de clientes
- Cadastro de fornecedores
- Registro de recebimentos
- Registro de pagamentos
- Controle de juros
- Pagamentos parciais
- Exclusão e gerenciamento de registros

## 1.2 Ferramentas Utilizadas

- HTML  
- CSS 
- JavaScript  
- Firebase Firestore  
- Firebase Authentication (login simples)  
- Git  
- GitHub  
- Visual Studio Code / Notepad++  


## 2.0 Sobre a Solução

Pensando no problema enfrentado por Cláudio e na necessidade de substituir o controle manual em caderno, foi desenvolvida uma **aplicação web** capaz de:

- Registrar contas a receber e a pagar
- Calcular juros automaticamente
- Permitir pagamentos parciais
- Controlar datas de vencimento
- Exibir dados de forma clara e organizada

### 📌 Cadastro
Existem duas áreas principais de cadastro:
- **Cadastro de Recebimentos (Clientes)**
- **Cadastro de Pagamentos (Fornecedores)**

Ambas solicitam informações essenciais como:
- Valor
- Datas
- Juros
- Descrição da operação

### 📌 Gerenciamento
Na área de gerenciamento é possível:
- Visualizar registros
- Excluir registros
- Registrar pagamentos parciais
- Atualizar status para *pago* ou *pendente*

Na aba de pagamentos, o botão **“Pagar”** abre uma janela de opções onde o usuário pode:
- Escolher forma de pagamento
- Definir parcelas
- Selecionar quantas parcelas deseja pagar
- Confirmar a operação

Após a confirmação, o sistema atualiza automaticamente o status no banco de dados.


## 2.1 Protótipo *early-version*

Protótipo inicial focado na estrutura básica:
- Formulários simples
- Layout inicial
- Estrutura de páginas
- Sem integração completa com banco de dados


## 2.2 Protótipo *final-version*

Versão final do sistema com:
- Integração com Firebase
- Sistema de login
- Cadastro completo de recebimentos e pagamentos
- Gerenciamento de dados
- Pagamentos parciais
- Interface mais organizada e funcional


## 3.0 Construção da Solução

A construção do projeto foi feita de forma incremental:
1. Criação do layout base
2. Desenvolvimento dos formulários
3. Integração com Firebase
4. Implementação do login
5. Gerenciamento de dados
6. Implementação de pagamentos e exclusões
7. Ajustes visuais e organização do código


## 4.0 Observações e Conclusões

O projeto atingiu seu objetivo principal, entregando uma solução simples, funcional e eficiente para o controle financeiro do comerciante.

A aplicação elimina erros comuns do controle manual, melhora a organização e oferece maior segurança das informações.

---

## 4.1 Finalização

Este projeto demonstra a aplicação prática dos conceitos estudados, como:
- Desenvolvimento web
- Manipulação de dados
- Uso de banco de dados em nuvem
- Versionamento com Git
- Organização e documentação de software

**Projeto finalizado conforme os requisitos propostos.**
