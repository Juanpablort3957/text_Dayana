const PREGUNTAS = {
    disc: {
        nombre: "Perfil DISC - Evaluación Comportamental",
        descripcion: "Seleccione la opción que mejor lo describe. No hay respuestas correctas o incorrectas.",
        tiempo: 1200,
        preguntas: [
            {
                id: 1,
                dimensi: "D",
                pregunta: "Cuando enfrento un problema urgente en el trabajo, prefiero:",
                opcionA: "Tomar el control inmediatamente y buscar soluciones rápidas",
                opcionB: "Analizar la situación con calma antes de actuar",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 2,
                dimensi: "D",
                pregunta: "Lo que más me motiva en mi trabajo es:",
                opcionA: "Enfrentar desafíos grandes y demostrar mi capacidad",
                opcionB: "Tener tareas predecibles y seguridad laboral",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 3,
                dimensi: "D",
                pregunta: "En una negociación difícil, prefiero ser:",
                opcionA: "Directo y asertivo para proteger los intereses del proyecto",
                opcionB: "Diplomático buscando consenso con todas las partes",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 4,
                dimensi: "D",
                pregunta: "Para mí, los resultados del proyecto son:",
                opcionA: "Lo más importante, sin importar los métodos usados",
                opcionB: "Importantes, pero siempre siguiendo los procedimientos correctos",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 5,
                dimensi: "D",
                pregunta: "Cuando me asignan un proyecto difícil, mi reacción habitual es:",
                opcionA: "Asumir el liderazgo y comenzar a trabajar inmediatamente",
                opcionB: "Esperar instrucciones claras antes de proceder",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 6,
                dimensi: "D",
                pregunta: "En cuanto a delegar responsabilidades, yo prefiero:",
                opcionA: "Delegar y supervisar el trabajo de otros",
                opcionB: "Hacerme cargo yo mismo para garantizar que se haga bien",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 7,
                dimensi: "I",
                pregunta: "Me siento más energizado cuando:",
                opcionA: "Trabajo en equipo con muchas personas",
                opcionB: "Trabajo solo analizando datos y documentación",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 8,
                dimensi: "I",
                pregunta: "En reuniones de trabajo, mi contribución principal es:",
                opcionA: "Expresar mis ideas con entusiasmo y motivar al equipo",
                opcionB: "Escuchar y analizar las ideas de otros",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 9,
                dimensi: "I",
                pregunta: "En mi entorno laboral, la aprobación social:",
                opcionA: "Es muy importante para mí, necesito ser reconocido",
                opcionB: "No es prioritario, me enfoco en hacer bien mi trabajo",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 10,
                dimensi: "I",
                pregunta: "Cuando lidero un equipo, mi enfoque principal es:",
                opcionA: "Motivar y crear buen ambiente de trabajo",
                opcionB: "Planificar y organizar las tareas del equipo",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 11,
                dimensi: "I",
                pregunta: "En términos de personalidad, me considero:",
                opcionA: "Muy expresivo y abierto con las personas",
                opcionB: "Más reservado y selectivo en mis relaciones",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 12,
                dimensi: "I",
                pregunta: "Para tener éxito en mi trabajo, las relaciones interpersonales son:",
                opcionA: "Fundamentales para alcanzar los objetivos",
                opcionB: "Secundarias, los resultados son lo que cuenta",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 13,
                dimensi: "S",
                pregunta: "Cuando recibo instrucciones en el trabajo, prefiero:",
                opcionA: "Tener indicaciones claras y detalladas a seguir",
                opcionB: "Tener libertad para crear mi propio camino",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 14,
                dimensi: "S",
                pregunta: "Cuando hay cambios inesperados en el proyecto, yo:",
                opcionA: "Me cuesta adaptarme, prefiero la estabilidad",
                opcionB: "Me adapto fácilmente a las nuevas circunstancias",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 15,
                dimensi: "S",
                pregunta: "En cuanto a estabilidad laboral, para mí es:",
                opcionA: "Muy importante contar con un empleo seguro y predecible",
                opcionB: "menos importante que tener variedad y nuevos desafíos",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 16,
                dimensi: "S",
                pregunta: "Cuando hay un conflicto en el equipo, prefiero:",
                opcionA: "Evitar la confrontación directa buscar armonía",
                opcionB: "Enfrentar el problema directamente para resolverlo",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 17,
                dimensi: "S",
                pregunta: "Mi forma de trabajar tiende a ser:",
                opcionA: "Consistente con métodos probados que funcionan",
                opcionB: "Flexible según lo que requiera cada situación",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 18,
                dimensi: "S",
                pregunta: "Para tomar decisiones importantes, necesito:",
                opcionA: "Tiempo para evaluar todas las opciones",
                opcionB: "Tomar la decisión rápidamente y actuar",
                pesoA: 0,
                pesoB: 1
            },
            {
                id: 19,
                dimensi: "C",
                pregunta: "En mi trabajo diario, me siento más cómodo:",
                opcionA: "Trabajando con datos, números y análisis",
                opcionB: "Trabajando con personas y relaciones",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 20,
                dimensi: "C",
                pregunta: "Antes de presentar un informe, yo:",
                opcionA: "Lo reviso múltiples veces para evitar errores",
                opcionB: "Lo entrego una vez está completo",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 21,
                dimensi: "C",
                pregunta: "En cuanto a estándares de calidad:",
                opcionA: "Son innegociables para mí, siempre busco la perfección",
                opcionB: "A veces hay que ser flexible para cumplir plazos",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 22,
                dimensi: "C",
                pregunta: "Antes de tomar una decisión importante:",
                opcionA: "Requiero tener toda la información disponible",
                opcionB: "A veces actúo con información parcial",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 23,
                dimensi: "C",
                pregunta: "Los procedimientos y normas de la empresa:",
                opcionA: "Deben seguirse siempre al pie de la letra",
                opcionB: "A veces hay que ser práctico y adaptarlos",
                pesoA: 1,
                pesoB: 0
            },
            {
                id: 24,
                dimensi: "C",
                pregunta: "Mi espacio de trabajo y forma de trabajar es:",
                opcionA: "Muy metódico y ordenado, todo en su lugar",
                opcionB: "Más creativo, no siempre sigo el mismo orden",
                pesoA: 1,
                pesoB: 0
            }
        ]
    }
};

