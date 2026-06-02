// ─── Configuración EmailJS ─────────────────────────────────────────────────
// Tu esposa debe:
// 1. Crear cuenta gratis en https://www.emailjs.com
// 2. Ir a Email Services → Add New Service → conectar Outlook
// 3. Ir a Email Templates → Create New Template → crear plantilla con variables:
//    {{nombre}}, {{cedula}}, {{fecha}}, {{perfil}}, {{veredicto}}, {{compatibilidad}},
//    {{puntajeD}}, {{puntajeI}}, {{puntajeS}}, {{puntajeC}},
//    {{fortalezas}}, {{areasDesarrollo}}, {{linkResultados}}
// 4. Ir a Account → API Keys → copiar Public Key
// 5. Reemplazar los valores abajo

const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'REEMPLAZAR_CON_TU_PUBLIC_KEY',
    SERVICE_ID: 'REEMPLAZAR_CON_TU_SERVICE_ID',
    TEMPLATE_ID: 'REEMPLAZAR_CON_TU_TEMPLATE_ID',
    EMAIL_DESTINO: 'correo_de_esposa@outlook.com'
};

let cedulaActual = '';
let nombreActual = '';
let emailActual = '';
let respuestasDISC = {};
let indicePregunta = 0;
let tiempoInicio = null;
let timerInterval = null;

async function iniciarPrueba(cedula) {
    const candidato = await obtenerCandidato(cedula);
    if (!candidato) {
        alert('Candidato no encontrado');
        window.location.href = 'index.html';
        return;
    }
    
    cedulaActual = cedula;
    nombreActual = candidato.nombre;
    emailActual = candidato.email;
    
    const resultados = await obtenerResultados(cedula);
    if (resultados && resultados.completada) {
        window.location.href = 'resultados.html?cedula=' + cedula;
        return;
    }
    
    respuestasDISC = {
        cedula: cedula,
        nombre: nombreActual,
        email: emailActual,
        fecha: new Date().toISOString(),
        DISC: {
            D: 0,
            I: 0,
            S: 0,
            C: 0,
            respuestas: []
        },
        completada: false
    };
    
    indicePregunta = 0;
    
    document.getElementById('nombre-candidato').textContent = nombreActual + ' - ' + cedula;
    
    mostrarPregunta();
}

function mostrarPregunta() {
    const prueba = PREGUNTAS.disc;
    const pregunta = prueba.preguntas[indicePregunta];
    const total = prueba.preguntas.length;
    
    const container = document.getElementById('pregunta-container');
    
    const respuestaAnterior = respuestasDISC.DISC.respuestas[indicePregunta];
    const respondido = respuestaAnterior !== undefined;
    
    container.innerHTML = `
        <div class="prueba-header">
            <h3>${prueba.nombre}</h3>
            <p class="descripcion">${prueba.descripcion}</p>
            <div class="progress mb-3">
                <div class="progress-bar" role="progressbar" style="width: ${((indicePregunta + 1) / total) * 100}%"></div>
            </div>
            <p class="pregunta-contador">Pregunta ${indicePregunta + 1} de ${total}</p>
            <div class="timer" id="timer-prueba">${formatTiempo(60)}</div>
        </div>
        
        <div class="pregunta-card disc-pregunta">
            <p class="pregunta-texto">${pregunta.pregunta}</p>
            
            <div class="opciones-disc">
                <label class="opcion-disc ${respuestaAnterior === 'A' ? 'seleccionada' : ''}" id="opcionA" onclick="seleccionarRespuesta('A')">
                    <div class="opcion-letra">A</div>
                    <div class="opcion-texto">${pregunta.opcionA}</div>
                </label>
                
                <label class="opcion-disc ${respuestaAnterior === 'B' ? 'seleccionada' : ''}" id="opcionB" onclick="seleccionarRespuesta('B')">
                    <div class="opcion-letra">B</div>
                    <div class="opcion-texto">${pregunta.opcionB}</div>
                </label>
            </div>
        </div>
        
        <div class="acciones">
            <button class="btn btn-secondary" id="btn-anterior" onclick="preguntaAnterior()" ${indicePregunta === 0 ? 'disabled' : ''}>
                ← Anterior
            </button>
            <button class="btn btn-primary" id="btn-siguiente" onclick="siguientePregunta()" ${!respondido ? 'disabled' : ''}>
                ${indicePregunta === total - 1 ? 'Finalizar Prueba' : 'Siguiente →'}
            </button>
        </div>
    `;
    
    reiniciarTimerPregunta();
    iniciarTimer();
}

