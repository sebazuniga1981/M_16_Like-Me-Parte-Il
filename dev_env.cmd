@echo off
REM === Ajusta estas 2 rutas si tu carpeta tools cambia ===
set "NODE_HOME=C:\Users\szunigam\OneDrive - Chileatiende\Escritorio\desafiolatam\tools\node"
set "PG_HOME=C:\Program Files\PostgreSQL\18\bin"

REM === Agrega al PATH solo para esta consola ===
set "PATH=%NODE_HOME%;%PG_HOME%;%PATH%"

echo.
echo ✅ Entorno cargado para esta consola:
where node
where npm
where psql
echo.

cmd /k
