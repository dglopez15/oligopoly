(function(){
  window.BOARD_THEMES = window.BOARD_THEMES || {buttonSound: "src/boards/portal/assets/music/button.mp3"};
  window.BOARD_THEMES.portal = {
    name: "Portal / Aperture",
    title: 'Oligopoly',
    subtitle: "Aperture Science · cámaras de prueba · IA · subastas · casas · hoteles",
    logo: 'OLIGOPOLY<small>Portal</small>',
    icons: {},
    specialTileBg: "url('../../boards/portal/assets/images/texture.png')",
    specialIconFilter: 'invert(1)',
    // DOCUMENTACION EDITABLE: cambia estos nombres, uno por linea, en orden del tablero.
    documentation: {
      tileNamesText: `
01. Cápsula de hipersueño
02. Cámara de relajación
03. Archivo de Aperture
04. Cámara de pruebas 00
05. Daños por material peligroso
06. Ascensor de pruebas
07. Cámara 01 · Portales
08. Protocolo GLaDOS
09. Cámara 02 · Cubo y botón
10. Cámara 03 · Plataformas
11. Observación / visitas
12. Cámara 13 · Cubos
13. Rejilla de emancipación
14. Cámara 15 · Vuelo
15. Cámara 17 · Cubo de compañía
16. Placas de salto aéreo
17. Planta productora de neurotoxinas
18. Archivo de Aperture
19. Incinerador
20. Ruta de escape
21. Cámara de descanso
22. Laboratorio de gel propulsor
23. Supervisión de GLaDOS
24. Laboratorio de gel repulsor
25. Laboratorio de gel conversor
26. Túnel de excursión
27. Oficinas de Cave Jhonson
28. Fábrica de torretas
29. Pistola de portales
30. Esfera de enriquecimiento
31. Ir a observación
32. Labortarios Wheatley
33. Transferencia de núcleo
34. Archivo de Aperture
35. Cámara de Wheatley
36. Puente de luz sólida
37. Protocolo GLaDOS
38. Cámara de GLaDOS
39. Coste de reconstrucción
40. La Luna
      `.trim()
    },
    image: "src/boards/portal/assets/images/board.jpg",
    music: "src/boards/portal/assets/music/background.mp3",
    bodyClass: "theme-portal",
    playerColors: ['#0b3d91','#d97706','#7ddcff','#ffd166'],
    activeTokenGlow: '#ff9a32',
    cardBg: '#fafafa',
    cardBorder: '#1d2933',
    pageBg: '#101720',
    pageBgGlow: '#25323d',
    cardAccent: '#ff8c1a',
    winColor: '#7ddcff',
    loseColor: '#ff8c1a',
    diceBg: '#fafafa',
    dicePip: '#111827',
    diceRadius: '12px',
    diceReadyRadius: '18px',
    preview: 'Portal: Aperture Science, cámaras de prueba, GLaDOS, Old Aperture, geles, torretas, Wheatley y la Luna.',
    tileNames: ["Inicio · Aperture", "Relaxation Vault", "Archivo de Aperture", "Cámara de prueba 00", "Daños por material peligroso", "Ascensor de pruebas", "Cámara de prueba 01", "Protocolo GLaDOS", "Cámara de prueba 03", "Cámara de prueba 04", "Observación / visitas", "Cámara 13 · Cubos", "Rejilla de emancipación", "Cámara 15 · Fling", "Cámara 17 · Cubo compañero", "Placa de salto aéreo", "Cámara de prueba 19", "Archivo de Aperture", "Ruta de escape", "Incinerador", "Cámara de descanso", "Vieja Aperture 1950", "Protocolo GLaDOS", "Laboratorio gel repulsor", "Laboratorio gel propulsor", "Túnel de excursión", "Gel conversor lunar", "Fábrica de torretas", "Dispositivo de portales", "Generador de neurotoxina", "Ir a observación", "Wheatley Labs", "Transferencia de núcleos", "Archivo de Aperture", "Cámara central GLaDOS", "Puente de luz sólida", "Protocolo GLaDOS", "Cámara final Wheatley", "Coste de reconstrucción", "La Luna"],
    cardText: {"Avanza a Zocodover": ["Vuelta al vestíbulo de Aperture", "Regresas al punto de inicio de las pruebas y cobras 200€."], 
      "Ve a la cárcel": ["GLaDOS te manda a observación", "Vas a Observación sin pasar por Salida."], 
      "Avanza a Plaza del Ayuntamiento": ["Portal a La Luna", "Avanza a La Luna. Si pasas por Salida, cobra 200€."], 
      "Avanza a Puerta Nueva de Bisagra": ["Cubo compañero detectado", "Avanza a Cámara 17 · Cubo compañero. Si pasas por Salida, cobra 200€."], 
      "Avanza al transporte más cercano": ["Ruta por ascensor/túnel", "Avanza al siguiente sistema de transporte. Si tiene dueño, paga el doble."],
       "Avanza al servicio más cercano": ["Activa tecnología de Aperture", "Avanza al siguiente servicio. Si tiene dueño, paga 10× la tirada."],
        "Retrocede tres casillas": ["Portal mal colocado", "Retrocede tres casillas."], 
        "Reparación de fachadas": ["Paneles móviles averiados", "Paga 25€ por casa y 100€ por hotel."], 
        "Multa de tráfico": ["Protocolo de seguridad incumplido", "Pagas 50€."], 
        "Dividendos inesperados": ["Bonus de sujeto de pruebas", "Cobras 50€ por resultados aceptables."], 
        "Venta inesperada": ["Subasta de equipamiento de Aperture", "Cobras 100€."], 
        "Avanza tres casillas": ["Gel propulsor", "Avanza tres casillas."], 
        "Cobro de alquileres atrasados": ["Compensación de Aperture", "Cada jugador te paga 50€."], 
        "Pago de gestoría": ["Tasa de calibración", "Pagas 15€."], 
        "Inspección urbana": ["Inspección de paneles", "Paga 40€ por cada construcción."], 
        "Atajo por el casco": ["Conducto de mantenimiento", "Avanza a Transferencia de núcleos."], 
        "Error bancario a tu favor": ["Error contable de Aperture", "Cobras 200€."], 
        "Factura médica": ["Factura por exposición a neurotoxina", "Pagas 100€."], 
        "Devolución de impuestos": ["Reembolso por daños biológicos", "Cobras 50€."], 
        "Seguro vencido": ["Póliza experimental liquidada", "Cobras 100€."], 
        "Gastos escolares": ["Curso de seguridad obligatorio", "Pagas 50€."], 
        "Cumpleaños": ["Fiesta del pastel", "Cada jugador te da 10€."], 
        "Segundo premio local": ["Segundo premio de eficiencia", "Cobras 25€."], 
        "Honorarios profesionales": ["Consultoría para Cave Johnson", "Cobras 25€."], 
        "Obras de comunidad": ["Reformas en cámaras de prueba", "Paga 40€ por casa y 115€ por hotel."], 
        "Herencia familiar": ["Bono póstumo de Cave Johnson", "Cobras 100€."], 
        "Donación municipal": ["Subvención de Aperture", "Cobras 20€."], 
        "Paga a todos": ["Daños a equipo ajeno", "Da 25€ a cada jugador."], 
        "Recuperas una fianza": ["Depósito del dispositivo recuperado", "Cobras 75€."], 
        "Multa administrativa": ["Multa por romper una torreta", "Pagas 25€."]}
  };
})();