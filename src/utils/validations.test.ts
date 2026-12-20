import {describe, it, expect} from 'vitest'
import { validarNome, validarEmail } from './validations'


describe('validarNome', () => {
    it('deve retornar true quando o nome estiver preenchido', () => {
        expect(validarNome('Gustavo')).toBe(true)
    })

    it('Deve retornar false quando o nome estiver vazio', () => {
        expect(validarNome('')).toBe(false)
    })

    it('Deve retornar false quando o nome contém apenas espaços', () => {
        expect(validarNome('    ')).toBe(false)
    })
})


describe('validarEmail', () => {
    it('deve retornar true para um e-mail válido', () => {
        expect(validarEmail('teste@gmail.com')).toBe(true)
    })

    it('Deve retornar false para um e-mail inválido', () => {
        expect(validarEmail('testegmail.com')).toBe(false)
    })

    it('Deve retornar false quando o e-mail contém apenas espaços', () => {
        expect(validarEmail('     ')).toBe(false)
    })

    it('Deve retornar false quando o e-mail não possui domínio completo', () => {
        expect(validarEmail('teste@gmail')).toBe(false)
    })
})