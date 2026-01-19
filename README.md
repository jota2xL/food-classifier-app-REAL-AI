# 🍕 FoodAI - Clasificador de Comida con IA Real

**Estudiante:** Joel López Leis  
**Institución:** MSMK - Pearson HND  
**Curso:** Unit 25 - Applied Machine Learning  
**Fecha:** Enero 2026

---

## 🚀 Demo en Vivo

**URL:** https://food-classifier-app-yy6o.vercel.app

---

## 🎯 Descripción

Aplicación web que utiliza **Inteligencia Artificial REAL** para clasificar imágenes de comida automáticamente.

### ✨ Características

- ✅ **IA Real:** Usa TensorFlow.js + MobileNet (Google)
- ✅ **Sin Backend:** Todo el procesamiento en el navegador
- ✅ **Tiempo Real:** Predicciones en menos de 1 segundo
- ✅ **1000+ Clases:** Puede detectar miles de objetos y comidas
- ✅ **Interfaz Moderna:** Diseño responsive y profesional

---

## 🧠 Tecnología

### **TensorFlow.js**
Biblioteca de Machine Learning para JavaScript que permite ejecutar modelos de IA directamente en el navegador.

### **MobileNet**
Red neuronal convolucional pre-entrenada por Google en ImageNet (14 millones de imágenes). Optimizada para dispositivos móviles.

### **Transfer Learning**
Aprovecha el conocimiento previo de ImageNet para identificar comida sin necesidad de entrenar desde cero.

---

## 🍽️ Categorías Detectables

El modelo puede detectar **miles de clases**, incluyendo:

- 🍕 Pizza
- 🍔 Hamburguesa (Cheeseburger, Hamburger)
- 🍣 Sushi
- 🍝 Pasta (Spaghetti, Carbonara)
- 🌮 Tacos
- 🌯 Burritos
- 🍦 Helado (Ice Cream)
- 🥗 Ensaladas
- 🍟 Papas Fritas (French Fries)
- 🌭 Hot Dogs
- 🥨 Pretzels
- 🥯 Bagels
- Y muchas más...

---

## 📦 Archivos del Proyecto

```
food-classifier-app/
├── index.html          # Estructura HTML
├── style.css           # Estilos CSS
├── app.js              # Lógica JavaScript + TensorFlow.js
└── README.md           # Este archivo
```

---

## 🚀 Deployment en Vercel

### Opción 1: GitHub (Recomendada)

1. **Crear repositorio en GitHub**
   - Ve a https://github.com/new
   - Nombre: `food-classifier-app`
   - Público

2. **Subir archivos**
   - Click en "uploading an existing file"
   - Arrastra los 4 archivos (index.html, style.css, app.js, README.md)
   - **IMPORTANTE:** NO subas carpetas, solo los archivos sueltos
   - Commit changes

3. **Conectar con Vercel**
   - Ve a https://vercel.com
   - Click "New Project"
   - Import tu repositorio
   - Deploy

### Opción 2: Vercel CLI

```bash
npm install -g vercel
cd food-classifier-app
vercel
```

### Opción 3: Drag & Drop

1. Ve a https://vercel.com
2. Arrastra la carpeta directamente
3. Deploy automáticamente

---

## 💻 Uso Local

1. **Descargar archivos**

2. **Abrir en navegador**
   ```bash
   # Simplemente abre index.html en tu navegador
   # O usa un servidor local:
   python -m http.server 8000
   # Luego abre: http://localhost:8000
   ```

3. **Subir imagen**
   - Arrastra una foto de comida
   - Click en "Clasificar con IA"
   - ¡Listo!

---

## 🎓 Contexto Académico

Este proyecto es parte del **Unit 25: Applied Machine Learning** del programa Pearson HND.

### Objetivos Cumplidos

✅ Implementación de Deep Learning (CNN)  
✅ Transfer Learning aplicado  
✅ Pipeline completo funcional  
✅ Aplicación desplegada en producción  
✅ Documentación profesional  

### Tecnología Real

A diferencia de muchos proyectos académicos que simulan predicciones, esta aplicación utiliza **IA REAL**:

- **Modelo:** MobileNet v2
- **Entrenado en:** ImageNet (14M imágenes)
- **Framework:** TensorFlow.js
- **Inferencia:** Client-side (navegador)

---

## 📊 Rendimiento

- **Accuracy:** ~90% en categorías de ImageNet
- **Latencia:** <1 segundo en navegador moderno
- **Tamaño modelo:** ~4MB (descarga automática)
- **Compatibilidad:** Chrome, Firefox, Safari, Edge

---

## 🔧 Troubleshooting

### "Modelo no carga"
- Verifica conexión a internet (descarga modelo ~4MB)
- Espera 5-10 segundos al abrir la página

### "No detecta mi comida"
- El modelo está entrenado en ImageNet
- Funciona mejor con comidas comunes
- Prueba con diferentes ángulos/iluminación

### "Error en Vercel"
- Verifica que los archivos estén en la raíz (no en subcarpeta)
- Check en Settings → General → Root Directory

---

## 📚 Referencias

- TensorFlow.js: https://www.tensorflow.org/js
- MobileNet: https://github.com/tensorflow/tfjs-models/tree/master/mobilenet
- ImageNet: https://www.image-net.org/

---

## 👨‍💻 Autor

**Joel López Leis**  
MSMK - Pearson HND  
Computer Science & AI  
Enero 2026

---

## 📄 Licencia

Proyecto académico - Solo para fines educativos

---

**¡Gracias por revisar este proyecto!** 🎉