function recalcularPuntuaciones() {
    const preguntas = PREGUNTAS.disc.preguntas;
    const respuestas = respuestasDISC.DISC.respuestas;
    const puntos = { D: 0, I: 0, S: 0, C: 0 };

    preguntas.forEach((preg, idx) => {
        const resp = respuestas[idx];
        if (resp === 'A') puntos[preg.dimensi] += preg.pesoA;
        else if (resp === 'B') puntos[preg.dimensi] += preg.pesoB;
    });

    respuestasDISC.DISC.D = puntos.D;
    respuestasDISC.DISC.I = puntos.I;
    respuestasDISC.DISC.S = puntos.S;
    respuestasDISC.DISC.C = puntos.C;
}

function seleccionarRespuesta(opcion) {
    respuestasDISC.DISC.respuestas[indicePregunta] = opcion;
    
    recalcularPuntuaciones();
    
    document.getElementById('opcionA').classList.toggle('seleccionada', opcion === 'A');
    document.getElementById('opcionB').classList.toggle('seleccionada', opcion === 'B');
    
    document.getElementById('btn-siguiente').disabled = false;
}

function preguntaAnterior() {
    if (indicePregunta > 0) {
        indicePregunta--;
        mostrarPregunta();
    }
}

function siguientePregunta() {
    const respuestaActual = respuestasDISC.DISC.respuestas[indicePregunta];
    
    if (respuestaActual === undefined) {
        alert('Por favor seleccione una opción antes de continuar');
        return;
    }
    
    if (indicePregunta < PREGUNTAS.disc.preguntas.length - 1) {
        indicePregunta++;
        mostrarPregunta();
    } else {
        finalizarPrueba();
    }
}

function iniciarTimer() {
    const TIEMPO_PREGUNTA = 60;
    
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        const transcurrido = Math.floor((Date.now() - tiempoInicio) / 1000);
        const restante = Math.max(0, TIEMPO_PREGUNTA - transcurrido);
        
        const timerElem = document.getElementById('timer-prueba');
        if (timerElem) {
            timerElem.textContent = formatTiempo(restante);
        }
        
        if (restante <= 0) {
            clearInterval(timerInterval);
            avanzarPorTiempo();
        }
    }, 1000);
}

function reiniciarTimerPregunta() {
    tiempoInicio = Date.now();
}

function avanzarPorTiempo() {
    if (indicePregunta < PREGUNTAS.disc.preguntas.length - 1) {
        indicePregunta++;
        mostrarPregunta();
    } else {
        finalizarPrueba();
    }
}

