const {test, expect} = require('@playwright/test')
const origem = 'https://ktkqkboztztzgjdpjfyu.supabase.co'
const tabelas = ['usuarios','espacos_verdes','atividades_pontuais','rotinas_rega','ocorrencias_rega','participacoes_espaco']

test('CT01 Acesso, seis leituras, sessão e saída no Supabase', async ({page,browser},info)=>{
  const anotar = (type,description)=>info.annotations.push({type,description})
  anotar('navegador',browser.version())
  const email=process.env.SMARTPLANT_EMAIL, senha=process.env.SMARTPLANT_PASSWORD
  if(!email || !senha) throw Error('Informe as variáveis da conta de teste.')
  const lidas=new Set()
  let etapa='início', resposta=''
  await proteger(page,lidas,msg=>{resposta=msg})
  const passo=async (nome,fn)=>{etapa=nome; await test.step(nome,fn)}
  const principal=page.getByRole('heading',{name:'Visão geral'})
  const entrar=page.getByRole('button',{name:'Entrar',exact:true})
  try {
    await passo('Entrar com a conta de teste de voluntário',async()=>{
      await page.goto('/')
      await page.getByLabel('E-mail').fill(email)
      await page.getByLabel('Senha').fill(senha)
      await entrar.click()
      await expect(principal).toBeVisible()
      await expect(page.locator('.side-status')).toHaveText('Voluntário')
      expect(lidas.size).toBe(6)
    })
    await passo('Reabrir a página e conferir o acesso de consulta',async()=>{
      lidas.clear()
      await page.reload()
      await expect(principal).toBeVisible()
      expect(lidas.size).toBe(6)
      await page.getByRole('navigation').getByText('Espaços verdes',{exact:true}).click()
      await expect(page.getByRole('heading',{name:'Espaços verdes',exact:true})).toBeVisible()
      await expect(page.locator('tbody tr').first()).toBeVisible()
      await expect(page.getByRole('button',{name:/Novo registro|Editar|Excluir/})).toHaveCount(0)
      // Recorte seguro do cabeçalho, sem nomes de pessoas, e-mail ou linhas de negócio.
      const arquivo=info.outputPath('CT01.jpg')
      await page.locator('header').screenshot({path:arquivo,type:'jpeg',quality:85})
      await info.attach('evidencia',{path:arquivo,contentType:'image/jpeg'})
    })
    await passo('Sair e recarregar sem recuperar a sessão',async()=>{
      await page.getByRole('button',{name:'Sair da conta'}).click()
      await expect(entrar).toBeVisible()
      await page.reload()
      await expect(entrar).toBeVisible()
      await expect(principal).toHaveCount(0)
    })
    anotar('obtido','Perfil Voluntário e seis leituras HTTP bem-sucedidas antes e após recarregar. Espaços sem controles de escrita. Após sair, retornou ao login inclusive ao recarregar.')
  } catch (e) {
    anotar('obtido','Interrompido em '+etapa+' ('+resposta+').')
    throw e
  }
})

async function proteger(page,lidas,registrar=()=>{}){
  await page.route('**/*', async route=>{
    const r=route.request(), url=new URL(r.url()), p=url.pathname, m=r.method()
    if(url.origin==='http://127.0.0.1:4185' && m==='GET') return route.continue()
    const leitura=m==='GET' && tabelas.some(t=>p==='/rest/v1/'+t)
    const permitido=leitura || (m==='POST' && ['/auth/v1/token','/auth/v1/logout','/rest/v1/rpc/smartplant_profile'].includes(p))
    if(url.origin!==origem || !permitido) return route.abort()
    try {
      // Encaminha para a API real, sem trocar conteúdo ou seguir redirecionamentos.
      const headers=Object.fromEntries(Object.entries(r.headers()).filter(([k])=>
        ['authorization','apikey','content-type','prefer','accept','range','x-supabase-api-version','x-client-info'].includes(k)))
      const res=await fetch(url,{method:m,headers,body:r.postDataBuffer()??undefined,redirect:'error',signal:AbortSignal.timeout(45000)})
      registrar(p+' HTTP '+res.status)
      if(leitura && res.ok) lidas.add(p)
      const devolvidos=Object.fromEntries([...res.headers].filter(([k])=>['content-range','content-type'].includes(k)))
      await route.fulfill({status:res.status,headers:{...devolvidos,'access-control-allow-origin':'*',
        'access-control-expose-headers':'content-range'},body:Buffer.from(await res.arrayBuffer())})
    } catch { registrar('indisponibilidade de rede em '+p); await route.abort().catch(()=>{}) }
  })
}

