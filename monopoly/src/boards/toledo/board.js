(function(){
  window.BOARD_THEMES = window.BOARD_THEMES || {};
  window.BOARD_THEMES.toledo = {
    name: "Toledo",
    title: 'Oligopoly',
    subtitle: "Calles de Toledo · tablero inmobiliario · IA · subastas · casas · hoteles",
    logo: 'OLIGOPOLY<small>Toledo</small>',
    icons: {},
    specialTileBg: "url('../../boards/toledo/assets/images/texture.png')",
    specialIconFilter: 'invert(93%) sepia(12%) saturate(469%) hue-rotate(356deg) brightness(99%) contrast(90%)',
    // DOCUMENTACION EDITABLE: cambia estos nombres, uno por linea, en orden del tablero.
    documentation: {
      tileNamesText: `
01. Salida · Zocodover
02. Calle Azacanes
03. Caja de Comunidad
04. Callejón de Menores
05. IBI municipal
06. Estación de Autobuses
07. Avenida Río Guadiana
08. Suerte
09. Avenida Barber
10. Avenida Santa Bárbara
11. Cárcel / visitas
12. Paseo de la Rosa
13. Remonte mecánico
14. Avenida de la Cava
15. Puerta Nueva de Bisagra
16. Estación de tren
17. Avenida Reconquista
18. Caja de Comunidad
19. Avenida General Villalba
20. Avenida de Europa
21. Parking gratuito
22. Avenida de Irlanda
23. Suerte
24. Avenida de Francia
25. Avenida de Portugal
26. Remonte de Safont
27. Calle Santo Tomé
28. Calle Real del Arrabal
29. Tajo Hidráulica
30. Calle de la Carrera
31. Ve directo a la cárcel
32. Calle Hombre de Palo
33. Calle Comercio / Ancha
34. Caja de Comunidad
35. Plaza de las Cuatro Calles
36. Parada de taxis Zocodover
37. Suerte
38. Calle Cardenal Cisneros
39. Tasa de terrazas
40. Plaza del Ayuntamiento
      `.trim()
    },
    image: "src/boards/toledo/assets/images/board.png",
    music: "src/boards/toledo/assets/music/background.mp3",
    bodyClass: "theme-toledo",
    playerColors: ['#8b1e24','#c49a3a','#2f6f4e','#4f6f8f'],
    activeTokenGlow: '#ffd86f',
    cardBg: '#efe4c9',
    cardBorder: '#2b1b13',
    pageBg: '#1c1410',
    pageBgGlow: '#3a2818',
    cardAccent: '#7a4a2b',
    winColor: '#efe4c9',
    loseColor: '#8b1e24',
    diceBg: '#e3d49d',
    dicePip: '#111111',
    diceRadius: '4px',
    diceReadyRadius: '6px',
    preview: 'Toledo: calles reales, papel envejecido, música de mapa toledano y estética tradicional.',
    cardText: {"Error bancario a tu favor": ["Error bancario a tu favor", "Cobras 200€ por una liquidación inesperada."], "Herencia familiar": ["Herencia de un cigarral", "Cobras 100€."], "Donación municipal": ["Ayuda municipal", "Cobras 20€."], "Factura médica": ["Factura de clínica privada", "Pagas 100€."]}
  };
})();