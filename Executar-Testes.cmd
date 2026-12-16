@echo off
setlocal
cd /d "%~dp0smart_plant" || exit /b 1
where npm >nul 2>nul
if errorlevel 1 (
  echo Instale o Node.js 24 com npm e abra este arquivo novamente.
  pause
  exit /b 1
)
call npm ci
if errorlevel 1 goto erro
call npx playwright install chromium
if errorlevel 1 goto erro
call npm run test:unit
if errorlevel 1 goto erro
call npm test
set RESULTADO=%errorlevel%
if not exist resultados\playwright\index.html goto erro
echo A rodada de referencia tem 27 aprovacoes e 2 divergencias, CT17 e CT29.
echo O relatorio local sera aberto. Para encerrar use Ctrl+C.
call npm run relatorio
exit /b %RESULTADO%
:erro
echo Nao foi possivel concluir a preparacao. Confira a mensagem acima e a conexao.
pause
exit /b 1
