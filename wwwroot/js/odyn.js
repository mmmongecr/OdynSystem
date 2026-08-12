(() => {
  const modules = [
    ['CFG', 'Configuración general', '⚙', 'Organización, sedes y catálogos', 'Administración y gobierno', 'Datos institucionales|Catálogos parametrizables|Estados y categorías|Configuración de sedes'],
    ['CA', 'Accesos y seguridad', '◈', 'Usuarios, roles y permisos', 'Administración y gobierno', 'Usuarios y roles|Matriz de permisos|Sesiones activas|Cambio de contraseña'],
    ['AUD', 'Auditoría y bitácora', '◷', 'Trazabilidad de la operación', 'Administración y gobierno', 'Bitácora de acciones|Consulta por usuario|Detalle de cambios|Exportar evidencia'],
    ['DOC', 'Gestión documental', '▤', 'Documentos y adjuntos', 'Administración y gobierno', 'Cargar documento|Clasificar adjuntos|Versiones|Consulta y descarga'],
    ['PER', 'Personal y colaboradores', '♙', 'Expedientes y participación', 'Gestión humana', 'Registrar personal|Datos de contacto|Asignar usuario|Historial de participación'],
    ['PLA', 'Planillas y asistencia', '▦', 'Jornadas, permisos y pagos', 'Gestión humana', 'Horarios y asistencia|Vacaciones y permisos|Horas extra|Cálculo de planilla'],
    ['TER', 'Terceros y contactos', '◎', 'Donantes, proveedores y responsables', 'Atención y seguimiento', 'Registrar tercero|Contactos asociados|Donantes recurrentes|Historial de relación'],
    ['PAC', 'Pacientes y responsables', '♥', 'Ficha y seguimiento administrativo', 'Atención y seguimiento', 'Registrar paciente|Responsables|Estado de atención|Historial general'],
    ['EHM', 'Expediente médico', '✚', 'Información clínica protegida', 'Atención y seguimiento', 'Crear expediente|Observaciones|Tratamientos|Documentos clínicos'],
    ['SER', 'Servicios y apoyos', '✦', 'Atenciones brindadas', 'Atención y seguimiento', 'Tipos de servicio|Registrar atención|Servicios facturables|Historial de servicios'],
    ['AGE', 'Agenda y visitas', '◫', 'Citas, rutas y seguimiento', 'Atención y seguimiento', 'Programar cita|Visitas domiciliarias|Vista calendario|Resultado de atención'],
    ['STC', 'Solicitudes y casos', '□', 'Seguimiento de trámites', 'Atención y seguimiento', 'Nueva solicitud|Asignar responsable|Comentarios|Evidencias'],
    ['EMG', 'Emergencias', '!', 'Casos prioritarios', 'Atención y seguimiento', 'Registrar caso urgente|Nivel de prioridad|Acciones realizadas|Monitoreo activo'],
    ['COM', 'Comunicación', '✉', 'Plantillas y envíos', 'Atención y seguimiento', 'Plantillas de mensaje|Comunicaciones|Destinatarios|Historial de envío'],
    ['NOT', 'Notificaciones', '♢', 'Alertas y recordatorios', 'Atención y seguimiento', 'Centro de alertas|Recordatorios|Preferencias|Notificaciones leídas'],
    ['PGE', 'Proveedores y gastos', '▱', 'Compras, gastos y pagos', 'Operación y recursos', 'Proveedores|Registrar gasto|Comprobantes|Pagos pendientes'],
    ['INV', 'Inventario', '▦', 'Insumos, lotes y movimientos', 'Operación y recursos', 'Recursos y categorías|Entradas y salidas|Lotes y vencimientos|Existencias'],
    ['ACT', 'Activos y préstamos', '▣', 'Equipos, alquileres y devoluciones', 'Operación y recursos', 'Registrar activo|Préstamos|Alquileres|Devoluciones'],
    ['CAB', 'Compras y abastecimiento', '▤', 'Solicitudes y órdenes', 'Operación y recursos', 'Solicitud de compra|Cotizaciones|Orden de compra|Recepción'],
    ['ING', 'Ingresos y donaciones', '↗', 'Aportes y recaudación', 'Gestión financiera', 'Registrar donación|Ingresos|Comprobantes|Seguimiento de aporte'],
    ['FAC', 'Facturación y cobro', '▧', 'Documentos y cuentas por cobrar', 'Gestión financiera', 'Nueva factura|Detalle de cobro|Registrar pago|Saldos pendientes'],
    ['FIN', 'Control financiero', '₡', 'Cuentas y movimientos', 'Gestión financiera', 'Cuentas financieras|Movimientos|Caja chica|Saldos y ajustes'],
    ['REP', 'Reportes e indicadores', '▥', 'Tableros y exportaciones', 'Análisis y reportes', 'Tablero de indicadores|Filtros|Reportes operativos|Exportar PDF, XLSX o CSV']
  ].map(([code, name, icon, description, category, actions]) => ({ code, name, icon, description, category, actions: actions.split('|') }));

  const $ = selector => document.querySelector(selector);
  const page = document.querySelector('[data-page]');
  const activeCode = page?.dataset.moduleCode;
  const grouped = list => [...new Set(list.map(module => module.category))].map(category => ({ category, modules: list.filter(module => module.category === category) }));
  const toast = message => { const element = $('#toast'); if (!element) return; element.textContent = message; element.classList.add('show'); window.setTimeout(() => element.classList.remove('show'), 3200); };

  const renderNavigation = () => {
    const nav = $('#module-nav');
    if (!nav) return;
    nav.innerHTML = `<a class="home-link ${page?.dataset.page === 'home' ? 'selected' : ''}" href="/"><span>⌂</span>Panel principal</a>${grouped(modules).map(group => `<section class="nav-group"><p class="nav-caption">${group.category}</p>${group.modules.map(module => `<a class="module-link ${module.code === activeCode ? 'selected' : ''}" href="/modulos/${module.code}"><span>${module.icon}</span>${module.name}</a>`).join('')}</section>`).join('')}`;
  };

  const renderHomeCards = filter => {
    const container = $('#module-grid');
    if (!container) return;
    const normalized = (filter || '').toLocaleLowerCase();
    const list = modules.filter(module => `${module.code} ${module.name} ${module.description} ${module.actions.join(' ')}`.toLocaleLowerCase().includes(normalized));
    container.innerHTML = grouped(list).map(group => `<section class="module-group"><h3>${group.category}</h3><div class="module-grid">${group.modules.map(module => `<a class="module-card" href="/modulos/${module.code}"><span class="module-icon">${module.icon}</span><span><strong>${module.name}</strong><small>${module.description}</small></span><i>→</i></a>`).join('')}</div></section>`).join('') || '<p class="empty">No hay módulos que coincidan con la búsqueda.</p>';
    const counter = $('#module-count'); if (counter) counter.textContent = `${list.length} módulos disponibles`;
  };

  const renderModulePage = () => {
    const container = $('#module-page-content');
    const module = modules.find(item => item.code === activeCode);
    if (!container || !module) return;
    container.innerHTML = `<nav class="breadcrumbs"><a href="/">Panel principal</a><span>›</span><span>${module.category}</span><span>›</span><strong>${module.name}</strong></nav><section class="module-hero"><span class="large-icon">${module.icon}</span><div><p class="eyebrow">${module.code} · ${module.category}</p><h1>${module.name}</h1><p>${module.description}. Los registros mostrados son datos de muestra estáticos.</p></div><button class="primary-button" id="new-record">＋ Nuevo registro</button></section><section class="module-summary"><article><span>Registros activos</span><strong>24</strong><small>Datos de muestra</small></article><article><span>Por revisar</span><strong>5</strong><small>Actualizados hoy</small></article><article><span>Actividad reciente</span><strong>12</strong><small>Últimos 7 días</small></article></section><section class="module-workspace"><div class="workspace-heading"><div><h2>Gestión de ${module.name.toLowerCase()}</h2><p>Consulte las opciones disponibles en este módulo.</p></div><div class="static-filters"><input aria-label="Buscar registros" placeholder="Buscar registros…" readonly><button class="secondary-button">Filtrar</button></div></div><article class="record-card"><div><span class="record-avatar">${module.icon}</span><p><strong>Registro de demostración</strong><small>Actualizado hoy · Responsable: María Mora</small></p></div><span class="state active">Activo</span><button class="row-action" aria-label="Más acciones">•••</button></article><section class="capabilities"><h3>Funciones del módulo</h3>${module.actions.map((action, index) => `<button class="feature" data-feature="${action}"><span>${index + 1}</span><div><strong>${action}</strong><small>Abrir formulario, filtros, validación visual y confirmación.</small></div><b>→</b></button>`).join('')}</section><section id="inline-form" class="inline-form" hidden></section></section>`;
  };

  const showInlineForm = title => {
    const container = $('#inline-form');
    if (!container) return;
    container.hidden = false;
    container.innerHTML = `<div class="form-heading"><div><p class="eyebrow">FORMULARIO DE DEMOSTRACIÓN</p><h2>${title}</h2><p>Esta pantalla no guarda datos ni se conecta a servicios externos.</p></div><button class="close-inline" aria-label="Cerrar formulario">×</button></div><form id="demo-form"><div class="form-grid"><label>Nombre o título<input required placeholder="Ingrese un valor de ejemplo"></label><label>Estado<select><option>Activo</option><option>Pendiente</option><option>En revisión</option></select></label><label>Fecha<input type="date" value="2026-08-11"></label><label>Responsable<select><option>María Mora</option><option>Luis Rodríguez</option><option>Andrea Ramírez</option></select></label><label class="full">Observaciones<textarea placeholder="Agregue información relevante"></textarea></label><label class="full file-field">Adjuntar documento<input type="file"><span>Seleccione un archivo o arrástrelo aquí</span></label></div><footer><button type="button" class="secondary-button close-inline">Cancelar</button><button class="primary-button">Guardar demostración</button></footer></form>`;
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  renderNavigation();
  if (page?.dataset.page === 'home') {
    renderHomeCards('');
    $('#global-search')?.addEventListener('input', event => renderHomeCards(event.target.value));
  }
  if (page?.dataset.page === 'module') renderModulePage();

  document.addEventListener('click', event => {
    if (event.target.closest('#notify-button')) toast('Tienes 3 notificaciones pendientes de revisar.');
    if (event.target.closest('#new-record')) showInlineForm('Registrar nuevo elemento');
    const feature = event.target.closest('[data-feature]'); if (feature) showInlineForm(feature.dataset.feature);
    if (event.target.closest('.close-inline')) { const form = $('#inline-form'); if (form) { form.hidden = true; form.innerHTML = ''; } }
  });
  document.addEventListener('submit', event => { if (event.target.id === 'demo-form') { event.preventDefault(); toast('Demostración guardada visualmente. No se modificó ningún dato.'); } });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && $('#global-search')) { event.preventDefault(); $('#global-search').focus(); } });
  $('#menu-toggle')?.addEventListener('click', () => $('#sidebar')?.classList.toggle('open'));
})();
