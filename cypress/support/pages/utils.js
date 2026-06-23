/// <reference types="cypress" />




class utilsPage {

    
    clicarBotaoPorNome(nome) {
        const botao = `
            button,
            input[type="button"],
            input[type="submit"],
            [role="button"]        
        `.trim();

        return cy
            .get(botao, { timeout: 10000 })
            .filter((index, element) => {
                return element.textContent.trim() === nome.trim()     
            })
            .should('be.visible')
            .and('not.be.disabled')
            .click() 
    }



    
} export default new utilsPage()