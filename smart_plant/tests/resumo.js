const fs = require('node:fs')
const path = require('node:path')
class Resumo {
  constructor({real}) {
    this.dir = path.join('resultados', real ? 'supabase' : 'local')
    this.real = real
    this.dados = { inicio: new Date(), node: process.version, plataforma: process.platform,
      playwright: require('@playwright/test/package.json').version, casos: [] }
    fs.mkdirSync(this.dir, {recursive:true})
  }
  onTestEnd(t, r) {
    // Lista permitida de anotações. Nunca copiar o erro bruto de uma sessão real.
    const nota = key => r.annotations.find(a=>a.type===key)?.description
    const id = t.title.split(' ')[0]
    this.dados.navegador = nota('navegador') || this.dados.navegador
    const caso = { id, titulo:t.title, script:path.basename(t.location.file), linha:t.location.line,
      status:r.status, ms:r.duration, obtido:nota('obtido') || 'Sem observação final. Verificar a etapa interrompida.',
      etapas:r.steps.filter(s=>s.category==='test.step').map(s=>({acao:s.title, falhou:!!s.error})) }
    const evidencia = r.attachments.find(a=>a.name==='evidencia')
    if (evidencia && /^CT\d+$/.test(id)) {
      caso.imagem = id + '.jpg'
      fs.copyFileSync(evidencia.path, path.join(this.dir,caso.imagem))
    }
    this.dados.casos.push(caso)
    if(this.real) console.log(id, r.status, caso.obtido)
  }
  onError(e) { console.error(this.real ? 'Falha de infraestrutura. Confira a configuração e a rede.' : e.message) }
  onEnd(r) {
    this.dados.fim = new Date()
    this.dados.status = r.status
    fs.writeFileSync(path.join(this.dir,'resumo.json'), JSON.stringify(this.dados,null,2))
  }
}
module.exports = Resumo
