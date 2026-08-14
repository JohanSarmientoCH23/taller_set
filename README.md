# 🎯 Taller de Set en JavaScript

## 📋 Descripción

Taller práctico para dominar **Set**, una estructura de datos que almacena **valores únicos**. Aprenderás a eliminar duplicados, realizar operaciones de conjuntos y resolver problemas comunes.

## 🎯 Objetivos

- Comprender qué es un **Set** y cuándo usarlo
- Eliminar duplicados de arrays
- Realizar **intersección** y **diferencia** de conjuntos
- Comparar conjuntos
- Contar elementos únicos
- Generar números aleatorios únicos

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura base |
| JavaScript ES6+ | Set, Arrow Functions, Spread Operator |

## 📁 Estructura del Proyecto

```
taller_set/
├── index.html      ← Página principal
├── js/
│   └── main.js     ← Lógica del taller
└── css/
    └── style.css   ← Estilos
```

## 🏃 Cómo Ejecutar

1. Abre la carpeta del taller en tu editor de código
2. Instala la extensión **Live Server** en VS Code
3. Clic derecho sobre `index.html` → **Open with Live Server**
4. Abre la consola del navegador (`F12` → pestaña **Console**)

## 📚 Ejercicios

### Ejercicio 1: Crear un Set
```javascript
const numeros = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log(numeros);     // Set {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
console.log("Tamaño:", numeros.size); // 10
```

### Ejercicio 2: Eliminar Duplicados
```javascript
const numerosDuplicados = [1, 2, 3, 4, 5, 5, 6, 7, 7, 8, 9, 10];
const numerosUnicos = [...new Set(numerosDuplicados)];
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

### Ejercicio 3: Verificar Duplicados
```javascript
const tieneDuplicados = (arreglo) => {
    return arreglo.length !== new Set(arreglo).size;
};
```

### Ejercicio 4: Intersección
```javascript
const interseccion = conjuntoA.filter(numero => setB.has(numero));
// [4, 5]
```

### Ejercicio 5: Diferencia
```javascript
const diferencia = conjuntoA.filter(numero => !setB.has(numero));
// [1, 2, 3]
```

### Ejercicio 6: Comparar Conjuntos
```javascript
const sonIguales = (arreglo1, arreglo2) => {
    const set1 = new Set(arreglo1);
    const set2 = new Set(arreglo2);
    if (set1.size !== set2.size) return false;
    return [...set1].every(numero => set2.has(numero));
};
```

### Ejercicio 7: Palabras Únicas
```javascript
const contarPalabrasUnicas = (texto) => {
    return new Set(texto.split(" ")).size;
};
```

### Ejercicio 8: Lista de Invitados
```javascript
const invitados = new Set();
invitados.add("Ana");
invitados.delete("Carlos");
```

### Bonus: Lotería
```javascript
const generarNumerosUnicos = (cantidad) => {
    const numeros = new Set();
    while (numeros.size < cantidad) {
        numeros.add(Math.floor(Math.random() * 100) + 1);
    }
    return numeros;
};
```

## 💡 Conceptos Clave

| Método | Descripción |
|--------|-------------|
| `new Set()` | Crear un Set vacío |
| `new Set(array)` | Crear Set desde un array |
| `set.add(valor)` | Agregar un valor |
| `set.delete(valor)` | Eliminar un valor |
| `set.has(valor)` | Verificar si existe |
| `set.size` | Cantidad de elementos |
| `set.clear()` | Eliminar todos los elementos |

## 🔄 Set vs Array

| Característica | Set | Array |
|----------------|-----|-------|
| Únicos | ✅ Solo valores únicos | ❌ Permite duplicados |
| Orden | Insertión | Insertión |
| Acceso | Por valor | Por índice |
| Uso ideal | Verificar existencia | Colección ordenada |

## 🔥 Tips

- Usa **Spread** `[...set]` para convertir un Set a Array
- Usa **`set.has()`** en lugar de `array.includes()` para mejor rendimiento
- Los Sets son ideales para **eliminar duplicados** rápidamente
- Un Set **no permite** valores duplicados (simplemente los ignora)

## ✅ Resultado Esperado

```
Ejercicio 1: Set {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
Ejercicio 2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
Ejercicio 3: false / true
Ejercicio 4: [4, 5]
Ejercicio 5: [1, 2, 3]
Ejercicio 6: true / false
Ejercicio 7: 5
Bonus: Set {xx, xx, xx, xx, xx}
```

---
> 🔙 **Anterior**: [Taller de Map](../taller_map/) | 🏠 **Inicio**: [Todos los Talleres](../)
