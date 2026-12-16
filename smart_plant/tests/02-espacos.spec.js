const {test,expect,observado,botao,linha,ir,entrar}=require('./base')
const cadastro=async(page,area,nome='Horta Nova')=>{
  await entrar(page,'admin')
  await ir(page,'Espaços verdes')
  await test.step('Abrir cadastro, preencher dados do espaço e salvar',async()=>{
    await botao(page,/Novo registro/).click()
    const form=page.locator('form')
    await form.getByLabel('Nome').fill(nome)
    await form.getByLabel('Localização').fill('Pátio C')
    await form.getByLabel('Culturas e plantios').fill('Rúcula')
    await form.getByLabel('Coordenador').selectOption({label:'Ana Exemplo'})
    await form.getByLabel(/Área/).fill(area)
    await botao(page,'Salvar registro').click()
  })
}
const total=async db=>(await db.query('select count(*)::int as n from espacos_verdes')).rows[0].n
test.describe('ST02 · Espaços verdes',()=>{
  for(const [id,area,erro] of [
    ['CT06','0','rangeUnderflow'],['CT07','0.01'],['CT08','0.02'],
    ['CT09','999999.98'],['CT10','999999.99'],['CT11','1000000','rangeOverflow'],
    ['CT12','0.015','stepMismatch'],['CT13','']
  ]){
    test(id+' Área '+(area||'opcional em branco'),async({page,banco,ambiente})=>{
      await cadastro(page,area)
      if(erro){
        const campo=page.getByLabel(/Área/)
        await expect(campo).toBeVisible()
        const sinal=await campo.evaluate((el,k)=>el.validity[k],erro)
        if(!sinal) await expect(page.locator('.dialog .error')).toBeVisible()
        const n=await total(banco)
        observado(sinal?'Validação do navegador ('+erro+'). '+ambiente.escritas+' envios e '+n+' espaços.':
          'A interface enviou o valor. PostgreSQL recusou a gravação e a tela exibiu “'+await page.locator('.dialog .error').innerText()+'”. Total de '+n+' espaços.')
        expect(sinal,'O formulário deve bloquear o valor antes de enviar').toBe(true)
        expect(ambiente.escritas).toBe(0)
        expect(n).toBe(2)
      } else {
        await expect(linha(page,'Horta Nova')).toBeVisible()
        await page.reload()
        await ir(page,'Espaços verdes')
        const exibido=area?String(Number(area)):'—'
        await expect(linha(page,'Horta Nova').getByRole('cell').last().locator('button').first()).toBeVisible()
        await expect(linha(page,'Horta Nova').getByRole('cell').nth(4)).toHaveText(exibido)
        const {rows}=await banco.query('select area_m2::float8 as area from espacos_verdes where nome=$1',['Horta Nova'])
        expect(rows).toEqual([{area:area?Number(area):null}])
        observado('Um novo espaço persistiu após recarregar. Área no banco local = '+(rows[0].area??'NULL')+'.')
      }
    })
  }
  test('CT14 Nome só com espaços',async({page,banco,ambiente})=>{
    await cadastro(page,'10','   ')
    await expect(page.locator('.dialog .error, .toast')).toBeVisible()
    const n=await total(banco)
    observado('Após salvar, havia '+n+' espaços. Mensagem da tela “'+await page.locator('.dialog .error, .toast').innerText()+'”.')
    expect(n,'Não aceitar nome em branco').toBe(2)
    expect(ambiente.escritas).toBe(0)
    await expect(page.locator('.dialog .error')).toContainText(/Nome/)
  })
  test('CT15 Editar sem perder o histórico',async({page,banco})=>{
    const historico=async()=>(await banco.query('select * from atividades_pontuais where espaco_id=1 order by id')).rows
    const antes=await historico()
    expect(antes).toHaveLength(2)
    await entrar(page,'admin')
    await ir(page,'Espaços verdes')
    await botao(linha(page,'Horta Solar'),'Editar').click()
    await page.getByLabel('Localização').fill('Pátio reformado')
    await botao(page,'Salvar registro').click()
    await expect(linha(page,'Horta Solar')).toContainText('Pátio reformado')
    await page.reload()
    await ir(page,'Espaços verdes')
    await expect(linha(page,'Horta Solar')).toContainText('Pátio reformado')
    expect(await historico()).toEqual(antes)
    observado('A nova localização permaneceu após recarregar. As duas atividades vinculadas permaneceram idênticas.')
  })
  test('CT16 Voluntário em modo de consulta',async({page})=>{
    await entrar(page)
    await ir(page,'Espaços verdes')
    await expect(linha(page,'Horta Solar')).toBeVisible()
    await expect(botao(page,/Novo registro|Editar|Excluir/)).toHaveCount(0)
    await expect(page.getByText(/demais dados são de consulta/)).toBeVisible()
    observado('O voluntário recebeu aviso de consulta, sem botões de cadastro, edição ou exclusão.')
  })
  test('CT17 Coordenador deve poder abrir o cadastro @requisito',async({page})=>{
    await entrar(page,'coordenador')
    await ir(page,'Espaços verdes')
    await expect(page.locator('.side-status')).toHaveText('Coordenador')
    const novo=botao(page,/Novo registro/)
    observado('Perfil Coordenador com '+await novo.count()+' botão de novo registro na tela de espaços.')
    await expect(novo,'HU03 prevê cadastro pelo coordenador').toBeVisible()
    await novo.click()
    await expect(page.getByRole('heading',{name:'Cadastrar espaço verde'})).toBeVisible()
  })
})
