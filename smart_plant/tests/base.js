const {test: base, expect} = require('@playwright/test')
const {PGlite} = require('@electric-sql/pglite')
const fs = require('node:fs')
const path = require('node:path')
const texto = arquivo => fs.readFileSync(path.resolve(__dirname,arquivo),'utf8')
const origem = 'https://ktkqkboztztzgjdpjfyu.supabase.co'
const tabelas = ['usuarios','espacos_verdes','atividades_pontuais','rotinas_rega','ocorrencias_rega','participacoes_espaco']
const perfis = ['admin','voluntario','coordenador','bolsista','semperfil']
const senhaLocal = 'ApenasNoSimulador'
// Adaptador restrito ao conjunto de requisições desta versão da interface.
// Identificadores pertencem ao esquema. Valores são sempre parâmetros SQL.
function campo(nome) {
  if(!/^[a-z_][a-z_0-9]*$/.test(nome) || nome==='credencial') throw Error('Campo fora do cenário')
  return '"'+nome+'"'
}
async function atender(db,rota,controle) {
  const req=rota.request(), url=new URL(req.url()), p=url.pathname, m=req.method()
  if(url.origin==='http://127.0.0.1:4185' && m==='GET') return rota.continue()
  if(url.origin!==origem) return rota.abort()
  const enviar=(json,status=200,extra={})=>rota.fulfill({status,json,headers:{
    'access-control-allow-origin':'*','access-control-expose-headers':'content-range',...extra}})
  if(p==='/auth/v1/token' && m==='POST') {
    controle.logins++
    const {email,password}=req.postDataJSON()
    const papel=perfis.find(r=>email===r+'@example.test')
    if(!papel || password!==senhaLocal) return enviar({error_code:'invalid_credentials',msg:'Invalid login credentials'},400)
    controle.perfil=papel
    return enviar({access_token:'local.'+Buffer.from('{}').toString('base64url')+'.teste',
      refresh_token:'local',token_type:'bearer',expires_in:3600,
      user:{id:'00000000-0000-4000-8000-000000000001',email,role:'authenticated',app_metadata:{},user_metadata:{}}})
  }
  if(p==='/auth/v1/logout'){ controle.perfil=null; return enviar({}) }
  if(!controle.perfil || !req.headers().authorization?.startsWith('Bearer local.')) return enviar({message:'Sem sessão'},401)
  if(p==='/rest/v1/rpc/smartplant_profile') return enviar(controle.perfil==='semperfil'?null:controle.perfil)
  const t=p.split('/').pop()
  if(!tabelas.includes(t) || p!=='/rest/v1/'+t) return rota.abort()
  const q=url.searchParams
  try {
    if(m==='GET'){
      const colunas=q.get('select').split(',').map(campo).join(',')
      // O PostgREST serializa DATE e TIMESTAMP no PostgreSQL. Converter para
      // Date em JavaScript antes do JSON deslocaria a hora conforme o fuso local.
      const consulta='SELECT '+colunas+' FROM '+t+' ORDER BY id'
      const registros=await db.query('SELECT row_to_json(r) AS item FROM ('+consulta+') r')
      const rows=registros.rows.map(r=>r.item)
      const offset=Number(q.get('offset')||0), itens=rows.slice(offset,offset+Number(q.get('limit')||500))
      return enviar(itens,200,{'content-range':offset+'-'+(offset+itens.length-1)+'/'+rows.length})
    }
    controle.escritas++
    const body=req.postDataJSON()
    const chaves=Object.keys(body).map(campo), args=Object.values(body)
    const vars=chaves.map((_,i)=>'$'+(i+1))
    if(m==='POST' && t==='espacos_verdes'){
      const sql='INSERT INTO '+t+' ('+chaves.join(',')+') VALUES ('+vars.join(',')+') RETURNING id'
      return enviar((await db.query(sql,args)).rows,201)
    }
    if(m==='PATCH' && ['espacos_verdes','atividades_pontuais','ocorrencias_rega'].includes(t) && /^eq\.\d+$/.test(q.get('id'))){
      const campos=chaves.map((c,i)=>c+'='+vars[i]).join(',')
      let filtro='id=$'+args.push(Number(q.get('id').slice(3)))
      if(q.has('situacao')) filtro+=' AND situacao=$'+args.push(q.get('situacao').slice(3))
      return enviar((await db.query('UPDATE '+t+' SET '+campos+' WHERE '+filtro+' RETURNING id',args)).rows)
    }
    return enviar({message:'Operação fora do cenário'},405)
  } catch(e) { return enviar({code:e.code,message:e.message},400) }
}
const test=base.extend({
  banco:[async ({},usar)=>{
    const db=new PGlite()
    try {
      await db.exec(texto('../../database/Script de Implementacao.sql'))
      await usar(db)
    } finally { await db.close() }
  },{scope:'worker',timeout:60000}],
  ambiente:[async ({page,banco,browser},usar,info)=>{
    info.annotations.push({type:'navegador',description:browser.version()})
    const controle={perfil:null,logins:0,escritas:0}
    await banco.exec('TRUNCATE usuarios, espacos_verdes, participacoes_espaco, atividades_pontuais, rotinas_rega, ocorrencias_rega RESTART IDENTITY')
    await banco.exec(texto('cenario.sql'))
    await page.route('**/*',r=>atender(banco,r,controle))
    try { await usar(controle) }
    finally {
      if(!page.isClosed()){
        const arquivo=info.outputPath('evidencia.jpg')
        await page.screenshot({path:arquivo,type:'jpeg',quality:78,animations:'disabled',fullPage:true})
        await info.attach('evidencia',{path:arquivo,contentType:'image/jpeg'})
        await page.unrouteAll({behavior:'wait'})
      }
    }
  },{auto:true}]
})
function observado(description){test.info().annotations.push({type:'obtido',description})}
const botao=(raiz,name)=>raiz.getByRole('button',{name,exact:typeof name==='string'})
const linha=(page,texto)=>page.locator('tbody tr').filter({hasText:texto})
const ir=(page,tela)=>test.step('Abrir '+tela,async()=>{
  await page.getByRole('navigation').getByText(tela,{exact:true}).click()
  await expect(page.getByRole('heading',{name:tela,exact:true})).toBeVisible()
})
const login=(page,perfil='voluntario',senha=senhaLocal)=>test.step('Enviar formulário de acesso ('+perfil+')',async()=>{
  await page.goto('/')
  await page.getByLabel('E-mail').fill(perfil+'@example.test')
  await page.getByLabel('Senha').fill(senha)
  await botao(page,'Entrar').click()
})
async function entrar(page,perfil='voluntario'){
  await login(page,perfil)
  await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible()
}
module.exports={test,expect,observado,botao,linha,ir,login,entrar}
