// ===== CONFIGURACIÓN =====
// Cambia esta fecha por la fecha real en que se conocieron (día/mes/año)
const CORRECT_DATE = {
    day: 19,
    month: 9,
    year: 2004
};

// Fecha de inicio de la relación (para el contador)
const RELATIONSHIP_START = new Date(2024, 1, 6); // Mes es 0-indexado

// Frases románticas para mostrar al hacer clic
const ROMANTIC_MESSAGES = [
    "Eres mi razón de sonreír cada día ❤️",
    "Contigo cada momento es perfecto 💕",
    "Eres mi hogar, mi paz, mi todo 🏠",
    "Tu amor ilumina mi mundo 🌟",
    "Cada día te amo más que ayer 💖",
    "Eres mi sueño hecho realidad ✨",
    "Juntos somos infinitos 💫",
    "Tu sonrisa es mi debilidad favorita 😊",
    "Contigo el tiempo se detiene ⏰",
    "Eres mi persona favorita en todo el universo 🌍",
    "Mi corazón late por ti 💓",
    "Eres mi happy ending 📖",
    "Contigo quiero vivir mil aventuras 🗺️",
    "Eres mi sol en días nublados ☀️",
    "Tu amor es mi superpoder 💪",
    "Eres mi forever and always 💝",
    "Contigo aprendí lo que es amar de verdad 💘",
    "Eres mi complemento perfecto 🧩",
    "Tu amor me hace mejor persona 🦋",
    "Eres mi lugar seguro 🛡️"
];

// ===== VARIABLES GLOBALES =====
let currentDate = {
    day: 1,
    month: 1,
    year: 2000
};

let currentSlide = 0;
let timeInterval;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    updateDateDisplay();
    setupClickListener();
    
    // Iniciar el carrusel automático
    setInterval(autoSlide, 4000);
});

// ===== FUNCIONES DE LA PANTALLA DE BLOQUEO =====
function adjustDate(type, direction) {
    switch(type) {
        case 'day':
            currentDate.day += direction;
            if (currentDate.day > 31) currentDate.day = 1;
            if (currentDate.day < 1) currentDate.day = 31;
            break;
        case 'month':
            currentDate.month += direction;
            if (currentDate.month > 12) currentDate.month = 1;
            if (currentDate.month < 1) currentDate.month = 12;
            break;
        case 'year':
            currentDate.year += direction;
            if (currentDate.year > 2030) currentDate.year = 1990;
            if (currentDate.year < 1990) currentDate.year = 2030;
            break;
    }
    updateDateDisplay();
}

function updateDateDisplay() {
    document.getElementById('day-display').textContent = 
        currentDate.day.toString().padStart(2, '0');
    document.getElementById('month-display').textContent = 
        currentDate.month.toString().padStart(2, '0');
    document.getElementById('year-display').textContent = 
        currentDate.year.toString();
}

function checkDate() {
    if (currentDate.day === CORRECT_DATE.day && 
        currentDate.month === CORRECT_DATE.month && 
        currentDate.year === CORRECT_DATE.year) {
        
        // Fecha correcta - desbloquear
        document.getElementById('lock-screen').classList.remove('active');
        document.getElementById('main-screen').classList.add('active');
        startTimeCounter();
        showFloatingMessage("¡Fecha correcta! Bienvenida mi amor 💕", true);
    } else {
        // Fecha incorrecta
        showFloatingMessage("Fecha incorrecta... ¿Es el dia que nacio la chica mas hermosa del mundo? 💭", true);
        
        // Efecto de vibración
        const container = document.querySelector('.lock-container');
        container.style.animation = 'shake 0.5s';
        setTimeout(() => {
            container.style.animation = '';
        }, 500);
    }
}

// ===== FUNCIONES DEL CARRUSEL =====
function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    slides[currentSlide].classList.remove('active');
    
    currentSlide += direction;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
}

function autoSlide() {
    if (document.getElementById('main-screen').classList.contains('active')) {
        changeSlide(1);
    }
}

