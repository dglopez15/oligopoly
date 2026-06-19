(function(){
  window.BOARD_THEMES = window.BOARD_THEMES || {};
  window.BOARD_THEMES.fallout = {
    name: "Fallout 4",
    title: "Oligopoly",
    subtitle: "Commonwealth - refugios - asentamientos - tecnología - subastas - casas - hoteles",
    logo: "OLIGOPOLY<small>Fallout 4</small>",
    icons: {},
    specialTileBg: "url('../../boards/fallout/assets/images/texture.png')",
    specialIconFilter: "invert(76%) sepia(97%) saturate(758%) hue-rotate(42deg) brightness(108%) contrast(103%)",
    documentation: {
      tileNamesText: `
01. Salida - Refugio 111
02. Sanctuary Hills
03. Radio de los Minutemen
04. Gasolinera Red Rocket
05. Impuesto de la Commonwealth
06. Vertibird de la Hermandad
07. Granja Abernathy
08. V.A.T.S
09. Autocine Starlightf
10. Cooperativa Sunshine Tidings
11. Prisión / visitas
12. Comisaría de Cambridge
13. Generador de fusión
14. ArcJet Systems
15. Planta de montaje Corvega
16. Caravanas de Bunker Hill
17. Manicomio estatal Pearsons
18. Radio de los Minutemen
19. Agencia de detectives Valentine
20. Publick Occurrences
21. Taller libre
22. Goodneighbor
23. V.A.T.S.
24. El Third Rail
25. El Memory Den
26. El Prydwen
27. Bunker Hill
28. El Castillo
29. Purificador de agua
30. Cuartel general del Ferrocarril
31. Ve directo a prisión
32. Refugio 81
33. Casa Cabot
34. Radio de los Minutemen
35. Diamond City
36. Liberty Prime
37. V.A.T.S.
38. El Instituto
39. Peaje de saqueadores
40. Edificio Mass Fusion
      `.trim()
    },
    image: "src/boards/fallout/assets/images/board.jpg",
    music: "src/boards/fallout/assets/music/background.mp3",
    buttonSound: "src/boards/fallout/assets/music/button.wav",
    bodyClass: "theme-fallout",
    playerColors: ["#71e31f", "#ea1e1e", "#58d7ff", "#f3edab"],
    activeTokenGlow: "#b7ff62",
    cardBg: "#0b1b0d",
    cardBorder: "#7cff4f",
    pageBg: "#061108",
    pageBgGlow: "#12391b",
    cardAccent: "#7cff4f",
    winColor: "#b7ff62",
    loseColor: "#f06a4d",
    diceBg: "#102816",
    dicePip: "#9cff57",
    diceRadius: "6px",
    diceReadyRadius: "10px",
    preview: "Fallout 4: Commonwealth, Refugio 111, Sanctuary, Diamond City, Goodneighbor, la Hermandad, el Ferrocarril y el Instituto.",
    cardText: {
      "Avanza a Zocodover": ["Regresa al Refugio 111", "Vuelves al punto de salida y cobras 200€."],
      "Ve a la carcel": ["Patrulla de la Hermandad", "Vas a prisión sin pasar por Salida."],
      "Ve a la cárcel": ["Patrulla de la Hermandad", "Vas a prisión sin pasar por Salida."],
      "Avanza a Plaza del Ayuntamiento": ["Entrada al Edificio Mass Fusion", "Avanza al Edificio Mass Fusion. Si pasas por Salida, cobra 200€."],
      "Avanza a Puerta Nueva de Bisagra": ["Ruta hacia la Planta de montaje Corvega", "Avanza a la Planta de montaje Corvega. Si pasas por Salida, cobra 200€."],
      "Avanza al transporte mas cercano": ["Baliza del Vertibird", "Avanza al siguiente transporte. Si tiene dueño, paga el doble."],
      "Avanza al transporte más cercano": ["Baliza del Vertibird", "Avanza al siguiente transporte. Si tiene dueño, paga el doble."],
      "Avanza al servicio mas cercano": ["Tecnología recuperada", "Avanza al siguiente servicio. Si tiene dueño, paga 10x la tirada."],
      "Avanza al servicio más cercano": ["Tecnología recuperada", "Avanza al siguiente servicio. Si tiene dueño, paga 10x la tirada."],
      "Retrocede tres casillas": ["Radiación inesperada", "Retrocede tres casillas."],
      "Reparacion de fachadas": ["Reparaciones del asentamiento", "Paga 25€ por casa y 100€ por hotel."],
      "Reparación de fachadas": ["Reparaciones del asentamiento", "Paga 25€ por casa y 100€ por hotel."],
      "Multa de trafico": ["Multa de Seguridad de Diamond City", "Pagas 50€."],
      "Multa de tráfico": ["Multa de Seguridad de Diamond City", "Pagas 50€."],
      "Dividendos inesperados": ["Bolsa de chapas", "Cobras 50€."],
      "Venta inesperada": ["Venta de chatarra", "Cobras 100€."],
      "Avanza tres casillas": ["Sprint con servoarmadura", "Avanza tres casillas."],
      "Cobro de alquileres atrasados": ["Cuotas del asentamiento", "Cada jugador te paga 50€."],
      "Pago de gestoría": ["Soborno", "Pagas 15€."],
      "Inspección urbana": ["Revisión de defensas", "Paga 40€ por cada construcción."],
      "Atajo por el casco": ["Ruta secreta del Ferrocarril", "Avanza al Refugio 81."],
      "Error bancario a tu favor": ["Terminal bancaria desbloqueada", "Cobras 200€."],
      "Factura medica": ["Pago del Radaway", "Pagas 100€."],
      "Factura médica": ["Pago del Radaway", "Pagas 100€."],
      "Devolucion de impuestos": ["Misión de los Minutemen completada", "Cobras 50€."],
      "Seguro vencido": ["Póliza de Vault-Tec liquidada", "Cobras 100€."],
      "Gastos escolares": ["Manual S.P.E.C.I.A.L.", "Pagas 50€."],
      "Cumpleaños": ["Fiesta en Sanctuary", "Cada jugador te da 10€."],
      "Segundo premio local": ["Premio de Goodneighbor", "Cobras 25€."],
      "Honorarios profesionales": ["Trabajo para Nick Valentine", "Cobras 25€."],
      "Obras de comunidad": ["Obras del asentamiento", "Paga 40€ por casa y 115€ por hotel."],
      "Herencia familiar": ["Caja fuerte desbloqueada", "Cobras 100€."],
      "Donación municipal": ["Coshecha de mutifruta", "Cobras 20€."],
      "Paga a todos": ["Deuda con caravaneros", "Da 25€ a cada jugador."],
      "Recuperas una fianza": ["Encuentras un núcleo de fusión", "Cobras 75€."],
      "Multa administrativa": ["Multa por munición ilegal", "Pagas 25€."]
    }
  };
})();