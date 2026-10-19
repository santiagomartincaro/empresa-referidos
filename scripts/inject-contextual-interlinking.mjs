import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.resolve('content/posts');

// Mapping for the 40 posts requiring contextual links
const linkInjections = {
  'acuarios-completos-cristal': {
    introAppend: ' Para quienes conviven con felinos en el hogar, mantener el entorno higiénico es tan sencillo como recurrir a [areneros autolimpiables para gatos](/posts/areneros-autolimpiables-gatos).',
    endAppend: ' Del mismo modo que cuidamos el biotopo acuático, procurar el descanso de otras mascotas en el hogar requiere [camas ortopédicas para perros](/posts/camas-perros-ortopedicas) de alta densidad.'
  },
  'camas-perros-ortopedicas': {
    introAppend: ' El confort en el descanso diario se complementa con paseos controlados mediante [collares de adiestramiento para perros](/posts/collares-adiestramiento-perros) de alcance prolongado.',
    endAppend: ' Asimismo, en hogares donde conviven perros y felinos, contar con [areneros autolimpiables para gatos](/posts/areneros-autolimpiables-gatos) ahorra tiempo y garantiza una convivencia impecable.'
  },
  'collares-adiestramiento-perros': {
    introAppend: ' Tras una sesión intensa de ejercicio o paseo en exteriores, el reposo muscular se optimiza con [camas para perros ortopédicas](/posts/camas-perros-ortopedicas) con memoria viscoelástica.',
    endAppend: ' Para quienes buscan crear un ambiente de serenidad y relajación total en el salón de casa, integrar [acuarios de cristal completos](/posts/acuarios-completos-cristal) es una magnífica elección decorativa y natural.'
  },
  'arrancadores-bateria-coche': {
    introAppend: ' Junto con el mantenimiento de la batería, modernizar el salpicadero con [radios de coche con pantalla táctil](/posts/radios-coche-pantalla-tactil) aporta navegación GPS fluida y conectividad CarPlay.',
    endAppend: ' Si además de conducir automóvil te desplazas habitualmente en dos ruedas, proteger tu seguridad en ruta exige [cascos de moto modulares](/posts/cascos-moto-modulares) con doble homologación P/J.'
  },
  'cascos-moto-modulares': {
    introAppend: ' Llevar en la maleta de viaje o en el coche [arrancadores de batería para coche](/posts/arrancadores-bateria-coche) ultracompactos evita quedarse tirado ante cualquier imprevisto eléctrico.',
    endAppend: ' Y cuando te traslades en cuatro ruedas para trayectos largos de fin de semana, disfrutar de tus aplicaciones favoritas es muy fácil con [radios de coche con pantalla táctil](/posts/radios-coche-pantalla-tactil).'
  },
  'radios-coche-pantalla-tactil': {
    introAppend: ' Junto con la electrónica multimedia, llevar siempre en la guantera [arrancadores de batería para coche](/posts/arrancadores-bateria-coche) garantiza tranquilidad absoluta ante descargas repentinas.',
    endAppend: ' Para aquellos usuarios que alternan coche y desplazamientos rápidos sobre dos ruedas, elegir [cascos de moto modulares](/posts/cascos-moto-modulares) homologados asegura máxima protección y confort acústico.'
  },
  'barras-sonido-dolby-atmos': {
    introAppend: ' Para redondear la experiencia cinematográfica en la terraza o en un salón amplio, puedes acompañarla de [proyectores de exteriores para cine](/posts/proyectores-exteriores-cine) de alto brillo.',
    endAppend: ' Si disfrutas capturando metraje en alta definición para luego proyectarlo con audio envolvente en casa, los [drones 4K profesionales](/posts/drones-4k-profesionales) ofrecen tomas aéreas espectaculares.'
  },
  'camaras-accion-360': {
    introAppend: ' Para complementar las perspectivas envolventes desde tierra, las tomas cenitales de los [drones 4K profesionales](/posts/drones-4k-profesionales) añaden una escala visual insuperable.',
    endAppend: ' Al volver de una expedición y reunirte con amigos, proyectar tus aventuras en pantalla gigante resulta emocionante con [proyectores de exteriores para cine](/posts/proyectores-exteriores-cine).'
  },
  'drones-4k-profesionales': {
    introAppend: ' Combinar vuelos de alta resolución con grabaciones deportivas en primera persona mediante [cámaras de acción 360](/posts/camaras-accion-360) es la fórmula definitiva de los creadores de contenido.',
    endAppend: ' Para disfrutar de la producción sonora y edición musical de tus vídeos con pegada cinematográfica, las [barras de sonido Dolby Atmos](/posts/barras-sonido-dolby-atmos) marcan un antes y un después.'
  },
  'proyectores-exteriores-cine': {
    introAppend: ' Para que la inmersión acústica esté a la altura de una pantalla de más de 100 pulgadas, conectar [barras de sonido Dolby Atmos](/posts/barras-sonido-dolby-atmos) convierte cualquier patio en una verdadera sala de cine.',
    endAppend: ' Si quieres compartir grabaciones de tus viajes y rutas deportivas capturadas con [cámaras de acción 360](/posts/camaras-accion-360), proyectarlas al aire libre crea una atmósfera inolvidable.'
  },
  'bicicletas-estaticas-magneticas': {
    introAppend: ' Para quienes alternan el pedaleo con sesiones de carrera continua en días lluviosos, las [cintas de correr plegables](/posts/cintas-correr-plegables) son la mejor opción de cardio indoor.',
    endAppend: ' Y para ganar masa muscular y fuerza explosiva tras el trabajo aeróbico, unas series guiadas con [pesas rusas ajustables](/posts/pesas-rusas-ajustables) completan la sesión.'
  },
  'cintas-correr-plegables': {
    introAppend: ' Si buscas reducir el impacto articular en tus rodillas alternando días de carrera con pedaleo suave, las [bicicletas estáticas magnéticas](/posts/bicicletas-estaticas-magneticas) son ideales.',
    endAppend: ' Para monitorizar tus zonas de frecuencia cardíaca y ritmos por kilómetro en tiempo real, puedes sincronizar tus sesiones con [relojes deportivos para triatlón](/posts/relojes-deportivos-triatlon).'
  },
  'patinetes-electricos-deportivos': {
    introAppend: ' Para registrar tus rutas con GPS, controlar el consumo de batería y medir tu esfuerzo en trayectos urbanos, apoyarte en [relojes deportivos para triatlón](/posts/relojes-deportivos-triatlon) resulta muy práctico.',
    endAppend: ' Por otro lado, para tonificar el tren inferior y mantener la estabilidad corporal al pilotar sobre asfalto bacheado, entrenar con [pesas rusas ajustables](/posts/pesas-rusas-ajustables) aporta grandes beneficios.'
  },
  'pesas-rusas-ajustables': {
    introAppend: ' Combinar el desarrollo de potencia funcional con bloques de resistencia aeróbica en [bicicletas estáticas magnéticas](/posts/bicicletas-estaticas-magneticas) acelera la quema de calorías.',
    endAppend: ' Completar tu rutina doméstica con series de carrera en [cintas de correr plegables](/posts/cintas-correr-plegables) consolida un gimnasio personal sin saturar el espacio de casa.'
  },
  'relojes-deportivos-triatlon': {
    introAppend: ' Controlar cadencia, vatios y pulso cardíaco durante los entrenamientos en casa se potencia al utilizar [bicicletas estáticas magnéticas](/posts/bicicletas-estaticas-magneticas) con conexión Bluetooth.',
    endAppend: ' Y si necesitas desplazarte rápidamente a tus pistas de entrenamiento o al trabajo sin esfuerzo, los [patinetes eléctricos deportivos](/posts/patinetes-electricos-deportivos) entregan gran autonomía y velocidad controlada.'
  },
  'hidrolimpiadoras-alta-presion': {
    introAppend: ' Mientras dejas pavimentos y fachadas impolutos con agua a presión, mantener el césped siempre recortado sin intervención manual se logra con [robots cortacéspedes automáticos](/posts/robots-cortacesped-automaticos).',
    endAppend: ' Tener el patio y la terraza relucientes es la excusa perfecta para reunir a la familia alrededor de sabrosas recetas preparadas en [barbacoas de gas portátiles](/posts/barbacoas-gas-portatiles).'
  },
  'robots-cortacesped-automaticos': {
    introAppend: ' Con el césped segado a diario a la altura perfecta, la limpieza de aceras, baldosas y paredes perimetrales se agiliza con [hidrolimpiadoras de alta presión](/posts/hidrolimpiadoras-alta-presion).',
    endAppend: ' Para anticiparte a borrascas o cambios térmicos repentinos y optimizar los ciclos de corte del césped, consultar [estaciones meteorológicas profesionales](/posts/estaciones-meteorologicas-profesionales) ofrece datos fiables.'
  },
  'freidoras-aire-inteligentes': {
    introAppend: ' Para compaginar las frituras sin aceite con guisos tradicionales o salteados al punto en sartenes, las [placas de inducción portátiles](/posts/placas-induccion-portatiles) son el tándem perfecto en la encimera.',
    endAppend: ' Si habitualmente cocinas para grupos grandes y necesitas preparar plato principal y guarnición a diferentes temperaturas, valora las [freidoras de aire de doble cesta](/posts/freidoras-aire-doble-cesta).'
  },
  'placas-induccion-portatiles': {
    introAppend: ' Si buscas una cocción rápida y sin humos para espacios pequeños o campings, combinar inducción con [freidoras de aire inteligentes](/posts/freidoras-aire-inteligentes) resuelve cualquier menú con mínimo gasto eléctrico.',
    endAppend: ' Para garantizar la máxima transmisión calórica y evitar pérdidas de energía en tu placa, es fundamental equiparse con [baterías de cocina para inducción](/posts/baterias-cocina-induccion) multicapa.'
  },
  'impresoras-3d-resina': {
    introAppend: ' Para quienes dedican jornadas enteras al modelado tridimensional y renderizado por ordenador, trabajar sobre [teclados mecánicos inalámbricos](/posts/teclados-mecanicos-inalambricos) de alta velocidad de respuesta mejora la precisión.',
    endAppend: ' Asimismo, pasar horas calibrando parámetros de resina y curado exige cuidar la postura corporal mediante [sillas gaming de tela](/posts/sillas-gaming-tela) frescas y ergonómicas.'
  },
  'sillas-gaming-tela': {
    introAppend: ' Para los entusiastas de la tecnología y el diseño digital que crean sus propios accesorios o figuras, las [impresoras 3D de resina](/posts/impresoras-3d-resina) ofrecen un nivel de detalle milimétrico.',
    endAppend: ' Si deseas liberar espacio en el escritorio y adaptar la inclinación de tus pantallas a la postura del respaldo, instalar [brazos articulados para doble monitor](/posts/brazos-articulados-doble-monitor) alivia la carga en el trapecio.'
  },
  'cerraduras-inteligentes-biometricas': {
    introAppend: ' La seguridad integral de la vivienda se consolida al prevenir riesgos domésticos con [detectores de humo WiFi](/posts/detectores-humo-wifi) con aviso automático a smartphones.',
    endAppend: ' Para verificar visualmente quién llama a tu puerta antes de accionar el cerrojo remoto, instalar [cámaras de vigilancia con batería](/posts/camaras-vigilancia-bateria) completa el circuito de protección.'
  },
  'detectores-humo-wifi': {
    introAppend: ' Controlar los accesos principales a la casa con máxima comodidad y trazabilidad de entradas se resuelve con [cerraduras inteligentes biométricas](/posts/cerraduras-inteligentes-biometricas) con huella dactilar.',
    endAppend: ' Para supervisar accesos y estancias tanto dentro como fuera de la vivienda sin instalaciones complejas, las [cámaras de vigilancia a batería](/posts/camaras-vigilancia-bateria) son una solución inmediata.'
  },
  'estaciones-energia-portatiles': {
    introAppend: ' Disponer de electricidad independiente en una finca o furgoneta permite utilizar herramientas exigentes como [sierras circulares a batería](/posts/sierras-circulares-bateria) sin depender de tomas de corriente convencionales.',
    endAppend: ' Del mismo modo, para tareas de restauración de mobiliario rústico o carpintería exterior, conectar [lijadoras orbitales para madera](/posts/lijadoras-orbitales-madera) proporciona total libertad de movimiento.'
  },
  'lijadoras-orbitales-madera': {
    introAppend: ' Antes de acometer el lijado de acabado sobre tableros o vigas, el corte limpio y recto de la madera se efectúa con [sierras circulares a batería](/posts/sierras-circulares-bateria) con disco especializado.',
    endAppend: ' Para trabajos de unión y taladrado que exijan ángulos estrictos de 90 grados sin margen de error, nada sustituye a los [taladros de columna profesionales](/posts/taladros-columna-profesionales).'
  },
  'sierras-circulares-bateria': {
    introAppend: ' Tras realizar los cortes a medida, dejar las superficies libres de asperezas y listas para el lasur requiere pasar [lijadoras orbitales para madera](/posts/lijadoras-orbitales-madera) con aspiración eficiente.',
    endAppend: ' Para llevar a cabo trabajos de montaje en parcelas sin electricidad, cargar las baterías mediante [estaciones de energía portátiles](/posts/estaciones-energia-portatiles) asegura jornadas completas de rendimiento.'
  },
  'taladros-columna-profesionales': {
    introAppend: ' En cualquier taller de carpintería o cerrajería, la exactitud en el perforado se combina con el despiece rápido de perfiles mediante [sierras circulares a batería](/posts/sierras-circulares-bateria).',
    endAppend: ' Para dejar las piezas mecanizadas con aristas pulidas y superficies agradables al tacto, el desbaste suave con [lijadoras orbitales para madera](/posts/lijadoras-orbitales-madera) es indispensable.'
  },
  'prismaticos-vision-nocturna': {
    introAppend: ' Si además de observar la fauna y el entorno terrestre en plena oscuridad te apasiona admirar la Luna y los planetas, iniciarse con [telescopios astronómicos para principiantes](/posts/telescopios-astronomicos-principiantes) es una experiencia mágica.',
    endAppend: ' Y para disfrutar del avistamiento de aves o paisajes montañosos a plena luz del día con gran detalle óptico, los [telescopios terrestres de observación](/posts/telescopios-terrestres-observacion) aportan máxima nitidez.'
  },
  'telescopios-astronomicos-principiantes': {
    introAppend: ' Para quienes también disfrutan de la observación diurna de la naturaleza y el digiscoping a larga distancia, los [telescopios terrestres de observación](/posts/telescopios-terrestres-observacion) son el compañero de ruta ideal.',
    endAppend: ' Por otra parte, para explorar rutas y descubrir animales en la espesura durante la noche sin alertarlos, los [prismáticos de visión nocturna](/posts/prismaticos-vision-nocturna) proporcionan una visión infrarroja nítida.'
  },
  'telescopios-terrestres-observacion': {
    introAppend: ' Para dar el salto de la observación de fauna diurna a la contemplación de cráteres lunares y cúmulos estelares, los [telescopios astronómicos para principiantes](/posts/telescopios-astronomicos-principiantes) abren un universo asombroso.',
    endAppend: ' Y si realizas recechos o esperas nocturnas en plena naturaleza, contar con [prismáticos de visión nocturna](/posts/prismaticos-vision-nocturna) te permitirá seguir los movimientos de la fauna en la penumbra.'
  },
  'mochilas-porteo-ergonomicas': {
    introAppend: ' Cuando el bebé descansa en su cuna tras una reconfortante caminata de porteo, velar por su bienestar desde cualquier rincón de la casa se simplifica con [monitores de bebés con cámara](/posts/monitores-bebes-camara).',
    endAppend: ' Al realizar desplazamientos en coche para visitar a familiares o salir de viaje, la seguridad vial de los pequeños exige contar con [sillas de coche con ISOFIX](/posts/sillas-coche-isofix) homologadas i-Size.'
  },
  'monitores-bebes-camara': {
    introAppend: ' Durante las horas de actividad en el hogar, calmar el llanto y mantener al bebé en contacto directo mientras realizas tareas domésticas es muy fácil con [mochilas de porteo ergonómicas](/posts/mochilas-porteo-ergonomicas).',
    endAppend: ' Y en cada viaje por carretera, la protección de los recién nacidos y niños pequeños depende de elegir [sillas de coche con ISOFIX](/posts/sillas-coche-isofix) con absorción de impactos laterales.'
  },
  'sillas-coche-isofix': {
    introAppend: ' Al llegar al destino y aparcar, continuar el trayecto a pie por senderos o adoquines con tu pequeño resulta comodísimo gracias a las [mochilas de porteo ergonómicas](/posts/mochilas-porteo-ergonomicas).',
    endAppend: ' Para descansar tranquilos durante las escapadas vacacionales sabiendo que el bebé duerme seguro, los [monitores de bebés con cámara](/posts/monitores-bebes-camara) ofrecen audio bidireccional y visión infrarroja.'
  },
  'sacos-dormir-invierno': {
    introAppend: ' El confort térmico que aporta un buen saco debe complementarse con un espacio protegido frente al viento y la lluvia como el de las [tiendas de campaña familiares](/posts/tiendas-campana-familiares) de fácil montaje.',
    endAppend: ' Para transportar todo tu equipaje de abrigo y accesorios técnicos de acampada en transportes públicos o vuelos, las [maletas de viaje de cabina](/posts/maletas-viaje-cabina) con carcasas resistentes cuidan de tus pertenencias.'
  },
  'tiendas-campana-familiares': {
    introAppend: ' Para pernoctar con calidez y confort en climas fríos bajo la cubierta de la tienda, disponer de [sacos de dormir de invierno](/posts/sacos-dormir-invierno) con aislamiento técnico es imprescindible.',
    endAppend: ' Planificar las maletas de toda la familia para una escapada campestre resulta mucho más eficiente al utilizar [maletas de viaje de cabina](/posts/maletas-viaje-cabina) ligeras y organizadas.'
  },
  'maletas-viaje-cabina': {
    introAppend: ' Si tu viaje incluye acampadas o rutas por parajes naturales, contar con [sacos de dormir de invierno](/posts/sacos-dormir-invierno) compactos asegura noches cálidas bajo las estrellas.',
    endAppend: ' Para quienes disfrutan de vacaciones familiares al aire libre con total confort y espacio, equiparse con [tiendas de campaña familiares](/posts/tiendas-campana-familiares) crea el mejor campamento base.'
  },
  'soportes-monitor-dobles': {
    introAppend: ' Mantener los monitores alineados a la altura correcta de los ojos para prevenir dolores de cuello debe acompañarse de [sillas ergonómicas de 24h](/posts/sillas-ergonomicas-24h) con soporte lumbar adaptable.',
    endAppend: ' Si prefieres configuraciones con brazos independientes para escritorios amplios, explora también los [brazos articulados para doble monitor](/posts/brazos-articulados-doble-monitor) con gestión integrada de cables.'
  },
  'purificadores-agua-osmosis': {
    introAppend: ' Al igual que purificamos el agua de consumo para eliminar impurezas y metales pesados, mantener el aire del hogar libre de polen y polvo se logra con [purificadores de aire para alergias](/posts/purificadores-aire-alergias).',
    endAppend: ' Para regular la condensación ambiental y evitar la aparición de humedades en paredes y armarios, la instalación de [deshumidificadores WiFi](/posts/deshumidificadores-wifi) resulta una solución muy eficaz.'
  },
  'mesas-mezclas-dj': {
    introAppend: ' Para dinamizar tus sesiones musicales o retransmitir directos con locución cristalina sin cables que limiten el movimiento, incorporar [micrófonos inalámbricos de solapa](/posts/microfonos-inalambricos-solapa) eleva la producción.',
    endAppend: ' Para escuchar tus mezclas previas con aislamiento acústico impecable sin interferencias del volumen exterior de la sala, los [auriculares con cancelación de ruido](/posts/auriculares-cancelacion-ruido) son una herramienta indispensable.'
  },
  'microfonos-inalambricos-solapa': {
    introAppend: ' Si además de grabar contenidos en exteriores mezclas audio en vivo para eventos o podcasts grupales, sincronizar tu señal con [mesas de mezclas para DJ](/posts/mesas-mezclas-dj) ofrece control total.',
    endAppend: ' Para grabaciones acústicas fijas en estudio o entrevistas de mesa donde se busca calidez sonora broadcast, los [micrófonos para podcast](/posts/microfonos-podcast) dedicados siguen siendo el estándar.'
  }
};