const SECUENCIA_PRUEBAS = ['disc'];

function obtenerPrueba(clave) {
    return PREGUNTAS[clave];
}

function obtenerTotalPreguntas(clave) {
    return PREGUNTAS[clave].preguntas.length;
}

const REQUISITOS_CARGO = {
    honestidad: { dimensiones: ['S', 'C'], peso: 1.0 },
    responsabilidad: { dimensiones: ['S', 'C'], peso: 1.0 },
    organizacion: { dimensiones: ['C'], peso: 1.0 },
    atencionProyectos: { dimensiones: ['D', 'S'], peso: 0.8 },
    liderazgo: { dimensiones: ['D', 'I'], peso: 1.0 },
    comunicacionClientes: { dimensiones: ['I', 'S'], peso: 1.0 },
    cumplimientoContractual: { dimensiones: ['C'], peso: 1.0 },
    rentabilidadProyectos: { dimensiones: ['D', 'C'], peso: 0.8 }
};

function analizarPerfilDISC(puntuaciones) {
    const analisis = {
        perfiles: {},
        percentiles: {},
        estilo: '',
        fortalezas: [],
        areasDesarrollo: [],
        compatibilidad: {},
        recomendacion: ''
    };
    
    const maximoPorDimension = 6;
    
    Object.keys(puntuaciones).forEach(dim => {
        const puntuacion = puntuaciones[dim];
        const percentil = Math.round((puntuacion / maximoPorDimension) * 100);
        analisis.percentiles[dim] = percentil;
        
        if (percentil >= 75) {
            analisis.perfiles[dim] = 'Alto';
        } else if (percentil >= 55) {
            analisis.perfiles[dim] = 'Medio-Alto';
        } else if (percentil >= 40) {
            analisis.perfiles[dim] = 'Medio';
        } else {
            analisis.perfiles[dim] = 'Bajo';
        }
    });
    
    const d = puntuaciones.D || 0;
    const i = puntuaciones.I || 0;
    const s = puntuaciones.S || 0;
    const c = puntuaciones.C || 0;
    
    if (d >= 4 && i >= 4 && s >= 3 && c >= 3) {
        analisis.estilo = 'Líder Integrador';
        analisis.descripcionEstilo = 'Combina visión estratégica con habilidades interpersonales. Ideal para gestionar múltiples proyectos y equipos.';
    } else if (d >= 4 && c >= 4 && i < 3 && s < 3) {
        analisis.estilo = 'Director Analítico';
        analisis.descripcionEstilo = 'Enfocado en resultados con énfasis en calidad y precisión. Excelente para cumplimiento contractual.';
    } else if (i >= 4 && s >= 4 && d < 3 && c < 3) {
        analisis.estilo = ' Comunicador Estable';
        analisis.descripcionEstilo = 'Excelente para relación con clientes y manejo de equipos operativos. Muy orientado a la estabilidad.';
    } else if (s >= 4 && c >= 4 && d < 3 && i < 3) {
        analisis.estilo = 'Ejecutor Metódico';
        analisis.descripcionEstilo = 'Prioriza procesos y calidad. Ideal para roles que requieren precisión y seguimiento riguroso.';
    } else if (d >= 4 && i >= 4 && c >= 3) {
        analisis.estilo = 'Transformador Estratégico';
        analisis.descripcionEstilo = 'Liderazgo orientado a resultados y cambio. Combina visión comercial con ejecución.';
    } else if (d >= 3 && i >= 3 && s >= 3 && c >= 3) {
        analisis.estilo = 'Versátil Equilibrado';
        analisis.descripcionEstilo = 'Perfil adaptable a diferentes contextos. Puede pivotar entre tareas estratégicas y operativas.';
    } else if (d >= 4 && s >= 3 && c >= 3) {
        analisis.estilo = 'Operador Estratégico';
        analisis.descripcionEstilo = 'Balance entre ejecución y planificación. Bueno para proyectos complejos.';
    } else {
        analisis.estilo = 'Perfil en Desarrollo';
        analisis.descripcionEstilo = 'No encaja en los perfiles típicos. Se requiere evaluación adicional.';
    }
    
    if (analisis.percentiles.D >= 55) analisis.fortalezas.push('Toma de decisiones rápida y liderazgo');
    if (analisis.percentiles.I >= 55) analisis.fortalezas.push('Comunicación efectiva con equipos y clientes');
    if (analisis.percentiles.S >= 55) analisis.fortalezas.push('Estabilidad, compromiso y seguimiento de procesos');
    if (analisis.percentiles.C >= 55) analisis.fortalezas.push('Organización, análisis y atención al detalle');
    
    if (analisis.percentiles.D < 40) analisis.areasDesarrollo.push('Iniciativa y asertividad');
    if (analisis.percentiles.I < 40) analisis.areasDesarrollo.push('Habilidades de comunicación y networking');
    if (analisis.percentiles.S < 40) analisis.areasDesarrollo.push('Estabilidad y compromiso sostenido');
    if (analisis.percentiles.C < 40) analisis.areasDesarrollo.push('Metodicidad y seguimiento de estándares');
    
    Object.keys(REQUISITOS_CARGO).forEach(requisito => {
        const config = REQUISITOS_CARGO[requisito];
        let sumaPercentiles = 0;
        
        config.dimensiones.forEach(dim => {
            sumaPercentiles += analisis.percentiles[dim] || 0;
        });
        
        const promedio = sumaPercentiles / config.dimensiones.length;
        analisis.compatibilidad[requisito] = Math.round(promedio * config.peso);
    });
    
    const promedioGeneral = Object.values(analisis.compatibilidad).reduce((a, b) => a + b, 0) / Object.keys(analisis.compatibilidad).length;
    
    if (promedioGeneral >= 75) {
        analisis.recomendacion = 'APTO para el cargo. El perfil DISC muestra alta compatibilidad con los requisitos del puesto. El candidato demuestra las competencias conductuales necesarias para liderar proyectos en múltiples zonas geográficas, comunicar efectivamente con clientes y equipos operativos, y velar por el cumplimiento contractual y rentabilidad.';
    } else if (promedioGeneral >= 55) {
        analisis.recomendacion = 'APTO CON DESARROLLO. El perfil muestra compatibilidad media con el cargo. El candidato posee varias de las competencias requeridas, pero requiere desarrollo en algunas áreas específicas. Se recomienda capacitación y acompañamiento en los primeros meses.';
    } else if (promedioGeneral >= 40) {
        analisis.recomendacion = 'REQUIERE EVALUACIÓN ADICIONAL. El perfil muestra algunas fortalezas pero brechas significativas con los requisitos del cargo. Se recomienda面试 conductual profunda para validar competencias técnicas no evaluadas por este test.';
    } else {
        analisis.recomendacion = 'NO RECOMENDADO para este cargo. El perfil DISC no muestra la compatibilidad necesaria con los requisitos del puesto. Se sugiere evaluar al candidato para otras posiciones que se ajusten mejor a su perfil comportamental.';
    }
    
    return analisis;
}