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

    gerarDataNascimento() {
        
        const today = new Date()

        const birtDate = new Date(
            today.getFullYear() -18,
            Math.floor(Math.random()* 12),
            Math.floor(Math.random()* 28) + 1,
        )

        const year = birtDate.getFullYear()
        const month = String(birtDate.getMonth() + 1).padStart(2, '0')
        const day = String(birtDate.getDate()).padStart(2, '0')

        return `${year}-${month}-${day}`
    }

    preencherInput(elemento, valor) {
        cy.get(elemento)
            .should('be.visible')
            .and('not.be.disabled')
            .then(el => {

                const tipo = el.attr('type')

                if (tipo === 'date') {
                    const input = el[0]

                    const setter = Object.getOwnPropertyDescriptor(
                        HTMLInputElement.prototype,
                        'value'
                    ).set

                    setter.call(input, valor)

                    input.dispatchEvent(new Event('input', {bubbles: true}))
                    input.dispatchEvent(new Event('change', {bubbles: true}))
                } else {
                    cy.wrap(el)
                        .clear({force: true})
                        .type(valor)
                }
            })
    }



    
} export default new utilsPage()