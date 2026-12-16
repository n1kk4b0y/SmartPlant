const {test,expect,observado,botao,ir,entrar,linha}=require('./base')
const tela='Ocorrências de rega'
const ocorrencias=async banco=>(await banco.query('SELECT * FROM ocorrencias_rega ORDER BY id')).rows
test.describe('ST05 · Conclusão de regas',()=>{
  for(const [id,dia,indice,estado] of [['CT25','16/12/2026',1,'Pendente'],['CT26','14/12/2026',0,'Atrasada']]){
    test(id+' Concluir uma rega '+estado.toLowerCase()+' sem afetar as outras',async({page,banco})=>{
      await entrar(page,'bolsista')
      await ir(page,tela)
      const antes=await ocorrencias(banco)
      const rotina=async()=>(await banco.query('SELECT * FROM rotinas_rega ORDER BY id')).rows
      const original=await rotina()
      const item=linha(page,dia)
      await expect(item).toContainText(estado)
      await botao(item,'Concluir').click()
      await expect(item).toContainText('Concluída')
      await page.reload()
      await ir(page,tela)
      await expect(item).toContainText('Concluída')
      await expect(botao(item,'Concluir')).toHaveCount(0)
      antes[indice].situacao='Concluída'
      expect(await ocorrencias(banco)).toEqual(antes)
      expect(await rotina()).toEqual(original)
      observado('Apenas a situação de '+dia+' mudou para Concluída. A rotina e as outras três ocorrências foram preservadas após recarregar.')
    })
  }
  test('CT27 Voluntário não pode concluir regas',async({page,ambiente})=>{
    await entrar(page)
    await ir(page,tela)
    await expect(page.locator('tbody tr')).toHaveCount(4)
    await expect(botao(page,/Concluir|Editar|Excluir/)).toHaveCount(0)
    expect(ambiente.escritas).toBe(0)
    observado('As quatro regas estavam visíveis ao voluntário, sem comandos de alteração.')
  })
  test('CT28 Não concluir uma ocorrência cancelada',async({page})=>{
    await entrar(page,'bolsista')
    await ir(page,tela)
    const item=linha(page,'23/12/2026')
    await expect(item).toContainText('Cancelada')
    await expect(botao(item,'Concluir')).toHaveCount(0)
    await expect(botao(linha(page,'21/12/2026'),'Concluir')).toBeVisible()
    observado('A ocorrência cancelada ficou sem a ação Concluir. A ocorrência pendente de controle exibiu a ação.')
  })
  test('CT29 Exigir descrição e data efetiva antes da conclusão @requisito',async({page,banco})=>{
    await entrar(page,'bolsista')
    await ir(page,tela)
    const item=linha(page,'16/12/2026')
    await botao(item,'Concluir').click()
    await expect(page.locator('form, [role="alert"], .toast')).toBeVisible()
    const atual=(await ocorrencias(banco))[1]
    observado('Com um clique e sem informar descrição ou data efetiva, a situação no banco local ficou '+atual.situacao+'.')
    expect(atual.situacao,'HU07 impede concluir sem os dados obrigatórios').toBe('Pendente')
    await expect(page.getByLabel(/Descrição/)).toBeVisible()
    await expect(page.getByLabel(/Data efetiva/)).toBeVisible()
  })
})
