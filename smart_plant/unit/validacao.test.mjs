import { test } from 'node:test'
import assert from 'node:assert/strict'
import { erroCampoObrigatorio } from '../validacao.mjs'

const nome = { label: 'Nome', required: true }
const aviso = 'Preencha o campo Nome com um valor válido.'

test('UT01 · Bloqueia texto obrigatório vazio', () => {
  assert.equal(erroCampoObrigatorio(nome, ''), aviso)
})

test('UT02 · Bloqueia um nome composto só de espaços', () => {
  assert.equal(erroCampoObrigatorio(nome, '   '), aviso)
})

test('UT03 · Rejeita tabulação ou quebra de linha e indica o campo correto', () => {
  assert.equal(erroCampoObrigatorio({ label: 'Localização', required: true }, '\t\n'),
    'Preencha o campo Localização com um valor válido.')
})

test('UT04 · Aceita conteúdo entre espaços', () => {
  assert.equal(erroCampoObrigatorio(nome, '  Horta Solar  '), '')
})

test('UT05 · Permite deixar um texto opcional vazio', () => {
  assert.equal(erroCampoObrigatorio({ label: 'Descrição', required: false }, ''), '')
})

test('UT06 · Não confunde o valor booleano falso com texto vazio', () => {
  assert.equal(erroCampoObrigatorio({ label: 'Ativa', required: true }, false), '')
})
