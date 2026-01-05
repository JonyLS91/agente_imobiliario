@echo off
title Imobiliario Pro - Iniciar
echo ==========================================
echo   A PREPARAR A APLICACAO IMOBILIARIO PRO
echo ==========================================
echo.
echo 1. A verificar dependencias...
call npm install
echo.
echo 2. A iniciar o servidor...
echo.
echo O browser deve abrir-se em breve. 
echo Se nao abrir, copie o link 'Local' que aparece abaixo e cole no browser.
echo.
echo Pressione CONTROL + C para parar o servidor.
echo.
call npm run dev
pause
