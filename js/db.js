var db = new Dexie('MARYTER_Psicotecnicos');
window.db = db;

db.version(1).stores({
    candidatos: 'cedula, nombre, email, fecha, completado',
    resultados: '++id, cedula, fecha',
    config: 'key'
});

db.on('populate', () => {
    db.config.put({ key: 'password', value: '123456' });
});

async function initDB() {
    await db.open();
    return db;
}

async function guardarCandidato(candidato) {
    return await db.candidatos.put(candidato);
}

async function obtenerCandidato(cedula) {
    return await db.candidatos.get(cedula);
}

async function guardarResultados(resultados) {
    return await db.resultados.put(resultados);
}

async function obtenerResultados(cedula) {
    return await db.resultados.where('cedula').equals(cedula).first();
}

async function obtenerTodosResultados() {
    return await db.resultados.toArray();
}

async function obtenerTodosCandidatos() {
    return await db.candidatos.toArray();
}

async function obtenerConfig(key) {
    const config = await db.config.get(key);
    return config ? config.value : null;
}

async function guardarConfig(key, value) {
    return await db.config.put({ key, value });
}

async function verificarPassword(password) {
    const stored = await obtenerConfig('password');
    return password === stored;
}

async function cambiarPassword(nuevaPassword) {
    return await guardarConfig('password', nuevaPassword);
}

async function borrarTodosLosDatos() {
    await db.resultados.clear();
    await db.candidatos.clear();
    return true;
}

async function contarRegistros() {
    const candidatos = await db.candidatos.count();
    const resultados = await db.resultados.count();
    return { candidatos, resultados };
}