function formatTiempo(segundos) {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

async function finalizarPrueba() {
    clearInterval(timerInterval);
    
    respuestasDISC.DISC.tiempoTotal = Date.now() - tiempoInicio;
    respuestasDISC.completada = true;
    respuestasDISC.fechaFinalizacion = new Date().toISOString();
    
    respuestasDISC.analisis = analizarPerfilDISC({
        D: respuestasDISC.DISC.D,
        I: respuestasDISC.DISC.I,
        S: respuestasDISC.DISC.S,
        C: respuestasDISC.DISC.C
    });
    
    await guardarResultados(respuestasDISC);
    
    await guardarCandidato({
        cedula: cedulaActual,
        nombre: nombreActual,
        email: emailActual,
        fecha: new Date().toISOString(),
        completado: true
    });
    
    await enviarResultadosPorEmail();
}

async function enviarResultadosPorEmail() {
    const analisis = respuestasDISC.analisis;
    const compat = analisis.compatibilidad || {};
    const promedioGeneral = Object.keys(compat).length > 0
        ? Math.round(Object.values(compat).reduce((a, b) => a + b, 0) / Object.keys(compat).length)
        : 0;

    let veredicto = 'EN PROCESO';
    if      (promedioGeneral >= 75) veredicto = 'APTO';
    else if (promedioGeneral >= 55) veredicto = 'APTO CON DESARROLLO';
    else if (promedioGeneral >= 40) veredicto = 'REQUIERE EVALUACION ADICIONAL';
    else if (promedioGeneral > 0)   veredicto = 'NO RECOMENDADO';

    const fortalezas = (analisis.fortalezas || []).length > 0
        ? analisis.fortalezas.map(f => '• ' + f).join('\n')
        : 'Ninguna destacada';

    const areas = (analisis.areasDesarrollo || []).length > 0
        ? analisis.areasDesarrollo.map(a => '• ' + a).join('\n')
        : 'Ninguna crítica';

    const params = {
        nombre: nombreActual,
        cedula: cedulaActual,
        fecha: new Date().toLocaleDateString('es-CO', {
            year: 'numeric', month: 'long', day: 'numeric'
        }),
        perfil: analisis.perfil || 'N/A',
        veredicto: veredicto,
        compatibilidad: promedioGeneral + '%',
        email_evaluador: EMAILJS_CONFIG.EMAIL_DESTINO,
        puntajeD: analisis.percentiles.D || 0,
        puntajeI: analisis.percentiles.I || 0,
        puntajeS: analisis.percentiles.S || 0,
        puntajeC: analisis.percentiles.C || 0,
        fortalezas: fortalezas,
        areasDesarrollo: areas,
        linkResultados: window.location.origin + window.location.pathname.replace('test.html', 'resultados.html?cedula=' + cedulaActual)
    };

    try {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, params);
        
        document.body.innerHTML = `
            <div class="container" style="max-width:600px;margin:100px auto;text-align:center;padding:40px;background:#fff;border-radius:12px;box-shadow:0 2px 16px rgba(0,0,0,0.08);">
                <img src="Sin-titulo-1.png" alt="MARYTER" style="max-width:150px;margin-bottom:20px;">
                <h2 style="color:#1a3a5c;">¡Test Completado!</h2>
                <p style="color:#555;font-size:1.1rem;margin:20px 0;">
                    Gracias por tu participación, <strong>${nombreActual}</strong>.
                </p>
                <div style="background:#f0fdf4;border-radius:10px;padding:20px;margin:20px 0;">
                    <p style="color:#198754;font-size:1rem;">
                        ✓ Tus respuestas han sido registradas exitosamente.
                    </p>
                    <p style="color:#555;font-size:0.9rem;">
                        Los resultados serán evaluados y recibirás retroalimentación pronto.
                    </p>
                </div>
                <p style="color:#888;font-size:0.85rem;">
                    MARYTER S.A.S - Dragados Mar y Ter
                </p>
            </div>
        `;
    } catch (error) {
        console.error('Error enviando email:', error);
        window.location.href = 'resultados.html?cedula=' + cedulaActual;
    }
}

