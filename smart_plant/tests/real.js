// Executa sem registrar os dados de entrada no relatório.
const {spawnSync}=require('node:child_process')
if(!process.env.SMARTPLANT_EMAIL || !process.env.SMARTPLANT_PASSWORD) {
  console.error('Defina SMARTPLANT_EMAIL e SMARTPLANT_PASSWORD para a conta de teste voluntária.')
  process.exit(1)
}
const result=spawnSync(process.execPath,[require.resolve('@playwright/test/cli'),'test'],{
  env:{...process.env,SMARTPLANT_REAL:'1',NODE_USE_ENV_PROXY:'1'},stdio:'inherit'})
process.exitCode=result.status??1
