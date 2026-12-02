/* Datos de los representantes.
   - roblox: usuario de Roblox (sin @). Déjalo vacío si no se sabe.
   - avatar: ruta local del retrato (webp). Lo llena scripts/avatars.py.
   Mientras no haya avatar se muestra la inicial + emoji con el color de cada quien. */
window.MEMBERS = [
  {
    id: 'gabriel', name: 'Gabriel', initial: 'G', emoji: '👑',
    roblox: 'chinitocanson2020', avatar: 'img/avatars/gabriel.webp',
    accent: '#ffd700', accent2: '#ff9f1c', rgb: '255,215,0',
    hud: 'OWNER · FUNDADOR', badge: '👑 OWNER FUNDADOR',
    kicker: 'OWNER · FUNDADOR · EL ORIGEN',
    bio: 'El que encendió la mecha. El que dijo “hagamos algo” y lo hizo realidad. Gabriel fundó Los Papus desde cero y lo construyó con sus propias manos. Sin él no existiría este clan, esta web, ni nada de lo que somos hoy. El origen. La chispa. El caos inicial.',
    stats: [['N°1', 'Fundador'], ['100%', 'Liderazgo'], ['∞', 'Autoridad']],
    motto: 'EL TRONO FUE SUYO DESDE EL DÍA UNO'
  },
  {
    id: 'saeed', name: 'Saeed', initial: 'S', emoji: '⚡',
    roblox: 'Camila41xwx', avatar: 'img/avatars/saeed.webp',
    accent: '#bf5bff', accent2: '#7a5cff', rgb: '191,91,255',
    hud: 'DEV · CO-OWNER', badge: '⚡ DEV CO-OWNER',
    kicker: 'DEV · CO-OWNER · ARQUITECTO DIGITAL',
    bio: 'Desarrollo y mantengo el ecosistema web del clan — desde el sitio principal hasta el banco, el panel de admin y cada herramienta que usamos. Si tiene código, lo toqué yo. Programar no es un trabajo — es la forma en que le doy forma a lo que tengo adentro. Cada línea es una idea, cada proyecto es una obsesión.',
    terminal: ['> STACK: HTML · CSS · JS · Node · PostgreSQL', '> STATUS: [ONLINE] — BUILD: PRODUCTION', '> COMMITS: ∞ — BUGS FIXED: TODOS'],
    stats: [['10K+', 'Líneas de código'], ['3', 'Webs construidas'], ['∞', 'Cafeína']],
    motto: 'SI TIENE CÓDIGO, LO TOQUÉ YO'
  },
  {
    id: 'jero', name: 'Jero', initial: 'J', emoji: '😎',
    roblox: 'superjero256', avatar: 'img/avatars/jero.webp',
    accent: '#00d4ff', accent2: '#4d7cff', rgb: '0,212,255',
    hud: 'CO-OWNER · EL RELAJADO', badge: '🔱 CO-OWNER',
    kicker: 'CO-OWNER · EL RELAJADO · PILAR DEL CLAN',
    bio: 'El que mantiene la calma cuando todo explota. Tranquilo pero siempre en control. Jero es el pilar sobre el que Los Papus se sostiene — maneja responsabilidades clave, toma decisiones importantes y asegura que el clan siga avanzando sin importar los obstáculos. Confianza total, lealtad absoluta.',
    stats: [['ELITE', 'Nivel'], ['100%', 'Confianza'], ['∞', 'Lealtad']],
    motto: 'TRANQUILO SIEMPRE. EN CONTROL SIEMPRE.'
  },
  {
    id: 'juan', name: 'Juan Alejandro', initial: 'J', emoji: '🌈', rainbow: true,
    roblox: 'fysjalahg10', avatar: 'img/avatars/juan.webp',
    accent: '#ff3d71', accent2: '#ff8a3d', rgb: '255,61,113',
    hud: 'CO-OWNER · EL GAY', badge: '🌈 CO-OWNER',
    kicker: 'CO-OWNER · AUTÉNTICO · SIN FILTROS',
    bio: 'Co-owner con energía propia. Auténtico, directo y sin filtros — así es como debe ser. Juan Alejandro trae al clan una vibra diferente, una presencia que no pasa desapercibida. No se guarda nada, dice lo que piensa y hace lo que dice. Exactamente lo que Los Papus necesita.',
    stats: [['100%', 'Auténtico'], ['∞', 'Energía'], ['0', 'Filtros']],
    motto: 'ASÍ DE REAL. ASÍ DE PAPUS.'
  },
  {
    id: 'isabella', name: 'Isabella', initial: 'I', emoji: '📢',
    roblox: '', avatar: '',
    accent: '#ff5fb0', accent2: '#ff8f6b', rgb: '255,95,176',
    hud: 'RECLUTADORA · ADMIN', badge: '📢 RECLUTADORA · ADMIN',
    kicker: 'RECLUTADORA · EL QUE TRAE LOS PAPUS NUEVOS',
    bio: 'Se encarga de traer gente nueva al clan y de recibirla como se debe. Explica cómo funciona todo, ayuda a los que acaban de llegar a sentirse en casa y, como admin, colabora para que el grupo siga ordenado y activo. Si llegaste hace poco, es muy probable que ella haya tenido algo que ver.',
    stats: [['TOP', 'Reclutadora'], ['100%', 'Constancia'], ['∞', 'Buena onda']],
    motto: 'EL CLAN CRECE GRACIAS A ELLA'
  },
  {
    id: 'akiro', name: 'Akiro', initial: 'A', emoji: '🛡️',
    roblox: 'MIKELEX_9809', avatar: 'img/avatars/akiro.webp',
    accent: '#2dffb0', accent2: '#00c2a8', rgb: '45,255,176',
    hud: 'ADMIN · REPRESENTANTE', badge: '🛡️ ADMIN',
    kicker: 'ADMIN · ORDEN Y APOYO DEL CLAN',
    bio: 'Admin del clan y nuevo representante del equipo. Ayuda a mantener el orden, a resolver dudas y a que todo funcione bien dentro del grupo y en el día a día. Se suma para apoyar a Los Papus y a todos los que forman parte de la comunidad.',
    stats: [['ADMIN', 'Rol'], ['24/7', 'Atento'], ['100%', 'Compromiso']],
    motto: 'ORDEN, APOYO Y BUENAS VIBRAS'
  }
];
window.LINKS = {
  clan: 'https://lospapusxdd.github.io/lospapusxdd/',
  bank: 'https://lospapusxdd.github.io/papubank/'
};