function analizarPerfilDISC(puntuaciones) {
    const analisis = {
        percentiles: {},
        perfil: '',
        estilo: '',
        fortalezas: [],
        areasDesarrollo: [],
        compatibilidad: {},
        recomendacion: ''
    };
    
    const maximo = 6;
    
    ['D', 'I', 'S', 'C'].forEach(dim => {
        analisis.percentiles[dim] = Math.round((puntuaciones[dim] / maximo) * 100);
    });
    
    const d = puntuaciones.D;
    const i = puntuaciones.I;
    const s = puntuaciones.S;
    const c = puntuaciones.C;
    
    if (d >= 4 && i >= 4 && s >= 3 && c >= 3) {
        analisis.perfil = 'Líder Integrador';
        analisis.estilo = 'Combina visión estratégica con habilidades interpersonales. Ideal para gestionar múltiples proyectos y equipos.';
    } else if (d >= 4 && c >= 4) {
        analisis.perfil = 'Director Analítico';
        analisis.estilo = 'Enfocado en resultados con énfasis en calidad y precisión. Excelente para cumplimiento contractual.';
    } else if (i >= 4 && s >= 4) {
        analisis.perfil = 'Comunicador Estable';
        analisis.estilo = 'Excelente para relación con clientes y manejo de equipos operativos.';
    } else if (s >= 4 && c >= 4) {
        analisis.perfil = 'Ejecutor Metódico';
        analisis.estilo = 'Prioriza procesos y calidad. Ideal para roles que requieren precisión.';
    } else if (d >= 4 && i >= 4 && c >= 3) {
        analisis.perfil = 'Transformador Estratégico';
        analisis.estilo = 'Liderazgo orientado a resultados y cambio.';
    } else if (d >= 3 && i >= 3 && s >= 3 && c >= 3) {
        analisis.perfil = 'Versátil Equilibrado';
        analisis.estilo = 'Perfil adaptable a diferentes contextos.';
    } else if (d >= 4 && s >= 3 && c >= 3) {
        analisis.perfil = 'Operador Estratégico';
        analisis.estilo = 'Balance entre ejecución y planificación.';
    } else {
        analisis.perfil = 'Perfil en Desarrollo';
        analisis.estilo = 'No encaja en perfiles típicos. Se requiere evaluación adicional.';
    }
    
    if (analisis.percentiles.D >= 55) analisis.fortalezas.push('Toma de decisiones rápida y liderazgo');
    if (analisis.percentiles.I >= 55) analisis.fortalezas.push('Comunicación efectiva con equipos y clientes');
    if (analisis.percentiles.S >= 55) analisis.fortalezas.push('Estabilidad, compromiso y seguimiento de procesos');
    if (analisis.percentiles.C >= 55) analisis.fortalezas.push('Organización, análisis y atención al detalle');
    
    if (analisis.percentiles.D < 40) analisis.areasDesarrollo.push('Iniciativa y asertividad');
    if (analisis.percentiles.I < 40) analisis.areasDesarrollo.push('Habilidades de comunicación y networking');
    if (analisis.percentiles.S < 40) analisis.areasDesarrollo.push('Estabilidad y compromiso sostenido');
    if (analisis.percentiles.C < 40) analisis.areasDesarrollo.push('Metodicidad y seguimiento de estándares');
    
    const requisitos = {
        honestidad: { dims: ['S', 'C'], peso: 1.0 },
        responsabilidad: { dims: ['S', 'C'], peso: 1.0 },
        organizacion: { dims: ['C'], peso: 1.0 },
        atencionProyectos: { dims: ['D', 'S'], peso: 0.8 },
        liderazgo: { dims: ['D', 'I'], peso: 1.0 },
        comunicacionClientes: { dims: ['I', 'S'], peso: 1.0 },
        cumplimientoContractual: { dims: ['C'], peso: 1.0 },
        rentabilidadProyectos: { dims: ['D', 'C'], peso: 0.8 }
    };
    
    Object.keys(requisitos).forEach(req => {
        const config = requisitos[req];
        let suma = 0;
        config.dims.forEach(dim => {
            suma += analisis.percentiles[dim] || 0;
        });
        analisis.compatibilidad[req] = Math.round((suma / config.dims.length) * config.peso);
    });
    
    const promedioGeneral = Object.values(analisis.compatibilidad).reduce((a, b) => a + b, 0) / Object.keys(analisis.compatibilidad).length;
    
    if (promedioGeneral >= 75) {
        analisis.recomendacion = 'APTO para el cargo. El perfil DISC muestra alta compatibilidad con los requisitos del puesto. El candidato demuestra las competencias conductuales necesarias para liderar proyectos en múltiples zonas geográficas, comunicar efectivamente con clientes y equipos operativos, y velar por el cumplimiento contractual y rentabilidad.';
    } else if (promedioGeneral >= 55) {
        analisis.recomendacion = 'APTO CON DESARROLLO. El perfil muestra compatibilidad media con el cargo. Se recomienda capacitación y acompañamiento en los primeros meses.';
    } else if (promedioGeneral >= 40) {
        analisis.recomendacion = 'REQUIERE EVALUACIÓN ADICIONAL. El perfil muestra algunas fortalezas pero brechas significativas. Se recomienda entrevista conductual profunda.';
    } else {
        analisis.recomendacion = 'NO RECOMENDADO para este cargo. El perfil DISC no muestra la compatibilidad necesaria con los requisitos del puesto.';
    }
    
    return analisis;
}