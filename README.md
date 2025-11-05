# Halloween.dev - Retos de programación terroríficos

Soluciones a los retos de programación de [halloween.dev](https://www.halloween.dev/es).


<details>
<summary>Tabla de contenidos</summary>

- [Halloween.dev - Retos de programación terroríficos](#halloweendev---retos-de-programación-terroríficos)
  - [Problemas](#problemas)
  - [Uso](#uso)
    - [Método 1: Scripts disponibles](#método-1-scripts-disponibles)
    - [Método 2: Nuevo Scripts](#método-2-nuevo-scripts)
  - [Estructura del Proyecto](#estructura-del-proyecto)

</details>


## Problemas

1. **[Contando ovejas](src/countSheep.ts)** - Cuenta cuántas veces se puede formar la palabra "sheep" con las letras disponibles.Colección de desafíos de programación con temática de Halloween resueltos en TypeScript. Cada problema incluye su solución optimizada y casos de prueba.```powershell

2. **[Traductor poseído](src/translatePossessed.ts)** - Traduce mensajes de espíritus invirtiendo las palabras.npm install

3. **[Sobrevive a la ruleta](src/surviveRoulette.ts)** - Encuentra la posición segura en el juego de la ruleta mortal.## 📋 Tabla de Contenidos```

4. **[Cambia el candado](src/changeLock.ts)** - Calcula los movimientos mínimos para cambiar una combinación de candado.

5. **[Buscar teléfono](src/searchPhone.ts)** - Busca números de teléfono en un directorio.- [Problemas](#-problemas)## Uso - Método Rápido (Recomendado)

6. **[Calendario de Myers](src/myersCalendar.ts)** - Genera un calendario especial según criterios definidos.- [Instalación](#-instalación)


## Uso
Para ejecutar algun archivo usa uno de estos comandos:

### Método 1: Scripts disponibles
```bash
npm run dev:countSheep
npm run dev:translatePossessed
npm run dev:surviveRoulette
npm run dev:changeLock
npm run dev:searchPhone
npm run dev:myersCalendar
```

### Método 2: Nuevo Scripts

Si creas un nuevo archivo en `src/`, agrega el script correspondiente en `package.json`:

```json
"scripts": {
  "dev:tuNuevoArchivo": "npm run build && concurrently --prefix none --names \"tsc,node\" --prefix-colors \"gray,cyan\" \"npm:watch:ts\" \"node --watch ./dist/tuNuevoArchivo.js\""
}
```

## Estructura del Proyecto

```
halloween/
├── src/
│   ├── countSheep.ts          # Problema: Contar ovejas
│   ├── translatePossessed.ts  # Problema: Traducir poseído
│   ├── surviveRoulette.ts     # Problema: Sobrevivir ruleta
│   ├── changeLock.ts          # Problema: Cambiar candado
│   ├── searchPhone.ts         # Problema: Buscar teléfono
│   ├── myersCalendar.ts       # Problema: Calendario Myers
│   └── index.ts               # Punto de entrada
├── dist/                      # Archivos compilados (generado)
├── package.json
├── tsconfig.json
└── README.md
```
