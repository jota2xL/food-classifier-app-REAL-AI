// ==============================================
// FOOD CLASSIFIER - TensorFlow.js REAL AI
// Joel López Leis - Unit 25 Project
// ==============================================

console.log('🚀 Food Classifier App Initialized');
console.log('📊 Project: Unit 25 - Applied Machine Learning');
console.log('👨‍💻 Student: Joel López Leis');
console.log('🏫 Institution: MSMK - Pearson HND');

// ============================================
// CATEGORÍAS DE COMIDA
// ============================================
const foodCategories = {
    'pizza': { emoji: '🍕', name: 'Pizza' },
    'cheeseburger': { emoji: '🍔', name: 'Hamburguesa' },
    'hamburger': { emoji: '🍔', name: 'Hamburguesa' },
    'sushi': { emoji: '🍣', name: 'Sushi' },
    'burrito': { emoji: '🌯', name: 'Burrito' },
    'ice_cream': { emoji: '🍦', name: 'Helado' },
    'ice cream': { emoji: '🍦', name: 'Helado' },
    'spaghetti': { emoji: '🍝', name: 'Pasta' },
    'carbonara': { emoji: '🍝', name: 'Pasta' },
    'taco': { emoji: '🌮', name: 'Taco' },
    'guacamole': { emoji: '🥗', name: 'Ensalada' },
    'salad': { emoji: '🥗', name: 'Ensalada' },
    'french_fries': { emoji: '🍟', name: 'Papas Fritas' },
    'hot_dog': { emoji: '🌭', name: 'Hot Dog' },
    'plate': { emoji: '🍽️', name: 'Plato de Comida' },
    'cup': { emoji: '☕', name: 'Bebida' },
    'pretzel': { emoji: '🥨', name: 'Pretzel' },
    'bagel': { emoji: '🥯', name: 'Bagel' },
    'mashed_potato': { emoji: '🥔', name: 'Puré' }
};

// ============================================
// VARIABLES GLOBALES
// ============================================
let model = null;
let isModelLoaded = false;

// ============================================
// ELEMENTOS DEL DOM
// ============================================
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeBtn = document.getElementById('removeBtn');
const classifyBtn = document.getElementById('classifyBtn');
const resultsSection = document.getElementById('resultsSection');
const loadingIndicator = document.getElementById('loading');

// ============================================
// CARGAR MODELO AL INICIO
// ============================================
async function loadModel() {
    console.log('🔄 Cargando modelo MobileNet...');
    
    try {
        // Cargar MobileNet pre-entrenado de TensorFlow.js
        model = await mobilenet.load();
        isModelLoaded = true;
        console.log('✅ Modelo cargado exitosamente');
        
        // Actualizar UI
        const uploadText = document.querySelector('.upload-text h3');
        if (uploadText) {
            uploadText.textContent = '✅ Modelo AI cargado - Sube una imagen de comida';
        }
    } catch (error) {
        console.error('❌ Error cargando modelo:', error);
        alert('Error al cargar el modelo de IA. Por favor recarga la página.');
    }
}

// Cargar modelo cuando la página esté lista
window.addEventListener('load', loadModel);

// ============================================
// EVENT LISTENERS - UPLOAD
// ============================================
uploadArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
});

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#FF6B6B';
    uploadArea.style.backgroundColor = 'rgba(255, 107, 107, 0.05)';
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = '#ddd';
    uploadArea.style.backgroundColor = 'transparent';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#ddd';
    uploadArea.style.backgroundColor = 'transparent';
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleFile(file);
    }
});

// ============================================
// PROCESAR ARCHIVO
// ============================================
function handleFile(file) {
    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('⚠️ La imagen es demasiado grande. Máximo 5MB.');
        return;
    }
    
    // Validar tipo
    if (!file.type.startsWith('image/')) {
        alert('⚠️ Por favor sube una imagen válida.');
        return;
    }
    
    // Leer y mostrar preview
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        uploadArea.style.display = 'none';
        imagePreview.style.display = 'block';
        resultsSection.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// ============================================
