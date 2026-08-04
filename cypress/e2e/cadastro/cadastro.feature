#utf-8
#language: pt


Funcionalidade: Cadastro de usuário na Plataforma de Teste

    Cenario: Criar novo usuário com sucesso

        Dado que acesso a Plataforma de Test
        E clico no botão 'Cadastro'
        Quando preencho o formulário de cadastro
        Então valido que o usuário está logado