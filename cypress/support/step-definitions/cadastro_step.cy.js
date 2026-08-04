import { And, Then, When } from 'cypress-cucumber-preprocessor/steps'
import utils from '../pages/utils';
import cadastro_page from '../pages/cadastro_page';
const usuario = cadastro_page.gerarUsuario()



And('clico no botão {string}', (nomeBotao) => {

    utils.clicarBotaoPorNome(nomeBotao)
});

When('preencho o formulário de cadastro', () => {

    cadastro_page.preencherFormularioCadastroUsuario(usuario)
    
});

Then('valido que o usuário está logado', ()=> {
    cadastro_page.validarUsuarioLogado(usuario)
});