/**
 * Dilemas Académicos - Simulador de Debates Éticos
 * Plataforma interactiva diseñada para debatir dilemas en el aula universitaria.
 */

// Estado global de la simulación
let currentScenarioIndex = 0;
let userChoicesLog = [];
let showingReflection = false;

// Animación de escritura
let typingTimer = null;
let currentTextIndex = 0;
let isTyping = false;
let activeText = "";
let isVoiceEnabled = false; // Desactivado por defecto hasta que se generen los audios
let isTextVisible = true;
let currentChoiceObject = null;

// 1. BANCO DE ESCENARIOS DE DEBATE ACADÉMICOS
// -----------------------------------------------
const scenarios = [
    {
        title: "Dilema 1: El examen final",
        text: "Necesitas aprobar el examen para no perder la materia. Un compañero te ofrece las respuestas del mismo minutos antes de entrar. ¿Qué decides?",
        audio: "assets/audio_male/dilema_1.mp3",
        backgroundImage: "assets/dilema_1.png",
        choices: [
            {
                text: "Aceptar la ayuda y asegurar la nota.",
                logText: "Aceptar las respuestas ofrecidas por tu compañero.",
                reflection: "<strong>Implicación para debate:</strong> ¿La presión académica justifica romper las reglas? Priorizaste el resultado académico inmediato frente a la honestidad académica. ¿Tiene valor una calificación obtenida de esta manera?",
                audio: "assets/audio_male/dilema_1_opcion_1.mp3"
            },
            {
                text: "Presentar el examen por tu cuenta, aunque puedas reprobar.",
                logText: "Presentar el examen de forma honesta, por tu cuenta.",
                reflection: "<strong>Implicación para debate:</strong> ¿La presión académica justifica romper las reglas? Elegiste la integridad a pesar del riesgo de reprobar. ¿Vale más mantener los principios éticos que el rendimiento registrado en el historial?",
                audio: "assets/audio_male/dilema_1_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 2: El proyecto grupal",
        text: "Un integrante de tu grupo no ha trabajado absolutamente nada en la entrega final, pero necesita aprobar la materia para conservar una beca de estudios crucial. ¿Qué haces?",
        audio: "assets/audio_male/dilema_2.mp3",
        backgroundImage: "assets/dilema_2.png",
        choices: [
            {
                text: "Incluir su nombre en el proyecto para proteger su beca.",
                logText: "Incluir al compañero inactivo para que conserve la beca.",
                reflection: "<strong>Implicación para debate:</strong> ¿Es más importante la justicia o ayudar a alguien en dificultades? Optaste por el altruismo y la empatía social. ¿Es moralmente justo con el resto de compañeros que sí dedicaron su esfuerzo?",
                audio: "assets/audio_male/dilema_2_opcion_1.mp3"
            },
            {
                text: "Informar al profesor sobre su falta de participación activa.",
                logText: "Informar al profesor sobre la inactividad del compañero.",
                reflection: "<strong>Implicación para debate:</strong> ¿Es más importante la justicia o ayudar a alguien en dificultades? Decidiste aplicar la equidad y justicia basada en el trabajo realizado. ¿Te hace corresponsable del potencial perjuicio en el futuro de tu compañero?",
                audio: "assets/audio_male/dilema_2_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 3: La oportunidad de prácticas",
        text: "Solo hay una vacante disponible para una prestigiosa práctica profesional. Tu mejor amigo y tú son los finalistas en el proceso de selección. ¿Qué haces?",
        audio: "assets/audio_male/dilema_3.mp3",
        backgroundImage: "assets/dilema_3.png",
        choices: [
            {
                text: "Darle consejos y compartir información útil para ayudarlo a competir mejor.",
                logText: "Apoyar a tu amigo dándole consejos de preparación.",
                reflection: "<strong>Implicación para debate:</strong> ¿Hasta qué punto debe llegar la amistad cuando hay competencia? Decidiste priorizar la relación personal sobre el beneficio individual. ¿Es compatible este nivel de altruismo con el crecimiento en el ámbito profesional?",
                audio: "assets/audio_male/dilema_3_opcion_1.mp3"
            },
            {
                text: "Guardar toda la información clave para maximizar tus posibilidades de ganar la vacante.",
                logText: "Reservar la información relevante para optimizar tu propia postulación.",
                reflection: "<strong>Implicación para debate:</strong> ¿Hasta qué punto debe llegar la amistad cuando hay competencia? Decidiste priorizar el interés individual legítimo de la competencia laboral. ¿Afecta esto la lealtad interpersonal fuera de las aulas?",
                audio: "assets/audio_male/dilema_3_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 4: El trabajo de investigación",
        text: "Encuentras en la red un trabajo de investigación antiguo que es casi perfecto para la asignación que debes entregar mañana por la mañana. ¿Qué decides?",
        audio: "assets/audio_male/dilema_4.mp3",
        backgroundImage: "assets/dilema_4.png",
        choices: [
            {
                text: "Adaptarlo levemente y usar gran parte del contenido existente.",
                logText: "Adaptar y reutilizar el trabajo de investigación antiguo.",
                reflection: "<strong>Implicación para debate:</strong> ¿Dónde está el límite entre inspirarse y copiar? Elegiste la eficiencia práctica ante un plazo vencido. ¿Cómo afecta esta práctica al desarrollo real de tus competencias de investigación?",
                audio: "assets/audio_male/dilema_4_opcion_1.mp3"
            },
            {
                text: "Empezar desde cero el trabajo por tu propia cuenta.",
                logText: "Empezar la investigación desde cero de forma original.",
                reflection: "<strong>Implicación para debate:</strong> ¿Dónde está el límite entre inspirarse y copiar? Decidiste ceñirte a la autoría intelectual original. ¿Vale la pena el desgaste o reprobar por no entregar a tiempo con tal de ser honesto?",
                audio: "assets/audio_male/dilema_4_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 5: La beca limitada",
        text: "Estás postulando a una beca de asistencia económica limitada. Durante el proceso, descubres que otro estudiante del grupo tiene necesidades financieras notablemente mayores que las tuyas. ¿Qué haces?",
        audio: "assets/audio_male/dilema_5.mp3",
        backgroundImage: "assets/dilema_5.png",
        choices: [
            {
                text: "Mantener tu solicitud de beca con normalidad.",
                logText: "Continuar con el proceso de solicitud de la beca.",
                reflection: "<strong>Implicación para debate:</strong> ¿Deben influir las necesidades de otros en tus decisiones académicas? Mantuviste tu aspiración de apoyo basándote en tu derecho individual. ¿Es egoísmo o pragmatismo necesario en un sistema competitivo?",
                audio: "assets/audio_male/dilema_5_opcion_1.mp3"
            },
            {
                text: "Renunciar formalmente para darle mayores posibilidades de asignación.",
                logText: "Retirar la postulación para ceder prioridad a quien lo necesita más.",
                reflection: "<strong>Implicación para debate:</strong> ¿Deben influir las necesidades de otros en tus decisiones académicas? Renunciaste a un beneficio por un principio de justicia social. ¿Debe recaer esta responsabilidad distributiva en los estudiantes o en la institución?",
                audio: "assets/audio_male/dilema_5_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 6: El profesor injusto",
        text: "Un profesor de tu facultad califica de manera inconsistente e injusta, y muchos estudiantes se quejan en privado, pero nadie se atreve a formalizarlo por miedo a represalias. ¿Qué decides?",
        audio: "assets/audio_male/dilema_6.mp3",
        backgroundImage: "assets/dilema_6.png",
        choices: [
            {
                text: "Presentar una queja formal firmando con tu nombre.",
                logText: "Presentar una queja formal con tu nombre ante el departamento.",
                reflection: "<strong>Implicación para debate:</strong> ¿Vale la pena asumir riesgos para intentar cambiar algo injusto? Asumiste el rol de liderazgo y defensa de derechos estudiantiles arriesgando tu estatus. ¿Es pragmático ser el mártir del grupo?",
                audio: "assets/audio_male/dilema_6_opcion_1.mp3"
            },
            {
                text: "Evitar problemas, adaptarte a la situación y enfocarte en tu nota.",
                logText: "Evitar confrontaciones directas y adaptarte al estilo del profesor.",
                reflection: "<strong>Implicación para debate:</strong> ¿Vale la pena asumir riesgos para intentar cambiar algo injusto? Priorizaste la autoprotección y la adaptación institucional. ¿Esta actitud pasiva perpetúa los abusos sistemáticos en la academia?",
                audio: "assets/audio_male/dilema_6_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 7: El secreto del compañero",
        text: "Descubres de forma inequívoca que un compañero de clase muy cercano está haciendo trampa sistemáticamente en varios cursos clave para el perfil de egreso. ¿Qué decides?",
        audio: "assets/audio_male/dilema_7.mp3",
        backgroundImage: "assets/dilema_7.png",
        choices: [
            {
                text: "Reportarlo a la coordinación de la facultad.",
                logText: "Denunciar la trampa del compañero a las autoridades.",
                reflection: "<strong>Implicación para debate:</strong> ¿Tienes responsabilidad sobre las acciones de los demás? Decidiste proteger el valor del título y la equidad académica frente al compañerismo. ¿Se destruye el tejido social estudiantil al actuar como vigilante?",
                audio: "assets/audio_male/dilema_7_opcion_1.mp3"
            },
            {
                text: "No intervenir y mantenerte al margen de la situación.",
                logText: "Decidir no intervenir y dejar pasar la conducta ajena.",
                reflection: "<strong>Implicación para debate:</strong> ¿Tienes responsabilidad sobre las acciones de los demás? Decidiste priorizar la privacidad y evitar conflictos. ¿Es cómplice el que calla de la devaluación del esfuerzo de los demás?",
                audio: "assets/audio_male/dilema_7_opcion_2.mp3"
            }
        ]
    },
    {
        title: "Dilema 8: El horario imposible",
        text: "Debido a tu situación, estudias y trabajas al mismo tiempo, pero la sobrecarga es tal que solo puedes cumplir de manera excelente una de las dos responsabilidades. ¿Qué decides?",
        audio: "assets/audio_male/dilema_8.mp3",
        backgroundImage: "assets/dilema_8.png",
        choices: [
            {
                text: "Reducir tus horas de trabajo para mejorar tu rendimiento académico, aunque afecte tus ingresos inmediatos.",
                logText: "Reducir las horas laborales para enfocarte en el estudio.",
                reflection: "<strong>Implicación para debate:</strong> ¿Qué debería tener prioridad en esta etapa de tu vida? Invertiste en tu capital de conocimiento futuro a costa de limitaciones financieras presentes. ¿Es viable económicamente para todos este sacrificio?",
                audio: "assets/audio_male/dilema_8_opcion_1.mp3"
            },
            {
                text: "Mantener la prioridad y las horas del trabajo, aceptando que tus calificaciones bajen.",
                logText: "Priorizar la estabilidad laboral y económica sobre las calificaciones.",
                reflection: "<strong>Implicación para debate:</strong> ¿Qué debería tener prioridad en esta etapa de tu vida? Decidiste priorizar la sustentabilidad material e independencia del presente. ¿Limita esto tu potencial de crecimiento profesional a largo plazo?",
                audio: "assets/audio_male/dilema_8_opcion_2.mp3"
            }
        ]
    }
];

// ----------------------------------------------------
// 2. SISTEMA DE LIENZO AMBIENTAL (PARTÍCULAS)
// ----------------------------------------------------
const canvas = document.getElementById('ambient-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class AmbientParticle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.8;
        this.speedY = -(Math.random() * 0.4 + 0.1); // Flotan suavemente hacia arriba
        this.speedX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
            this.reset();
            this.y = canvas.height;
        }
    }
    draw() {
        ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`; // Tono azul sutil
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 50; i++) {
    particles.push(new AmbientParticle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ----------------------------------------------------
// 3. CONTROL DE ESCRITURA ANIMADA
// ----------------------------------------------------
function typeText(text, elementId, speed = 15) {
    isTyping = true;
    activeText = text;
    currentTextIndex = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = "";

    document.getElementById('skip-typing-hint').style.opacity = "0.6";

    // Leer mediante voz si está activo
    speakText(text);

    clearInterval(typingTimer);
    typingTimer = setInterval(() => {
        if (currentTextIndex < text.length) {
            if (text.substr(currentTextIndex, 1) === "\n") {
                element.innerHTML += "<br>";
            } else {
                element.innerHTML += text.charAt(currentTextIndex);
            }
            currentTextIndex++;
        } else {
            finishTyping();
        }
    }, speed);
}

function finishTyping() {
    clearInterval(typingTimer);
    const element = document.getElementById('narrative-text');
    element.innerHTML = activeText.replace(/\n/g, '<br>');
    isTyping = false;
    document.getElementById('skip-typing-hint').style.opacity = "0";

    if (showingReflection) {
        renderNextButton();
    } else {
        renderChoiceButtons();
    }
}

window.addEventListener('keydown', () => {
    if (isTyping) finishTyping();
});

// Omitir con clic en la caja de texto
document.getElementById('narrative-text').addEventListener('click', () => {
    if (isTyping) finishTyping();
});

// ----------------------------------------------------
// 4. RENDERIZACIÓN DE ESCENARIOS Y OPCIONES
// ----------------------------------------------------
function loadScenario(index) {
    showingReflection = false;
    currentChoiceObject = null;
    currentScenarioIndex = index;

    if (index >= scenarios.length) {
        showFinalSummary();
        return;
    }

    const scenario = scenarios[index];
    document.getElementById('scene-title').textContent = scenario.title.toUpperCase();

    // Actualizar imagen de fondo
    const bgImage = document.getElementById('bg-image');
    if (scenario.backgroundImage) {
        bgImage.src = scenario.backgroundImage;
        bgImage.classList.add('active');
    } else {
        bgImage.classList.remove('active');
    }

    // Sincronizar selector de escena del presentador
    document.getElementById('presenter-scene-select').value = index;

    // Ejecutar escritura animada de la situación
    typeText(scenario.text, 'narrative-text');
}

function renderChoiceButtons() {
    const container = document.getElementById('choices-container');
    container.innerHTML = '';

    const scenario = scenarios[currentScenarioIndex];
    scenario.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'btn-choice';
        btn.textContent = choice.text;
        btn.addEventListener('click', () => selectChoice(choice));
        container.appendChild(btn);
    });
}

function selectChoice(choice) {
    showingReflection = true;
    currentChoiceObject = choice;

    // Almacenar registro de decisiones
    userChoicesLog.push({
        dilema: scenarios[currentScenarioIndex].title,
        decisionText: choice.logText
    });

    // Cargar implicación moral
    typeText(choice.reflection, 'narrative-text');
}

function renderNextButton() {
    const container = document.getElementById('choices-container');
    container.innerHTML = '';

    const btn = document.createElement('button');
    btn.className = 'btn-choice btn-next-scenario';
    btn.textContent = "Siguiente Caso Académico ➔";
    btn.addEventListener('click', () => {
        loadScenario(currentScenarioIndex + 1);
    });
    container.appendChild(btn);
}

// ----------------------------------------------------
// 5. RESUMEN DEL PERFIL ÉTICO ESTUDIANTIL
// ----------------------------------------------------
function showFinalSummary() {
    document.getElementById('scene-title').textContent = "EXPEDIENTE COMPLETADO";

    let summaryHTML = "<div class='summary-wrapper'>";
    summaryHTML += "<p class='summary-intro'>El estudiante ha tomado decisiones éticas y prácticas en los 8 escenarios reales evaluados:</p>";
    summaryHTML += "<ul class='summary-list'>";

    userChoicesLog.forEach(log => {
        summaryHTML += `<li><strong>${log.dilema}:</strong><br><span class='highlight-text'>${log.decisionText}</span></li>`;
    });

    summaryHTML += "</ul>";
    summaryHTML += "<p class='summary-question'><strong>Reflexión final para debate grupal:</strong><br>¿El fin justifica los medios en el ámbito del crecimiento académico y profesional, o la integridad individual es el fin primordial en sí mismo?</p>";
    summaryHTML += "</div>";

    const element = document.getElementById('narrative-text');
    element.innerHTML = summaryHTML;
    document.getElementById('skip-typing-hint').style.opacity = "0";

    // Botón para reiniciar
    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    const btn = document.createElement('button');
    btn.className = 'btn-choice';
    btn.textContent = "Reiniciar Simulación de Casos";
    btn.addEventListener('click', resetGame);
    container.appendChild(btn);
}

// ----------------------------------------------------
// 6. PANEL DEL PRESENTADOR (CONTROL DOCENTE)
// ----------------------------------------------------
const presenterPanel = document.getElementById('presenter-panel');
const presenterToggle = document.getElementById('presenter-toggle');
const closePresenter = document.getElementById('close-presenter');
const sceneSelect = document.getElementById('presenter-scene-select');

presenterToggle.addEventListener('click', () => {
    presenterPanel.classList.toggle('open');
});
closePresenter.addEventListener('click', () => {
    presenterPanel.classList.remove('open');
});

function populatePresenterScenes() {
    sceneSelect.innerHTML = '';
    scenarios.forEach((sc, idx) => {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = sc.title;
        sceneSelect.appendChild(opt);
    });
}

document.getElementById('btn-jump-scene').addEventListener('click', () => {
    const selectedIdx = parseInt(sceneSelect.value);
    userChoicesLog = userChoicesLog.slice(0, selectedIdx); // Cortar registros posteriores
    loadScenario(selectedIdx);
    presenterPanel.classList.remove('open');
});

document.getElementById('btn-reset-game').addEventListener('click', () => {
    resetGame();
    presenterPanel.classList.remove('open');
});

// ----------------------------------------------------
// 7. CONTROL DE AUDIO (REPRODUCCIÓN)
// ----------------------------------------------------
let currentLocalAudio = null;
let isLocalAudioPlaying = false;

function stopSpeaking() {
    if (currentLocalAudio) {
        currentLocalAudio.pause();
        currentLocalAudio = null;
    }
    isLocalAudioPlaying = false;

    const ttsPlayBtn = document.getElementById('tts-play-btn');
    if (ttsPlayBtn) {
        ttsPlayBtn.textContent = "▶ Leer Voz";
        ttsPlayBtn.classList.remove('active');
    }
}

function speakText(text, force = false) {
    stopSpeaking();

    if (!isVoiceEnabled && !force) return;
    if (currentScenarioIndex >= scenarios.length) return;

    let audioPath = null;
    if (!showingReflection) {
        audioPath = scenarios[currentScenarioIndex].audio;
    } else if (currentChoiceObject) {
        audioPath = currentChoiceObject.audio;
    }

    if (!audioPath) {
        console.warn("[TTS] Audio no disponible para este escenario aún.");
        return;
    }

    currentLocalAudio = new Audio(audioPath);
    isLocalAudioPlaying = true;

    const ttsPlayBtn = document.getElementById('tts-play-btn');
    if (ttsPlayBtn) {
        ttsPlayBtn.textContent = "â�¹ Detener";
        ttsPlayBtn.classList.add('active');
    }

    currentLocalAudio.onended = () => {
        isLocalAudioPlaying = false;
        if (ttsPlayBtn) {
            ttsPlayBtn.textContent = "▶ Leer Voz";
            ttsPlayBtn.classList.remove('active');
        }
    };

    currentLocalAudio.onerror = () => {
        isLocalAudioPlaying = false;
        if (ttsPlayBtn) {
            ttsPlayBtn.textContent = "▶ Leer Voz";
            ttsPlayBtn.classList.remove('active');
        }
    };

    currentLocalAudio.play().catch(() => {
        isLocalAudioPlaying = false;
        if (ttsPlayBtn) {
            ttsPlayBtn.textContent = "▶ Leer Voz";
            ttsPlayBtn.classList.remove('active');
        }
    });
}

function isCurrentlySpeaking() {
    return isLocalAudioPlaying;
}

// Botón de reproducción manual
const ttsPlayBtn = document.getElementById('tts-play-btn');
if (ttsPlayBtn) {
    ttsPlayBtn.addEventListener('click', () => {
        if (isCurrentlySpeaking()) {
            stopSpeaking();
        } else {
            const element = document.getElementById('narrative-text');
            if (element) {
                speakText(element.innerText || element.textContent, true);
            }
        }
    });
}

// Botón toggle de auto-lectura
const ttsToggleBtn = document.getElementById('tts-toggle-btn');
if (ttsToggleBtn) {
    if (isVoiceEnabled) {
        ttsToggleBtn.classList.add('active');
        ttsToggleBtn.textContent = "🔊 Auto-Lectura: Sí";
    } else {
        ttsToggleBtn.classList.remove('active');
        ttsToggleBtn.textContent = "🔇 Auto-Lectura: No";
    }

    ttsToggleBtn.addEventListener('click', () => {
        isVoiceEnabled = !isVoiceEnabled;
        if (isVoiceEnabled) {
            ttsToggleBtn.classList.add('active');
            ttsToggleBtn.textContent = "🔊 Auto-Lectura: Sí";
            const element = document.getElementById('narrative-text');
            if (element) {
                speakText(element.innerText || element.textContent);
            }
        } else {
            ttsToggleBtn.classList.remove('active');
            ttsToggleBtn.textContent = "🔇 Auto-Lectura: No";
            stopSpeaking();
        }
    });
}

// Control de visibilidad del texto narrativo
function updateTextVisibilityUI() {
    const container = document.querySelector('.narrative-container');
    const toggleBtn = document.getElementById('text-toggle-btn');
    if (!container || !toggleBtn) return;

    if (isTextVisible) {
        container.classList.remove('text-hidden');
        toggleBtn.textContent = "Ocultar Texto";
        toggleBtn.classList.add('active');
    } else {
        container.classList.add('text-hidden');
        toggleBtn.textContent = "Mostrar Texto";
        toggleBtn.classList.remove('active');
    }
}

const textToggleBtn = document.getElementById('text-toggle-btn');
if (textToggleBtn) {
    updateTextVisibilityUI();
    textToggleBtn.addEventListener('click', () => {
        isTextVisible = !isTextVisible;
        updateTextVisibilityUI();
    });
}

// ----------------------------------------------------
// 8. INICIALIZACIÓN
// ----------------------------------------------------
function resetGame() {
    currentScenarioIndex = 0;
    userChoicesLog = [];
    showingReflection = false;
    loadScenario(0);
}

populatePresenterScenes();

document.getElementById('btn-start-game').addEventListener('click', () => {
    document.getElementById('intro-screen').classList.add('hidden');
    resetGame();
});
