/// <reference types="cypress" />

const faker = require('faker-br')
import { el_cadastro } from '../elements/01-cadastro/cadastro_el'
import { el_home } from '../elements/03-home/home_el'
import utils from './utils'

const radios = [
    el_cadastro.radio_fem,
    el_cadastro.radio_masc,
    el_cadastro.radio_outro
]

const tratamento = [
    el_cadastro.check_senhor,
    el_cadastro.check_senhora,
    el_cadastro.check_outros
]

const preferencias = [
    el_cadastro.check_acc_fluxos,
    el_cadastro.check_quero_dicas
]

const estadosBR = [
  'Selecione o estado',
  'Acre',
  'Alagoas',
  'Amapá',
  'Amazonas',
  'Bahia',
  'Ceará',
  'Distrito Federal',
  'Espírito Santo',
  'Goiás',
  'Maranhão',
  'Mato Grosso',
  'Mato Grosso do Sul',
  'Minas Gerais',
  'Pará',
  'Paraíba',
  'Paraná',
  'Pernambuco',
  'Piauí',
  'Rio de Janeiro',
  'Rio Grande do Norte',
  'Rio Grande do Sul',
  'Rondônia',
  'Roraima',
  'Santa Catarina',
  'São Paulo',
  'Sergipe',
  'Tocantins'
]

const nomeEmail = faker.name.firstName()
const sobreNomeEmail = faker.name.lastName()   



class cadastroPage {

    gerarUsuario() {
        return {
            nome: faker.name.firstName(),
            sobreNome: faker.name.lastName(),
            dataNascimento: utils.gerarDataNascimento(),
            cpf: faker.br.cpf(),
            telefone: faker.phone.phoneNumber(),
            cep: faker.address.zipCode(),
            rua: faker.address.streetName(),
            numero: faker.random.number(),
            complemento: 'Bloco A, APT 101',
            bairro: faker.address.country(),
            cidade: faker.address.city(),
            email: this.gerarEmailUnico(nomeEmail, sobreNomeEmail),
            senha: faker.internet.password()

        }
    }

    gerarEmailUnico(nome, sobreNome) {
        const timestamp = Date.now()

        const formatar = (texto) => 
            texto
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '') 
                .replace(/\s+/g, '') 

        return `${formatar(nome)}.${formatar(sobreNome)}_${timestamp}@qa.com`      
    }

    radioButtonSexo(valor){
        const ramdomIndex = Math.floor(Math.random() * valor.length)

        cy.get(valor[ramdomIndex]).check({ force: true })
    }

    validarEstadosNoSelect(seletor) {
        cy.get(seletor)
            .find('option')
            .then(options => {
                const listaTela = [...options].map(option => option.innerText.trim())

                expect(listaTela).to.deep.equal(estadosBR)
            })
    }

    selecionarEstadoRandom(seletor) {
        const ramdomIndex = Math.floor(Math.random() * (estadosBR.length -1)) + 1
        const estadoRamdom = estadosBR[ramdomIndex]

        cy.get(el_cadastro.select_estado).select(estadoRamdom)
    }

    validarUsuarioLogado(usuario) {
        cy.get(el_home.infor_home)
            .invoke('text')
            .then((texto) => {
                const nomeTela = texto
                    .replace('Bem-vindo,', '')
                    .replace('!', '')
                    .trim()

                    expect(nomeTela, `Erro: Nome incorreto -> esperado: "${usuario.nome}" | recebido: "${nomeTela}"`)
                        .to.equal(usuario.nome)
            })
    }

    preencherFormularioCadastroUsuario(usuario) {

        utils.preencherInput(el_cadastro.input_nome, usuario.nome)
        utils.preencherInput(el_cadastro.input_sobre_nome, usuario.sobreNome)
        utils.preencherInput(el_cadastro.input_cpf, usuario.cpf)
        utils.preencherInput(el_cadastro.input_data_nasc, usuario.dataNascimento)
        utils.preencherInput(el_cadastro.input_telefone, usuario.telefone)
        this.radioButtonSexo(radios)
        this.radioButtonSexo(tratamento)
        utils.preencherInput(el_cadastro.input_cep, usuario.cep)
        utils.preencherInput(el_cadastro.input_rua, usuario.rua)
        utils.preencherInput(el_cadastro.input_numero, usuario.numero)
        utils.preencherInput(el_cadastro.input_complemento, usuario.complemento)
        utils.preencherInput(el_cadastro.input_bairro, usuario.bairro)
        utils.preencherInput(el_cadastro.input_cidade, usuario.cidade)
        this.validarEstadosNoSelect(el_cadastro.select_estado)
        this.selecionarEstadoRandom(estadosBR)
        this.radioButtonSexo(preferencias)
        utils.preencherInput(el_cadastro.input_email, usuario.email)
        utils.preencherInput(el_cadastro.input_senha, usuario.senha)
        utils.clicarBotaoPorNome('Criar usuário')
    }



    




    
} export default new cadastroPage()