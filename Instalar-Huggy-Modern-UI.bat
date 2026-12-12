@echo off
setlocal
title Instalar Huggy Modern UI

rem Copia a extensao para uma pasta fixa do seu usuario e abre o Chrome em chrome://extensions.
rem (HUGGY_DEST e HUGGY_NO_OPEN existem so para testes: o segundo nao abre o Chrome nem usa a area de transferencia.)
if not defined HUGGY_DEST set "HUGGY_DEST=%USERPROFILE%\Extensoes\Huggy-Modern-UI"

if not exist "%~dp0extension\manifest.json" (
  echo.
  echo ERRO: a pasta "extension" nao foi encontrada ao lado deste arquivo.
  echo Extraia o repositorio inteiro antes de executar o instalador.
  echo.
  pause
  exit /b 1
)

echo.
echo  Huggy Modern UI - instalador
echo  ----------------------------
echo  Copiando a extensao para:
echo    %HUGGY_DEST%
echo.

robocopy "%~dp0extension" "%HUGGY_DEST%" /MIR /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 (
  echo ERRO ao copiar os arquivos. Feche o Chrome e tente de novo.
  pause
  exit /b 1
)

rem deixa o caminho na area de transferencia (Ctrl+V na janela de selecao de pasta)
if not defined HUGGY_NO_OPEN <nul set /p "=%HUGGY_DEST%" | clip

echo  Pronto! Agora faca o seguinte no Chrome (ele vai abrir sozinho):
echo.
echo    1. Ligue a chave "Modo do desenvolvedor" (canto superior direito).
echo    2. Clique em "Carregar sem compactacao".
echo    3. Cole o caminho com Ctrl+V na barra da janela e clique em "Selecionar pasta".
echo.
echo  O caminho ja esta copiado. Se ja tinha a extensao instalada,
echo  basta clicar no icone de recarregar dela em chrome://extensions.
echo.

if not defined HUGGY_NO_OPEN (
  start "" chrome "chrome://extensions" 2>nul || start "" msedge "edge://extensions"
)
pause
endlocal
