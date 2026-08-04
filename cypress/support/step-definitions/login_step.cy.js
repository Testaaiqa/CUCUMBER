import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'
import login_page from '../pages/login_page';
// import { email, senha } from '../../fixtures/example.json'
const email = process.env.EMAIL_AUTO;
const senha = process.env.SENHA;



Given('que acesso a Plataforma de Test', () => {

    cy.visit('/')
    login_page.validarMsgLogin()
});

When('preencher email e senha', () => {

    login_page.preecherFormLogin(email, senha)
    
});

Then('o usuário será direcionado para tela de home', () => {

    login_page.validarHome()
});