// ===== CONTADOR DE TIEMPO =====
function startTimeCounter() {
    timeInterval = setInterval(updateTimeCounter, 1000);
    updateTimeCounter(); // Actualizar inmediatamente
}

function updateTimeCounter() {
    const now = new Date();
    const diff = now - RELATIONSHIP_START;
    
    const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
    const months = Math.floor((diff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
    const days = Math.floor((diff % (30.44 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000));
    const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((diff % (60 * 1000)) / 1000);
    
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

// ===== FUNCIONES DE LA CARTA =====
function openLetter() {
    document.getElementById('letter-modal').style.display = 'block';
    showFloatingMessage("Abriendo carta del corazón... 💌", false);
}

function closeLetter() {
    document.getElementById('letter-modal').style.display = 'none';
}

// Cerrar modal al hacer clic fuera de él
window.addEventListener('click', function(event) {
    const modal = document.getElementById('letter-modal');
    if (event.target === modal) {
        closeLetter();
    }
});

// ===== MENSAJES FLOTANTES =====
function setupClickListener() {
    document.addEventListener('click', function(e) {
        // Solo mostrar mensajes si no estamos haciendo clic en botones o elementos interactivos
        if (!e.target.matches('button, .close-btn, .carousel-btn, .date-btn, .envelope, .letter-container')) {
            showFloatingMessage(getRandomMessage(), false, e.clientX, e.clientY);
        }
    });
}

function getRandomMessage() {
    return ROMANTIC_MESSAGES[Math.floor(Math.random() * ROMANTIC_MESSAGES.length)];
}

function showFloatingMessage(message, centered = false, x = null, y = null) {
    const messageEl = document.createElement('div');
    messageEl.className = 'floating-message';
    messageEl.textContent = message;
    
    if (centered) {
        messageEl.style.left = '50%';
        messageEl.style.top = '50%';
        messageEl.style.transform = 'translate(-50%, -50%)';
    } else {
        if (x !== null && y !== null) {
            messageEl.style.left = (x - 75) + 'px'; // Centrar aproximadamente
            messageEl.style.top = y + 'px';
        } else {
            messageEl.style.left = Math.random() * (window.innerWidth - 200) + 'px';
            messageEl.style.top = Math.random() * (window.innerHeight - 100) + 'px';
        }
    }
    
    document.getElementById('floating-messages').appendChild(messageEl);
    
    // Eliminar el mensaje después de la animación
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.parentNode.removeChild(messageEl);
        }
    }, 3000);
}

// ===== ANIMACIÓN DE VIBRACIÓN =====
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ===== FUNCIONES DE UTILIDAD =====
// Función para agregar corazones flotantes ocasionales
setInterval(() => {
    if (document.getElementById('main-screen').classList.contains('active')) {
        if (Math.random() < 0.3) { // 30% de probabilidad
            showFloatingMessage('💖', false);
        }
    }
}, 5000);

// Prevenir el menú contextual del clic derecho para una mejor experiencia
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// ===== FUNCIONES PARA PERSONALIZAR =====
/*
Para personalizar tu página, cambia estos valores en la parte superior del archivo:

1. CORRECT_DATE: La fecha correcta para desbloquear (día de cuando se conocieron)
2. RELATIONSHIP_START: Fecha de inicio de la relación para el contador
3. ROMANTIC_MESSAGES: Añade o cambia los mensajes que aparecen al hacer clic
4. En el HTML, cambia el texto de la carta en el modal
5. Añade tus fotos en la carpeta 'images' con los nombres photo1.jpg, photo2.jpg, photo3.jpg
*/

// Función para cambiar el texto de la carta dinámicamente
function updateLetterText(newText) {
    document.querySelector('.letter-text').innerHTML = newText;
}

// Ejemplo de uso:
// updateLetterText('<p><strong>Mi nuevo título</strong></p><p>Mi nuevo mensaje de amor...</p>');

console.log('💖 Página cargada con amor para tu novia 💖');