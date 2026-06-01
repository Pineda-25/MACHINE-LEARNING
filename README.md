#  Machine Learning con ML5.js y P5.js

**Proyecto educativo interactivo que demuestra el uso de Machine Learning en el navegador web utilizando ML5.js y P5.js**

![Estado](https://img.shields.io/badge/estado-activo-brightgreen) ![Licencia](https://img.shields.io/badge/licencia-MIT-blue) ![Version](https://img.shields.io/badge/version-1.0.0-orange)

---

##  Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Requisitos del Sistema](#-requisitos-del-sistema)
- [Cómo Clonar el Proyecto](#-cómo-clonar-el-proyecto)
- [Instalación](#-instalación)
- [Cómo Ejecutar](#-cómo-ejecutar)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Ejercicios Disponibles](#-ejercicios-disponibles)
- [En Qué Se Basa](#-en-qué-se-basa)
- [Notas Importantes](#-notas-importantes)
- [Solución de Problemas](#-solución-de-problemas)

---

## Descripción General

Este proyecto es una **plataforma educativa interactiva** que demuestra las capacidades del Machine Learning directamente en el navegador. Utiliza **modelos de IA pre-entrenados** accesibles a través de ML5.js, permitiendo a los estudiantes aprender sobre:

- **Clasificación de Imágenes**: Identificar objetos en imágenes
- **Detección de Poses**: Rastrear movimientos de manos y rostro
- **Procesamiento en Tiempo Real**: Analizar video en vivo desde la cámara

Es **100% gratuito**, **de código abierto** y funciona completamente en el navegador sin necesidad de servidores complejos.

---

## Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura del proyecto
- **CSS3** - Estilos y diseño responsivo
- **JavaScript** - Lógica de aplicación

### Librerías de Machine Learning
- **[ML5.js](https://ml5js.org/)** - Librería amigable para ML en JavaScript
  - Wrapper de TensorFlow.js
  - Modelos pre-entrenados listos para usar
  - API simple e intuitiva

- **[P5.js](https://p5js.org/)** - Librería para programación creativa
  - Captura de video desde cámara
  - Renderizado en canvas
  - Manipulación de pixeles

### Modelos de IA Pre-entrenados
- **MobileNet** - Clasificación de imágenes (1000+ clases)
- **FaceMesh** - Detección de 468 puntos del rostro
- **Pose Detection** - Detección de puntos clave de manos
- **COCO Dataset** - Base de datos de imágenes utilizadas para entrenamiento

---

## Requisitos del Sistema

### Navegador Web
- **Chrome**, **Firefox**, **Edge** o **Safari** (versión reciente)
- **JavaScript habilitado**
- **Acceso a cámara web** (para ejercicios 2, 3, 4, 5)

### Requisitos de Software
- **Git** (para clonar el proyecto)
- **Servidor web local** (para desarrollo)
  - Python: `python -m http.server`
  - Node.js: `npx http-server`
  - Live Server (extensión VS Code)

---

##  Cómo Clonar el Proyecto

### Opción 1: Usando Git (Recomendado)

```bash
# Clonar el repositorio
git clone https://github.com/Pineda-25/MACHINE-LEARNING.git

# Navegar al directorio
cd MACHINE-LEARNING-git

# Ver el estado del repositorio
git status
```

### Opción 2: Descargar ZIP

1. Haz clic en el botón **"Code"** (verde) en GitHub
2. Selecciona **"Download ZIP"**
3. Extrae el archivo en tu computadora
4. Abre la carpeta en tu editor favorito



---

##  Instalación

### Paso 1: Verificar Requisitos

```bash
# Verificar si Git está instalado
git --version

# Verificar si Python está instalado (opcional)
python --version
```

### Paso 2: Configurar Servidor Local

#### Opcion A: Con Python (Multiplataforma)

**En LINUX:**
```bash
cd /ruta/a/MACHINE-LEARNING-git
python3 -m http.server 8000
# O si solo tienes python2:
python -m SimpleHTTPServer 8000
```

**En WINDOWS (PowerShell):**
```powershell
cd C:\ruta\a\MACHINE-LEARNING-git
python -m http.server 8000
```

**En MACOS:**
```bash
cd /ruta/a/MACHINE-LEARNING-git
python3 -m http.server 8000
```

#### Opcion B: Con Node.js

**En LINUX, WINDOWS y MACOS:**
```bash
# Instalar http-server globalmente (primera vez)
npm install -g http-server

# Navega a tu proyecto
cd /ruta/a/MACHINE-LEARNING-git

# Ejecutar el servidor
http-server -p 8000
```

#### Opcion C: Con VS Code (Recomendado para todos)

**En LINUX, WINDOWS y MACOS:**
1. Instala la extensión "Live Server" (Ritwick Dey)
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"
4. Se abrira automaticamente en http://127.0.0.1:5500

### Paso 3: Verificar la Instalación

- Abre tu navegador en: `http://localhost:8000`
- Verifica que cargue la página principal
- Confirma que ves los 5 ejercicios en el menú

---

## Cómo Ejecutar

### Flujo de Ejecución Completo

**En LINUX:**
```bash
# 1. Clonar (si no lo has hecho)
git clone https://github.com/Pineda-25/MACHINE-LEARNING.git
cd MACHINE-LEARNING-git

# 2. Iniciar servidor local
python3 -m http.server 8000

# 3. Abrir en navegador
# Visita: http://localhost:8000
```

**En WINDOWS (Cmd o PowerShell):**
```cmd
REM 1. Clonar (si no lo has hecho)
git clone https://github.com/Pineda-25/MACHINE-LEARNING.git
cd MACHINE-LEARNING-git

REM 2. Iniciar servidor local
python -m http.server 8000

REM 3. Abrir en navegador - Visita: http://localhost:8000
REM O abre manualmente: http://127.0.0.1:8000
```

**En MACOS:**
```bash
# 1. Clonar (si no lo has hecho)
git clone https://github.com/Pineda-25/MACHINE-LEARNING.git
cd MACHINE-LEARNING-git

# 2. Iniciar servidor local
python3 -m http.server 8000

# 3. Se abrira automaticamente o visita: http://localhost:8000
```

### Usar el Proyecto

1. **Abre `index.html`** en tu navegador
2. **Acepta permisos** de cámara cuando se pida
3. **Selecciona un ejercicio** del menú lateral
4. **Interactúa** con cada demostración
5. **Observa** los resultados en tiempo real

### Desde VS Code

```bash
# 1. Abre la carpeta en VS Code
code /ruta/a/MACHINE-LEARNING-git

# 2. Click derecho en index.html
# 3. "Open with Live Server"
# 4. ¡Automáticamente se abre en http://127.0.0.1:5500!
```

---

## Estructura del Proyecto

```
MACHINE-LEARNING-git/
├── index.html                 # Página principal con menú
├── README.md                  # Este archivo
│
├── CSS/
│   ├── estilos.css           # Estilos principales
│   └── vistas.css            # Estilos de ejercicios
│
├── JS/
│   ├── EJERCICIO_1.JS        # Clasificación de imágenes
│   ├── EJERCICIO_2.JS        # Detección de manos
│   ├── EJERCICIO_3.JS        # Detección de rostro
│   ├── EJERCICIO_4.JS        # Detección de objetos
│   └── EJERCICIO_5.JS        # Alerta de persona
│
├── VIEWS/
│   ├── EJERCICIO_1.html      # Vista del ejercicio 1
│   ├── EJERCICIO_2.html      # Vista del ejercicio 2
│   ├── EJERCICIO_3.html      # Vista del ejercicio 3
│   ├── EJERCICIO_4.html      # Vista del ejercicio 4
│   └── EJERCICIO_5.html      # Vista del ejercicio 5
│
├── MODEL/
│   ├── model.json            # Configuración del modelo ML
│   ├── weights.bin           # Pesos del modelo neuronal
│   └── metadata.json         # Metadatos del modelo
│
├── IMAGE/                     # Imágenes de demostración
│   ├── avion.jpg
│   ├── balon.jpg
│   ├── carro.jpg
│   ├── casa.jpg
│   ├── celular.jpg
│   ├── impresora.jpg
│   ├── mesa.jpg
│   └── perro.jpg
│
└── .git/                      # Historial de Git (ignore)
```

---

## Ejercicios Disponibles

### Ejercicio 1: Detección de Imágenes 

**¿Qué hace?**
Clasifica imágenes usando el modelo MobileNet pre-entrenado.

**Características:**
- Selecciona imágenes de una galería predefinida
- Muestra el nombre del objeto detectado
- Indica el nivel de confianza (%)
- Interfaz amigable con miniaturas

**Modelo usado:** MobileNet (1000+ clases)

**Código:**
```javascript
let classifier = ml5.imageClassifier('MobileNet')
classifier.classify(image, gotResults)
```

**Uso:**
- Haz clic en una imagen de la galería
- Espera a que el modelo procese
- Observa el resultado y confianza

---

### Ejercicio 2: Trazado de Línea 

**¿Qué hace?**
Detecta tus manos en tiempo real y dibuja líneas entre ellas.

**Características:**
- Detección en vivo desde cámara
- Identifica puntos clave de dedos
- Dibuja líneas fluorescentes entre manos
- Contador de manos detectadas

**Modelo usado:** MediaPipe Hands (a través de ML5.js)

**Requisito:** Cámara web habilitada

**Uso:**
- Levanta ambas manos frente a la cámara
- El sistema detectará automáticamente
- Se dibujará una línea entre tus dedos índice

---

### Ejercicio 3: Partes del Rostro 

**¿Qué hace?**
Detecta puntos clave del rostro humano (ojos, boca, etc.).

**Características:**
- Detecta 468 puntos del rostro
- Selector para mostrar partes específicas
- Selector de color para los puntos
- Funciona en tiempo real

**Partes detectables:**
- Rostro completo
- Ojos izquierdo y derecho
- Cejas
- Boca
- Mandíbula

**Modelo usado:** FaceMesh 

**Uso:**
1. Permite acceso a cámara
2. Selecciona la parte del rostro que quieres visualizar
3. Elige el color de los puntos
4. Los puntos aparecerán en tu rostro automáticamente

---

### Ejercicio 4: Detección de Objetos Personalizados

**¿Qué hace?**
Detecta objetos personalizados (Botellas, Billeteras, Controles Remotos, Plumones) usando un modelo entrenado con Google Teachable Machine.

**Características:**
- Detecta: Botellas, Billeteras, Controles Remotos, Plumones
- Barra de progreso de confianza
- Nombre del objeto en tiempo real
- Actualización constante
- Modelo personalizado entrenado con Teachable Machine

**Modelo usado:** Teachable Machine (Google)
- Plataforma: Google Teachable Machine
- Modelo personalizado de clasificación de imágenes
- Almacenado localmente en /MODEL/ (model.json + weights.bin)
- Detecta 4 clases personalizadas
- Arquitectura: MobileNet + capas personalizadas
- Velocidad: ~100-200ms por predicción

**Uso:**
1. Apunta objetos hacia la cámara
2. El sistema los identificará automáticamente
3. Muestra el nombre y confianza en la barra

---

### Ejercicio 5: Alerta de Persona 

**¿Qué hace?**
Detecta personas en la cámara y emite una alarma si están presentes más de 5 segundos.

**Características:**
- Detección de presencia humana
- Contador de tiempo
- Alarma sonora activada
- Indicador visual

**Casos de uso:**
- Sistemas de seguridad
- Monitoreo de espacios
- Alertas de presencia

**Uso:**
1. Inicia el ejercicio
2. Si una persona está en cámara > 5 segundos
3. Se activará la alarma

---

##  En Qué Se Basa

### Tecnología de Machine Learning

Este proyecto utiliza **Redes Neuronales Convolucionales (CNN)** pre-entrenadas en datasets masivos:

#### MobileNet (Ejercicio 1)
- **Dataset**: ImageNet (1.2 millones de imágenes, 1000 clases)
- **Arquitectura**: MobileNetV2 (optimizada para dispositivos móviles)
- **Tamaño**: ~50MB
- **Precisión**: ~71% top-1 accuracy

#### FaceMesh (Ejercicio 3)
- **Dataset**: Millones de fotos de rostros
- **Técnica**: Regresión de puntos clave (landmarks)
- **Puntos**: 468 puntos 3D del rostro
- **Precisión**: Muy alta en rostros frontales

#### Teachable Machine (Ejercicio 4)
- **Plataforma**: Google Teachable Machine
- **Tipo**: Modelo personalizado de clasificación de imágenes
- **Clases**: 4 objetos entrenados (Botella, Billetera, Control Remoto, Plumon)
- **Arquitectura**: MobileNet + capas personalizadas
- **Velocidad**: ~100-200ms por predicción
- **Exportación**: TensorFlow.js (model.json + weights.bin)
- **Ubicación**: Guardado localmente en carpeta /MODEL/

#### MediaPipe Hands (Ejercicio 2)
- **Detector**: Basado en Blaze Face
- **Landmarker**: 21 puntos por mano
- **Precisión**: Excelente incluso con oclusión parcial

### Por qué ML5.js

**ML5.js** es un wrapper sobre TensorFlow.js que simplifica enormemente el uso de ML:

```javascript
// Con TensorFlow.js (complejidad media)
const model = await tf.loadLayersModel(MODEL_URL)
const predictions = model.predict(tf.tensor4d(input))

// Con ML5.js (muy simple)
const classifier = ml5.imageClassifier('MobileNet')
classifier.classify(image, callback)
```

### Flujo General de Funcionamiento

```
1. Entrada (Imagen/Video)
           ↓
2. Preprocesamiento (redimensionar, normalizar)
           ↓
3. Red Neuronal (miles de capas)
           ↓
4. Predicción (probabilidades)
           ↓
5. Postprocesamiento (filtrado)
           ↓
6. Salida (Resultado + Confianza)
```

### Descarga de Modelos

La primera vez que usas cada ejercicio, descarga el modelo (~10-50MB):

```javascript
// Primera ejecución: Descarga el modelo
let classifier = ml5.imageClassifier('MobileNet')

// En navegador:
// - Cache del navegador almacena el modelo
// - Ejecuciones posteriores son instantáneas
// - Los modelos se cargan desde cache local
```

---

## Notas Importantes

### Privacidad y Datos

**TODO el procesamiento ocurre EN TU NAVEGADOR**
- No se envía video a ningún servidor
- No se guardan imágenes
- No se rastrean datos personales
- Completamente privado y anónimo

Los modelos se descargan UNA SOLA VEZ y se cachean localmente en tu navegador.

### Rendimiento

- **Primera carga**: Puede tomar 20-30 segundos (descargando modelos)
- **Uso posterior**: Instantáneo (se cachea localmente)
- **FPS**: 20-30 fps dependiendo del hardware
- **Latencia**: 100-300ms por predicción

### Compatibilidad

| Navegador | Soporte | Notas |
|-----------|---------|-------|
| Chrome | [EXCELENTE] | Recomendado |
| Firefox | [BUENO] | Completamente soportado |
| Safari | [BUENO] | iOS 14.5+ |
| Edge | [EXCELENTE] | Basado en Chromium |
| Opera | [BUENO] | Edicion moderna |

### Dispositivos

- **Desktop/Laptop**: [OPTIMO] Recomendado
- **Tablet**: [BUENO] Funciona bien
- **Smartphone**: [LIMITADO] Sin camara frontal
- **VR Headset**: [NO SOPORTADO] No compatible

---

## Solución de Problemas

### Problema 1: La página no carga

**Síntomas:**
```
ERR_CONNECTION_REFUSED o página en blanco
```

**Solución:**

```bash
# Verifica que el servidor está corriendo
python -m http.server 8000

# Abre en navegador (NO file:///)
http://localhost:8000
```

### Problema 2: La cámara no funciona

**Síntomas:**
```
"No se puede acceder a la cámara" o video negro
```

**Soluciones por Sistema Operativo:**

**En LINUX:**
- Verifica que tu usuario esté en el grupo video: `groups $USER`
- Si no está, agrega tu usuario: `sudo usermod -aG video $USER`
- Reinicia la sesión o haz logout/login
- Revisa permisos: `ls -la /dev/video*`

**En WINDOWS:**
- Abre Configuracion > Privacidad > Camara
- Asegúrate que el navegador tiene permiso
- Reinicia el navegador
- Si no funciona, reinstala el navegador
- Verifica drivers de webcam: Administrador de dispositivos > Camaras

**En MACOS:**
- Abre Preferencias del Sistema > Seguridad y Privacidad > Camara
- Verifica que el navegador este en la lista
- Si no esta, agrega el navegador
- Reinicia el navegador
- En macOS Big Sur+: Podría pedir permisos de nuevo

**En todos los SO:**
- Revisa en el navegador: Icono de candado en barra de direcciones > Permisos
- Asegúrate de haber dado permiso de cámara
- Prueba con otro navegador
- Intenta con navegador privado/incognito

### Problema 3: Los modelos no descargan

**Síntomas:**
```
"Loading model..." indefinidamente
Errores en la consola
```

**Soluciones:**

1. Verifica conexión a internet (sitios como google.com deben cargar)

2. Abre consola del navegador:
   - Chrome/Edge: F12 o Ctrl+Shift+I (Windows/Linux), Cmd+Option+I (macOS)
   - Firefox: F12 o Ctrl+Shift+I (Windows/Linux), Cmd+Option+I (macOS)
   - Safari: Cmd+Option+I (macOS)

3. Busca errores de red en pestaña "Network"

4. Limpia cache del navegador:
   - **Chrome/Edge:** Ctrl+Shift+Delete (Windows/Linux) o Cmd+Shift+Delete (macOS)
   - **Firefox:** Ctrl+Shift+Delete (Windows/Linux) o Cmd+Shift+Delete (macOS)
   - **Safari:** Historial > Borrar historial > Todo el historial

5. Prueba en navegador privado/incognito

6. Intenta desactivar extensiones que bloqueen contenido (AdBlocker, etc.)

### Problema 4: Rendimiento lento

**Síntomas:**
```
FPS bajo, lag, freezes
```

**Soluciones:**

```bash
# 1. Cierra otras pestañas del navegador
# 2. Cierra otras aplicaciones
# 3. Reduce iluminación que afecte cámara
# 4. Actualiza drivers de GPU
# 5. Reinicia el navegador
```

### Problema 5: Errores de CORS (Cross-Origin)

**Síntomas:**
```
CORS error en consola
Los modelos no cargan
```

**Solución:**

```javascript
// El proyecto DEBE servirse con HTTP/HTTPS
// NO usar file:// (protocolo local)

// [CORRECTO]
http://localhost:8000

// [INCORRECTO]
file:///C:/Users/...
```



---

## Recursos Adicionales

### Documentación
- [ML5.js Docs](https://learn.ml5js.org/)
- [P5.js Docs](https://p5js.org/reference/)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [MediaPipe](https://google.github.io/mediapipe/)

### Tutoriales
- [ML5.js YouTube Channel](https://www.youtube.com/channel/UCvjgXvBlbl0-qXQSjl_GAMQ)
- [Coding Train ML Series](https://www.youtube.com/playlist?list=PLRqwX-V7Uu6YPSwT41gx1bvJEwyVmqJJV)

### Comunidades
- [ML5.js Community](https://groups.google.com/g/ml5js)
- [P5.js Community](https://discourse.processing.org/)
- [TensorFlow Community](https://www.tensorflow.org/community)

---

## Licencia

Este proyecto está bajo la licencia **MIT**.

```
MIT License

Permiso: Uso comercial, Modificación, Distribución, Uso privado
Condiciones: Licencia e Aviso de copyright
Limitaciones: Sin responsabilidad, Sin garantía
```

**Para más detalles ver**: [LICENSE](LICENSE)

---



## Agradecimientos

- **ML5.js Team** - Por crear una librería tan accesible
- **Coding Train / Daniel Shiffman** - Por inspiración educativa
- **Google MediaPipe** - Por los modelos de detección
- **TensorFlow Team** - Por infraestructura de ML

---

## Soporte

¿Tienes dudas o problemas?

1. **Revisa esta documentación** (especialmente "Solución de Problemas")
2. **Abre un Issue** en GitHub
3. **Consulta la comunidad** de ML5.js

---

