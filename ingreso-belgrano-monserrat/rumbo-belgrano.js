(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.IngresoBelgrano=api;
})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  const groups=[
  {
    "id": "geo",
    "title": "Geometría y propiedades",
    "icon": "△",
    "desc": "8 desafíos · lados, ángulos y relaciones",
    "math": true
  },
  {
    "id": "frac",
    "title": "Naturales y fracciones",
    "icon": "⅓",
    "desc": "8 desafíos · colecciones, cantidades y repartos",
    "math": true
  },
  {
    "id": "dec",
    "title": "Naturales y decimales",
    "icon": "0,5",
    "desc": "8 desafíos · compras, medidas y cantidades",
    "math": true
  },
  {
    "id": "sex",
    "title": "Sistema sexagesimal",
    "icon": "◷",
    "desc": "7 desafíos · horas y grados angulares",
    "math": true
  },
  {
    "id": "mix",
    "title": "Pensá el problema",
    "icon": "✦",
    "desc": "10 desafíos · problemas de distintos contenidos",
    "math": true
  },
  {
    "id": "lang",
    "title": "Lengua",
    "icon": "Aa",
    "desc": "4 actividades breves · lectura, ortografía y escritura"
  },
  {
    "id": "ret",
    "title": "Volvé a intentarlo",
    "icon": "↻",
    "desc": "Nuevos problemas después de tres días"
  }
];
  const tasks=[
  {
    "id": "RB26-GEO-01",
    "group": "geo",
    "mode": "guiada",
    "prompt": "¿Cuánto suman los tres ángulos interiores de cualquier triángulo? Escribí el total en grados.",
    "expected": 180,
    "solution": "Los tres ángulos interiores siempre suman 180°.",
    "hint": "Imaginá que juntás las tres esquinas formando un ángulo llano.",
    "format": "number",
    "diagram": {
      "type": "generic",
      "labels": [
        "?",
        "?",
        "?"
      ]
    }
  },
  {
    "id": "RB26-GEO-02",
    "group": "geo",
    "mode": "guiada",
    "prompt": "Los tres lados de un triángulo equilátero miden 6 cm cada uno. ¿Cuánto mide cada ángulo interior, en grados?",
    "expected": 60,
    "solution": "En un equilátero los ángulos son iguales. 180° ÷ 3 = 60°. Los 6 cm miden lados, no ángulos.",
    "hint": "Los tres ángulos son iguales y suman 180°.",
    "format": "number",
    "diagram": {
      "type": "equal",
      "labels": [
        "?",
        "?",
        "?"
      ]
    }
  },
  {
    "id": "RB26-GEO-03",
    "group": "geo",
    "mode": "guiada",
    "prompt": "Un triángulo isósceles tiene dos lados iguales. El ángulo entre esos lados mide 50°. ¿Cuánto mide cada ángulo de la base?",
    "expected": 65,
    "solution": "180° − 50° = 130°. Los dos ángulos de la base son iguales: 130° ÷ 2 = 65°.",
    "hint": "Primero restá el ángulo conocido; después repartí lo que queda.",
    "format": "number",
    "diagram": {
      "type": "isosceles",
      "labels": [
        "50°",
        "?",
        "?"
      ]
    }
  },
  {
    "id": "RB26-GEO-04",
    "group": "geo",
    "mode": "parcial",
    "prompt": "En un triángulo, dos ángulos miden 52° y 73°. ¿Cuánto mide el tercero?",
    "expected": 55,
    "solution": "180° − 52° − 73° = 55°.",
    "hint": "Sumá los conocidos y restá de 180°.",
    "format": "number",
    "diagram": {
      "type": "generic",
      "labels": [
        "52°",
        "73°",
        "?"
      ]
    }
  },
  {
    "id": "RB26-GEO-05",
    "group": "geo",
    "mode": "parcial",
    "prompt": "Uno de los ángulos de un triángulo equilátero y su ángulo exterior adyacente forman un ángulo llano. ¿Cuánto mide ese ángulo exterior?",
    "expected": 120,
    "solution": "Cada interior mide 60°. El interior y el exterior adyacente suman 180°: 180° − 60° = 120°.",
    "hint": "Pensá cuánto vale cada interior y cuánto suma un ángulo llano.",
    "format": "number",
    "diagram": {
      "type": "exterior",
      "labels": [
        "",
        "",
        "? exterior"
      ]
    }
  },
  {
    "id": "RB26-GEO-06",
    "group": "geo",
    "mode": "autonoma",
    "prompt": "Cada lado de un triángulo equilátero mide 8 cm. Calculá su perímetro y la medida de uno de sus ángulos interiores.",
    "expected": [
      24,
      60
    ],
    "solution": "Perímetro: 3 × 8 = 24 cm. Ángulo interior: 180° ÷ 3 = 60°.",
    "hint": "",
    "format": "pair",
    "labels": [
      "Perímetro (cm)",
      "Ángulo interior (°)"
    ],
    "diagram": {
      "type": "equal",
      "labels": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "RB26-GEO-07",
    "group": "geo",
    "mode": "autonoma",
    "prompt": "Un triángulo rectángulo tiene un ángulo agudo de 36°. ¿Cuánto mide el otro ángulo agudo?",
    "expected": 54,
    "solution": "180° − 90° − 36° = 54°.",
    "hint": "",
    "format": "number",
    "diagram": {
      "type": "right",
      "labels": [
        "36°",
        "90°",
        "?"
      ]
    }
  },
  {
    "id": "RB26-GEO-08",
    "group": "geo",
    "mode": "autonoma",
    "prompt": "El perímetro de un triángulo equilátero es 27 cm. ¿Cuánto mide cada lado y cuánto mide el ángulo exterior adyacente a uno de sus ángulos interiores?",
    "expected": [
      9,
      120
    ],
    "solution": "Lado: 27 ÷ 3 = 9 cm. Exterior adyacente: 180° − 60° = 120°.",
    "hint": "",
    "format": "pair",
    "labels": [
      "Lado (cm)",
      "Ángulo exterior (°)"
    ],
    "diagram": {
      "type": "exterior",
      "labels": [
        "",
        "",
        "? exterior"
      ]
    }
  },
  {
    "id": "RB26-FRAC-01",
    "group": "frac",
    "mode": "guiada",
    "prompt": "Tengo 60 figuritas y regalo 2/5 del total. ¿Cuántas figuritas regalo?",
    "expected": 24,
    "solution": "60 ÷ 5 = 12. 12 × 2 = 24 figuritas.",
    "hint": "Dividí el total en 5 partes iguales y tomá 2.",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-02",
    "group": "frac",
    "mode": "guiada",
    "prompt": "Una nena tiene 72 stickers. Regala 1/3 de su colección y después compra 15 stickers nuevos. ¿Cuántos tiene ahora?",
    "expected": 63,
    "solution": "72 ÷ 3 = 24. 72 − 24 = 48. 48 + 15 = 63 stickers.",
    "hint": "Primero calculá cuántos regala; después actualizá el total.",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-03",
    "group": "frac",
    "mode": "guiada",
    "prompt": "De 48 figuritas regalo 1/4. Después regalo la mitad de las que me quedan. ¿Cuántas conservo?",
    "expected": 18,
    "solution": "48 ÷ 4 = 12. Quedan 36. La mitad de 36 es 18; conservo 18.",
    "hint": "La segunda fracción se aplica a lo que queda, no al total inicial.",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-04",
    "group": "frac",
    "mode": "parcial",
    "prompt": "Si 3/4 de una colección son 36 stickers, ¿cuántos stickers tiene la colección completa?",
    "expected": 48,
    "solution": "36 ÷ 3 = 12 por cada cuarto. 12 × 4 = 48.",
    "hint": "Buscá cuánto representa un cuarto.",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-05",
    "group": "frac",
    "mode": "parcial",
    "prompt": "Un álbum tiene 84 figuritas. Se intercambian y salen 2/7 del total; después entran 9 nuevas. ¿Cuántas quedan en el álbum?",
    "expected": 69,
    "solution": "84 ÷ 7 × 2 = 24. 84 − 24 + 9 = 69.",
    "hint": "Calculá primero la cantidad que sale.",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-06",
    "group": "frac",
    "mode": "autonoma",
    "prompt": "Una caja tiene 96 tarjetas. Se entregan 3/8 del total a un curso y 1/4 del total inicial a otro. ¿Cuántas quedan?",
    "expected": 36,
    "solution": "96 × 3/8 = 36. 96 × 1/4 = 24. 96 − 36 − 24 = 36.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-07",
    "group": "frac",
    "mode": "autonoma",
    "prompt": "Hay 50 caramelos. Se reparten 2/5 en una mesa y luego la mitad de los que quedan en otra. ¿Cuántos quedan sin repartir?",
    "expected": 15,
    "solution": "50 × 2/5 = 20. Quedan 30. Se reparte 30 ÷ 2 = 15. Quedan 15.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-FRAC-08",
    "group": "frac",
    "mode": "autonoma",
    "prompt": "Una colección de estampas tiene 42 estampas azules, que representan 3/5 del total. Luego se agregan 8 estampas rojas. ¿Cuántas estampas hay ahora?",
    "expected": 78,
    "solution": "42 ÷ 3 × 5 = 70. 70 + 8 = 78.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-DEC-01",
    "group": "dec",
    "mode": "guiada",
    "prompt": "Una familia compra 3 paquetes de arroz de 1,25 kg cada uno. Ya tenía 2 kg y utiliza 0,75 kg. ¿Cuántos kilogramos le quedan?",
    "expected": 5,
    "solution": "3 × 1,25 = 3,75. 3,75 + 2 − 0,75 = 5 kg.",
    "hint": "Calculá primero cuánto arroz compra.",
    "format": "number"
  },
  {
    "id": "RB26-DEC-02",
    "group": "dec",
    "mode": "guiada",
    "prompt": "Una cinta mide 5 m. Se cortan dos trozos de 1,35 m cada uno. ¿Cuántos metros quedan?",
    "expected": 2.3,
    "solution": "2 × 1,35 = 2,70. 5 − 2,70 = 2,30 m.",
    "hint": "Calculá lo que se corta en total antes de restar.",
    "format": "number"
  },
  {
    "id": "RB26-DEC-03",
    "group": "dec",
    "mode": "guiada",
    "prompt": "Una jarra contiene 2 litros. Se sirven 4 vasos de 0,25 L cada uno y se agregan 0,5 L. ¿Cuántos litros quedan?",
    "expected": 1.5,
    "solution": "4 × 0,25 = 1. 2 − 1 + 0,5 = 1,5 L.",
    "hint": "Todos los datos están en litros; calculá lo servido.",
    "format": "number"
  },
  {
    "id": "RB26-DEC-04",
    "group": "dec",
    "mode": "parcial",
    "prompt": "Tres cuadernos cuestan $125,50 cada uno y una lapicera cuesta $80. Si pago $500, ¿cuánto dinero me devuelven?",
    "expected": 43.5,
    "solution": "3 × 125,50 + 80 = 456,50. 500 − 456,50 = 43,50.",
    "hint": "Primero averiguá el costo total.",
    "format": "number"
  },
  {
    "id": "RB26-DEC-05",
    "group": "dec",
    "mode": "parcial",
    "prompt": "Se reparten 7,5 litros de jugo por igual en 5 botellas. A cada botella se le agregan 0,2 litros. ¿Cuántos litros tiene ahora cada botella?",
    "expected": 1.7,
    "solution": "7,5 ÷ 5 = 1,5. 1,5 + 0,2 = 1,7 L.",
    "hint": "La suma se hace después de repartir.",
    "format": "number"
  },
  {
    "id": "RB26-DEC-06",
    "group": "dec",
    "mode": "autonoma",
    "prompt": "Una caminata tiene 6 km. Por la mañana se recorren 2,75 km y por la tarde 1,8 km. ¿Cuántos kilómetros faltan?",
    "expected": 1.45,
    "solution": "2,75 + 1,8 = 4,55. 6 − 4,55 = 1,45 km.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-DEC-07",
    "group": "dec",
    "mode": "autonoma",
    "prompt": "Se compran 4 bolsas de harina de 0,75 kg y se mezclan con 1,5 kg que ya había. Se usan 2 kg. ¿Cuántos kilogramos quedan?",
    "expected": 2.5,
    "solution": "4 × 0,75 = 3. 3 + 1,5 − 2 = 2,5 kg.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-DEC-08",
    "group": "dec",
    "mode": "autonoma",
    "prompt": "Un producto cuesta $480 y tiene un descuento de $36,50. Se compran dos unidades con ese descuento en cada una. ¿Cuánto se paga?",
    "expected": 887,
    "solution": "480 − 36,50 = 443,50. 443,50 × 2 = 887.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-SEX-01",
    "group": "sex",
    "mode": "guiada",
    "prompt": "Una actividad dura 1 hora, 25 minutos y 30 segundos. ¿Cuántos segundos dura en total?",
    "expected": 5130,
    "solution": "1 h = 3600 s. 25 min = 1500 s. 3600 + 1500 + 30 = 5130 s.",
    "hint": "Una hora son 3600 segundos y un minuto son 60 segundos.",
    "format": "number"
  },
  {
    "id": "RB26-SEX-02",
    "group": "sex",
    "mode": "guiada",
    "prompt": "¿A cuántos minutos angulares equivalen 3° 20′?",
    "expected": 200,
    "solution": "1° = 60′. 3 × 60 + 20 = 200′.",
    "hint": "Los minutos angulares dividen un grado, no miden temperatura.",
    "format": "number"
  },
  {
    "id": "RB26-SEX-03",
    "group": "sex",
    "mode": "parcial",
    "prompt": "Sumá 24° 45′ + 18° 35′. Expresá el resultado en grados y minutos.",
    "expected": [
      43,
      20
    ],
    "solution": "45′ + 35′ = 80′ = 1° 20′. 24° + 18° + 1° = 43° 20′.",
    "hint": "Cada 60 minutos angulares se convierten en 1°.",
    "format": "pair",
    "labels": [
      "Grados (°)",
      "Minutos angulares (′)"
    ]
  },
  {
    "id": "RB26-SEX-04",
    "group": "sex",
    "mode": "parcial",
    "prompt": "Calculá 65° 10′ − 27° 35′. Expresá el resultado en grados y minutos.",
    "expected": [
      37,
      35
    ],
    "solution": "65° 10′ = 64° 70′. 64° − 27° = 37°; 70′ − 35′ = 35′.",
    "hint": "Pedí prestado 1° y cambialo por 60′.",
    "format": "pair",
    "labels": [
      "Grados (°)",
      "Minutos angulares (′)"
    ]
  },
  {
    "id": "RB26-SEX-05",
    "group": "sex",
    "mode": "autonoma",
    "prompt": "Una actividad comienza a las 9:45 y dura 1 hora y 35 minutos. ¿A qué hora termina?",
    "expected": [
      11,
      20
    ],
    "solution": "9:45 + 1 h = 10:45. +35 min = 11:20.",
    "hint": "",
    "format": "pair",
    "labels": [
      "Hora (formato 24 h)",
      "Minutos"
    ]
  },
  {
    "id": "RB26-SEX-06",
    "group": "sex",
    "mode": "autonoma",
    "prompt": "Sumá 32° 50′ + 26° 25′. Expresá el resultado en grados y minutos.",
    "expected": [
      59,
      15
    ],
    "solution": "50′ + 25′ = 75′ = 1° 15′. 32° + 26° + 1° = 59° 15′.",
    "hint": "",
    "format": "pair",
    "labels": [
      "Grados (°)",
      "Minutos angulares (′)"
    ]
  },
  {
    "id": "RB26-SEX-07",
    "group": "sex",
    "mode": "autonoma",
    "prompt": "Calculá 72° 15′ − 38° 25′. Expresá el resultado en grados y minutos.",
    "expected": [
      33,
      50
    ],
    "solution": "72° 15′ = 71° 75′. 71 − 38 = 33; 75 − 25 = 50. Resultado: 33° 50′.",
    "hint": "",
    "format": "pair",
    "labels": [
      "Grados (°)",
      "Minutos angulares (′)"
    ]
  },
  {
    "id": "RB26-MIX-01",
    "group": "mix",
    "mode": "guiada",
    "prompt": "Un club tiene 90 pelotas. Presta 2/5 a una escuela y compra 12 pelotas más. ¿Cuántas pelotas tiene en el club al final?",
    "expected": 66,
    "solution": "90 ÷ 5 × 2 = 36. 90 − 36 + 12 = 66.",
    "hint": "Separá los cambios en el orden en que suceden.",
    "format": "number"
  },
  {
    "id": "RB26-MIX-02",
    "group": "mix",
    "mode": "parcial",
    "prompt": "Un jardín triangular equilátero tiene 21 m de perímetro. Se quiere dejar una entrada de 1 m en uno de sus lados. ¿Cuántos metros de cerca se necesitan para rodear el jardín, dejando esa entrada?",
    "expected": 20,
    "solution": "El perímetro ya es 21 m. Dejamos 1 m sin cerca: 21 − 1 = 20 m.",
    "hint": "Distinguí qué dato necesitás y cuál no hace falta calcular.",
    "format": "number"
  },
  {
    "id": "RB26-MIX-03",
    "group": "mix",
    "mode": "parcial",
    "prompt": "Una familia tenía $900. Compró dos libros de $225,50 cada uno y gastó $80 en transporte. ¿Cuánto dinero le queda?",
    "expected": 369,
    "solution": "2 × 225,50 = 451. 900 − 451 − 80 = 369.",
    "hint": "Ordená los gastos antes de restarlos del dinero inicial.",
    "format": "number"
  },
  {
    "id": "RB26-MIX-04",
    "group": "mix",
    "mode": "parcial",
    "prompt": "En una caja, 1/3 de las 45 tarjetas son amarillas. Se agregan 6 tarjetas amarillas. ¿Cuántas tarjetas amarillas hay ahora?",
    "expected": 21,
    "solution": "45 ÷ 3 = 15. 15 + 6 = 21.",
    "hint": "La pregunta pide las amarillas, no todas las tarjetas.",
    "format": "number"
  },
  {
    "id": "RB26-MIX-05",
    "group": "mix",
    "mode": "parcial",
    "prompt": "Un colectivo sale a las 8:40 y tarda 95 minutos. ¿A qué hora llega?",
    "expected": [
      10,
      15
    ],
    "solution": "95 min = 1 h 35 min. 8:40 + 1:35 = 10:15.",
    "hint": "Convertí los minutos en horas y minutos.",
    "format": "pair",
    "labels": [
      "Hora (24 h)",
      "Minutos"
    ]
  },
  {
    "id": "RB26-MIX-06",
    "group": "mix",
    "mode": "autonoma",
    "prompt": "Un rectángulo mide 8,5 m de largo y 4 m de ancho. Se colocará una cerca alrededor, dejando 2 m de entrada. ¿Cuántos metros de cerca hacen falta?",
    "expected": 23,
    "solution": "2 × (8,5 + 4) = 25. 25 − 2 = 23 m.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-MIX-07",
    "group": "mix",
    "mode": "autonoma",
    "prompt": "En una biblioteca hay 120 libros de aventuras. Se prestan 3/10 y se devuelven 14. ¿Cuántos libros de aventuras quedan disponibles?",
    "expected": 98,
    "solution": "120 × 3/10 = 36. 120 − 36 + 14 = 98.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-MIX-08",
    "group": "mix",
    "mode": "autonoma",
    "prompt": "Una mochila pesa 2,4 kg. Se agregan 3 libros de 0,35 kg cada uno y se retira un cuaderno de 0,2 kg. ¿Cuántos kilogramos pesa ahora?",
    "expected": 3.25,
    "solution": "3 × 0,35 = 1,05. 2,4 + 1,05 − 0,2 = 3,25 kg.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-MIX-09",
    "group": "mix",
    "mode": "autonoma",
    "prompt": "En un triángulo isósceles, los dos ángulos de la base miden 72° cada uno. ¿Cuánto mide el ángulo entre los lados iguales?",
    "expected": 36,
    "solution": "180° − 72° − 72° = 36°.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-MIX-10",
    "group": "mix",
    "mode": "autonoma",
    "prompt": "Para una feria se prepararon 80 porciones. Se vendió 3/4 del total por la mañana y luego se prepararon 12 más. ¿Cuántas porciones quedan para vender?",
    "expected": 32,
    "solution": "80 × 3/4 = 60. 80 − 60 + 12 = 32.",
    "hint": "",
    "format": "number"
  },
  {
    "id": "RB26-LANG-01",
    "group": "lang",
    "mode": "autonoma",
    "prompt": "¿Qué había ocurrido con las macetas?",
    "expected": "El viento las había tirado.",
    "solution": "El primer enunciado lo dice de manera explícita.",
    "hint": "",
    "format": "choice",
    "source": "Al salir de la escuela, Martina vio que el viento había tirado varias macetas de la plaza. Estaba apurada porque su hermano la esperaba, pero se detuvo a juntar la tierra y acomodar las plantas. Un vecino la vio y se acercó con una pala. Entre los dos terminaron antes de que empezara a llover. Martina llegó un poco tarde a casa, aunque estaba contenta por haber ayudado.",
    "options": [
      "Las habían regado.",
      "El viento las había tirado.",
      "Las habían comprado."
    ]
  },
  {
    "id": "RB26-LANG-02",
    "group": "lang",
    "mode": "autonoma",
    "prompt": "¿Por qué podemos inferir que Martina estaba contenta al final?",
    "expected": "Porque ayudó a cuidar la plaza.",
    "solution": "Sus acciones y la última oración permiten inferir que está satisfecha por haber ayudado.",
    "hint": "",
    "format": "choice",
    "source": "Al salir de la escuela, Martina vio que el viento había tirado varias macetas de la plaza. Estaba apurada porque su hermano la esperaba, pero se detuvo a juntar la tierra y acomodar las plantas. Un vecino la vio y se acercó con una pala. Entre los dos terminaron antes de que empezara a llover. Martina llegó un poco tarde a casa, aunque estaba contenta por haber ayudado.",
    "options": [
      "Porque no tenía que volver a casa.",
      "Porque la lluvia había terminado.",
      "Porque ayudó a cuidar la plaza."
    ]
  },
  {
    "id": "RB26-LANG-03",
    "group": "lang",
    "mode": "parcial",
    "prompt": "Elegí la oración que está correctamente escrita.",
    "expected": "Después, Martina recogió las macetas.",
    "solution": "Después lleva tilde por ser aguda terminada en s; recogió lleva g y tilde por ser aguda terminada en vocal.",
    "hint": "Revisá las tildes y la grafía del verbo.",
    "format": "choice",
    "options": [
      "Despues, Martina recojió las macetas.",
      "Después, Martina recogió las macetas.",
      "Después, Martina recojio las macetas."
    ]
  },
  {
    "id": "RB26-LANG-04",
    "group": "lang",
    "mode": "autonoma",
    "prompt": "Escribí una continuación breve del relato (5–8 renglones). Incluí un diálogo con dos puntos y comillas dobles, y revisá los signos y las tildes.",
    "expected": null,
    "solution": "Para revisar: que la continuación tenga relación con el relato, que el diálogo sea claro, y que los signos, tildes y tiempos verbales sean coherentes.",
    "hint": "",
    "format": "open",
    "source": "Al salir de la escuela, Martina vio que el viento había tirado varias macetas de la plaza. Estaba apurada porque su hermano la esperaba, pero se detuvo a juntar la tierra y acomodar las plantas. Un vecino la vio y se acercó con una pala. Entre los dos terminaron antes de que empezara a llover. Martina llegó un poco tarde a casa, aunque estaba contenta por haber ayudado."
  },
  {
    "id": "RB26-RET-01",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Un triángulo equilátero tiene lados de 9 cm. ¿Cuánto mide su perímetro y uno de sus ángulos interiores?",
    "expected": [
      27,
      60
    ],
    "solution": "3 × 9 = 27 cm; 180° ÷ 3 = 60°.",
    "hint": "",
    "format": "pair",
    "anchor": "RB26-GEO-06",
    "labels": [
      "Perímetro (cm)",
      "Ángulo interior (°)"
    ]
  },
  {
    "id": "RB26-RET-02",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Un triángulo isósceles tiene un ángulo entre los lados iguales de 36°. ¿Cuánto mide cada ángulo de la base?",
    "expected": 72,
    "solution": "180° − 36° = 144°. 144° ÷ 2 = 72°.",
    "hint": "",
    "format": "number",
    "anchor": "RB26-GEO-03"
  },
  {
    "id": "RB26-RET-03",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Una colección tiene 66 stickers. Se regala 1/3 y luego se reciben 11. ¿Cuántos quedan?",
    "expected": 55,
    "solution": "66 ÷ 3 = 22. 66 − 22 + 11 = 55.",
    "hint": "",
    "format": "number",
    "anchor": "RB26-FRAC-02"
  },
  {
    "id": "RB26-RET-04",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Si 2/3 de las tarjetas de una caja son 30, ¿cuántas tarjetas hay en total?",
    "expected": 45,
    "solution": "30 ÷ 2 × 3 = 45.",
    "hint": "",
    "format": "number",
    "anchor": "RB26-FRAC-04"
  },
  {
    "id": "RB26-RET-05",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Una jarra tiene 3 L. Se llenan 5 vasos de 0,35 L y se agregan 0,5 L. ¿Cuánto queda en litros?",
    "expected": 1.75,
    "solution": "5 × 0,35 = 1,75. 3 − 1,75 + 0,5 = 1,75 L.",
    "hint": "",
    "format": "number",
    "anchor": "RB26-DEC-03"
  },
  {
    "id": "RB26-RET-06",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Sumá 18° 48′ + 35° 22′. Escribí grados y minutos.",
    "expected": [
      54,
      10
    ],
    "solution": "48′ + 22′ = 70′ = 1° 10′. 18 + 35 + 1 = 54°.",
    "hint": "",
    "format": "pair",
    "anchor": "RB26-SEX-03",
    "labels": [
      "Grados (°)",
      "Minutos angulares (′)"
    ]
  },
  {
    "id": "RB26-RET-07",
    "group": "ret",
    "mode": "autonoma",
    "prompt": "Un patio rectangular mide 6,5 m por 4 m. Se cerca el contorno dejando una entrada de 1,5 m. ¿Cuántos metros de cerca se necesitan?",
    "expected": 19.5,
    "solution": "2 × (6,5 + 4) − 1,5 = 21 − 1,5 = 19,5 m.",
    "hint": "",
    "format": "number",
    "anchor": "RB26-MIX-06"
  }
];
  const day=86400000,byId=new Map(tasks.map(t=>[t.id,t]));
  const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modes={guiada:'Paso a paso',parcial:'Una orientación',autonoma:'Por tu cuenta'};
  const stageLabels=['¿Qué datos te da el problema?','¿Qué necesitás averiguar?','¿Qué operaciones harías y en qué orden?'];
  const readPath=p=>p?.belgranoPath||{answers:{},reviews:{}};
  const records=p=>readPath(p).answers||{};
  const retDue=(t,p,now=Date.now())=>Boolean(t.anchor&&records(p)[t.anchor]&&now-Number(records(p)[t.anchor].at)>=3*day);
  function nextTask(group,p,now=Date.now()){
    return tasks.find(t=>t.group===group&&!records(p)[t.id]&&(group!=='ret'||retDue(t,p,now)))||null;
  }
  function recommend(pid,p,now=Date.now()){
    if(nextTask('ret',p,now))return 'ret';
    const priority=pid==='p2'?['geo','sex','frac','dec','mix','lang']:['frac','geo','dec','sex','mix','lang'];
    // First finish the targeted blocks; retain free choice. Mixed work remains available at any time.
    return priority.find(g=>nextTask(g,p,now))||null;
  }
  function number(v){
    const raw=String(v??'').trim();
    if(!/^-?\d+(?:[.,]\d+)?$/.test(raw))return null;
    const n=Number(raw.replace(',','.'));return Number.isFinite(n)?n:null;
  }
  function evaluate(t,answer){
    if(t.format==='open')return {valid:String(answer??'').trim().length>0,correct:null};
    if(t.format==='choice')return {valid:t.options.includes(answer),correct:answer===t.expected};
    if(t.format==='pair'){
      const ns=Array.isArray(answer)?answer.map(number):[];
      const valid=ns.length===2&&ns.every(n=>n!==null);
      return {valid,correct:valid&&ns.every((n,i)=>Math.abs(n-t.expected[i])<1e-8)};
    }
    const n=number(answer);return {valid:n!==null,correct:n!==null&&Math.abs(n-t.expected)<1e-8};
  }
  function makeRecord(t,draft,now=Date.now()){
    const answer=t.format==='pair'?[draft.answer||'',draft.answer2||'']:String(draft.answer??'').trim();
    const result=evaluate(t,answer);
    if(!result.valid)return null;
    const text=k=>String(draft[k]??'').trim().slice(0,1200);
    if(t.mode==='guiada'&&t.group!=='lang'&&(!text('data')||!text('goal')||!text('plan')))return null;
    return {id:t.id,group:t.group,at:now,mode:t.mode,hintUsed:Boolean(draft.hintUsed),answer,
      correct:result.correct,autonomous:t.mode==='autonoma'&&!draft.hintUsed,reasoning:{data:text('data'),goal:text('goal'),plan:text('plan')},
      durationMs:Math.max(0,now-Number(draft.startedAt||now)),reviewPending:true};
  }
  function mergePaths(local,remote){
    const answers={},reviews={};
    for(const p of [local,remote]){
      for(const [id,value] of Object.entries(p?.answers||{})){
        if(!value||typeof value!=='object')continue;
        if(!answers[id]||Number(value.at||0)<Number(answers[id].at||0))answers[id]=value;
      }
      for(const [id,value] of Object.entries(p?.reviews||{})){
        if(!value||typeof value!=='object')continue;
        if(!reviews[id]||Number(value.at||0)>Number(reviews[id].at||0))reviews[id]=value;
      }
    }
    return {answers,reviews};
  }
  let workspace=null;
  function reset(root){workspace=null;if(root){root.innerHTML='';root.onclick=null;root.oninput=null;root.onchange=null;}}
  function button(action,label,value='',primary=false,disabled=false){
    return '<button type="button" class="'+(primary?'primary-button':'secondary-button')+'" data-rb-action="'+escape(action)+'" data-rb-value="'+escape(value)+'"'+(disabled?' disabled':'')+'>'+escape(label)+'</button>';
  }
  function diagram(t){
    const d=t.diagram;if(!d)return '';
    const points=d.type==='right'?'34,16 34,126 220,126':d.type==='isosceles'?'126,15 34,126 218,126':d.type==='generic'?'105,15 25,126 218,126':'125,16 61,126 189,126';
    const marks=(d.type==='equal'||d.type==='exterior')?'<path d="M87 67 l9 5 M153 72 l9 -5 M125 120 v12" stroke-width="2" fill="none"/>':d.type==='isosceles'?'<path d="M75 66 l9 5 M169 71 l9 -5" stroke-width="2" fill="none"/>':d.type==='right'?'<path d="M34 114 h12 v12" fill="none"/>':'';
    const line=d.type==='exterior'?'<path d="M189 126 H245" stroke-dasharray="5 3"/><path d="M174 101 Q194 83 217 126" fill="none"/>':'';
    const pos=d.type==='right'?[[47,45],[60,119],[185,119]]:[[125,43],[72,116],[181,116]];
    return '<figure class="rb-diagram"><svg viewBox="0 0 256 152" role="img" aria-label="Esquema de los lados y ángulos indicados en la consigna"><g stroke="currentColor" fill="none" stroke-width="2.5"><polygon points="'+points+'" fill="currentColor" fill-opacity=".07"/>'+marks+line+'</g><g font-size="12" text-anchor="middle" fill="currentColor">'+d.labels.map((label,i)=>'<text x="'+(d.type==='exterior'&&i===2?220:pos[i][0])+'" y="'+(d.type==='exterior'&&i===2?91:pos[i][1])+'">'+escape(label)+'</text>').join('')+'</g></svg><figcaption>Esquema orientativo, no a escala.</figcaption></figure>';
  }
  // Student-facing feedback contains no adult diagnostic labels or other profile data.
  function solutionVisual(t){
    const frac={
      'RB26-FRAC-01':[60,5,2,0,'regaladas'],
      'RB26-FRAC-02':[72,3,1,15,'regalados'],
      'RB26-MIX-01':[90,5,2,12,'prestadas'],
      'RB26-MIX-04':[45,3,1,6,'amarillas']
    }[t.id];
    if(frac){
      const [total,parts,selected,added,label]=frac,unit=total/parts,keep=total-selected*unit,isYellow=t.id==='RB26-MIX-04',isSimple=t.id==='RB26-FRAC-01';
      const result=isSimple?selected*unit:isYellow?selected*unit+added:keep+added;
      const colors=isYellow||isSimple?['#287a58','#d4dbe4']:['#b85c50','#287a58'];
      const width=260/parts;
      const blocks=Array.from({length:parts},(_,i)=>'<rect x="'+(10+i*width)+'" y="27" width="'+(width-3)+'" height="38" rx="4" fill="'+colors[i<selected?0:1]+'"/><text x="'+(10+i*width+(width-3)/2)+'" y="51" text-anchor="middle" font-size="13" font-weight="bold" fill="'+((i<selected||!isYellow&&!isSimple)?'#fff':'#263244')+'">'+unit+'</text>').join('');
      return '<figure class="rb-explain-visual"><svg viewBox="0 0 280 112" role="img" aria-label="'+escape(total+' en '+parts+' partes de '+unit+'. '+selected*unit+' '+label+'. Resultado '+result)+'"><text x="140" y="17" text-anchor="middle" fill="currentColor" font-size="13">Total inicial: '+total+'</text>'+blocks+'<text x="140" y="83" text-anchor="middle" font-size="12" fill="currentColor">'+(isSimple?selected*unit+' regaladas':isYellow?selected*unit+' amarillas + '+added:keep+' conservadas + '+added+' nuevas')+'</text><text x="140" y="103" text-anchor="middle" font-weight="bold" font-size="14" fill="currentColor">Resultado: '+result+'</text></svg><figcaption>Cada bloque representa una parte igual del total. '+escape(selected*unit+' '+label+'.')+'</figcaption></figure>';
    }
    const labels={'RB26-GEO-01':['?','?','?'],'RB26-GEO-02':['60°','60°','60°'],'RB26-GEO-03':['50°','65°','65°']}[t.id];
    if(labels)return diagram({...t,diagram:{...t.diagram,labels}})+'<p class="rb-check">Comprobación: '+(t.id==='RB26-GEO-03'?'50° + 65° + 65° = 180°':t.id==='RB26-GEO-02'?'60° + 60° + 60° = 180°':'Los tres ángulos juntos forman un ángulo llano de 180°.')+'</p>';
    const flow={'RB26-MIX-02':['21 m de perímetro','− 1 m de entrada','20 m de cerca'],'RB26-MIX-03':['$900 iniciales','− $451 de libros = $449','− $80 de transporte = $369'],'RB26-MIX-05':['8:40','+ 60 min → 9:40','+ 20 min → 10:00','+ 15 min → 10:15']}[t.id];
    return flow?'<div class="rb-explain-flow" aria-label="Procedimiento visual">'+flow.map(x=>'<span>'+escape(x)+'</span>').join('<span aria-hidden="true" class="rb-arrow">↓</span>')+'</div>':'';
  }
  function studentFeedback(t,r,review){
    const f=review?.feedback;
    const answer=Array.isArray(r.answer)?r.answer.join(' · '):r.answer;
    return '<div class="rb-solution"><strong>Tu respuesta</strong><p>'+escape(answer)+'</p></div>'+
      (f&&typeof f==='object'?'<section class="rb-personal-feedback"><h4>Lo que hiciste bien</h4><p>'+escape(f.good)+'</p><h4>Para seguir aprendiendo</h4><p>'+escape(f.improve)+'</p><h4>Una forma de resolverlo</h4>'+solutionVisual(t)+(Array.isArray(f.steps)?'<ol>'+f.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol>':'<p>'+escape(t.solution)+'</p>')+'</section>':
      '<div class="rb-solution"><strong>'+(t.format==='open'?'Qué revisar':'Una forma de resolverlo')+'</strong>'+solutionVisual(t)+'<p>'+escape(t.solution)+'</p></div>');
  }
  function render(root,pid,profile,commit,now=Date.now()){
    if(!root)return;
    if(!['p1','p2'].includes(pid)||!profile){reset(root);root.innerHTML='<p class="panel">Elegí un perfil individual para trabajar a tu ritmo.</p>';return;}
    if(!workspace||workspace.pid!==pid)workspace={pid,group:null,taskId:null,step:0,drafts:Object.create(null),feedback:null,showReviews:false};
    const w=workspace;
    const current=()=>byId.get(w.taskId);
    const draft=()=>w.drafts[w.taskId]||(w.drafts[w.taskId]={startedAt:Date.now()});
    function start(group){
      if(!groups.some(g=>g.id===group))return;
      const t=nextTask(group,profile,now);w.group=group;w.taskId=t?.id||null;w.step=0;w.feedback=null;w.showReviews=false;draw();
    }
    function draw(){
      const t=current();
      if(w.showReviews&&!t){
        const rows=Object.values(records(profile)).filter(r=>byId.has(r.id)).sort((a,b)=>b.at-a.at);
        root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'</div><h3>Mis devoluciones</h3><p>Volvé a leer lo que resolviste, sin repetir actividades.</p>'+
          (rows.length?rows.map(r=>{const task=byId.get(r.id),review=readPath(profile).reviews?.[r.id];return '<details class="rb-report-row"><summary>'+escape(task.prompt)+'</summary>'+studentFeedback(task,r,review)+'</details>';}).join(''):'<p>Tus devoluciones aparecerán después de guardar una actividad.</p>')+'</article>';
        return;
      }
      if(!t){
        const rec=recommend(pid,profile,now);
        const recGroup=groups.find(g=>g.id===rec);
        root.innerHTML='<div class="rb-recommend"><p class="eyebrow">Tu recorrido de hoy</p><h3>'+(recGroup?'Una propuesta para hoy: '+escape(recGroup.title):'¡Buen trabajo!')+'</h3><p>'+(recGroup?'Elegí uno o dos momentos cortos de práctica. Podés alternar con Lengua y parar cuando lo necesites.':'Ya recorriste las actividades disponibles. Podés consultar Temas o hacer un simulacro.')+'</p>'+(recGroup?button('start','Empezar práctica sugerida',rec,true):'')+'</div>'+
          '<div class="rb-review-entry">'+button('reviews','Mis devoluciones')+'</div><div class="rb-grid">'+groups.map(g=>{
            const next=nextTask(g.id,profile,now);
            return '<article class="rb-card"><span class="rb-icon" aria-hidden="true">'+escape(g.icon)+'</span><h3>'+escape(g.title)+'</h3><p>'+escape(g.desc)+'</p>'+
              button('start',next?'Practicar':g.id==='ret'?'Disponible más adelante':'Actividad realizada',g.id,false,!next)+'</article>';
          }).join('')+'</div>';
        if(w.group)root.insertAdjacentHTML('afterbegin','<p class="rb-message">Podés elegir otra actividad o descansar. No hace falta repetir lo que ya hiciste.</p>');
        return;
      }
      const rec=records(profile)[t.id]||w.feedback;
      if(rec){
        const msg=rec.correct===null?'Texto guardado para leer en familia.':rec.correct?'¡Bien resuelto!':'Guardaste tu intento. Revisá el procedimiento y comparalo con tu forma de resolver.';
        root.innerHTML='<article class="rb-work"><p class="eyebrow">Devolución</p><h3>'+escape(msg)+'</h3><p>'+escape(t.prompt)+'</p>'+diagram(t)+
          studentFeedback(t,rec,readPath(profile).reviews?.[t.id])+'<p>Tu respuesta quedó guardada. No necesitás volver a hacer este ejercicio.</p><div class="rb-actions">'+button('home','Volver al recorrido')+button('next','Otro problema',t.group,true,!nextTask(t.group,profile,now))+'</div></article>';
        return;
      }
      const d=draft(),guided=t.mode==='guiada'&&t.group!=='lang',pre=guided&&w.step<3;
      const field=(key,label,large=false)=>'<label class="rb-field">'+escape(label)+(large?'<textarea data-rb-field="'+key+'" rows="4" maxlength="1200" placeholder="Escribí con tus palabras">'+escape(d[key]||'')+'</textarea>':'<input data-rb-field="'+key+'" inputmode="decimal" type="text" autocomplete="off" maxlength="40" value="'+escape(d[key]||'')+'">')+'</label>';
      let form='';
      if(pre)form=field(['data','goal','plan'][w.step],stageLabels[w.step],true)+'<small>Podés hacer un esquema en papel y anotar acá lo esencial.</small>';
      else if(t.format==='open')form='<label class="rb-field">Tu texto<textarea rows="7" maxlength="6000" data-rb-field="answer">'+escape(d.answer||'')+'</textarea></label>';
      else if(t.format==='choice')form='<div class="rb-options">'+t.options.map(o=>'<label><input type="radio" name="rb-choice" data-rb-field="answer" value="'+escape(o)+'"'+(d.answer===o?' checked':'')+'> '+escape(o)+'</label>').join('')+'</div>';
      else{
        if(t.mode==='parcial')form+=field('plan','¿Cómo lo resolverías? Anotá una idea o las cuentas (opcional).',true);
        if(t.format==='pair')form+=field('answer',t.labels[0])+field('answer2',t.labels[1]);
        else form+=field('answer','Tu resultado (sin unidad; podés usar coma decimal)');
        if(t.mode==='autonoma')form+=field('plan','Si querés, anotá cómo lo pensaste. También podés resolver en papel.',true);
      }
      // Do not expose a topic or solution to the learner before submission in mixed practice.
      root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'<span>'+escape(modes[t.mode])+'</span></div>'+
        (guided?'<p class="rb-step">Paso '+(w.step+1)+' de 4 · '+(pre?'Pensá el problema':'Calculá y comprobá')+'</p>':'<p class="eyebrow">'+(t.group==='mix'||t.group==='ret'?'Pensá el problema':escape(groups.find(g=>g.id===t.group).title))+'</p>')+
        (t.source?'<blockquote class="rb-reading">'+escape(t.source)+'</blockquote>':'')+'<h3>'+escape(t.prompt)+'</h3>'+diagram(t)+form+
        (d.hintUsed&&t.hint?'<p class="rb-hint">'+escape(t.hint)+'</p>':'')+
        '<p class="rb-error" role="status"></p><div class="rb-actions">'+(guided&&w.step>0?button('prev','Anterior'):'')+
        (t.mode!=='autonoma'&&t.hint&&!d.hintUsed?button('hint','Dame una pista'):'')+
        button(pre?'step':'submit',pre?'Siguiente':t.format==='open'?'Guardar texto':'Comprobar',t.id,true)+'</div><small>Podés parar cuando quieras. El trabajo guardado se conserva.</small></article>';
    }
    function input(e){const el=e.target;if(!el?.dataset?.rbField||!current()||records(profile)[w.taskId])return;draft()[el.dataset.rbField]=el.value;}
    root.oninput=input;root.onchange=input;
    root.onclick=e=>{
      const el=e.target?.closest?.('[data-rb-action]');if(!el||el.disabled)return;
      const action=el.dataset.rbAction,value=el.dataset.rbValue;
      if(action==='start'||action==='next')return start(value);
      if(action==='reviews'){w.taskId=null;w.group=null;w.feedback=null;w.showReviews=true;draw();return;}
      if(action==='home'){w.taskId=null;w.group=null;w.feedback=null;w.showReviews=false;draw();return;}
      const t=current();if(!t||records(profile)[t.id]||w.feedback)return;
      const d=draft();
      if(action==='hint'&&t.mode!=='autonoma'&&t.hint){d.hintUsed=true;draw();return;}
      if(action==='prev'&&w.step>0){w.step--;draw();return;}
      const error=msg=>{const node=root.querySelector('.rb-error');if(node)node.textContent=msg;};
      if(action==='step'&&t.mode==='guiada'&&w.step<3){
        if(!String(d[['data','goal','plan'][w.step]]||'').trim())return error('Anotá una idea para seguir; puede ser breve.');
        w.step++;draw();return;
      }
      if(action==='submit'){
        const rec=makeRecord(t,d);
        if(!rec)return error('Completá la respuesta antes de guardarla.');
        if(commit('answer',t.id,rec)!==true)return error('No se guardó. Revisá el perfil activo y volvé a intentar.');
        // commit persists to the current profile; this view keeps its feedback until the student chooses to continue.
        w.feedback=rec;delete w.drafts[t.id];draw();
      }
    };
    draw();
  }
  const reviewValues=['sin_evidencia','logrado','en_desarrollo','revisar'];
  const reviewLabels={sin_evidencia:'Sin evidencia suficiente',logrado:'Logrado',en_desarrollo:'En desarrollo',revisar:'Para revisar'};
  function report(root,pid,profile,commit){
    if(!root)return;
    root.onclick=null;
    if(!['p1','p2'].includes(pid)||!profile){root.innerHTML='<h3>Rumbo al Belgrano · revisión adulta</h3><p>Elegí un perfil individual.</p>';return;}
    const path=readPath(profile),rows=Object.values(path.answers||{}).filter(r=>byId.has(r.id)).sort((a,b)=>b.at-a.at);
    if(!rows.length){root.innerHTML='<h3>Rumbo al Belgrano · revisión adulta</h3><p>Todavía no hay resoluciones guardadas en esta etapa.</p>';return;}
    const objective=rows.filter(r=>typeof r.correct==='boolean');
    const independent=objective.filter(r=>r.autonomous);
    const select=(key,label,old)=>'<label class="rb-field">'+label+'<select data-rb-review="'+key+'">'+reviewValues.map(v=>'<option value="'+v+'"'+((old?.[key]||'sin_evidencia')===v?' selected':'')+'>'+reviewLabels[v]+'</option>').join('')+'</select></label>';
    root.innerHTML='<h3>Rumbo al Belgrano · revisión adulta</h3><p>'+rows.length+' entregas guardadas · '+objective.filter(r=>r.correct).length+'/'+objective.length+' resultados objetivos correctos · '+independent.filter(r=>r.correct).length+'/'+independent.length+' en modalidad autónoma.</p><p>Las respuestas numéricas se comprueban; comprensión, estrategia y cálculo escrito requieren revisión adulta. No se modifica el dominio histórico.</p>'+
      rows.map(r=>{
        const t=byId.get(r.id),old=path.reviews?.[r.id];
        const display=Array.isArray(r.answer)?r.answer.join(' · '):r.answer;
        return '<details class="rb-report-row" data-rb-review-row="'+escape(r.id)+'"><summary>'+escape(t.id)+' · '+escape(modes[r.mode])+' · '+(r.correct===null?'Texto entregado':r.correct?'Resultado correcto':'Resultado para revisar')+(old?' · Revisión guardada':'')+'</summary>'+
          '<p>'+escape(t.prompt)+'</p><p><strong>Respuesta:</strong> '+escape(display)+'</p>'+
          Object.entries(r.reasoning||{}).filter(([,v])=>v).map(([k,v])=>'<p><strong>'+escape({data:'Datos',goal:'Pregunta',plan:'Procedimiento'}[k]||k)+':</strong> '+escape(v)+'</p>').join('')+
          '<p><strong>Modelo:</strong> '+escape(t.solution)+'</p><p><strong>Acompañamiento:</strong> '+escape(modes[r.mode])+(r.hintUsed?' · pidió pista':'')+'</p>'+
          select('comprehension','Comprensión de la consigna',old)+select('strategy','Elección de operaciones / estrategia',old)+select('calculation','Ejecución / producción',old)+
          '<label class="rb-field">Observación adulta (opcional)<textarea data-rb-review="note" rows="3" maxlength="1000">'+escape(old?.note||'')+'</textarea></label>'+
          '<button type="button" class="secondary-button" data-rb-save-review="'+escape(r.id)+'">Guardar revisión</button><small data-rb-review-status role="status"></small></details>';
      }).join('');
    root.onclick=e=>{
      const button=e.target?.closest?.('[data-rb-save-review]');if(!button)return;
      const id=button.dataset.rbSaveReview,row=button.closest('[data-rb-review-row]');if(!row||!records(profile)[id])return;
      const previous=path.reviews?.[id];const review={at:Date.now(),...(previous?.feedback?{feedback:previous.feedback}:{})};for(const key of ['comprehension','strategy','calculation']){const v=row.querySelector('[data-rb-review="'+key+'"]')?.value;review[key]=reviewValues.includes(v)?v:'sin_evidencia';}
      review.note=String(row.querySelector('[data-rb-review="note"]')?.value||'').slice(0,1000);
      const status=row.querySelector('[data-rb-review-status]');
      if(commit('review',id,review)===true){if(status)status.textContent=' Revisión guardada.';}else if(status)status.textContent=' No se pudo guardar.';
    };
  }
  return {groups,tasks,byId,nextTask,recommend,retDue,evaluate,makeRecord,mergePaths,render,report,reset};
});
