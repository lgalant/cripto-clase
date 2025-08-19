# 🔐 Criptografía Educativa - Aplicación Web Interactiva

Una aplicación web moderna y educativa para enseñar conceptos fundamentales de criptografía a estudiantes universitarios.

## 🎯 Objetivos Educativos

Esta aplicación está diseñada para demostrar de manera visual e interactiva:

1. **Criptografía Simétrica** - Operación XOR y su reversibilidad
2. **Funciones Hash** - Características y propiedades de las funciones hash
3. **Criptografía Asimétrica** - Dos escenarios prácticos de uso

## 🚀 Características

### 🔑 Criptografía Simétrica (XOR)
- **Demostración visual** de la operación XOR
- **Encriptación y desencriptación** con la misma clave
- **Explicación teórica** de cómo funciona XOR
- **Propiedad clave**: A ⊕ B ⊕ B = A

### 🧮 Funciones Hash
- **Generación de hashes** en tiempo real
- **Múltiples algoritmos**: MD5, SHA-1, SHA-256 (simulados)
- **Explicación de características**: determinismo, unidireccionalidad, avalancha
- **Comparación visual** entre diferentes tipos de hash

### 🔐 Criptografía Asimétrica
- **Escenario 1**: Encriptación de datos
  - Encriptar con clave pública del destinatario
  - Desencriptar con clave privada del destinatario
- **Escenario 2**: Verificación de identidad (Firma Digital)
  - Firmar con clave privada del remitente
  - Verificar con clave pública del remitente

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno y responsivo
- **JavaScript ES6+** - Funcionalidad interactiva
- **Font Awesome** - Iconografía
- **Google Fonts** - Tipografía moderna

## 📱 Características de Diseño

- **Interfaz moderna** con gradientes y efectos visuales
- **Diseño responsivo** que funciona en todos los dispositivos
- **Navegación por tabs** para organizar el contenido
- **Animaciones suaves** para mejorar la experiencia del usuario
- **Colores intuitivos** para diferentes tipos de operaciones

## 🎓 Cómo Usar en el Aula

### 1. **Introducción a la Criptografía Simétrica**
- Explicar el concepto de clave única
- Demostrar XOR con ejemplos simples
- Mostrar la reversibilidad de la operación

### 2. **Funciones Hash**
- Explicar por qué son unidireccionales
- Mostrar el efecto avalancha
- Discutir casos de uso (contraseñas, integridad)

### 3. **Criptografía Asimétrica**
- Comparar con la simétrica
- Explicar el concepto de par de claves
- Demostrar los dos escenarios principales

## 🚀 Instalación y Uso

### Opción 1: Abrir directamente
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador web
3. ¡Listo para usar!

### Opción 2: Servidor local (recomendado)
```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx serve .

# Si tienes PHP instalado
php -S localhost:8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 📚 Conceptos Teóricos Incluidos

### XOR (OR Exclusivo)
- Operación lógica bit a bit
- Propiedad de reversibilidad
- Aplicación en criptografía simple

### Funciones Hash
- **Determinismo**: Mismo input = mismo output
- **Unidireccionalidad**: No se puede revertir
- **Efecto avalancha**: Pequeños cambios = grandes diferencias
- **Resistencia a colisiones**: Dificultad de encontrar colisiones

### RSA (Algoritmo Asimétrico)
- Generación de par de claves
- Encriptación con clave pública
- Desencriptación con clave privada
- Firmas digitales y verificación

## 🔍 Notas Importantes

- **Simulación educativa**: Los algoritmos hash y RSA están simplificados para fines educativos
- **No para producción**: Esta aplicación es solo para demostración y aprendizaje
- **Algoritmos reales**: En aplicaciones reales, usar bibliotecas criptográficas probadas

## 🎨 Personalización

Puedes personalizar la aplicación modificando:

- **Colores**: Edita las variables CSS en `styles.css`
- **Contenido**: Modifica el texto en `index.html`
- **Funcionalidad**: Ajusta la lógica en `script.js`
- **Ejemplos**: Cambia los textos de ejemplo por defecto

## 📖 Recursos Adicionales

Para profundizar en los conceptos:

- **Criptografía Simétrica**: AES, DES, 3DES
- **Funciones Hash**: SHA-2, SHA-3, RIPEMD
- **Criptografía Asimétrica**: RSA, ECC, DSA
- **Protocolos**: TLS/SSL, SSH, PGP

## 🤝 Contribuciones

Esta aplicación está diseñada para ser un recurso educativo abierto. Las mejoras y sugerencias son bienvenidas.

## 📄 Licencia

Este proyecto está diseñado para uso educativo. Siéntete libre de usarlo y modificarlo para tus clases.

---

**Desarrollado para la enseñanza universitaria de criptografía** 🎓🔐
