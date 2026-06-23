/// <reference types="cypress" />

import { el_login } from '../elements/02-login/login_el'
import { el_home } from '../elements/03-home/home_el'
import { titulo, subtitulo } from '../../fixtures/example.json'
import utils from './utils'

class loginPage {

    validarMsgLogin() {

        cy.fixture('example.json').then((data) => {
            cy.get(el_login.txt_h1_login)
                .should('have.text', data.titulo)

            if (data.subtitulo) {
                cy.get(el_login.txt_p_login)
                    .should('have.text', data.subtitulo)
            }
        })
    }

    preecherFormLogin(email, senha) {

        email.length && cy.get(el_login.input_email)
            .should('be.visible')
            .type(email)
        senha.length && cy.get(el_login.input_senha)
            .should('be.visible')
            .type(senha)

        utils.clicarBotaoPorNome('Entrar')    
    }

    validarHome() {

        cy.get(el_home.infor_home)
            .should('have.text', 'Bem-vindo, cypress!')
    }

} export default new loginPage()