// REMOVER IMAGEN
// ============================================
removeBtn.addEventListener('click', () => {
    fileInput.value = '';
    previewImg.src = '';
    uploadArea.style.display = 'flex';
    imagePreview.style.display = 'none';
    resultsSection.style.display = 'none';
});

// ============================================
// CLASIFICAR IMAGEN - REAL AI
// ============================================
classifyBtn.addEventListener('click', async () => {
    if (!isModelLoaded) {
        alert('⏳ El modelo aún se está cargando. Espera un momento...');
        return;
    }
    
    // Mostrar loading
    loadingIndicator.style.display = 'block';
    resultsSection.style.display = 'none';
    
    try {
        console.log('🔍 Clasificando imagen...');
        
        // Hacer predicción con MobileNet
        const predictions = await model.classify(previewImg);
        console.log('📊 Predicciones raw:', predictions);
        
        // Procesar resultados
        const processedResults = processPredictions(predictions);
        
        // Mostrar resultados
        displayResults(processedResults);
        
    } catch (error) {
        console.error('❌ Error en clasificación:', error);
        alert('Error al clasificar la imagen. Intenta con otra.');
    } finally {
        loadingIndicator.style.display = 'none';
    }
});

// ============================================
// PROCESAR PREDICCIONES
// ============================================
function processPredictions(predictions) {
    const results = [];
    
    for (let pred of predictions) {
        const className = pred.className.toLowerCase();
        const confidence = pred.probability;
        
        // Buscar si es comida conocida
        let foodInfo = null;
        for (let [key, value] of Object.entries(foodCategories)) {
            if (className.includes(key)) {
                foodInfo = value;
                break;
            }
        }
        
        // Si encontramos comida, agregar
        if (foodInfo) {
            results.push({
                name: foodInfo.name,
                emoji: foodInfo.emoji,
                confidence: confidence * 100,
                original: pred.className
            });
        } else {
            // Si no es comida específica, agregar como está
            results.push({
                name: pred.className,
                emoji: '🍽️',
                confidence: confidence * 100,
                original: pred.className
            });
        }
    }
    
    // Si no encontramos ninguna comida conocida, agregar las top 3 predicciones
    if (results.length === 0) {
        return predictions.slice(0, 3).map(pred => ({
            name: pred.className,
            emoji: '🍽️',
            confidence: pred.probability * 100,
            original: pred.className
        }));
    }
    
    return results.slice(0, 3);
}

// ============================================
// MOSTRAR RESULTADOS
// ============================================
function displayResults(results) {
    if (results.length === 0) {
        alert('No se pudo clasificar la imagen.');
        return;
    }
    
    // Resultado principal
    const mainResult = results[0];
    document.getElementById('predictionEmoji').textContent = mainResult.emoji;
    document.getElementById('predictionText').textContent = mainResult.name;
    document.getElementById('confidenceText').textContent = 
        `${Math.round(mainResult.confidence)}% de confianza`;
    
    // Progress bar
    const progressBar = document.querySelector('.confidence-bar-fill');
    progressBar.style.width = '0%';
    setTimeout(() => {
        progressBar.style.width = `${mainResult.confidence}%`;
    }, 100);
    
    // Alternativas
    const alternativesList = document.getElementById('alternativesList');
    alternativesList.innerHTML = '';
    
    for (let i = 1; i < results.length && i < 3; i++) {
        const item = results[i];
        const div = document.createElement('div');
        div.className = 'alternative-item';
        div.innerHTML = `
            <span>${item.emoji} ${item.name}</span>
            <span class="alternative-confidence">${Math.round(item.confidence)}%</span>
        `;
        alternativesList.appendChild(div);
    }
    
    // Mostrar sección
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    console.log('✅ Clasificación completada:', results);
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// INTERSECTION OBSERVER PARA ANIMACIONES
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .tech-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('🎉 App lista - Modelo de IA cargado');
console.log('🔬 Usando: MobileNet (TensorFlow.js)');
console.log('📱 Compatible con: Pizza, Hamburguesa, Sushi, y más...');