let modifiedCount = 0;

for (const [slug, injections] of Object.entries(linkInjections)) {
  const filePath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    continue;
  }

  let content = fs.readFileSync(filePath, 'utf-8');

  // Verify it doesn't already have these links
  if (content.includes(injections.introAppend.trim()) || content.includes(injections.endAppend.trim())) {
    console.log(`Skipping ${slug}, already injected.`);
    continue;
  }

  // 1. Inyectar introAppend al final del segundo párrafo de la introducción (antes de ## Tabla comparativa)
  // Encontramos el bloque antes de "## Tabla comparativa"
  const tableIndex = content.indexOf('## Tabla comparativa');
  if (tableIndex === -1) {
    console.error(`Could not find '## Tabla comparativa' in ${slug}`);
    continue;
  }

  const beforeTable = content.substring(0, tableIndex);
  const afterTable = content.substring(tableIndex);

  // En beforeTable, buscar el último párrafo de texto antes de la tabla
  // Los párrafos están separados por \n\n
  const introParts = beforeTable.trimEnd().split(/\n\s*\n/);
  // El último párrafo de introParts es el párrafo de especificaciones/análisis
  const lastIntroIndex = introParts.length - 1;
  introParts[lastIntroIndex] = introParts[lastIntroIndex].trimEnd() + injections.introAppend;

  const newBeforeTable = introParts.join('\n\n') + '\n\n';

  // 2. Inyectar endAppend en el último párrafo del artículo (sección Guía rápida)
  // El texto después de la tabla termina con el último párrafo de recomendación
  const finalContent = afterTable;
  const sections = finalContent.split('## Guía rápida de compra y recomendación por perfil');
  if (sections.length < 2) {
    console.error(`Could not find '## Guía rápida de compra' in ${slug}`);
    continue;
  }

  const preGuide = sections[0] + '## Guía rápida de compra y recomendación por perfil';
  let guideContent = sections[1];

  // Añadir endAppend al final del último párrafo
  guideContent = guideContent.trimEnd() + injections.endAppend + '\n';

  const updatedContent = newBeforeTable + preGuide + guideContent;

  fs.writeFileSync(filePath, updatedContent, 'utf-8');
  console.log(`✓ Successfully injected links into ${slug}.md`);
  modifiedCount++;
}

console.log(`\nTotal posts modified: ${modifiedCount}`);