// Os três casos são somente de leitura. Mantêm uma única sessão em memória.
// Cada caso volta à página inicial e reinicia os filtros sem depender do anterior.
test.describe('Supabase · consulta como voluntário',()=>{
  let pagina
  test.beforeAll(async({browser})=>{
    pagina=await browser.newPage({baseURL:'http://127.0.0.1:4185',serviceWorkers:'block',locale:'pt-BR'})
    const lidas=new Set()
    await proteger(pagina,lidas)
    await pagina.goto('/')
    await pagina.getByLabel('E-mail').fill(process.env.SMARTPLANT_EMAIL)
    await pagina.getByLabel('Senha').fill(process.env.SMARTPLANT_PASSWORD)
    await pagina.getByRole('button',{name:'Entrar',exact:true}).click()
    await expect(pagina.locator('.side-status')).toHaveText('Voluntário')
    expect(lidas.size).toBe(6)
  })
  test.afterAll(async()=>{
    if(!pagina) return
    try {
      const sair=pagina.getByRole('button',{name:'Sair da conta'})
      if(await sair.isVisible()) {
        await sair.click()
        await expect(pagina.getByRole('button',{name:'Entrar',exact:true})).toBeVisible()
      }
    } finally { await pagina.close() }
  })
  async function abrir(nome){
    await test.step('Reiniciar a consulta e abrir '+nome,async()=>{
      const nav=pagina.getByRole('navigation')
      await nav.getByText('Visão geral',{exact:true}).click()
      await nav.getByText(nome,{exact:true}).click()
      await expect(pagina.getByRole('heading',{name:nome,exact:true})).toBeVisible()
      await expect(pagina.locator('tbody tr').first()).toBeVisible()
    })
  }
  async function registrar(info,description,recorte){
    info.annotations.push({type:'obtido',description})
    const arquivo=info.outputPath('evidencia.jpg')
    await recorte.screenshot({path:arquivo,type:'jpeg',quality:85})
    await info.attach('evidencia',{path:arquivo,contentType:'image/jpeg'})
  }
  test('CT30 Busca vazia com dados do Supabase',async({},info)=>{
    await abrir('Atividades')
    const lista=pagina.locator('tbody tr')
    const n=await lista.count()
    const busca=pagina.getByPlaceholder('Buscar registros…')
    await busca.fill('zz-sem-resultado-e2e-42791')
    await expect(lista).toHaveCount(0)
    const vazio=pagina.getByText('Nenhum registro encontrado.')
    await expect(vazio).toBeVisible()
    await registrar(info,'A lista passou de '+n+' linhas a zero e exibiu a mensagem de busca vazia.',vazio)
    await busca.clear()
    await expect(lista).toHaveCount(n)
  })
  test('CT31 Ações conforme a situação real da atividade',async({},info)=>{
    await abrir('Atividades')
    const lista=pagina.locator('tbody tr')
    const encerradas=lista.filter({has:pagina.getByRole('cell',{name:/^(Cancelada|Concluída)$/})})
    const pendentes=lista.filter({has:pagina.getByRole('cell',{name:'Pendente',exact:true})})
    expect(await encerradas.count()).toBeGreaterThan(0)
    expect(await pendentes.count()).toBeGreaterThan(0)
    await expect(encerradas.getByRole('button')).toHaveCount(0)
    const aceites=pendentes.getByRole('button',{name:'Aceitar'})
    await expect(aceites).toHaveCount(await pendentes.count())
    await registrar(info,(await encerradas.count())+' encerradas sem ação. As '+(await pendentes.count())+' pendentes exibiram Aceitar, sem clicar.',aceites.first())
  })
  test('CT32 Regas reais disponíveis somente para consulta',async({},info)=>{
    await abrir('Ocorrências de rega')
    const lista=pagina.locator('tbody tr')
    expect(await lista.count()).toBeGreaterThan(0)
    await expect(lista.getByRole('button')).toHaveCount(0)
    await expect(pagina.getByRole('button',{name:/Novo registro/})).toHaveCount(0)
    await registrar(info,(await lista.count())+' ocorrências exibidas sem controles de escrita para o voluntário.',pagina.locator('main .dbtarget').first())
  })
})
