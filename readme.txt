Performance Test: Login API con K6
==================================

Descripción:
------------
Este proyecto realiza pruebas de carga y rendimiento sobre la API de login de FakeStore API, simulando múltiples usuarios concurrentes para validar tiempos de respuesta, tasas de errores y autenticación de usuarios.

Requisitos:
-----------
- K6 versión >=0.46.0
- Node.js no requerido
- Windows PowerShell (para generar resúmenes, opcional)
- Git (para subir al repositorio)

Estructura del proyecto:
------------------------
performance-login-test/
│
├─ data/
│  └─ users.csv                # Lista de usuarios y contraseñas para pruebas
│
├─ reports/
│  ├─ result1.json             # Resultados ejecución 1
│  ├─ result2.json             # Resultados ejecución 2
│  ├─ result3.json             # Resultados ejecución 3
│
├─ scripts/
│  └─ login-test.js            # Script de K6 para pruebas de login
│
├─ README.txt                  # Este archivo
└─ conclusiones.txt            # Archivo de conclusiones

CSV de usuarios (data/users.csv):
---------------------------------
username,password
donero,ewedon
kevinryan,kev02937@
johnd,m38rmF$
derek,jklg*_56
mor_2314,83r5^_

Ejecución de pruebas:
--------------------
1. Abrir terminal y posicionarse en la carpeta del proyecto.
2. Ejecutar las siguientes líneas para correr las pruebas y generar reportes JSON:

   k6 run scripts/login-test.js --out json=reports/result1.json
   k6 run scripts/login-test.js --out json=reports/result2.json
   k6 run scripts/login-test.js --out json=reports/result3.json

3. Todos los resultados se guardarán en la carpeta `reports/`.

Notas:
------
- El script está configurado para 20 iteraciones por segundo durante 1 minuto.
- Umbral de tiempo de respuesta: 95% de las requests < 1500ms
- Umbral de errores: tasa de errores < 3%
