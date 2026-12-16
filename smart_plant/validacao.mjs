// A validação nativa de "required" aceita espaços. A mesma regra é usada
// nos formulários de inclusão e de edição antes de enviar o registro.
export function erroCampoObrigatorio(campo, valor) {
  if (campo.required && typeof valor === 'string' && !valor.trim()) {
    return 'Preencha o campo ' + campo.label + ' com um valor válido.'
  }
  return ''
}
