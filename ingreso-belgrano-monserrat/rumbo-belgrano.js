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
  // Consignas originales de entrenamiento: respuestas abiertas, sin calificación automática.
  const writerTasks=[
  {
    "id": "TE26-01",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Reescribí este fragmento en 4 a 6 oraciones. Evitá repetir «la niña» y «después», agregá una comparación y una imagen sensorial. Conservá los hechos.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "source": "La niña llegó a la plaza. Después la niña vio una caja. Después la niña abrió la caja. La niña escuchó un ruido y se asustó.",
    "title": "Mejorá una historia"
  },
  {
    "id": "TE26-02",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Escribí un diálogo breve de dos intervenciones entre dos personajes que encuentran una llave. Usá dos puntos y comillas dobles rectas, signos de interrogación o admiración y verbos de habla. Agregá una oración del narrador.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "title": "Diálogos que cuentan"
  },
  {
    "id": "TE26-03",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Continuá el inicio con un conflicto y una resolución. Escribí un título, 12 a 15 renglones de cuaderno, al menos una comparación y una imagen sensorial. No incluyas diálogo. Mantené la tercera persona y el tiempo pasado.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "source": "Al terminar las clases, Emilia encontró un pequeño sobre debajo de un banco. No tenía nombre, pero adentro había un dibujo del patio y una cruz roja junto al árbol más antiguo. La escuela estaba a punto de cerrar.",
    "title": "Historia 1 · con orientación",
    "guided": true
  },
  {
    "id": "TE26-04",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Reescribí la Historia 1 después de leer la devolución. Conservá lo que funciona, mejorá los aspectos señalados y revisá todos los requisitos de la consigna original.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "title": "Historia 1 · segunda versión",
    "rewriteOf": "TE26-03"
  },
  {
    "id": "TE26-05",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Inventá una historia a partir de esta situación. Incluí título, inicio, nudo y desenlace; 12 a 15 renglones de cuaderno; un diálogo con dos puntos y comillas dobles; una personificación y una comparación. Conservá el narrador y los tiempos verbales.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "source": "Dos amigos llegan a una biblioteca justo cuando todas las luces se apagan. Desde un estante se escucha un sonido inesperado.",
    "title": "Historia 2 · recursos y diálogo"
  },
  {
    "id": "TE26-06",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Reescribí la Historia 2 después de leer la devolución. Mejorá los aspectos señalados sin perder tu propia voz. Conservá los requisitos originales.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "title": "Historia 2 · segunda versión",
    "rewriteOf": "TE26-05"
  },
  {
    "id": "TE26-07",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Escribí una historia completa en 12 a 15 renglones de cuaderno a partir de la situación dada. Incluí título, un conflicto que se resuelva, dos recursos expresivos diferentes y un diálogo breve. Mantené la coherencia. Hacelo sin consultar los consejos durante la escritura.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "source": "En el colectivo de regreso a casa, una chica descubre que alguien dejó una mochila. En un bolsillo sobresale una fotografía de un lugar que ella conoce.",
    "title": "Historia 3 · por tu cuenta",
    "examLike": true
  },
  {
    "id": "TE26-08",
    "group": "writer",
    "mode": "autonoma",
    "prompt": "Reescribí la Historia 3 aplicando la devolución. Revisá el título, el conflicto, el desenlace, los recursos expresivos, la puntuación y la ortografía.",
    "expected": null,
    "format": "open",
    "solution": "Tu texto será leído y revisado. No existe una única respuesta válida.",
    "hint": "",
    "title": "Historia 3 · segunda versión",
    "rewriteOf": "TE26-07"
  }
];
  const openExams=[
  {
    "id": "SA26-BL-01",
    "group": "exam",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Resolvé todas las consignas con tus propias palabras y cuentas. Podés dejar una respuesta en blanco si no la sabés. No recibirás pistas ni una nota automática.",
    "solution": "Simulacro entregado para revisión pedagógica. La distribución de puntos es orientativa, no oficial.",
    "hint": "",
    "school": "belgrano",
    "area": "lengua",
    "title": "Belgrano · Lengua · narración",
    "questions": [
      {
        "prompt": "Explicá qué problema encontraron Bruno y Mora y cómo actuaron.",
        "points": 8,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "¿Por qué volvieron orgullosos? Justificá tu respuesta con una acción del relato.",
        "points": 8,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Indicá el tipo de texto, la trama predominante y la función del lenguaje. Justificá una de tus respuestas.",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Transcribí la comparación del relato y explicá qué elementos relaciona.",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Identificá a quiénes se refiere «juntos» y qué relación expresa «aunque».",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Transcribí un verbo en pretérito perfecto simple y otro en imperfecto. Explicá la diferencia de uso en el relato.",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Corregí y reescribí: «El sabado bruno recojio las macetas y las acomodo con su amiga». Explicá dos correcciones.",
        "points": 10
      },
      {
        "prompt": "Clasificá por acentuación: árbol, encontró, sábado, ciudad. Explicá dos tildes.",
        "points": 6
      },
      {
        "prompt": "Escribí una oración bimembre y una unimembre relacionadas con el relato. Identificá el sujeto y predicado de la bimembre.",
        "points": 6
      },
      {
        "prompt": "Reescribí sin repetir innecesariamente: «Bruno cuidó el huerto. Bruno regó el huerto. Bruno volvió al huerto al día siguiente».",
        "points": 8
      },
      {
        "prompt": "Continuá el relato con un nuevo conflicto y una resolución coherente. Escribí un título, entre 12 y 15 renglones en papel (transcribilos completos), un diálogo con dos puntos y comillas dobles rectas, una personificación y una imagen sensorial. Conservá el narrador y el tiempo verbal. Revisá ortografía y puntuación.",
        "points": 30,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      }
    ]
  },
  {
    "id": "SA26-BL-02",
    "group": "exam",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Resolvé todas las consignas con tus propias palabras y cuentas. Podés dejar una respuesta en blanco si no la sabés. No recibirás pistas ni una nota automática.",
    "solution": "Simulacro entregado para revisión pedagógica. La distribución de puntos es orientativa, no oficial.",
    "hint": "",
    "school": "belgrano",
    "area": "lengua",
    "title": "Belgrano · Lengua · texto informativo y entrevista",
    "questions": [
      {
        "prompt": "Explicá el tema central y la finalidad del texto.",
        "points": 10,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "¿Qué motivó el proyecto? ¿Qué consecuencia tuvo?",
        "points": 10,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "Identificá la clase de texto y su función predominante. Justificá.",
        "points": 8,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "Escribí un título y una bajada adecuados para el texto.",
        "points": 8,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "Transcribí un sustantivo común, un colectivo si lo encontrás (si no, proponé uno) y dos adjetivos. Clasificá los adjetivos.",
        "points": 8,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "Identificá dos verbos en pasado y uno en futuro. Escribí sus infinitivos.",
        "points": 8,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      },
      {
        "prompt": "Corregí: «Los chicos recojieron agua y despues regaron las plantas del jardin». Explicá dos correcciones.",
        "points": 8
      },
      {
        "prompt": "Escribí dos oraciones sobre el proyecto, una bimembre y una unimembre.",
        "points": 10
      },
      {
        "prompt": "Redactá una entrevista breve a la docente: título, presentación y tres preguntas con sus respuestas. Utilizá solo la información del texto, sin inventar datos. Marcá claramente cada intervención.",
        "points": 30,
        "source": "En una escuela de Córdoba, un grupo de estudiantes instaló un sistema de recolección de agua de lluvia para regar el patio. La iniciativa comenzó en abril, después de observar que algunas plantas se secaban. Según la docente, el proyecto permitió aprovechar el agua y organizar turnos de cuidado. El próximo mes, las familias participarán de una jornada para ampliar el huerto."
      }
    ]
  },
  {
    "id": "SA26-BM-01",
    "group": "exam",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Resolvé todas las consignas con tus propias palabras y cuentas. Podés dejar una respuesta en blanco si no la sabés. No recibirás pistas ni una nota automática.",
    "solution": "Simulacro entregado para revisión pedagógica. La distribución de puntos es orientativa, no oficial.",
    "hint": "",
    "school": "belgrano",
    "area": "matematica",
    "title": "Belgrano · Matemática · problemas abiertos",
    "questions": [
      {
        "prompt": "Una biblioteca tenía 96 libros. Prestó 3/8 y recibió 14 nuevos. ¿Cuántos tiene disponibles? Mostrá las cuentas y qué significa cada resultado.",
        "points": 12
      },
      {
        "prompt": "Una familia compra 3 paquetes de 1,25 kg de arroz; tenía 2 kg y usa 0,75 kg. ¿Cuánto queda?",
        "points": 10
      },
      {
        "prompt": "Calculá (48 ÷ 6 + 7) × 4 − 18. Indicá el orden de las operaciones.",
        "points": 8
      },
      {
        "prompt": "Dos colectivos salen cada 12 y 18 minutos. Si coinciden a las 8:00, ¿a qué hora vuelven a coincidir? Justificá.",
        "points": 10
      },
      {
        "prompt": "Una caja tiene 24 lápices rojos y 36 azules. Formá la mayor cantidad de paquetes iguales sin sobrantes. ¿Cuántos paquetes y cuántos de cada color?",
        "points": 10
      },
      {
        "prompt": "Ordená de menor a mayor: 3/4, 0,6, 5/8 y 0,8. Explicá cómo comparaste.",
        "points": 10
      },
      {
        "prompt": "En un triángulo isósceles el ángulo desigual mide 46°. ¿Cuánto mide cada uno de los otros dos? Explicá.",
        "points": 10
      },
      {
        "prompt": "Un patio rectangular de 8,5 m por 4 m se cerca dejando 1,5 m de entrada. ¿Cuántos metros de cerca se necesitan?",
        "points": 10
      },
      {
        "prompt": "Calculá 54° 15′ − 28° 40′. Expresá el resultado en grados y minutos y mostrá el procedimiento.",
        "points": 10
      },
      {
        "prompt": "Una actividad empieza a las 9:35 y dura 1 hora y 48 minutos. ¿A qué hora termina? Mostrá cómo lo calculaste.",
        "points": 10
      }
    ]
  },
  {
    "id": "SA26-ML-01",
    "group": "exam",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Resolvé todas las consignas con tus propias palabras y cuentas. Podés dejar una respuesta en blanco si no la sabés. No recibirás pistas ni una nota automática.",
    "solution": "Simulacro entregado para revisión pedagógica. La distribución de puntos es orientativa, no oficial.",
    "hint": "",
    "school": "monserrat",
    "area": "lengua",
    "title": "Monserrat · Lengua · narración",
    "questions": [
      {
        "prompt": "Explicá qué problema encontraron Bruno y Mora y cómo actuaron.",
        "points": 14,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "¿Por qué volvieron orgullosos? Justificá tu respuesta con una acción del relato.",
        "points": 7,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Indicá el tipo de texto, la trama predominante y la función del lenguaje. Justificá una de tus respuestas.",
        "points": 5,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Transcribí la comparación del relato y explicá qué elementos relaciona.",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Identificá a quiénes se refiere «juntos» y qué relación expresa «aunque».",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Transcribí un verbo en pretérito perfecto simple y otro en imperfecto. Explicá la diferencia de uso en el relato.",
        "points": 6,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      },
      {
        "prompt": "Corregí y reescribí: «El sabado bruno recojio las macetas y las acomodo con su amiga». Explicá dos correcciones.",
        "points": 9
      },
      {
        "prompt": "Clasificá por acentuación: árbol, encontró, sábado, ciudad. Explicá dos tildes.",
        "points": 6
      },
      {
        "prompt": "Escribí una oración bimembre y una unimembre relacionadas con el relato. Identificá el sujeto y predicado de la bimembre.",
        "points": 6
      },
      {
        "prompt": "Continuá el relato con una complicación y una resolución. Escribí título y 12 a 15 renglones de cuaderno; no uses diálogo; incorporá dos recursos expresivos y transcribí aparte la comparación del texto inicial. Conservá narrador y tiempos verbales.",
        "points": 35,
        "source": "El sábado, Bruno llevó al club una caja de semillas para el huerto. Cuando llegó, descubrió que el viento había derribado varias macetas. Aunque tenía poco tiempo, llamó a su amiga Mora y juntos acomodaron las plantas. El sol se escondía detrás de los techos como una moneda de cobre. Al terminar, encontraron un brote intacto y decidieron protegerlo con una botella cortada. Volvieron a casa cansados, pero orgullosos."
      }
    ]
  },
  {
    "id": "SA26-MM-01",
    "group": "exam",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Resolvé todas las consignas con tus propias palabras y cuentas. Podés dejar una respuesta en blanco si no la sabés. No recibirás pistas ni una nota automática.",
    "solution": "Simulacro entregado para revisión pedagógica. La distribución de puntos es orientativa, no oficial.",
    "hint": "",
    "school": "monserrat",
    "area": "matematica",
    "title": "Monserrat · Matemática · problemas abiertos",
    "questions": [
      {
        "prompt": "Un álbum contiene 84 figuritas. Se regalan 2/7 y se agregan 9. ¿Cuántas quedan? Explicá.",
        "points": 12
      },
      {
        "prompt": "Calculá 13/16 en decimal y sumale 0,25. Mostrá las operaciones.",
        "points": 10
      },
      {
        "prompt": "Una jarra tiene 3,5 L. Se llenan 6 vasos de 0,25 L. ¿Cuántos mililitros quedan?",
        "points": 10
      },
      {
        "prompt": "Calculá 145,6 ÷ 100 y 12,75 ÷ 5. Explicá cómo ubicás la coma.",
        "points": 10
      },
      {
        "prompt": "¿Cuáles de estos números son primos? 21, 23, 29, 35. Justificá.",
        "points": 8
      },
      {
        "prompt": "Calculá 3/4 + 5/8 − 1/2. Simplificá.",
        "points": 10
      },
      {
        "prompt": "Un triángulo equilátero tiene lados de 7 cm. Calculá su perímetro y cada ángulo interior. Diferenciá las unidades.",
        "points": 10
      },
      {
        "prompt": "Una circunferencia tiene radio de 4 cm. Calculá su diámetro y longitud usando π = 3,14.",
        "points": 10
      },
      {
        "prompt": "Sumá 26° 48′ + 17° 35′. Mostrá cómo convertís los minutos.",
        "points": 10
      },
      {
        "prompt": "Un viaje comienza a las 10:50 y termina a las 13:15. ¿Cuánto dura?",
        "points": 10
      }
    ]
  }
];
  openExams.push({
  "id": "SA26-BM-02",
  "group": "exam",
  "mode": "autonoma",
  "format": "open",
  "expected": null,
  "school": "belgrano",
  "area": "matematica",
  "title": "Belgrano · Matemática · integración de contenidos",
  "prompt": "Resolvé las consignas en papel y transcribí tus cuentas y respuestas. No uses calculadora. Si no sabés una respuesta, podés dejarla en blanco.",
  "solution": "Simulacro entregado para revisión pedagógica. Puntajes orientativos, no oficiales.",
  "hint": "",
  "questions": [
    {
      "prompt": "Planteá y calculá: a) la suma de 315 y el menor número compuesto; b) el producto entre la cantidad de lados de un pentágono y un octógono.",
      "points": 8
    },
    {
      "prompt": "Resolvé: a) 4,27 × 16; b) 65,32 − 8,7; c) 847 ÷ 24. En c), indicá cociente y resto.",
      "points": 9
    },
    {
      "prompt": "Calculá 3² + (36 ÷ 4) × 5 − 7. Indicá el orden de las operaciones.",
      "points": 7
    },
    {
      "prompt": "Escribí todos los divisores de 24, los números primos entre 20 y 35, el MCM de 12 y 18 y el MCD de 24 y 36.",
      "points": 10
    },
    {
      "prompt": "Completá: a) 18/24 = ?/4; b) 2 3/5 = ?/5; c) escribí 7/8 como decimal.",
      "points": 9
    },
    {
      "prompt": "Cada símbolo representa una parte igual. En ■■■□□, ¿qué fracción del total está sombreada? Si las tres partes sombreadas representan 27 tarjetas, ¿cuántas tarjetas tiene el entero? Explicá.",
      "points": 8
    },
    {
      "prompt": "Una caja contiene 72 marcadores. Se entregan 5/12 del total y se compran 9. ¿Cuántos quedan? ¿Cuántos se entregaron?",
      "points": 10
    },
    {
      "prompt": "Cuatro cuadernos cuestan $3.200. Si todos tienen el mismo precio, ¿cuánto cuestan siete? Mostrá cómo lo calculaste.",
      "points": 8
    },
    {
      "prompt": "Una cinta mide 3,5 m. Se cortan 85 cm y 1,2 m. ¿Cuántos centímetros quedan?",
      "points": 7
    },
    {
      "prompt": "a) Un triángulo isósceles tiene dos lados iguales de 9 cm y una base de 6 cm. Calculá su perímetro. b) En otro triángulo isósceles, el ángulo del vértice mide 48°. Calculá cada ángulo de la base.",
      "points": 8
    },
    {
      "prompt": "Un cuadrado de lado 8 cm y un triángulo equilátero de lado 8 cm comparten un lado completo, sin superponerse. Dibujá la figura y calculá el perímetro exterior. ¿Por qué no se cuenta el lado común?",
      "points": 8
    },
    {
      "prompt": "Calculá 34° 45′ + 28° 35′. Expresá en grados y minutos y mostrá la conversión.",
      "points": 8
    }
  ]
});
  const thinkingTasks=[
  {
    "id": "RB26-THINK-01",
    "group": "think1",
    "mode": "autonoma",
    "prompt": "36 libros representan los 3/5 de una colección. ¿Cuántos libros tiene la colección completa?",
    "expected": 60,
    "format": "number",
    "hint": "",
    "solution": "36 ÷ 3 = 12 libros por cada quinto. 12 × 5 = 60 libros en total.",
    "pedagogy": {
      "steps": [
        "36 ÷ 3 = 12 libros por cada quinto.",
        "12 × 5 = 60 libros en total."
      ],
      "check": "3/5 de 60 = 36.",
      "trap": "36 no es el entero; son tres partes.",
      "transfer": "Si conocés varias partes iguales, hallá una y reconstruí el entero.",
      "visual": {
        "type": "bar",
        "parts": 5,
        "selected": 3,
        "unit": "12",
        "label": "36 libros conocidos · 60 en total"
      }
    }
  },
  {
    "id": "RB26-THINK-02",
    "group": "think1",
    "mode": "autonoma",
    "prompt": "Una película termina a las 18:15 y dura 1 hora y 48 minutos. ¿A qué hora comenzó?",
    "expected": [
      16,
      27
    ],
    "format": "pair",
    "hint": "",
    "solution": "Restá una hora: 18:15 → 17:15. Restá 48 minutos: retrocedé 15 hasta las 17:00 y otros 33 hasta las 16:27.",
    "pedagogy": {
      "steps": [
        "Restá una hora: 18:15 → 17:15.",
        "Restá 48 minutos: retrocedé 15 hasta las 17:00 y otros 33 hasta las 16:27."
      ],
      "check": "16:27 + 1 h 48 min = 18:15.",
      "trap": "No restes los minutos como si una hora tuviera 100.",
      "transfer": "Al buscar el inicio, retrocedé en la línea de tiempo.",
      "visual": {
        "type": "timeline",
        "labels": [
          "16:27",
          "17:00",
          "17:15",
          "18:15"
        ],
        "caption": "33 min + 15 min + 60 min = 108 min"
      }
    },
    "labels": [
      "Hora (24 h)",
      "Minutos"
    ]
  },
  {
    "id": "RB26-THINK-03",
    "group": "think1",
    "mode": "autonoma",
    "prompt": "Una caja tenía cierta cantidad de lápices. Se sacaron 18 y se agregaron 7. Ahora tiene 41. ¿Cuántos tenía al comienzo?",
    "expected": 52,
    "format": "number",
    "hint": "",
    "solution": "Deshacé lo último: 41 − 7 = 34. Deshacé la primera acción: 34 + 18 = 52.",
    "pedagogy": {
      "steps": [
        "Deshacé lo último: 41 − 7 = 34.",
        "Deshacé la primera acción: 34 + 18 = 52."
      ],
      "check": "52 − 18 + 7 = 41.",
      "trap": "Para volver al inicio, invertí las operaciones y el orden.",
      "transfer": "Representá los cambios con flechas y recorré el camino al revés.",
      "visual": {
        "type": "timeline",
        "labels": [
          "52",
          "34",
          "41"
        ],
        "caption": "−18, luego +7; al revés: −7, luego +18"
      }
    }
  },
  {
    "id": "RB26-THINK-04",
    "group": "think1",
    "mode": "autonoma",
    "prompt": "Dos ángulos forman un ángulo recto. El mayor mide 24° más que el menor. ¿Cuánto mide cada uno?",
    "expected": [
      33,
      57
    ],
    "format": "pair",
    "hint": "",
    "solution": "El total es 90°. Quitá la diferencia: 90 − 24 = 66. Repartí 66 en dos partes iguales: 33°. Sumá la diferencia al mayor: 33 + 24 = 57°.",
    "pedagogy": {
      "steps": [
        "El total es 90°. Quitá la diferencia: 90 − 24 = 66.",
        "Repartí 66 en dos partes iguales: 33°.",
        "Sumá la diferencia al mayor: 33 + 24 = 57°."
      ],
      "check": "33 + 57 = 90 y 57 − 33 = 24.",
      "trap": "No dividas 90 por 2 sin tener en cuenta la diferencia.",
      "transfer": "Cuando dos cantidades suman un total y conocés su diferencia, igualalas antes de repartir.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Menor",
            "33°"
          ],
          [
            "Mayor",
            "33° + 24°"
          ],
          [
            "Total",
            "90°"
          ]
        ]
      }
    },
    "labels": [
      "Ángulo menor (°)",
      "Ángulo mayor (°)"
    ]
  },
  {
    "id": "RB26-THINK-05",
    "group": "think2",
    "mode": "autonoma",
    "prompt": "Un negocio vende 500 g de galletitas a $1.500. Otro vende 750 g a $2.100. ¿En cuál conviene comprar si comparás el precio por kilogramo? Explicá y anotá ambos precios.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "Primer negocio: $1.500 × 2 = $3.000 por kg. Segundo: $2.100 ÷ 0,75 = $2.800 por kg. Conviene el segundo: cuesta $200 menos por kg.",
    "pedagogy": {
      "steps": [
        "Primer negocio: $1.500 × 2 = $3.000 por kg.",
        "Segundo: $2.100 ÷ 0,75 = $2.800 por kg.",
        "Conviene el segundo: cuesta $200 menos por kg."
      ],
      "check": "Para 1,5 kg, el primero cuesta $4.500 y el segundo $4.200.",
      "trap": "El paquete más barato no siempre tiene el mejor precio por cantidad.",
      "transfer": "Compará cantidades equivalentes antes de elegir.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Negocio",
            "Precio por kg"
          ],
          [
            "Primero",
            "$3.000"
          ],
          [
            "Segundo",
            "$2.800"
          ]
        ]
      }
    }
  },
  {
    "id": "RB26-THINK-06",
    "group": "think2",
    "mode": "autonoma",
    "prompt": "Hay 98 estudiantes para una excursión. Cada vehículo lleva hasta 24 estudiantes. ¿Cuántos vehículos necesitan contratar?",
    "expected": 5,
    "format": "number",
    "hint": "",
    "solution": "98 ÷ 24 = 4 y sobran 2. Cuatro vehículos llevan 96 estudiantes; quedan dos sin lugar. Se necesita un quinto vehículo.",
    "pedagogy": {
      "steps": [
        "98 ÷ 24 = 4 y sobran 2.",
        "Cuatro vehículos llevan 96 estudiantes; quedan dos sin lugar.",
        "Se necesita un quinto vehículo."
      ],
      "check": "4 × 24 = 96 < 98; 5 × 24 = 120 ≥ 98.",
      "trap": "El cociente 4 no alcanza: hay que interpretar el resto.",
      "transfer": "Según la situación, el resto puede obligar a sumar una unidad.",
      "visual": {
        "type": "seats",
        "counts": [
          24,
          24,
          24,
          24,
          2
        ],
        "capacity": 24
      }
    }
  },
  {
    "id": "RB26-THINK-07",
    "group": "think2",
    "mode": "autonoma",
    "prompt": "Para preparar 4 porciones se necesitan 300 g de harina. ¿Cuántos gramos se necesitan para 10 porciones?",
    "expected": 750,
    "format": "number",
    "hint": "",
    "solution": "300 ÷ 4 = 75 g por porción. 75 × 10 = 750 g.",
    "pedagogy": {
      "steps": [
        "300 ÷ 4 = 75 g por porción.",
        "75 × 10 = 750 g."
      ],
      "check": "Para 8 porciones serían 600 g y para 2, 150 g; juntas son 750 g.",
      "trap": "No sumes 6 a los gramos porque hay 6 porciones más.",
      "transfer": "Buscá el valor de una unidad o armá una tabla proporcional.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Porciones",
            "Harina"
          ],
          [
            "1",
            "75 g"
          ],
          [
            "4",
            "300 g"
          ],
          [
            "10",
            "750 g"
          ]
        ]
      }
    }
  },
  {
    "id": "RB26-THINK-08",
    "group": "think2",
    "mode": "autonoma",
    "prompt": "Hay 24 lápices y 36 marcadores. Se quiere preparar la mayor cantidad posible de bolsitas idénticas sin sobrantes. ¿Cuántas bolsitas se pueden armar? ¿Cuántos lápices y marcadores lleva cada una? Justificá.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "Buscá divisores comunes de 24 y 36: 1, 2, 3, 4, 6 y 12. El mayor es 12: armamos 12 bolsitas. 24 ÷ 12 = 2 lápices; 36 ÷ 12 = 3 marcadores.",
    "pedagogy": {
      "steps": [
        "Buscá divisores comunes de 24 y 36: 1, 2, 3, 4, 6 y 12.",
        "El mayor es 12: armamos 12 bolsitas.",
        "24 ÷ 12 = 2 lápices; 36 ÷ 12 = 3 marcadores."
      ],
      "check": "12 × 2 = 24 y 12 × 3 = 36.",
      "trap": "No busques un múltiplo común: necesitamos dividir ambas cantidades sin resto.",
      "transfer": "Para maximizar grupos idénticos sin sobrantes, buscá el mayor divisor común.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Bolsitas",
            "Lápices por bolsa",
            "Marcadores por bolsa"
          ],
          [
            "6",
            "4",
            "6"
          ],
          [
            "12",
            "2",
            "3"
          ]
        ]
      }
    }
  },
  {
    "id": "RB26-THINK-09",
    "group": "think3",
    "mode": "autonoma",
    "prompt": "Un patio rectangular mide 8 m por 6 m. En una esquina hay un cantero rectangular de 3 m por 2 m. ¿Qué superficie queda libre y cuál es el perímetro exterior del patio completo?",
    "expected": [
      42,
      28
    ],
    "format": "pair",
    "hint": "",
    "solution": "Área total: 8 × 6 = 48 m². Área del cantero: 3 × 2 = 6 m²; libre: 48 − 6 = 42 m². Perímetro del patio completo: 2 × (8 + 6) = 28 m.",
    "pedagogy": {
      "steps": [
        "Área total: 8 × 6 = 48 m².",
        "Área del cantero: 3 × 2 = 6 m²; libre: 48 − 6 = 42 m².",
        "Perímetro del patio completo: 2 × (8 + 6) = 28 m."
      ],
      "check": "42 + 6 = 48 m²; los cuatro lados suman 28 m.",
      "trap": "No confundas superficie con borde ni m² con m.",
      "transfer": "Dibujá el contorno y distinguí qué parte se resta y qué medida se pide.",
      "visual": {
        "type": "patio"
      }
    },
    "labels": [
      "Superficie libre (m²)",
      "Perímetro (m)"
    ]
  },
  {
    "id": "RB26-THINK-10",
    "group": "think3",
    "mode": "autonoma",
    "prompt": "Una cinta de 2,4 m se corta en trozos de 35 cm. ¿Cuántos trozos completos salen y cuántos centímetros sobran?",
    "expected": [
      6,
      30
    ],
    "format": "pair",
    "hint": "",
    "solution": "Pasá todo a centímetros: 2,4 m = 240 cm. 240 ÷ 35 = 6 con resto 30. Salen 6 trozos completos y sobran 30 cm.",
    "pedagogy": {
      "steps": [
        "Pasá todo a centímetros: 2,4 m = 240 cm.",
        "240 ÷ 35 = 6 con resto 30.",
        "Salen 6 trozos completos y sobran 30 cm."
      ],
      "check": "6 × 35 + 30 = 240 cm; 30 es menor que 35.",
      "trap": "No dividas 2,4 por 35 sin igualar unidades.",
      "transfer": "Unificá unidades antes de operar e interpretá el resto.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Cinta",
            "240 cm"
          ],
          [
            "6 trozos",
            "210 cm"
          ],
          [
            "Resto",
            "30 cm"
          ]
        ]
      }
    },
    "labels": [
      "Trozos completos",
      "Resto (cm)"
    ]
  },
  {
    "id": "RB26-THINK-11",
    "group": "think3",
    "mode": "autonoma",
    "prompt": "Un cuadrado de lado 6 cm y un triángulo equilátero de lado 6 cm comparten exactamente un lado, sin superponerse. ¿Cuánto mide el perímetro exterior de la figura?",
    "expected": 30,
    "format": "number",
    "hint": "",
    "solution": "El cuadrado tiene 4 lados de 6 y el triángulo tiene 3. El lado compartido no forma parte del borde exterior: quedan 5 lados. 5 × 6 = 30 cm.",
    "pedagogy": {
      "steps": [
        "El cuadrado tiene 4 lados de 6 y el triángulo tiene 3.",
        "El lado compartido no forma parte del borde exterior: quedan 5 lados.",
        "5 × 6 = 30 cm."
      ],
      "check": "24 + 18 − 12 = 30 cm.",
      "trap": "No sumes ambos perímetros sin descontar dos veces el lado común.",
      "transfer": "Recorré con el dedo solo el contorno exterior.",
      "visual": {
        "type": "joined"
      }
    }
  },
  {
    "id": "RB26-THINK-12",
    "group": "think3",
    "mode": "autonoma",
    "prompt": "Una actividad dura 2 minutos y 45 segundos y otra dura 1 minuto y 50 segundos. Entre las dos hay una pausa de 35 segundos. ¿Cuánto dura todo en minutos y segundos?",
    "expected": [
      5,
      10
    ],
    "format": "pair",
    "hint": "",
    "solution": "Sumá minutos: 2 + 1 = 3 min. Sumá segundos: 45 + 50 + 35 = 130 s. 130 s = 2 min 10 s; total 5 min 10 s.",
    "pedagogy": {
      "steps": [
        "Sumá minutos: 2 + 1 = 3 min.",
        "Sumá segundos: 45 + 50 + 35 = 130 s.",
        "130 s = 2 min 10 s; total 5 min 10 s."
      ],
      "check": "165 + 110 + 35 = 310 s = 5 min 10 s.",
      "trap": "No escribas 3 min 130 s como resultado final.",
      "transfer": "Cada grupo de 60 segundos se transforma en un minuto.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Actividad 1",
            "165 s"
          ],
          [
            "Pausa",
            "35 s"
          ],
          [
            "Actividad 2",
            "110 s"
          ],
          [
            "Total",
            "310 s"
          ]
        ]
      }
    },
    "labels": [
      "Minutos",
      "Segundos"
    ]
  },
  {
    "id": "RB26-THINK-13",
    "group": "think4",
    "mode": "autonoma",
    "prompt": "Un estudiante afirma que, si gasta 3/8 de $800, le quedan $300. ¿Es correcto? Explicá qué confundió y resolvé el problema.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "800 ÷ 8 = 100 por parte. 3 × 100 = 300 gastados. 800 − 300 = 500 que quedan.",
    "pedagogy": {
      "steps": [
        "800 ÷ 8 = 100 por parte.",
        "3 × 100 = 300 gastados.",
        "800 − 300 = 500 que quedan."
      ],
      "check": "300 + 500 = 800.",
      "trap": "Confundió lo gastado con lo conservado.",
      "transfer": "Volvé a leer qué cantidad pide la pregunta.",
      "visual": {
        "type": "bar",
        "parts": 8,
        "selected": 3,
        "unit": "100",
        "label": "3 partes gastadas ($300) · 5 conservadas ($500)"
      }
    }
  },
  {
    "id": "RB26-THINK-14",
    "group": "think4",
    "mode": "autonoma",
    "prompt": "Un club compró 5 pelotas de $2.400 cada una. Tiene 38 socios y abre a las 8:00. Pagó con $15.000. ¿Cuánto recibió de vuelto? Señalá qué datos no necesitás.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "5 × 2.400 = 12.000. 15.000 − 12.000 = 3.000. No hacen falta los 38 socios ni la hora de apertura.",
    "pedagogy": {
      "steps": [
        "5 × 2.400 = 12.000.",
        "15.000 − 12.000 = 3.000.",
        "No hacen falta los 38 socios ni la hora de apertura."
      ],
      "check": "12.000 + 3.000 = 15.000.",
      "trap": "No todos los números de la consigna son necesarios.",
      "transfer": "Identificá la pregunta antes de elegir los datos.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Necesarios",
            "5, $2.400, $15.000"
          ],
          [
            "No necesarios",
            "38 socios, 8:00"
          ]
        ]
      }
    }
  },
  {
    "id": "RB26-THINK-15",
    "group": "think4",
    "mode": "autonoma",
    "prompt": "Un rectángulo tiene 30 cm de perímetro. ¿Podés saber cuánto mide cada lado? Si no hay una única solución, escribí dos ejemplos diferentes y justificá.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "Los lados distintos suman 30 ÷ 2 = 15 cm. Por ejemplo, 5 cm y 10 cm; o 6 cm y 9 cm. Hay otras parejas posibles. Falta otro dato para una única respuesta.",
    "pedagogy": {
      "steps": [
        "Los lados distintos suman 30 ÷ 2 = 15 cm.",
        "Por ejemplo, 5 cm y 10 cm; o 6 cm y 9 cm.",
        "Hay otras parejas posibles. Falta otro dato para una única respuesta."
      ],
      "check": "2 × (5 + 10) = 30; 2 × (6 + 9) = 30.",
      "trap": "El perímetro por sí solo no fija las dos medidas.",
      "transfer": "Buscá ejemplos y contraejemplos antes de afirmar que hay una única solución.",
      "visual": {
        "type": "table",
        "rows": [
          [
            "Largo",
            "Ancho",
            "Perímetro"
          ],
          [
            "10 cm",
            "5 cm",
            "30 cm"
          ],
          [
            "9 cm",
            "6 cm",
            "30 cm"
          ]
        ]
      }
    }
  },
  {
    "id": "RB26-THINK-16",
    "group": "think4",
    "mode": "autonoma",
    "prompt": "Una jarra contiene 1,5 L de jugo. Hay seis vasos de 250 mL. ¿Alcanza para llenarlos todos? ¿Sobra algo? Justificá con dos formas de calcular.",
    "expected": null,
    "format": "open",
    "hint": "",
    "solution": "1,5 L = 1.500 mL. 6 × 250 = 1.500 mL: alcanza justo. Otra forma: 250 mL = 0,25 L; 1,5 ÷ 0,25 = 6. No sobra jugo.",
    "pedagogy": {
      "steps": [
        "1,5 L = 1.500 mL. 6 × 250 = 1.500 mL: alcanza justo.",
        "Otra forma: 250 mL = 0,25 L; 1,5 ÷ 0,25 = 6.",
        "No sobra jugo."
      ],
      "check": "Seis cuartos de litro equivalen a 1,5 L.",
      "trap": "No compares litros con mililitros sin convertir.",
      "transfer": "Comprobá una respuesta usando otra representación o unidad.",
      "visual": {
        "type": "bar",
        "parts": 6,
        "selected": 6,
        "unit": "250",
        "label": "6 vasos de 250 mL = 1.500 mL"
      }
    }
  }
];
  groups.splice(groups.findIndex(g=>g.id==='lang'),0,...[1,2,3,4].map(n=>({id:'think'+n,title:'Pensá el problema · bloque '+n,icon:'✦',desc:'4 problemas nuevos · a tu ritmo, con explicación al terminar',math:true})));
  tasks.push(...thinkingTasks,...writerTasks,...openExams);
  groups.push(...[{"id":"week-frac","title":"Fracciones y unidad","icon":"⅓","desc":"Problemas inversos, resto y cambio de unidad.","math":true},{"id":"week-geo","title":"Geometría y perímetros","icon":"△","desc":"Contornos, lados y ángulos.","math":true},{"id":"week-calc","title":"Cálculo y razonamiento","icon":"÷","desc":"Operaciones y situaciones variadas.","math":true},{"id":"week-interview","title":"Taller de entrevistas","icon":"Aa","desc":"Preguntas, respuestas y paratextos."},{"id":"week-lang","title":"Gramática y ortografía","icon":"✎","desc":"Clasificación autónoma en contexto."},{"id":"week-reading","title":"Lectura y consignas","icon":"▤","desc":"Comprensión literal e inferencial."}]);
  tasks.push(...[{"id":"SB27-frac-1","group":"week-frac","mode":"autonoma","format":"number","prompt":"En una caja quedaron 48 tarjetas después de regalar las 2/5 partes del total. ¿Cuántas tarjetas había al principio?","expected":80,"solution":"Quedaron 3/5 del total. 48 ÷ 3 = 16; cada quinto contiene 16. 16 × 5 = 80.","pedagogy":{"steps":["Quedaron 3/5 del total.","48 ÷ 3 = 16; cada quinto contiene 16.","16 × 5 = 80."],"check":"80 − 32 = 48.","trap":"No tomes las 48 tarjetas como el total.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado.","visual":{"type":"bar","parts":5,"selected":3,"unit":"16","label":"Tres quintos son 48; cinco quintos son 80."}}},{"id":"SB27-frac-2","group":"week-frac","mode":"autonoma","format":"number","prompt":"Una biblioteca tenía 180 señaladores. Entregó 1/3 del total y después 1/4 de los restantes. ¿Cuántos quedaron?","expected":90,"solution":"180 ÷ 3 = 60. 180 − 60 = 120. 120 ÷ 4 = 30; 120 − 30 = 90.","pedagogy":{"steps":["180 ÷ 3 = 60.","180 − 60 = 120.","120 ÷ 4 = 30; 120 − 30 = 90."],"check":"60 + 30 + 90 = 180.","trap":"La segunda fracción se aplica al resto de 120.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-frac-3","group":"week-frac","mode":"autonoma","format":"number","prompt":"Se repartieron 72 cuadernos y quedaron sin repartir los 2/5 del total inicial. ¿Cuántos quedaron?","expected":48,"solution":"Los 72 repartidos equivalen a 3/5. 72 ÷ 3 = 24. 2 × 24 = 48.","pedagogy":{"steps":["Los 72 repartidos equivalen a 3/5.","72 ÷ 3 = 24.","2 × 24 = 48."],"check":"72 + 48 = 120.","trap":"No calcules 2/5 de 72.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado.","visual":{"type":"bar","parts":5,"selected":3,"unit":"24","label":"Tres partes repartidas, dos partes restantes."}}},{"id":"SB27-frac-4","group":"week-frac","mode":"autonoma","format":"number","prompt":"Dos bandejas iguales contienen 12 alfajores cada una. Se come 1/3 de todos los alfajores. ¿Cuántos quedan?","expected":16,"solution":"2 × 12 = 24. 24 ÷ 3 = 8. 24 − 8 = 16.","pedagogy":{"steps":["2 × 12 = 24.","24 ÷ 3 = 8.","24 − 8 = 16."],"check":"8 + 16 = 24.","trap":"El entero de referencia incluye las dos bandejas.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-geo-1","group":"week-geo","mode":"autonoma","format":"number","prompt":"Un cuadrado de perímetro 32 cm comparte un lado completo con un triángulo equilátero. ¿Cuánto mide el perímetro exterior en cm?","expected":40,"solution":"32 ÷ 4 = 8 cm por lado. El triángulo tiene tres lados de 8 cm. El contorno exterior tiene cinco lados de 8 cm: 40 cm.","pedagogy":{"steps":["32 ÷ 4 = 8 cm por lado.","El triángulo tiene tres lados de 8 cm.","El contorno exterior tiene cinco lados de 8 cm: 40 cm."],"check":"32 + 24 − 2 × 8 = 40.","trap":"No cuentes el lado compartido.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-geo-2","group":"week-geo","mode":"autonoma","format":"number","prompt":"Un rectángulo mide 14 cm por 6 cm. A uno de sus lados de 6 cm se une un cuadrado de lado 6 cm. ¿Cuánto mide el perímetro exterior en cm?","expected":52,"solution":"Perímetro del rectángulo: 2 × (14 + 6) = 40. Perímetro del cuadrado: 24. Restá dos veces el lado compartido: 40 + 24 − 12 = 52.","pedagogy":{"steps":["Perímetro del rectángulo: 2 × (14 + 6) = 40.","Perímetro del cuadrado: 24.","Restá dos veces el lado compartido: 40 + 24 − 12 = 52."],"check":"La figura exterior es un rectángulo de 20 por 6 cm.","trap":"El segmento interior no pertenece al contorno.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-geo-3","group":"week-geo","mode":"autonoma","format":"number","prompt":"Un triángulo isósceles tiene un ángulo de 46° entre sus lados iguales. ¿Cuánto mide cada ángulo de la base?","expected":67,"solution":"180 − 46 = 134. Los dos ángulos de la base son iguales. 134 ÷ 2 = 67.","pedagogy":{"steps":["180 − 46 = 134.","Los dos ángulos de la base son iguales.","134 ÷ 2 = 67."],"check":"46 + 67 + 67 = 180.","trap":"No dividas 180 entre tres si los tres ángulos no son iguales.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-calc-1","group":"week-calc","mode":"autonoma","format":"number","prompt":"Una escuela compra 18 paquetes de 12 lápices. Reserva 36 lápices y reparte el resto entre 15 grupos. ¿Cuántos lápices recibe cada grupo?","expected":12,"solution":"18 × 12 = 216. 216 − 36 = 180. 180 ÷ 15 = 12.","pedagogy":{"steps":["18 × 12 = 216.","216 − 36 = 180.","180 ÷ 15 = 12."],"check":"15 × 12 + 36 = 216.","trap":"Restá la reserva antes de repartir.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-calc-2","group":"week-calc","mode":"autonoma","format":"number","prompt":"Una cinta de 15,6 m se corta en 6 tramos iguales. ¿Cuántos metros mide cada tramo?","expected":2.6,"solution":"15,6 ÷ 6 = 2,6. Conservá la coma decimal.","pedagogy":{"steps":["15,6 ÷ 6 = 2,6.","Conservá la coma decimal."],"check":"2,6 × 6 = 15,6.","trap":"El resultado no es 26 m.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-calc-3","group":"week-calc","mode":"autonoma","format":"number","prompt":"Para un paseo hay 157 personas. Cada vehículo tiene 24 lugares. ¿Cuál es la menor cantidad de vehículos necesaria?","expected":7,"solution":"157 ÷ 24 = 6 y sobran 13. Con 6 vehículos viajan 144 personas. Hace falta un séptimo vehículo.","pedagogy":{"steps":["157 ÷ 24 = 6 y sobran 13.","Con 6 vehículos viajan 144 personas.","Hace falta un séptimo vehículo."],"check":"7 × 24 = 168 lugares.","trap":"El cociente entero no alcanza si queda gente sin lugar.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-calc-4","group":"week-calc","mode":"autonoma","format":"number","prompt":"Dos luces parpadean cada 12 y 18 segundos. Si coinciden ahora, ¿en cuántos segundos volverán a coincidir por primera vez?","expected":36,"solution":"Múltiplos de 12: 12, 24, 36. Múltiplos de 18: 18, 36. El primer múltiplo común positivo es 36.","pedagogy":{"steps":["Múltiplos de 12: 12, 24, 36.","Múltiplos de 18: 18, 36.","El primer múltiplo común positivo es 36."],"check":"36 es divisible por 12 y 18.","trap":"No sumes los intervalos.","transfer":"Identificá qué te preguntan, registrá los cálculos y comprobá el resultado."}},{"id":"SB27-interview-1","group":"week-interview","mode":"autonoma","format":"open","source":"La huerta del club. Un grupo de vecinos recuperó un terreno abandonado y comenzó a cultivar verduras. La coordinadora, Clara Ruiz, explicó que organizaron turnos de riego y compartieron las semillas. En septiembre invitarán a las escuelas del barrio.","prompt":"Escribí un título unimembre y una bajada que presente a la entrevistada. Formulá una pregunta cuya respuesta sea: «Organizamos turnos de riego». Luego respondé como Clara: ¿Qué harán en septiembre?","solution":"Título posible: La huerta del barrio. Bajada: Clara Ruiz coordina el proyecto de huerta comunitaria. Pregunta: ¿Cómo organizaron el cuidado de las plantas? Respuesta: Invitaremos a las escuelas del barrio. Aceptá formulaciones equivalentes que respeten los datos y los signos."},{"id":"SB27-interview-2","group":"week-interview","mode":"autonoma","format":"open","source":"Una biblioteca itinerante. El bibliotecario Nicolás Vera y su equipo recorren tres plazas con libros para préstamo gratuito. Los lectores pueden devolverlos en la siguiente visita. La propuesta busca que más personas tengan acceso a la lectura.","prompt":"Escribí una pregunta que permita conocer el propósito de la iniciativa. Contestala como Nicolás. Escribí un epígrafe para una fotografía del equipo en la plaza.","solution":"¿Cuál es el propósito de la biblioteca itinerante? Queremos que más personas tengan acceso a la lectura. Epígrafe posible: Nicolás Vera y su equipo ofrecen libros en una plaza. No inventes información."},{"id":"SB27-interview-3","group":"week-interview","mode":"autonoma","format":"open","source":"Una escuela organizó una muestra de ciencias. La docente Mariana Paz explicó que los alumnos investigaron el crecimiento de las plantas y compararon los resultados de distintos grupos. Las familias recorrieron la muestra el viernes.","prompt":"Completá una entrevista: título unimembre, breve presentación, una pregunta sobre la investigación con su respuesta y una pregunta cuya respuesta sea «El viernes».","solution":"Título posible: Una muestra de ciencias. Presentación: Mariana Paz cuenta cómo los estudiantes investigaron el crecimiento de las plantas. ¿Qué investigaron los alumnos? El crecimiento de las plantas. ¿Cuándo recorrieron la muestra las familias? Aceptá variantes coherentes."},{"id":"SB27-lang-1","group":"week-lang","mode":"autonoma","format":"open","source":"Llovía mucho; sin embargo, el encuentro no se suspendió. Los organizadores habían preparado un salón porque esperaban mal tiempo. Después llegaron los invitados.","prompt":"Clasificá los conectores «sin embargo», «porque» y «después» según la relación que establecen en el texto. Indicá tiempo, persona, número y modo de «habían preparado».","solution":"Sin embargo: oposición o adversativo. Porque: causa. Después: tiempo. Habían preparado: pretérito pluscuamperfecto del indicativo, tercera persona del plural."},{"id":"SB27-lang-2","group":"week-lang","mode":"autonoma","format":"open","source":"Los chicos recojieron las herramientas del jardin. La directora explicó que el proximo encuentro sería en Córdoba.","prompt":"Reescribí el fragmento corrigiendo los errores ortográficos. Separá en sílabas y clasificá por acentuación las palabras jardín, próximo y Córdoba.","solution":"Los chicos recogieron las herramientas del jardín. La directora explicó que el próximo encuentro sería en Córdoba. jar-dín: aguda; pró-xi-mo y Cór-do-ba: esdrújulas."},{"id":"SB27-lang-3","group":"week-lang","mode":"autonoma","format":"open","source":"Aquellos dos estudiantes cordobeses habían construido una pequeña maqueta. La presentaron en la feria y recibieron varias preguntas.","prompt":"Extraé un adjetivo demostrativo, uno numeral cardinal, uno gentilicio y uno calificativo. Indicá el referente de «La» en la segunda oración.","solution":"Aquellos; dos; cordobeses; pequeña. La refiere a la maqueta. Se pide un ejemplo de cada categoría."},{"id":"SB27-lang-4","group":"week-lang","mode":"autonoma","format":"open","source":"Aunque el camino era largo, los caminantes siguieron. Habían preparado sus mochilas y conocían el lugar.","prompt":"Identificá la relación que establece «aunque». Extraé los tres verbos conjugados de la primera oración y del comienzo de la segunda hasta «mochilas», y clasificalos por tiempo.","solution":"Aunque: concesión; aceptá oposición si es la clasificación enseñada. Era: pretérito imperfecto; siguieron: pretérito perfecto simple; habían preparado: pretérito pluscuamperfecto."},{"id":"SB27-reading-1","group":"week-reading","mode":"autonoma","format":"open","source":"Cuando abrió la caja, Bruno descubrió que el regalo estaba roto. Pensó en esconderlo, pero decidió contarle a su abuela lo sucedido. Ella le sonrió y buscó un poco de pegamento. Trabajaron juntos hasta que pudieron reparar el objeto.","prompt":"¿Por qué Bruno pudo haber pensado en esconder el regalo? Justificá tu interpretación con una acción del personaje. Identificá el tipo de narrador.","solution":"Podría haber sentido miedo o vergüenza por el objeto roto; decide contar lo sucedido en lugar de ocultarlo. Narrador en tercera persona que conoce lo que piensa Bruno."},{"id":"SB27-reading-2","group":"week-reading","mode":"autonoma","format":"open","source":"Un puente para las bicicletas. El municipio abrió un nuevo paso sobre el arroyo para peatones y ciclistas. Antes, los vecinos tenían que recorrer varias cuadras para cruzar. El nuevo camino reduce el tiempo de viaje y evita circular por la avenida.","prompt":"Identificá el título, la función predominante del lenguaje y dos beneficios del nuevo paso. Escribí solamente los dos beneficios en la última parte de tu respuesta.","solution":"Título: Un puente para las bicicletas. Función informativa o referencial. Beneficios: reduce el tiempo de viaje y evita circular por la avenida."},{"id":"SB27-reading-3","group":"week-reading","mode":"autonoma","format":"open","source":"Las semillas que habían guardado durante el invierno comenzaron a brotar. Martina las regó cada mañana. Su hermano le propuso llevar algunas plantas a la escuela, donde faltaba vegetación en el patio.","prompt":"¿A qué se refiere «las» en «Martina las regó»? Explicá por qué su hermano propuso llevar plantas a la escuela. Escribí un título unimembre.","solution":"Las semillas que brotaron (o las plantas nacidas de ellas). En el patio escolar faltaba vegetación. Título posible: Plantas para la escuela."}]);

  // Refuerzo final: banco genérico, sin observaciones privadas de ningún perfil en el repositorio.
  const finalBank=[
  {
    "id": "RF27-001",
    "group": "personal",
    "topic": "resta",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 5530,
    "prompt": "Calculá 6.000 − 470. Anotá tus cuentas y comprobá con una suma.",
    "solution": "6.000 − 400 = 5.600. 5.600 − 70 = 5.530.",
    "hint": "Podés restar centenas y decenas por separado.",
    "pedagogy": {
      "steps": [
        "6.000 − 400 = 5.600.",
        "5.600 − 70 = 5.530."
      ],
      "check": "5.530 + 470 = 6.000.",
      "trap": "Si desagrupás, revisá cada cero.",
      "transfer": "Podés restar centenas y decenas por separado."
    }
  },
  {
    "id": "RF27-002",
    "group": "personal",
    "topic": "resta",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 7317,
    "prompt": "Calculá 8.002 − 685. Mostrá cómo desagrupás o separás el cálculo.",
    "solution": "8.002 − 600 = 7.402. 7.402 − 80 = 7.322; 7.322 − 5 = 7.317.",
    "hint": "Comprobá sumando el sustraendo.",
    "pedagogy": {
      "steps": [
        "8.002 − 600 = 7.402.",
        "7.402 − 80 = 7.322; 7.322 − 5 = 7.317."
      ],
      "check": "7.317 + 685 = 8.002.",
      "trap": "No cambies los ceros sin trasladar una unidad a la columna siguiente.",
      "transfer": "Comprobá sumando el sustraendo."
    }
  },
  {
    "id": "RF27-003",
    "group": "personal",
    "topic": "resta",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 8264,
    "prompt": "En un depósito había 9.010 cajas. Salieron 746. ¿Cuántas quedan?",
    "solution": "9.010 − 700 = 8.310. 8.310 − 40 = 8.270; 8.270 − 6 = 8.264.",
    "hint": "Estimá primero: debe quedar cerca de 8.300.",
    "pedagogy": {
      "steps": [
        "9.010 − 700 = 8.310.",
        "8.310 − 40 = 8.270; 8.270 − 6 = 8.264."
      ],
      "check": "8.264 + 746 = 9.010.",
      "trap": "Verificá el orden: total menos lo que sale.",
      "transfer": "Estimá primero: debe quedar cerca de 8.300."
    }
  },
  {
    "id": "RF27-004",
    "group": "personal",
    "topic": "multdec",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 340.2,
    "prompt": "Calculá 48,6 × 7.",
    "solution": "486 × 7 = 3.402. Como 48,6 tiene una cifra decimal, ubicá la coma: 340,2.",
    "hint": "Multiplicá sin coma, luego recuperá las cifras decimales.",
    "pedagogy": {
      "steps": [
        "486 × 7 = 3.402.",
        "Como 48,6 tiene una cifra decimal, ubicá la coma: 340,2."
      ],
      "check": "49 × 7 ≈ 343.",
      "trap": "No olvides ubicar la coma ni confundir el multiplicador.",
      "transfer": "Multiplicá sin coma, luego recuperá las cifras decimales."
    }
  },
  {
    "id": "RF27-005",
    "group": "personal",
    "topic": "multdec",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 262,
    "prompt": "Una entrada cuesta $32,75. ¿Cuánto cuestan 8 entradas iguales?",
    "solution": "3275 × 8 = 26.200. Dividí por 100: $262.",
    "hint": "Estimá y contá las cifras decimales.",
    "pedagogy": {
      "steps": [
        "3275 × 8 = 26.200.",
        "Dividí por 100: $262."
      ],
      "check": "33 × 8 ≈ 264.",
      "trap": "No multipliques solo una parte del número.",
      "transfer": "Estimá y contá las cifras decimales."
    }
  },
  {
    "id": "RF27-006",
    "group": "personal",
    "topic": "multdec",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 31.2,
    "prompt": "Calculá 6,24 × 5.",
    "solution": "624 × 5 = 3.120. Colocá dos cifras decimales: 31,20.",
    "hint": "La coma no se coloca por intuición.",
    "pedagogy": {
      "steps": [
        "624 × 5 = 3.120.",
        "Colocá dos cifras decimales: 31,20."
      ],
      "check": "6 × 5 = 30, aproximadamente.",
      "trap": "31,20 y 31,2 representan el mismo número.",
      "transfer": "La coma no se coloca por intuición."
    }
  },
  {
    "id": "RF27-007",
    "group": "personal",
    "topic": "multnat",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 243,
    "prompt": "Calculá 27 × 9.",
    "solution": "20 × 9 = 180. 7 × 9 = 63. 180 + 63 = 243.",
    "hint": "Descomponé en decenas y unidades.",
    "pedagogy": {
      "steps": [
        "20 × 9 = 180.",
        "7 × 9 = 63.",
        "180 + 63 = 243."
      ],
      "check": "30 × 9 − 3 × 9 = 243.",
      "trap": "Revisá las llevadas.",
      "transfer": "Descomponé en decenas y unidades."
    }
  },
  {
    "id": "RF27-008",
    "group": "personal",
    "topic": "multnat",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 782,
    "prompt": "Calculá 46 × 17.",
    "solution": "46 × 10 = 460; 46 × 7 = 322. 460 + 322 = 782.",
    "hint": "Escribí los productos parciales alineados.",
    "pedagogy": {
      "steps": [
        "46 × 10 = 460; 46 × 7 = 322.",
        "460 + 322 = 782."
      ],
      "check": "782 ÷ 17 = 46.",
      "trap": "El 1 del 17 representa diez, no uno.",
      "transfer": "Escribí los productos parciales alineados."
    }
  },
  {
    "id": "RF27-009",
    "group": "personal",
    "topic": "division",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "pair",
    "expected": [
      13,
      28
    ],
    "prompt": "Repartí 418 figuritas en paquetes de 30. Indicá paquetes completos y figuritas sobrantes.",
    "solution": "30 × 13 = 390. 418 − 390 = 28.",
    "hint": "Dividendo = divisor × cociente + resto.",
    "pedagogy": {
      "steps": [
        "30 × 13 = 390.",
        "418 − 390 = 28."
      ],
      "check": "30 × 13 + 28 = 418; 28 < 30.",
      "trap": "El resto no es la cantidad de paquetes.",
      "transfer": "Dividendo = divisor × cociente + resto."
    },
    "labels": [
      "Paquetes completos",
      "Figuritas sobrantes"
    ]
  },
  {
    "id": "RF27-010",
    "group": "personal",
    "topic": "division",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "pair",
    "expected": [
      24,
      17
    ],
    "prompt": "Calculá el cociente entero y el resto de 593 ÷ 24.",
    "solution": "24 × 24 = 576. 593 − 576 = 17.",
    "hint": "Buscá el mayor múltiplo que no supera al dividendo.",
    "pedagogy": {
      "steps": [
        "24 × 24 = 576.",
        "593 − 576 = 17."
      ],
      "check": "24 × 24 + 17 = 593; resto menor que 24.",
      "trap": "No escribas el cociente decimal si piden cociente entero y resto.",
      "transfer": "Buscá el mayor múltiplo que no supera al dividendo."
    },
    "labels": [
      "Cociente entero",
      "Resto"
    ]
  },
  {
    "id": "RF27-011",
    "group": "personal",
    "topic": "division",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "pair",
    "expected": [
      11,
      7
    ],
    "prompt": "Una caja admite 18 frascos. Hay 205. ¿Cuántas cajas completas se llenan y cuántos frascos quedan?",
    "solution": "18 × 11 = 198. 205 − 198 = 7.",
    "hint": "Leé qué pregunta pide interpretar el resto.",
    "pedagogy": {
      "steps": [
        "18 × 11 = 198.",
        "205 − 198 = 7."
      ],
      "check": "198 + 7 = 205.",
      "trap": "Cajas completas no es lo mismo que cajas necesarias para llevar todo.",
      "transfer": "Leé qué pregunta pide interpretar el resto."
    },
    "labels": [
      "Cajas completas",
      "Frascos sobrantes"
    ]
  },
  {
    "id": "RF27-012",
    "group": "personal",
    "topic": "lengmat",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 535,
    "prompt": "La diferencia entre 720 y cierto número es 185. ¿Cuál es ese número?",
    "solution": "720 − ? = 185. 720 − 185 = 535.",
    "hint": "Escribí una cuenta con un casillero antes de operar.",
    "pedagogy": {
      "steps": [
        "720 − ? = 185.",
        "720 − 185 = 535."
      ],
      "check": "720 − 535 = 185.",
      "trap": "El orden de los términos de la resta importa.",
      "transfer": "Escribí una cuenta con un casillero antes de operar."
    }
  },
  {
    "id": "RF27-013",
    "group": "personal",
    "topic": "lengmat",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 25,
    "prompt": "Al triple de un número se le suman 14 y se obtiene 89. ¿Cuál es el número?",
    "solution": "89 − 14 = 75. 75 ÷ 3 = 25.",
    "hint": "Comprobá sustituyendo el número hallado.",
    "pedagogy": {
      "steps": [
        "89 − 14 = 75.",
        "75 ÷ 3 = 25."
      ],
      "check": "25 × 3 + 14 = 89.",
      "trap": "Deshacé primero la última operación.",
      "transfer": "Comprobá sustituyendo el número hallado."
    }
  },
  {
    "id": "RF27-014",
    "group": "personal",
    "topic": "lengmat",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 129,
    "prompt": "Calculá la diferencia entre el doble de 93 y 57.",
    "solution": "2 × 93 = 186. 186 − 57 = 129.",
    "hint": "Traducí cada expresión a una operación.",
    "pedagogy": {
      "steps": [
        "2 × 93 = 186.",
        "186 − 57 = 129."
      ],
      "check": "129 + 57 = 186.",
      "trap": "No inviertas minuendo y sustraendo.",
      "transfer": "Traducí cada expresión a una operación."
    }
  },
  {
    "id": "RF27-015",
    "group": "personal",
    "topic": "entero",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 42,
    "prompt": "En una colección, 18 estrellas representan 3/7 del total. ¿Cuántas estrellas hay en total?",
    "solution": "18 ÷ 3 = 6 por séptimo. 6 × 7 = 42 estrellas.",
    "hint": "Escribí el número y qué representa.",
    "pedagogy": {
      "steps": [
        "18 ÷ 3 = 6 por séptimo.",
        "6 × 7 = 42 estrellas."
      ],
      "check": "3/7 de 42 = 18.",
      "trap": "Si piden cantidad, no respondas 7/7.",
      "transfer": "Escribí el número y qué representa."
    }
  },
  {
    "id": "RF27-016",
    "group": "personal",
    "topic": "entero",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 27,
    "prompt": "De 45 botones, 2/5 son azules. ¿Cuántos botones no son azules?",
    "solution": "45 ÷ 5 × 2 = 18 azules. 45 − 18 = 27 no azules.",
    "hint": "Subrayá la pregunta antes de responder.",
    "pedagogy": {
      "steps": [
        "45 ÷ 5 × 2 = 18 azules.",
        "45 − 18 = 27 no azules."
      ],
      "check": "18 + 27 = 45.",
      "trap": "La parte azul no es la que pide la consigna.",
      "transfer": "Subrayá la pregunta antes de responder."
    }
  },
  {
    "id": "RF27-017",
    "group": "personal",
    "topic": "verbo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «Las exploradoras encontraron una huella y la observaron», identificá tiempo, modo, persona y número de «observaron».",
    "solution": "Pretérito perfecto simple, modo indicativo. Tercera persona, plural.",
    "hint": "Reemplazá el sujeto por un pronombre.",
    "pedagogy": {
      "steps": [
        "Pretérito perfecto simple, modo indicativo.",
        "Tercera persona, plural."
      ],
      "check": "Ellas observaron.",
      "trap": "No confundas persona con número: ellas es tercera persona plural.",
      "transfer": "Reemplazá el sujeto por un pronombre."
    }
  },
  {
    "id": "RF27-018",
    "group": "personal",
    "topic": "verbo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «El músico afinaba su guitarra», indicá tiempo, modo, persona y número de «afinaba». Transformalo al plural.",
    "solution": "Pretérito imperfecto del indicativo, tercera persona singular. En plural: los músicos afinaban sus guitarras.",
    "hint": "Buscá quién realiza la acción y después la terminación.",
    "pedagogy": {
      "steps": [
        "Pretérito imperfecto del indicativo, tercera persona singular.",
        "En plural: los músicos afinaban sus guitarras."
      ],
      "check": "Él afinaba / ellos afinaban.",
      "trap": "La terminación -aba no indica plural por sí sola.",
      "transfer": "Buscá quién realiza la acción y después la terminación."
    }
  },
  {
    "id": "RF27-019",
    "group": "personal",
    "topic": "verbo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «Mañana las familias visitarán la feria», analizá los cuatro accidentes de «visitarán» y pasalo a singular.",
    "solution": "Futuro simple, indicativo, tercera persona plural. La familia visitará la feria.",
    "hint": "Leé el marcador temporal y el sujeto.",
    "pedagogy": {
      "steps": [
        "Futuro simple, indicativo, tercera persona plural.",
        "La familia visitará la feria."
      ],
      "check": "Ellas visitarán / ella visitará.",
      "trap": "No confundas futuro con presente.",
      "transfer": "Leé el marcador temporal y el sujeto."
    }
  },
  {
    "id": "RF27-020",
    "group": "personal",
    "topic": "verbo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «Yo había preparado el material», analizá el verbo completo en tiempo, modo, persona y número.",
    "solution": "Pretérito pluscuamperfecto del indicativo. Primera persona singular (yo).",
    "hint": "El auxiliar haber ayuda a identificar el tiempo compuesto.",
    "pedagogy": {
      "steps": [
        "Pretérito pluscuamperfecto del indicativo.",
        "Primera persona singular (yo)."
      ],
      "check": "Yo había preparado.",
      "trap": "No analices solo preparado: el auxiliar forma parte del verbo.",
      "transfer": "El auxiliar haber ayuda a identificar el tiempo compuesto."
    }
  },
  {
    "id": "RF27-021",
    "group": "personal",
    "topic": "ortogj",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá y justificá: «La mensa_era prote_ió los documentos durante el via_e». Escribí la oración completa.",
    "solution": "La mensajera protegió los documentos durante el viaje. Mensajera y viaje llevan j; protegió conserva la g de proteger delante de i.",
    "hint": "Pensá en la familia de palabras.",
    "pedagogy": {
      "steps": [
        "La mensajera protegió los documentos durante el viaje.",
        "Mensajera y viaje llevan j; protegió conserva la g de proteger delante de i."
      ],
      "check": "Proteger / protegió; viaje / viajero.",
      "trap": "No todas las palabras que suenan parecido usan la misma letra.",
      "transfer": "Pensá en la familia de palabras."
    }
  },
  {
    "id": "RF27-022",
    "group": "personal",
    "topic": "ortogj",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Reescribí correctamente: «El relo_ero eli_ió un dibu_o para su taller». Explicá dos letras.",
    "solution": "El relojero eligió un dibujo para su taller. Relojero y dibujo llevan j; eligió conserva g de elegir.",
    "hint": "Usá familias de palabras como comprobación.",
    "pedagogy": {
      "steps": [
        "El relojero eligió un dibujo para su taller.",
        "Relojero y dibujo llevan j; eligió conserva g de elegir."
      ],
      "check": "Reloj / relojero; elegir / eligió.",
      "trap": "No escribas elijió.",
      "transfer": "Usá familias de palabras como comprobación."
    }
  },
  {
    "id": "RF27-023",
    "group": "personal",
    "topic": "ortobv",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá: «La a_uela prepara_a una _reve historia sobre un _iaje». Justificá dos elecciones.",
    "solution": "La abuela preparaba una breve historia sobre un viaje. Preparaba lleva b en la terminación -aba; breve y viaje llevan v.",
    "hint": "Revisá terminaciones y familias de palabras.",
    "pedagogy": {
      "steps": [
        "La abuela preparaba una breve historia sobre un viaje.",
        "Preparaba lleva b en la terminación -aba; breve y viaje llevan v."
      ],
      "check": "Abuelo / abuela; preparar / preparaba.",
      "trap": "No confundas el sonido común de b y v con su escritura.",
      "transfer": "Revisá terminaciones y familias de palabras."
    }
  },
  {
    "id": "RF27-024",
    "group": "personal",
    "topic": "ortobv",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Reescribí: «El in_itado lle_a_a una _olsa nue_a». Explicá dos reglas o familias.",
    "solution": "El invitado llevaba una bolsa nueva. Invitado e invitación llevan v; llevaba termina en -aba con b.",
    "hint": "Separá la raíz de la terminación verbal.",
    "pedagogy": {
      "steps": [
        "El invitado llevaba una bolsa nueva.",
        "Invitado e invitación llevan v; llevaba termina en -aba con b."
      ],
      "check": "Llevar / llevaba; bolsa / bolsita.",
      "trap": "No escribas llebaba.",
      "transfer": "Separá la raíz de la terminación verbal."
    }
  },
  {
    "id": "RF27-025",
    "group": "personal",
    "topic": "paratexto",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Leé esta noticia: «Ambiente» (sobre el encabezado); «El barrio estrenó una plaza» (encabezado principal); «Vecinos y estudiantes participaron de la inauguración» (debajo); «Los juegos durante la apertura» (debajo de una foto); «Agencia local» (origen de la información). Nombrá cada elemento y explicá su función.",
    "solution": "Ambiente: volanta, anticipa tema. El barrio estrenó una plaza: título, presenta el hecho. Vecinos y estudiantes…: bajada/copete debajo del título, amplía la información. Los juegos…: epígrafe, explica la imagen. Agencia local: fuente, identifica origen.",
    "hint": "Ubicá cada parte y explicá para qué sirve.",
    "pedagogy": {
      "steps": [
        "Ambiente: volanta, anticipa tema.",
        "El barrio estrenó una plaza: título, presenta el hecho.",
        "Vecinos y estudiantes…: bajada/copete debajo del título, amplía la información.",
        "Los juegos…: epígrafe, explica la imagen.",
        "Agencia local: fuente, identifica origen."
      ],
      "check": "Un subtítulo interno divide el cuerpo de la noticia.",
      "trap": "Copete y bajada pueden nombrar el mismo elemento según el material.",
      "transfer": "Ubicá cada parte y explicá para qué sirve."
    }
  },
  {
    "id": "RF27-026",
    "group": "personal",
    "topic": "paratexto",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En una noticia aparece «Cultura» arriba del título, «Abrió una nueva biblioteca» como título, «El proyecto reunió a 80 familias» debajo y, dentro del cuerpo, «Próximas actividades». Bajo una foto se lee «La sala de lectura» y al final «Información: Municipio». Clasificá las seis partes.",
    "solution": "Volanta: Cultura; título: Abrió una nueva biblioteca. Bajada o copete: El proyecto reunió a 80 familias. Subtítulo interno: Próximas actividades; epígrafe: La sala de lectura; fuente: Municipio.",
    "hint": "La fuente indica de dónde salió la información.",
    "pedagogy": {
      "steps": [
        "Volanta: Cultura; título: Abrió una nueva biblioteca.",
        "Bajada o copete: El proyecto reunió a 80 familias.",
        "Subtítulo interno: Próximas actividades; epígrafe: La sala de lectura; fuente: Municipio."
      ],
      "check": "La ubicación ayuda a diferenciar subtítulo interno y bajada.",
      "trap": "No llames fuente al texto de una foto.",
      "transfer": "La fuente indica de dónde salió la información."
    }
  },
  {
    "id": "RF27-027",
    "group": "personal",
    "topic": "paratexto",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Inventá una volanta, título, bajada, subtítulo interno y epígrafe para una noticia sobre una feria de ciencias. Identificá una fuente posible (no inventes datos reales).",
    "solution": "Ejemplo ficticio: Ciencia escolar / La escuela realizó su feria de ciencias / Los grupos presentaron sus proyectos / Experimentos en el patio / Una estudiante muestra su maqueta / Fuente posible: comunicado escolar.",
    "hint": "Ampliá información con palabras diferentes.",
    "pedagogy": {
      "steps": [
        "Ejemplo ficticio: Ciencia escolar / La escuela realizó su feria de ciencias / Los grupos presentaron sus proyectos / Experimentos en el patio / Una estudiante muestra su maqueta / Fuente posible: comunicado escolar."
      ],
      "check": "Cada elemento debe cumplir su función.",
      "trap": "No repitas el título en la bajada.",
      "transfer": "Ampliá información con palabras diferentes."
    }
  },
  {
    "id": "RF27-028",
    "group": "personal",
    "topic": "comillas",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «La directora afirmó: \"La feria continuará mañana\"», explicá para qué se usan las comillas. Escribí otro ejemplo.",
    "solution": "Delimitan las palabras exactas de la directora, una cita textual. Ejemplo: El vecino dijo: \"Abriremos a las nueve\".",
    "hint": "Distinguí discurso directo de indirecto.",
    "pedagogy": {
      "steps": [
        "Delimitan las palabras exactas de la directora, una cita textual.",
        "Ejemplo: El vecino dijo: \"Abriremos a las nueve\"."
      ],
      "check": "Si contás la idea con otras palabras, no es una cita literal.",
      "trap": "No indican solamente énfasis.",
      "transfer": "Distinguí discurso directo de indirecto."
    }
  },
  {
    "id": "RF27-029",
    "group": "personal",
    "topic": "comillas",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "¿Qué función cumplen las comillas en «El entrenador dijo: \"Vamos a intentarlo otra vez\"»? Reescribilo en estilo indirecto.",
    "solution": "Encierran las palabras textuales del entrenador. El entrenador dijo que iban a intentarlo otra vez.",
    "hint": "Identificá quién habla.",
    "pedagogy": {
      "steps": [
        "Encierran las palabras textuales del entrenador.",
        "El entrenador dijo que iban a intentarlo otra vez."
      ],
      "check": "El estilo indirecto no conserva necesariamente cada palabra.",
      "trap": "No mantengas comillas si reformulás.",
      "transfer": "Identificá quién habla."
    }
  },
  {
    "id": "RF27-030",
    "group": "personal",
    "topic": "diacritica",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá con si/sí y justificá: «___ bien llovía, salimos. Ella dijo que ___. ___ mejora el tiempo, volveremos».",
    "solution": "Si bien llovía, salimos. Ella dijo que sí. Si mejora el tiempo, volveremos. Si bien y si condicional no llevan tilde; sí afirmativo sí.",
    "hint": "Probá sustituir si bien por aunque.",
    "pedagogy": {
      "steps": [
        "Si bien llovía, salimos. Ella dijo que sí. Si mejora el tiempo, volveremos.",
        "Si bien y si condicional no llevan tilde; sí afirmativo sí."
      ],
      "check": "Si bien = aunque; sí = afirmación.",
      "trap": "No tildes si por estar al comienzo.",
      "transfer": "Probá sustituir si bien por aunque."
    }
  },
  {
    "id": "RF27-031",
    "group": "personal",
    "topic": "diacritica",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Elegí y explicá: «No sé ___ llegará. Contestó que ___. ___ bien estaba cansada, siguió».",
    "solution": "No sé si llegará. Contestó que sí. Si bien estaba cansada, siguió. Si introduce una pregunta indirecta de respuesta sí/no o una concesión; sí expresa afirmación.",
    "hint": "Leé el significado dentro de la oración.",
    "pedagogy": {
      "steps": [
        "No sé si llegará. Contestó que sí. Si bien estaba cansada, siguió.",
        "Si introduce una pregunta indirecta de respuesta sí/no o una concesión; sí expresa afirmación."
      ],
      "check": "Sí, voy / Si puedo, voy.",
      "trap": "No confundas la afirmación con la conjunción.",
      "transfer": "Leé el significado dentro de la oración."
    }
  },
  {
    "id": "RF27-032",
    "group": "personal",
    "topic": "punto",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Escribí dos oraciones sobre una excursión que pertenezcan al mismo párrafo. Explicá qué función cumple el punto que las separa.",
    "solution": "Ejemplo: Llegamos temprano a la reserva. Un guía nos recibió. El punto y seguido separa oraciones dentro del mismo párrafo.",
    "hint": "Revisá si las ideas pertenecen al mismo párrafo.",
    "pedagogy": {
      "steps": [
        "Ejemplo: Llegamos temprano a la reserva. Un guía nos recibió.",
        "El punto y seguido separa oraciones dentro del mismo párrafo."
      ],
      "check": "Punto y aparte separa párrafos; punto final cierra el texto.",
      "trap": "No hace falta cambiar de tema con cada punto.",
      "transfer": "Revisá si las ideas pertenecen al mismo párrafo."
    }
  },
  {
    "id": "RF27-033",
    "group": "personal",
    "topic": "punto",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Explicá cuándo usarías punto y seguido, punto y aparte y punto final. Escribí un ejemplo de dos párrafos.",
    "solution": "Seguido: separa oraciones del mismo párrafo. Aparte: separa párrafos con ideas relacionadas pero distintas. Final: termina el texto.",
    "hint": "Releé el texto por bloques de ideas.",
    "pedagogy": {
      "steps": [
        "Seguido: separa oraciones del mismo párrafo.",
        "Aparte: separa párrafos con ideas relacionadas pero distintas.",
        "Final: termina el texto."
      ],
      "check": "Una oración nueva comienza con mayúscula.",
      "trap": "No confundas punto y aparte con punto final.",
      "transfer": "Releé el texto por bloques de ideas."
    }
  },
  {
    "id": "RF27-034",
    "group": "personal",
    "topic": "reformulacion",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Reformulá sin copiar: «La biblioteca amplió su horario para permitir que más estudiantes consulten los libros». Conservá el sentido.",
    "solution": "Ejemplo: La biblioteca abre durante más tiempo para que más alumnos puedan usar sus libros.",
    "hint": "Cambiá palabras y estructura sin cambiar el sentido.",
    "pedagogy": {
      "steps": [
        "Ejemplo: La biblioteca abre durante más tiempo para que más alumnos puedan usar sus libros."
      ],
      "check": "Se conservan el hecho y su finalidad.",
      "trap": "No agregues información que el texto no brinda.",
      "transfer": "Cambiá palabras y estructura sin cambiar el sentido."
    }
  },
  {
    "id": "RF27-035",
    "group": "personal",
    "topic": "reformulacion",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Reescribí evitando repeticiones: «La niña llegó al parque. La niña encontró a su amiga. La niña saludó a su amiga».",
    "solution": "Ejemplo: La niña llegó al parque, encontró a su amiga y la saludó.",
    "hint": "Usá pronombres o sujeto tácito si se entiende.",
    "pedagogy": {
      "steps": [
        "Ejemplo: La niña llegó al parque, encontró a su amiga y la saludó."
      ],
      "check": "La referencia de la debe quedar clara.",
      "trap": "No elimines información importante.",
      "transfer": "Usá pronombres o sujeto tácito si se entiende."
    }
  },
  {
    "id": "RF27-036",
    "group": "check",
    "topic": "sombra",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Cada cuadrado vale una parte igual: ■ ■ □ □ □ □. Escribí la fracción sombreada y la no sombreada, sin simplificar.",
    "solution": "Hay 6 cuadrados en total; 2 sombreados y 4 blancos. Sombreada 2/6; no sombreada 4/6.",
    "hint": "Separá entero y parte.",
    "pedagogy": {
      "steps": [
        "Hay 6 cuadrados en total; 2 sombreados y 4 blancos.",
        "Sombreada 2/6; no sombreada 4/6."
      ],
      "check": "2/6 + 4/6 = 6/6.",
      "trap": "El denominador cuenta todas las partes iguales.",
      "transfer": "Separá entero y parte."
    }
  },
  {
    "id": "RF27-037",
    "group": "check",
    "topic": "sombra",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Dos rectángulos iguales tienen 4 partes iguales cada uno. Primero: ■ ■ ■ □. Segundo: ■ □ □ □. ¿Qué fracción del conjunto de ambos rectángulos está sombreada? ¿Cuántas partes sombreadas hay?",
    "solution": "El conjunto tiene 8 partes iguales y 4 sombreadas. Fracción 4/8 = 1/2; cantidad 4 partes.",
    "hint": "Identificá el entero que pide la consigna.",
    "pedagogy": {
      "steps": [
        "El conjunto tiene 8 partes iguales y 4 sombreadas.",
        "Fracción 4/8 = 1/2; cantidad 4 partes."
      ],
      "check": "4 sombreadas + 4 blancas = 8.",
      "trap": "No uses 4 como denominador si el entero son ambos rectángulos.",
      "transfer": "Identificá el entero que pide la consigna."
    }
  },
  {
    "id": "RF27-038",
    "group": "check",
    "topic": "triangulos",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 52,
    "prompt": "Un triángulo rectángulo tiene un ángulo agudo de 38°. ¿Cuánto mide el otro?",
    "solution": "El recto mide 90°. 180 − 90 − 38 = 52°.",
    "hint": "Sumá los ángulos interiores.",
    "pedagogy": {
      "steps": [
        "El recto mide 90°.",
        "180 − 90 − 38 = 52°."
      ],
      "check": "90 + 38 + 52 = 180.",
      "trap": "No confundas el ángulo recto con el llano.",
      "transfer": "Sumá los ángulos interiores."
    }
  },
  {
    "id": "RF27-039",
    "group": "check",
    "topic": "triangulos",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 82,
    "prompt": "Un triángulo isósceles tiene ángulos iguales de 49°. ¿Cuánto mide el ángulo distinto?",
    "solution": "49 × 2 = 98°. 180 − 98 = 82°.",
    "hint": "Dibujá y marcá los ángulos iguales.",
    "pedagogy": {
      "steps": [
        "49 × 2 = 98°.",
        "180 − 98 = 82°."
      ],
      "check": "49 + 49 + 82 = 180.",
      "trap": "No restes 49 una sola vez.",
      "transfer": "Dibujá y marcá los ángulos iguales."
    }
  },
  {
    "id": "RF27-040",
    "group": "check",
    "topic": "angulos",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 54,
    "prompt": "¿Cuál es el suplemento de un ángulo de 126°?",
    "solution": "Dos ángulos suplementarios suman 180°. 180 − 126 = 54°.",
    "hint": "Identificá qué relación te piden.",
    "pedagogy": {
      "steps": [
        "Dos ángulos suplementarios suman 180°.",
        "180 − 126 = 54°."
      ],
      "check": "126 + 54 = 180.",
      "trap": "Complementario suma 90°, suplementario 180°.",
      "transfer": "Identificá qué relación te piden."
    }
  },
  {
    "id": "RF27-041",
    "group": "check",
    "topic": "angulos",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Un ángulo de 67° es agudo, recto u obtuso. ¿Cuánto mide su complementario? Explicá.",
    "solution": "67° es agudo porque es menor que 90°. 90 − 67 = 23°.",
    "hint": "Compará la medida con 90°.",
    "pedagogy": {
      "steps": [
        "67° es agudo porque es menor que 90°.",
        "90 − 67 = 23°."
      ],
      "check": "67 + 23 = 90.",
      "trap": "No confundas agudo con obtuso.",
      "transfer": "Compará la medida con 90°."
    }
  },
  {
    "id": "RF27-042",
    "group": "check",
    "topic": "sexagesimal",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "pair",
    "expected": [
      24,
      35
    ],
    "prompt": "Restá 42° 10′ − 17° 35′.",
    "solution": "42° 10′ = 41° 70′. 41 − 17 = 24; 70 − 35 = 35.",
    "hint": "Convertí un grado cuando falten minutos.",
    "pedagogy": {
      "steps": [
        "42° 10′ = 41° 70′.",
        "41 − 17 = 24; 70 − 35 = 35."
      ],
      "check": "24° 35′ + 17° 35′ = 42° 10′.",
      "trap": "1° equivale a 60′, no a 100′.",
      "transfer": "Convertí un grado cuando falten minutos."
    },
    "labels": [
      "Grados",
      "Minutos"
    ]
  },
  {
    "id": "RF27-043",
    "group": "check",
    "topic": "sexagesimal",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "pair",
    "expected": [
      45,
      25
    ],
    "prompt": "Sumá 18° 47′ + 26° 38′.",
    "solution": "18 + 26 = 44°; 47 + 38 = 85′. 85′ = 1° 25′; total 45° 25′.",
    "hint": "Cada 60′ forman un grado.",
    "pedagogy": {
      "steps": [
        "18 + 26 = 44°; 47 + 38 = 85′.",
        "85′ = 1° 25′; total 45° 25′."
      ],
      "check": "45° 25′ − 26° 38′ = 18° 47′.",
      "trap": "No dejes más de 59 minutos.",
      "transfer": "Cada 60′ forman un grado."
    },
    "labels": [
      "Grados",
      "Minutos"
    ]
  },
  {
    "id": "RF27-044",
    "group": "check",
    "topic": "longitud",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 245,
    "prompt": "Una cuerda mide 3,2 m. Se cortan 75 cm. ¿Cuántos cm quedan?",
    "solution": "3,2 m = 320 cm. 320 − 75 = 245 cm.",
    "hint": "Unificá las unidades.",
    "pedagogy": {
      "steps": [
        "3,2 m = 320 cm.",
        "320 − 75 = 245 cm."
      ],
      "check": "245 + 75 = 320.",
      "trap": "No restes metros de centímetros.",
      "transfer": "Unificá las unidades."
    }
  },
  {
    "id": "RF27-045",
    "group": "check",
    "topic": "longitud",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 450,
    "prompt": "Una carrera mide 1,4 km. Ya recorrieron 950 m. ¿Cuántos metros faltan?",
    "solution": "1,4 km = 1400 m. 1400 − 950 = 450 m.",
    "hint": "Convertí antes de operar.",
    "pedagogy": {
      "steps": [
        "1,4 km = 1400 m.",
        "1400 − 950 = 450 m."
      ],
      "check": "950 + 450 = 1400.",
      "trap": "1 km = 1000 m.",
      "transfer": "Convertí antes de operar."
    }
  },
  {
    "id": "RF27-046",
    "group": "check",
    "topic": "proporcionalidad",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 12000,
    "prompt": "Cinco cuadernos iguales cuestan $7.500. ¿Cuánto cuestan ocho?",
    "solution": "7500 ÷ 5 = 1500 por cuaderno. 1500 × 8 = 12000.",
    "hint": "Hallá el valor de una unidad.",
    "pedagogy": {
      "steps": [
        "7500 ÷ 5 = 1500 por cuaderno.",
        "1500 × 8 = 12000."
      ],
      "check": "8 × 1500 = 12000.",
      "trap": "No sumes la diferencia de cantidades al precio.",
      "transfer": "Hallá el valor de una unidad."
    }
  },
  {
    "id": "RF27-047",
    "group": "check",
    "topic": "proporcionalidad",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 630,
    "prompt": "Para 6 personas se usan 420 g de harina. ¿Cuántos gramos para 9 personas?",
    "solution": "420 ÷ 6 = 70 g por persona. 70 × 9 = 630 g.",
    "hint": "Podés hacer una tabla proporcional.",
    "pedagogy": {
      "steps": [
        "420 ÷ 6 = 70 g por persona.",
        "70 × 9 = 630 g."
      ],
      "check": "6 × 70 = 420.",
      "trap": "Conservá la misma relación.",
      "transfer": "Podés hacer una tabla proporcional."
    }
  },
  {
    "id": "RF27-048",
    "group": "check",
    "topic": "combinadas",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 17,
    "prompt": "Calculá 36 − (8 + 4) × 2 + 5.",
    "solution": "8 + 4 = 12; 12 × 2 = 24. 36 − 24 + 5 = 17.",
    "hint": "Paréntesis, multiplicación/división, suma/resta.",
    "pedagogy": {
      "steps": [
        "8 + 4 = 12; 12 × 2 = 24.",
        "36 − 24 + 5 = 17."
      ],
      "check": "Repetí siguiendo la jerarquía.",
      "trap": "No operes todo de izquierda a derecha antes del paréntesis.",
      "transfer": "Paréntesis, multiplicación/división, suma/resta."
    }
  },
  {
    "id": "RF27-049",
    "group": "check",
    "topic": "combinadas",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 24,
    "prompt": "Calculá 72 ÷ 8 + 3 × (14 − 9).",
    "solution": "14 − 9 = 5; 72 ÷ 8 = 9; 3 × 5 = 15. 9 + 15 = 24.",
    "hint": "Marcá el orden de las operaciones.",
    "pedagogy": {
      "steps": [
        "14 − 9 = 5; 72 ÷ 8 = 9; 3 × 5 = 15.",
        "9 + 15 = 24."
      ],
      "check": "9 + 15 = 24.",
      "trap": "No sumes antes de multiplicar.",
      "transfer": "Marcá el orden de las operaciones."
    }
  },
  {
    "id": "RF27-050",
    "group": "check",
    "topic": "divdecimal",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 12,
    "prompt": "Calculá 8,4 ÷ 0,7.",
    "solution": "Multiplicá ambos números por 10: 84 ÷ 7. 84 ÷ 7 = 12.",
    "hint": "Transformá el divisor en entero.",
    "pedagogy": {
      "steps": [
        "Multiplicá ambos números por 10: 84 ÷ 7.",
        "84 ÷ 7 = 12."
      ],
      "check": "12 × 0,7 = 8,4.",
      "trap": "No corras la coma de un solo número.",
      "transfer": "Transformá el divisor en entero."
    }
  },
  {
    "id": "RF27-051",
    "group": "check",
    "topic": "divdecimal",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 6.3,
    "prompt": "Calculá 15,75 ÷ 2,5.",
    "solution": "Multiplicá ambos por 10: 157,5 ÷ 25. 157,5 ÷ 25 = 6,3.",
    "hint": "Comprobá multiplicando cociente y divisor.",
    "pedagogy": {
      "steps": [
        "Multiplicá ambos por 10: 157,5 ÷ 25.",
        "157,5 ÷ 25 = 6,3."
      ],
      "check": "6,3 × 2,5 = 15,75.",
      "trap": "El resultado puede ser decimal.",
      "transfer": "Comprobá multiplicando cociente y divisor."
    }
  },
  {
    "id": "RF27-052",
    "group": "check",
    "topic": "fradec",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 0.4375,
    "prompt": "Expresá 7/16 como número decimal.",
    "solution": "Dividí 7 por 16. 7 ÷ 16 = 0,4375.",
    "hint": "La barra de fracción significa división.",
    "pedagogy": {
      "steps": [
        "Dividí 7 por 16.",
        "7 ÷ 16 = 0,4375."
      ],
      "check": "0,4375 × 16 = 7.",
      "trap": "No inviertas numerador y denominador.",
      "transfer": "La barra de fracción significa división."
    }
  },
  {
    "id": "RF27-053",
    "group": "check",
    "topic": "fradec",
    "area": "matematica",
    "personal": true,
    "mode": "autonoma",
    "format": "number",
    "expected": 0.65,
    "prompt": "Convertí 13/20 a decimal.",
    "solution": "13/20 = 65/100. 65/100 = 0,65.",
    "hint": "Buscá denominador 10, 100 o 1000.",
    "pedagogy": {
      "steps": [
        "13/20 = 65/100.",
        "65/100 = 0,65."
      ],
      "check": "0,65 × 20 = 13.",
      "trap": "No escribas 0,13.",
      "transfer": "Buscá denominador 10, 100 o 1000."
    }
  },
  {
    "id": "RF27-054",
    "group": "check",
    "topic": "conectores",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá por su función los conectores en «Aunque llovía, salimos porque teníamos entradas. Después volvimos a casa». Sin opciones.",
    "solution": "Aunque: concesión; porque: causa; después: tiempo/secuencia.",
    "hint": "Preguntá qué relación une las ideas.",
    "pedagogy": {
      "steps": [
        "Aunque: concesión; porque: causa; después: tiempo/secuencia."
      ],
      "check": "Aunque = a pesar de que; porque = ya que.",
      "trap": "No confundas causa con consecuencia.",
      "transfer": "Preguntá qué relación une las ideas."
    }
  },
  {
    "id": "RF27-055",
    "group": "check",
    "topic": "conectores",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá «por lo tanto», «sin embargo» y «además» y usá cada uno en una oración.",
    "solution": "Por lo tanto: consecuencia; sin embargo: oposición; además: adición. Ejemplo: Estudió, por lo tanto comprendió. Llovía, sin embargo salió. Leyó y además escribió.",
    "hint": "Reemplazá por otro conector de función similar.",
    "pedagogy": {
      "steps": [
        "Por lo tanto: consecuencia; sin embargo: oposición; además: adición.",
        "Ejemplo: Estudió, por lo tanto comprendió. Llovía, sin embargo salió. Leyó y además escribió."
      ],
      "check": "Las oraciones deben mostrar la relación.",
      "trap": "No clasifiques por la posición en la oración.",
      "transfer": "Reemplazá por otro conector de función similar."
    }
  },
  {
    "id": "RF27-056",
    "group": "check",
    "topic": "oraciones",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá en unimembre o bimembre: «¡Qué alegría!», «Los chicos prepararon la sala», «Llueve desde anoche». En la bimembre señalá sujeto y predicado.",
    "solution": "¡Qué alegría!: unimembre; Los chicos prepararon la sala: bimembre; Llueve desde anoche: unimembre (impersonal). Sujeto: Los chicos; predicado: prepararon la sala.",
    "hint": "Buscá si hay sujeto recuperable.",
    "pedagogy": {
      "steps": [
        "¡Qué alegría!: unimembre; Los chicos prepararon la sala: bimembre; Llueve desde anoche: unimembre (impersonal).",
        "Sujeto: Los chicos; predicado: prepararon la sala."
      ],
      "check": "El verbo impersonal no tiene sujeto.",
      "trap": "No confundas ausencia de sujeto expreso con toda oración unimembre.",
      "transfer": "Buscá si hay sujeto recuperable."
    }
  },
  {
    "id": "RF27-057",
    "group": "check",
    "topic": "oraciones",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá: «Silencio absoluto», «Llegamos temprano», «Hace frío». En la bimembre indicá el sujeto.",
    "solution": "Silencio absoluto: unimembre; Llegamos temprano: bimembre con sujeto tácito nosotros; Hace frío: unimembre impersonal.",
    "hint": "Reconocé la persona del verbo.",
    "pedagogy": {
      "steps": [
        "Silencio absoluto: unimembre; Llegamos temprano: bimembre con sujeto tácito nosotros; Hace frío: unimembre impersonal."
      ],
      "check": "Llegamos indica primera persona plural.",
      "trap": "Un sujeto tácito no convierte una oración en unimembre.",
      "transfer": "Reconocé la persona del verbo."
    }
  },
  {
    "id": "RF27-058",
    "group": "check",
    "topic": "articulos",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «Aquellas dos niñas llevaron una caja al taller», identificá determinantes, artículos y qué sustantivo acompañan.",
    "solution": "Aquellas: demostrativo y dos: numeral, acompañan niñas. Una: artículo indefinido de caja; al = a + el, artículo definido de taller.",
    "hint": "Buscá la palabra a la que acompaña cada uno.",
    "pedagogy": {
      "steps": [
        "Aquellas: demostrativo y dos: numeral, acompañan niñas.",
        "Una: artículo indefinido de caja; al = a + el, artículo definido de taller."
      ],
      "check": "Los determinantes acompañan sustantivos.",
      "trap": "No clasifiques niñas como determinante.",
      "transfer": "Buscá la palabra a la que acompaña cada uno."
    }
  },
  {
    "id": "RF27-059",
    "group": "check",
    "topic": "articulos",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "En «El jardinero cuidó esas tres plantas y un árbol», identificá artículos, demostrativo y numeral.",
    "solution": "El y un: artículos; esas: demostrativo; tres: numeral cardinal.",
    "hint": "Comprobá género y número.",
    "pedagogy": {
      "steps": [
        "El y un: artículos; esas: demostrativo; tres: numeral cardinal."
      ],
      "check": "El jardinero, esas tres plantas, un árbol.",
      "trap": "No confundas artículo y pronombre.",
      "transfer": "Comprobá género y número."
    }
  },
  {
    "id": "RF27-060",
    "group": "check",
    "topic": "sustantivos",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá los sustantivos «Córdoba», «amistad», «mesa» y «enjambre» por las categorías que correspondan.",
    "solution": "Córdoba: propio; amistad: común abstracto; mesa: común concreto individual; enjambre: común concreto colectivo.",
    "hint": "Preguntá si nombra algo individual o conjunto.",
    "pedagogy": {
      "steps": [
        "Córdoba: propio; amistad: común abstracto; mesa: común concreto individual; enjambre: común concreto colectivo."
      ],
      "check": "Enjambre nombra un conjunto en singular.",
      "trap": "No confundas colectivo con plural.",
      "transfer": "Preguntá si nombra algo individual o conjunto."
    }
  },
  {
    "id": "RF27-061",
    "group": "check",
    "topic": "sustantivos",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Clasificá «alegría», «bosque», «Lucía» y «lápiz».",
    "solution": "Alegría: común abstracto; bosque: común concreto colectivo (conjunto de árboles); Lucía: propio; lápiz: común concreto individual.",
    "hint": "Identificá el significado.",
    "pedagogy": {
      "steps": [
        "Alegría: común abstracto; bosque: común concreto colectivo (conjunto de árboles); Lucía: propio; lápiz: común concreto individual."
      ],
      "check": "Lápices es plural, no colectivo.",
      "trap": "No todos los sustantivos comunes son concretos.",
      "transfer": "Identificá el significado."
    }
  },
  {
    "id": "RF27-062",
    "group": "check",
    "topic": "ortocsz",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá «La solu_ión fue sen_illa y la belle_a del dibujo sorprendió». Explicá dos elecciones.",
    "solution": "La solución fue sencilla y la belleza del dibujo sorprendió. Solución termina en -ción; belleza lleva -eza.",
    "hint": "Recordá sufijos y familias.",
    "pedagogy": {
      "steps": [
        "La solución fue sencilla y la belleza del dibujo sorprendió.",
        "Solución termina en -ción; belleza lleva -eza."
      ],
      "check": "Sencilla se escribe con c y ll.",
      "trap": "No todas las palabras con sonido s se escriben con s.",
      "transfer": "Recordá sufijos y familias."
    }
  },
  {
    "id": "RF27-063",
    "group": "check",
    "topic": "ortocsz",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Escribí correctamente: «La ilu_ión de la niña cre_ía con rapide_». Justificá.",
    "solution": "La ilusión de la niña crecía con rapidez. Ilusión lleva -sión; crecía conserva c de crecer; rapidez lleva z.",
    "hint": "Usá familias de palabras.",
    "pedagogy": {
      "steps": [
        "La ilusión de la niña crecía con rapidez.",
        "Ilusión lleva -sión; crecía conserva c de crecer; rapidez lleva z."
      ],
      "check": "Rápido / rapidez; crecer / crecía.",
      "trap": "No confundas -ción y -sión.",
      "transfer": "Usá familias de palabras."
    }
  },
  {
    "id": "RF27-064",
    "group": "check",
    "topic": "ortoh",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá «_abía una _uella cerca de la _uerta». Explicá la h.",
    "solution": "Había una huella cerca de la huerta. Había viene de haber; huella y huerta empiezan por hue-.",
    "hint": "Revisá hue-, hie- y familias.",
    "pedagogy": {
      "steps": [
        "Había una huella cerca de la huerta.",
        "Había viene de haber; huella y huerta empiezan por hue-."
      ],
      "check": "Haber, había; huella, huellita.",
      "trap": "La h no suena, pero se escribe.",
      "transfer": "Revisá hue-, hie- y familias."
    }
  },
  {
    "id": "RF27-065",
    "group": "check",
    "topic": "ortoh",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Completá «El _ielo cubría las _ojas y el _uerto».",
    "solution": "El hielo cubría las hojas y el huerto. Hielo y huerto empiezan con hie-/hue-; hojas conserva h de hoja.",
    "hint": "Buscá una palabra de la familia.",
    "pedagogy": {
      "steps": [
        "El hielo cubría las hojas y el huerto.",
        "Hielo y huerto empiezan con hie-/hue-; hojas conserva h de hoja."
      ],
      "check": "Hielo / helado; hoja / hojita.",
      "trap": "No omitas la h por no oírla.",
      "transfer": "Buscá una palabra de la familia."
    }
  },
  {
    "id": "RF27-066",
    "group": "check",
    "topic": "semantica",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Escribí un sinónimo y un antónimo de «alegre» que funcionen en «La niña estaba alegre».",
    "solution": "Sinónimo posible: contenta; antónimo: triste.",
    "hint": "Probá sustituir la palabra.",
    "pedagogy": {
      "steps": [
        "Sinónimo posible: contenta; antónimo: triste."
      ],
      "check": "La niña estaba contenta / triste.",
      "trap": "Un sinónimo debe funcionar en contexto.",
      "transfer": "Probá sustituir la palabra."
    }
  },
  {
    "id": "RF27-067",
    "group": "check",
    "topic": "semantica",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Escribí un sinónimo y un antónimo de «amplio» en «El salón era amplio».",
    "solution": "Sinónimo: espacioso; antónimo: estrecho o reducido.",
    "hint": "Probá la sustitución en la oración.",
    "pedagogy": {
      "steps": [
        "Sinónimo: espacioso; antónimo: estrecho o reducido."
      ],
      "check": "El salón era espacioso / estrecho.",
      "trap": "No cambies la clase de palabra.",
      "transfer": "Probá la sustitución en la oración."
    }
  },
  {
    "id": "RF27-068",
    "group": "check",
    "topic": "dialogo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Puntuá: La maestra preguntó Trajeron sus cuadernos. Usá dos puntos y comillas dobles.",
    "solution": "La maestra preguntó: \"¿Trajeron sus cuadernos?\"",
    "hint": "Presentá las palabras textuales con dos puntos.",
    "pedagogy": {
      "steps": [
        "La maestra preguntó: \"¿Trajeron sus cuadernos?\""
      ],
      "check": "La pregunta abre y cierra dentro de las comillas.",
      "trap": "No olvides el signo de apertura.",
      "transfer": "Presentá las palabras textuales con dos puntos."
    }
  },
  {
    "id": "RF27-069",
    "group": "check",
    "topic": "dialogo",
    "area": "lengua",
    "personal": true,
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "prompt": "Puntuá: Martín exclamó Qué buena noticia. Usá dos puntos y comillas dobles.",
    "solution": "Martín exclamó: \"¡Qué buena noticia!\"",
    "hint": "Revisá apertura y cierre de los signos.",
    "pedagogy": {
      "steps": [
        "Martín exclamó: \"¡Qué buena noticia!\""
      ],
      "check": "La exclamación incluye ambos signos.",
      "trap": "No coloques la tilde fuera de qué.",
      "transfer": "Revisá apertura y cierre de los signos."
    }
  }
];
  finalBank.push(...[{"id":"RF27-070","group":"personal","topic":"sombra","area":"matematica","personal":true,"mode":"autonoma","format":"open","expected":null,"prompt":"Un mosaico está formado por 10 cuadrados iguales: ■ ■ ■ □ □ □ □ □ □ □. Indicá la cantidad de cuadrados sombreados, la fracción sombreada y la no sombreada.","solution":"3 cuadrados sombreados de 10; fracción 3/10. 7 cuadrados blancos; fracción 7/10.","hint":"Identificá el entero antes de contar.","pedagogy":{"steps":["3 cuadrados sombreados de 10; fracción 3/10.","7 cuadrados blancos; fracción 7/10."],"check":"3/10 + 7/10 = 10/10.","trap":"No confundas cantidad con fracción.","transfer":"Identificá el entero antes de contar.","visual":{"type":"bar","parts":10,"selected":3,"unit":"1","label":"3 partes sombreadas de 10"}}},{"id":"RF27-071","group":"personal","topic":"sombra","area":"matematica","personal":true,"mode":"autonoma","format":"open","expected":null,"prompt":"Dos tiras iguales tienen 5 partes iguales cada una. Primera: ■ ■ □ □ □. Segunda: ■ ■ ■ ■ □. Si el entero es el conjunto de las dos tiras, ¿qué fracción está sombreada y cuántas partes son?","solution":"2 + 4 = 6 partes sombreadas; el entero tiene 10 partes. Fracción 6/10 = 3/5; cantidad: 6 partes.","hint":"Contá las partes de ambas tiras.","pedagogy":{"steps":["2 + 4 = 6 partes sombreadas; el entero tiene 10 partes.","Fracción 6/10 = 3/5; cantidad: 6 partes."],"check":"6 + 4 = 10.","trap":"No uses 5 como denominador si se pide el conjunto.","transfer":"Contá las partes de ambas tiras.","visual":{"type":"bar","parts":10,"selected":6,"unit":"1","label":"6 de 10 partes iguales"}}},{"id":"RF27-072","group":"personal","topic":"divdecimal","area":"matematica","personal":true,"mode":"autonoma","format":"number","expected":9,"prompt":"Calculá 12,6 ÷ 1,4 y comprobá el resultado.","solution":"Multiplicá dividendo y divisor por 10: 126 ÷ 14. 126 ÷ 14 = 9.","hint":"Convertí el divisor en natural.","pedagogy":{"steps":["Multiplicá dividendo y divisor por 10: 126 ÷ 14.","126 ÷ 14 = 9."],"check":"9 × 1,4 = 12,6.","trap":"No multipliques solo el divisor por 10.","transfer":"Convertí el divisor en natural."}},{"id":"RF27-073","group":"personal","topic":"divdecimal","area":"matematica","personal":true,"mode":"autonoma","format":"number","expected":30,"prompt":"Calculá 7,5 ÷ 0,25 y comprobá.","solution":"Multiplicá ambos por 100: 750 ÷ 25. 750 ÷ 25 = 30.","hint":"Usá la operación inversa.","pedagogy":{"steps":["Multiplicá ambos por 100: 750 ÷ 25.","750 ÷ 25 = 30."],"check":"30 × 0,25 = 7,5.","trap":"Un divisor menor que 1 puede dar un cociente mayor.","transfer":"Usá la operación inversa."}},{"id":"RF27-074","group":"personal","topic":"longitud","area":"matematica","personal":true,"mode":"autonoma","format":"number","expected":350,"prompt":"Una tabla mide 2,65 m y otra 85 cm. ¿Cuántos centímetros miden juntas? Escribí la unidad.","solution":"2,65 m = 265 cm. 265 + 85 = 350 cm.","hint":"Pasá todo a la unidad solicitada.","pedagogy":{"steps":["2,65 m = 265 cm.","265 + 85 = 350 cm."],"check":"350 − 85 = 265 cm.","trap":"No sumes 2,65 y 85 directamente.","transfer":"Pasá todo a la unidad solicitada."}},{"id":"RF27-075","group":"personal","topic":"longitud","area":"matematica","personal":true,"mode":"autonoma","format":"number","expected":1100,"prompt":"Una caminata de 1,75 km termina después de recorrer 650 m por un sendero y el resto por una calle. ¿Cuántos metros corresponden a la calle?","solution":"1,75 km = 1750 m. 1750 − 650 = 1100 m.","hint":"Escribí m al terminar.","pedagogy":{"steps":["1,75 km = 1750 m.","1750 − 650 = 1100 m."],"check":"1100 + 650 = 1750.","trap":"No mezcles kilómetros y metros.","transfer":"Escribí m al terminar."}},{"id":"RF27-076","group":"personal","topic":"concordancia","area":"lengua","personal":true,"mode":"autonoma","format":"open","expected":null,"prompt":"Corregí la concordancia: «Las pequeña exploradora encontró dos piedra brillantes». Reescribí manteniendo el sujeto en plural.","solution":"Las pequeñas exploradoras encontraron dos piedras brillantes.","hint":"Leé el grupo nominal y buscá el sujeto del verbo.","pedagogy":{"steps":["Las pequeñas exploradoras encontraron dos piedras brillantes."],"check":"Determinantes, sustantivos, adjetivos y verbo concuerdan donde corresponde.","trap":"No cambies solo el artículo.","transfer":"Leé el grupo nominal y buscá el sujeto del verbo."}},{"id":"RF27-077","group":"personal","topic":"concordancia","area":"lengua","personal":true,"mode":"autonoma","format":"open","expected":null,"prompt":"Transformá a plural: «El pájaro inquieto buscaba una rama seca». Explicá qué cambiaste y qué decidiste mantener.","solution":"Ejemplo: Los pájaros inquietos buscaban unas ramas secas. También se admite mantener «una rama seca» si se conserva ese objeto.","hint":"Hacé concordar sujeto y verbo; artículo, sustantivo y adjetivo.","pedagogy":{"steps":["Ejemplo: Los pájaros inquietos buscaban unas ramas secas.","También se admite mantener «una rama seca» si se conserva ese objeto."],"check":"El sujeto y el verbo deben concordar.","trap":"No es necesario cambiar el objeto si la consigna permite justificarlo.","transfer":"Hacé concordar sujeto y verbo; artículo, sustantivo y adjetivo."}}]);
  const finalWriting=[
  {
    "id": "RF27-W01",
    "group": "writer",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "title": "Una historia: el mensaje inesperado",
    "prompt": "Escribí una historia de 12 a 15 renglones de cuaderno, con título, inicio, conflicto y desenlace. El personaje encuentra un mensaje en un libro prestado. Usá un narrador en tercera persona, tiempos pasados, dos conectores y una comparación. Incluí un diálogo breve con dos puntos y comillas dobles. Releé antes de entregar.",
    "hint": "",
    "solution": "Revisá la consigna, estructura, coherencia, narrador, verbos, conectores, diálogo, ortografía y vocabulario. La devolución es cualitativa.",
    "guided": false
  },
  {
    "id": "RF27-W02",
    "group": "writer",
    "mode": "autonoma",
    "format": "open",
    "expected": null,
    "title": "Una historia: el farol apagado",
    "prompt": "Inventá un cuento completo de 12 a 15 renglones. En una feria del barrio se apaga el farol que guía a los visitantes. Incluí título, inicio, nudo y resolución verosímil, dos conectores y una personificación. Mantené el narrador y los tiempos verbales. No incluyas diálogo en esta actividad.",
    "hint": "",
    "solution": "Revisá que el conflicto se resuelva, que los conectores ordenen el relato y que se cumplan todos los requisitos. Sin nota automática.",
    "guided": false
  }
];
  // Modelos visuales se muestran solamente después de entregar.
  for(const t of finalBank){
    if(t.topic==='sombra'&&!t.pedagogy.visual)t.pedagogy.visual=t.prompt.includes('Dos rectángulos')?{type:'bar',parts:8,selected:4,unit:'1',label:'4 de 8 partes iguales'}:{type:'bar',parts:6,selected:2,unit:'1',label:'2 sombreadas de 6 partes iguales'};
    else if(['resta','division','sexagesimal','multdec'].includes(t.topic))t.pedagogy.visual={type:'table',rows:t.pedagogy.steps.map((x,i)=>['Paso '+(i+1),x])};
  }
  const paperKey='__paper2024_20261206';
  const paper=p=>p?.belgranoPath?.reviews?.[paperKey]?.paper||null;
  const topicNames={"resta":"Restas y desagrupación","multdec":"Multiplicación decimal","multnat":"Multiplicación natural","division":"Cociente y resto","lengmat":"Lenguaje matemático","entero":"Reconstrucción del entero","verbo":"Accidentes del verbo","ortogj":"G/J","ortobv":"B/V","paratexto":"Paratextos de noticia","comillas":"Comillas","diacritica":"Si/sí","punto":"Tipos de punto","reformulacion":"Reformulación","concordancia":"Concordancia de género y número","sombra":"Figuras sombreadas","triangulos":"Ángulos de triángulos","angulos":"Clasificación y relaciones de ángulos","sexagesimal":"Sistema sexagesimal","longitud":"Longitud","proporcionalidad":"Proporcionalidad","combinadas":"Jerarquía de operaciones","divdecimal":"Divisor decimal","fradec":"Fracción a decimal","conectores":"Conectores","oraciones":"Oraciones y concordancia","articulos":"Artículos y determinantes","sustantivos":"Sustantivos","ortocsz":"C/S/Z","ortoh":"H","semantica":"Sinónimos y antónimos","dialogo":"Puntuación de diálogo"};
  const genericOrder=Object.keys(topicNames);
  function finalStatus(topic,p){
    const all=finalBank.filter(t=>t.topic===topic), rows=all.filter(t=>records(p)[t.id]).map(t=>({t,r:records(p)[t.id],rev:readPath(p).reviews?.[t.id]}));
    const outcomes=rows.map(({r,rev})=>r.correct===null?(rev?.comprehension==='logrado'&&rev?.strategy==='logrado'&&rev?.calculation==='logrado'?true:rev&&[rev.comprehension,rev.strategy,rev.calculation].some(x=>x==='revisar')?false:null):r.correct);
    const valid=outcomes.filter(x=>x!==null),good=valid.filter(Boolean).length, bad=valid.filter(x=>!x).length;
    const autonomous=rows.filter(x=>x.r.autonomous).length;
    let state='Pendiente de comprobar';
    if(bad)state=good>=2?'En consolidación':'Requiere refuerzo';
    else if(good===1)state='Evidencia favorable inicial';
    else if(good>=2)state=good>=3&&rows.filter((x,i)=>outcomes[i]===true&&x.r.autonomous).length>=3?'Consolidado':'En consolidación';
    return {state,good,bad,pending:rows.length-valid.length,attempts:rows.length,autonomous};
  }
  function finalNext(group,p,now=Date.now()){
    const dayNo=calendarDay(now);if(dayNo>=10)return null;
    // Programa 2027: no priorizar temas no enumerados en la práctica final; conservar banco e historial.
    const complementary2027=new Set(['sexagesimal','longitud','divdecimal','triangulos','angulos']);
    const config=paper(p), all=finalBank.filter(t=>t.group===group&&!records(p)[t.id]&&!complementary2027.has(t.topic));
    const dayRows=Object.values(records(p)).filter(r=>r.group===group&&calendarDay(r.at)===dayNo&&new Date(r.at).getFullYear()===2026);
    const cap=dayNo===9?3:group==='personal'?(dayNo===8?7:8):4;
    if(dayNo===9&&Object.values(records(p)).filter(r=>['personal','check'].includes(r.group)&&calendarDay(r.at)===dayNo).length>=3)return null;
    if(dayRows.length>=cap)return null;
    const mathRatio=config?.mathRatio??0.5, mathTarget=Math.round(cap*mathRatio);
    const mathDone=dayRows.filter(r=>byId.get(r.id)?.area==='matematica').length;
    const langDone=dayRows.length-mathDone;
    const mathNeed=mathTarget-mathDone, langNeed=cap-mathTarget-langDone;
    const area=mathNeed>0&&(langNeed<=0||mathNeed>=langNeed)?'matematica':'lengua';
    const order=(group==='personal'?config?.focus:config?.check)||genericOrder;
    const preferred=all.filter(t=>order.includes(t.topic));
    const available=preferred.length?preferred:all;
    const pool=available.filter(t=>t.area===area);
    const candidates=pool.length?pool:available;
    const score=t=>{const st=finalStatus(t.topic,p);return 100-(order.includes(t.topic)?order.indexOf(t.topic):order.length)*2+(st.bad?10:0)-(st.good>=2?35:0)-st.attempts*12-(st.pending?8:0);};
    return candidates.sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id))[0]||null;
  }
  function finalPanel(p,now){
    if(calendarDay(now)>=10)return '';
    return '<section class="rb-work"><h3>Mi práctica de hoy</h3><p>Elegí un circuito breve o una comprobación. Podés descansar cuando quieras.</p><div class="rb-actions">'+button('start','Mi práctica de hoy','personal',true,!finalNext('personal',p,now))+button('start','Desafíos de comprobación','check',false,!finalNext('check',p,now))+button('writer','Taller de producción escrita')+button('week-tips','Tips para repasar')+'</div></section>';
  }
  function selectedTips(p){const cfg=paper(p);const focus=cfg?.tips||['tri','conv','con','story','dialog','finish'];const bank={
    rest:['Restas con ceros','Desagrupá una unidad de la columna siguiente y comprobá con la suma. Ejemplo: 5.000 − 380 = 4.620; 4.620 + 380 = 5.000.'],
    mult:['Multiplicaciones','Estimá primero. Separá los productos parciales y verificá las llevadas.'],
    dec:['Multiplicar decimales','Multiplicá sin coma y recuperá el número de cifras decimales. Estimá si el resultado es razonable.'],
    div:['Cociente y resto','Dividendo = divisor × cociente entero + resto; el resto es menor que el divisor.'],
    difference:['Interpretá la diferencia','Escribí el minuendo menos el sustraendo; si falta un término, deshacé la operación y comprobá.'],
    ask:['Leé la pregunta','Subrayá qué cantidad, fracción o unidad se pide. Contestá con esa unidad.'],
    verb:['Verbos','Identificá sujeto y tiempo; indicá modo, persona y número. Él cantaba / ellos cantaban.'],
    news:['Noticia','Volanta anticipa; título presenta; bajada o copete amplía; subtítulo interno organiza; epígrafe explica la imagen; fuente indica origen.'],
    quotes:['Comillas','Delimitan palabras textuales. Ejemplo: Ana dijo: "Llegamos temprano".'],
    point:['Tipos de punto','Seguido separa oraciones del párrafo; aparte separa párrafos; final cierra el texto.'],
    si:['Si y sí','Si bien = aunque, sin tilde; si condicional tampoco. Sí afirmativo lleva tilde.'],
    shadow:['Figuras sombreadas','Identificá el entero, contá todas las partes iguales y después las sombreadas.'],
    units:['Unidades','Convertí antes de operar; escribí la unidad solicitada en la respuesta final.'],
    tri:['Triángulos','Los ángulos interiores suman 180°; equilátero: 60° cada uno; isósceles: dos ángulos iguales.'],
    conv:['Conversiones','1 m = 100 cm; 1 km = 1000 m; 1° = 60′.'],
    con:['Conectores','Porque: causa; por lo tanto: consecuencia; aunque: concesión; además: adición; después: tiempo.'],
    story:['Historia','Título si se pide, inicio, conflicto y desenlace. Mantené narrador y tiempos, conectores, recursos y ortografía.'],
    dialog:['Diálogos','Dos puntos y comillas dobles tras el verbo de decir. Abrí y cerrá interrogación o exclamación dentro de las comillas.'],
    finish:['Antes de entregar','Releé la consigna, comprobá cálculos y unidades; revisá tildes, signos, presentación y requisitos.']
  };return [...new Set([...focus,'tri','conv','con','story','dialog','finish'])].map(k=>bank[k]).filter(Boolean);}
  function paperReport(p){
    const cfg=paper(p);
    const list=(title,arr)=>'<h4>'+escape(title)+'</h4><ul>'+((arr||[]).map(x=>'<li>'+escape(x)+'</li>').join('')||'<li>Sin registro adicional.</li>')+'</ul>';
    return '<section class="rb-work"><h3>Mapa pedagógico individual · 6/12/2026</h3>'+(cfg?'<p>Fuente: dos simulacros en papel, modelo 2024. Evidencia cualitativa; no se convierte en dominio digital.</p>'+list('Fortalezas',cfg.strengths)+list('Dificultades observadas y tipo de error',cfg.observed)+list('Comprobaciones, no debilidades',cfg.pending)+list('Criterios de corrección',cfg.caveats):'<p>No se encontró la evidencia de papel sincronizada. No se infieren dificultades.</p>')+
    '<h4>Evidencia digital nueva</h4><p>Una respuesta correcta no acredita dominio. Las respuestas abiertas requieren revisión adulta.</p><div style="overflow:auto"><table><thead><tr><th>Contenido</th><th>Estado</th><th>Registros</th><th>Autónomos</th></tr></thead><tbody>'+genericOrder.map(topic=>{const st=finalStatus(topic,p);return '<tr><td>'+escape(topicNames[topic])+'</td><td>'+escape(st.state)+'</td><td>'+st.attempts+' ('+st.good+' favorables, '+st.bad+' para revisar, '+st.pending+' sin revisar)</td><td>'+st.autonomous+'</td></tr>';}).join('')+'</tbody></table></div><h4>Próxima práctica</h4><p>'+escape([finalNext('personal',p),finalNext('check',p)].filter(Boolean).map(t=>topicNames[t.topic]).join(' · ')||'Descanso o tips, según el día.')+'</p></section>';
  }

  writerTasks.push(...finalWriting); tasks.push(...finalBank,...finalWriting);
  groups.push({id:'personal',title:'Mi práctica de hoy',icon:'✦',desc:'Circuito breve'}, {id:'check',title:'Desafíos de comprobación',icon:'✓',desc:'Actividades variadas'});
  const day=86400000,byId=new Map(tasks.map(t=>[t.id,t]));
  const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modes={guiada:'Paso a paso',parcial:'Una orientación',autonoma:'Por tu cuenta'};
  const stageLabels=['¿Qué datos te da el problema?','¿Qué necesitás averiguar?','¿Qué operaciones harías y en qué orden?'];
  const readPath=p=>p?.belgranoPath||{answers:{},reviews:{}};
  const records=p=>readPath(p).answers||{};
  const retDue=(t,p,now=Date.now())=>Boolean(t.anchor&&records(p)[t.anchor]&&now-Number(records(p)[t.anchor].at)>=3*day);
  function nextTask(group,p,now=Date.now()){
    if(group==='personal'||group==='check')return finalNext(group,p,now);
    return tasks.find(t=>t.group===group&&!records(p)[t.id]&&(group!=='ret'||retDue(t,p,now))&&(!t.rewriteOf||(records(p)[t.rewriteOf]&&readPath(p).reviews?.[t.rewriteOf])))||null;
  }
  function recommend(pid,p,now=Date.now()){
    if(nextTask('ret',p,now))return 'ret';
    if(!nextTask('mix',p,now)){const next=[1,2,3,4].map(n=>'think'+n).find(g=>nextTask(g,p,now));if(next)return next;}
    const priority=pid==='p2'?['geo','sex','frac','dec','mix','think1','think2','think3','think4','lang']:['frac','geo','dec','sex','mix','think1','think2','think3','think4','lang'];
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
    if(t.questions){
      const responses=t.questions.map((q,i)=>({prompt:q.prompt,source:q.source||'',points:q.points,answer:String(draft['q'+i]||'').slice(0,12000)}));
      if(!responses.some(r=>r.answer.trim()))return null;
      return {id:t.id,group:t.group,at:now,mode:'autonoma',school:t.school,area:t.area,answer:responses.map((r,i)=>(i+1)+'. '+r.prompt+'\n'+(r.answer.trim()?r.answer:'[Sin responder]')).join('\n\n'),responses,correct:null,autonomous:true,hintUsed:false,reasoning:{},durationMs:Math.max(0,now-Number(draft.startedAt||now)),reviewPending:true};
    }
    const raw=t.group==='writer'?String(draft.answer??''):String(draft.answer??'').slice(0,12000);
    const answer=t.format==='pair'?[draft.answer||'',draft.answer2||'']:t.group==='writer'?raw:raw.trim();
    const result=evaluate(t,answer);
    if(!result.valid)return null;
    const text=k=>String(draft[k]??'').trim().slice(0,1200);
    if(t.pedagogy&&t.format!=='open'&&!text('plan'))return null;
    if(t.mode==='guiada'&&t.group!=='lang'&&t.group!=='writer'&&(!text('data')||!text('goal')||!text('plan')))return null;
    return {id:t.id,group:t.group,at:now,mode:t.mode,hintUsed:Boolean(draft.hintUsed),answer,
      correct:result.correct,autonomous:t.mode==='autonoma'&&!draft.hintUsed,reasoning:{data:text('data'),goal:text('goal'),plan:text('plan')},
      durationMs:Math.max(0,now-Number(draft.startedAt||now)),reviewPending:true,...(t.rewriteOf?{rewriteOf:t.rewriteOf}:{} )};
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
  let workspace=null,adultPaperProfile=null;
  function reset(root){workspace=null;adultPaperProfile=null;if(root){root.innerHTML='';root.onclick=null;root.oninput=null;root.onchange=null;}}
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
  const writingTips=[
    ['Cumplí la consigna','Antes de escribir, marcá extensión, género, recursos, título y si pide o prohíbe diálogo.'],
    ['Inicio → nudo → desenlace','Quién, dónde y cuándo → qué problema aparece y qué hace el personaje → cómo se resuelve.'],
    ['Mostrá lo que pasa','En vez de «tenía miedo»: «Su corazón latía como un tambor». Comparación: como un tambor.'],
    ['Personificación e imágenes sensoriales','«La luna espiaba por la ventana» da una acción humana a la luna. «Olía a tierra mojada» es una imagen olfativa.'],
    ['Diálogo','Martina preguntó: "¿Quién dejó la llave?". Usá dos puntos y comillas dobles cuando corresponda.'],
    ['Conectores y verbos','Alterná luego, mientras, sin embargo, porque, por eso. Mantené el narrador y los tiempos verbales.'],
    ['Revisá','Leé en voz baja, buscá repeticiones, tildes, mayúsculas y signos. En papel, comprobá sangría, letra y renglones.']
  ];
  const writingChecks=['Volví a leer la consigna y cumplí los pedidos.','El título, si lo piden, se relaciona con la historia.','El conflicto y el desenlace tienen sentido.','Mantuve el narrador y los tiempos verbales.','Usé conectores y recursos expresivos pertinentes.','Revisé diálogos y signos según la consigna.','Busqué repeticiones, tildes y errores ortográficos.','Comprobé los renglones y la presentación en el cuaderno.'];
  function checklistHtml(d){return '<details class="rb-report-row"><summary>Antes de entregar: revisá tu texto</summary><div class="rb-options">'+writingChecks.map((label,i)=>'<label><input type="checkbox" data-rb-field="check'+i+'"'+(d['check'+i]?' checked':'')+'> '+escape(label)+'</label>').join('')+'</div><p><small>Es una guía de revisión; no suma ni resta puntos.</small></p></details>';}
  function tipsHtml(){return '<div class="rb-personal-feedback">'+writingTips.map(([title,body])=>'<h4>'+escape(title)+'</h4><p>'+escape(body)+'</p>').join('')+'</div>';}
  function openAnswerHtml(t,r){
    if(!t.questions)return '<p class="rb-written">'+escape(r.answer)+'</p>';
    return r.responses?.length?'<div class="rb-open-responses">'+r.responses.map((q,i)=>'<h4>'+escape((i+1)+'. '+q.prompt)+'</h4><p class="rb-written">'+escape(q.answer?.trim()?q.answer:'Sin responder')+'</p>').join('')+'</div>':'<p class="rb-written">'+escape(r.answer)+'</p>';
  }
  function studentWritten(t,r,review){
    const f=review?.feedback;
    return '<div class="rb-solution"><strong>Tu entrega</strong>'+openAnswerHtml(t,r)+'</div>'+
      (f&&typeof f==='object'?'<section class="rb-personal-feedback"><h4>Lo que hiciste bien</h4><p>'+escape(f.good)+'</p><h4>Para seguir aprendiendo</h4><p>'+escape(f.improve)+'</p>'+(Array.isArray(f.steps)?'<ol>'+f.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol>':'')+'</section>':'<p>Tu entrega está guardada y espera una devolución. No tiene una nota automática.</p>');
  }

  function thinkingVisual(v){
    if(!v)return '';
    const fig=(body,caption)=>'<figure class="rb-explain-visual"><svg viewBox="0 0 320 120" role="img" aria-label="'+escape(caption)+'" style="max-width:420px;width:100%;height:auto">'+body+'</svg><figcaption>'+escape(caption)+'</figcaption></figure>';
    const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="currentColor" font-size="12">'+escape(t)+'</text>';
    if(v.type==='table')return '<figure class="rb-explain-visual"><table style="width:100%;border-collapse:collapse"><tbody>'+v.rows.map(row=>'<tr>'+row.map(cell=>'<td style="border:1px solid #a6b5c6;padding:7px">'+escape(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table><figcaption>Organizá los datos para comprobar.</figcaption></figure>';
    if(v.type==='bar'){const w=300/v.parts;return fig(Array.from({length:v.parts},(_,i)=>'<rect x="'+(10+i*w)+'" y="32" width="'+(w-3)+'" height="44" rx="4" fill="'+(i<v.selected?'#3779b9':'#8c9fb4')+'"/><text x="'+(10+i*w+(w-3)/2)+'" y="58" text-anchor="middle" fill="white" font-size="12">'+escape(v.unit)+'</text>').join(''),v.label);}
    if(v.type==='timeline'){const step=280/(v.labels.length-1);return fig('<path d="M20 58 H300" stroke="currentColor" stroke-width="2"/>'+v.labels.map((l,i)=>'<circle cx="'+(20+i*step)+'" cy="58" r="5" fill="#3779b9"/>'+label(20+i*step,43,l)).join(''),v.caption);}
    if(v.type==='seats')return fig(v.counts.map((n,i)=>'<g transform="translate('+(10+i*61)+',15)"><rect width="52" height="75" rx="6" fill="none" stroke="currentColor"/>'+Array.from({length:v.capacity},(_,j)=>'<rect x="'+(7+j%4*10)+'" y="'+(10+Math.floor(j/4)*9)+'" width="7" height="6" rx="1" fill="'+(j<n?'#3779b9':'#b7c0ca')+'"/>').join('')+label(26,88,n)+'</g>').join(''),'Cinco vehículos: cuatro completos y uno con dos estudiantes.');
    if(v.type==='patio')return fig('<rect x="80" y="15" width="160" height="90" fill="#3779b933" stroke="currentColor" stroke-width="2"/><rect x="80" y="15" width="60" height="30" fill="#ca8e45" stroke="currentColor"/>'+label(110,34,'6 m²')+label(184,72,'42 m²')+label(160,12,'8 m')+label(64,64,'6 m'),'Patio de 8 m por 6 m; cantero de 3 m por 2 m en una esquina.');
    if(v.type==='joined')return fig('<path d="M90 105 V45 H150 L180 5 L210 45 H270 V105 H90 Z" fill="none" opacity="0"/><path d="M100 110 V50 L130 8 L160 50 V110 Z" fill="#3779b933" stroke="currentColor" stroke-width="2.5"/><path d="M100 50 H160" stroke="#ca8e45" stroke-width="2.5" stroke-dasharray="5 3"/>'+label(130,44,'común')+label(130,86,'6 cm'),'Cinco lados exteriores de 6 cm; el lado común no se cuenta.');
    return '';
  }
  function thinkingFeedback(t){
    const f=t.pedagogy;
    return '<section class="rb-personal-feedback"><h4>Una forma de resolverlo</h4>'+thinkingVisual(f.visual)+'<ol>'+f.steps.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ol><h4>Comprobación</h4><p>'+escape(f.check)+'</p><h4>Un error frecuente</h4><p>'+escape(f.trap)+'</p><h4>Para otros problemas</h4><p>'+escape(f.transfer)+'</p></section>';
  }

  function studentFeedback(t,r,review){
    if(t.group==='writer'||t.group==='exam')return studentWritten(t,r,review);
    const f=review?.feedback;
    const answer=Array.isArray(r.answer)?r.answer.join(' · '):r.answer;
    if(t.pedagogy)return '<div class="rb-solution"><strong>Tu respuesta</strong><p class="rb-written">'+escape(answer)+'</p>'+(r.reasoning?.plan?'<strong>Cómo lo pensaste</strong><p class="rb-written">'+escape(r.reasoning.plan)+'</p>':'')+'</div>'+thinkingFeedback(t)+(f&&typeof f==='object'?'<section class="rb-personal-feedback"><h4>Tu devolución personal</h4><p>'+escape(f.good)+'</p><p>'+escape(f.improve)+'</p>'+(Array.isArray(f.steps)?'<ol>'+f.steps.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ol>':'')+'</section>':t.format==='open'?'<p>Compará tu explicación con este modelo. Tu respuesta queda pendiente de revisión individual, sin nota automática.</p>':'');
    return '<div class="rb-solution"><strong>Tu respuesta</strong><p>'+escape(answer)+'</p></div>'+
      (f&&typeof f==='object'?'<section class="rb-personal-feedback"><h4>Lo que hiciste bien</h4><p>'+escape(f.good)+'</p><h4>Para seguir aprendiendo</h4><p>'+escape(f.improve)+'</p><h4>Una forma de resolverlo</h4>'+solutionVisual(t)+(Array.isArray(f.steps)?'<ol>'+f.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol>':'<p>'+escape(t.solution)+'</p>')+'</section>':
      '<div class="rb-solution"><strong>'+(t.format==='open'?'Qué revisar':'Una forma de resolverlo')+'</strong>'+solutionVisual(t)+'<p>'+escape(t.solution)+'</p></div>');
  }
  // Calendario final: no altera el motor de registros ni los identificadores históricos.
  const weekDays=[
    {n:5,name:'Sábado',title:'Preparación',slots:[['Después de scout','Simulacros opcionales',['MA','LA']],['Alternativas de práctica','Elegí según el tiempo disponible',['week-frac','week-geo','week-interview','week-lang']]]},
    {n:6,name:'Domingo',title:'Primera evaluación',slots:[['Mañana','Dos simulacros completos',['MB','LB']],['Siesta','Devoluciones y refuerzos',['reviews','suggested','week-frac','week-geo','week-calc','week-interview','week-lang','week-reading']],['Noche (opcional)','Consolidación breve',['week-lang','week-calc']]]},
    {n:7,name:'Lunes',title:'Segunda evaluación',slots:[['Mañana','Dos simulacros nuevos',['MC','LC']],['Siesta','Revisá y recuperá aprendizajes',['reviews','personal','check','writer','tips']],['Noche (opcional)','Repaso liviano',['tips']]]},
    {n:8,name:'Martes',title:'Refuerzo personalizado',slots:[['Mañana','Elegí los temas que necesitás afianzar',['reviews','personal','check','writer','tips']]]},
    {n:9,name:'Miércoles',title:'Consolidación',slots:[['Mañana','Profesora particular',[]],['Siesta','Un desafío breve',['personal','check','tips']],['Tarde','Cursillo',[]],['Noche','Repaso liviano',['tips','reviews']]]},
    {n:10,name:'Jueves',title:'Último repaso',slots:[['Mañana','Profesora particular',[]],['Siesta','Práctica corta de contenidos conocidos',['tips','reviews']],['Tarde','Cursillo',[]],['Noche','Consejos para mañana',['tips']]]},
    {n:11,name:'Viernes',title:'¡Llegó el día!',slots:[['Mañana','Confiá en todo lo que aprendiste. Leé con calma y hacé lo mejor que puedas.',['tips']]]}
  ];
  function calendarDay(now){try{const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Argentina/Cordoba',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(now));const part=k=>date.find(x=>x.type===k)?.value;const iso=part('year')+'-'+part('month')+'-'+part('day');return iso<'2026-12-05'?5:iso>'2026-12-11'?11:Number(part('day'));}catch{return 5;}}
  function weekSuggest(pid,p,now){const order=pid==='p2'?['week-calc','week-frac','week-geo','week-lang','week-interview','week-reading']:['week-frac','week-geo','week-calc','week-lang','week-interview','week-reading'];const path=readPath(p);const candidates=order.filter(g=>nextTask(g,p,now));const related={'week-frac':['frac','week-frac'],'week-geo':['geo','sex','week-geo'],'week-calc':['dec','mix','think1','think2','think3','think4','week-calc'],'week-lang':['lang','week-lang'],'week-interview':['week-interview'],'week-reading':['week-reading']};const score=g=>{const rows=Object.values(records(p)).filter(r=>related[g].includes(r.group)).sort((a,b)=>b.at-a.at).slice(0,6);return rows.reduce((n,r)=>n+(r.correct===false?2:0)+(Object.values(path.reviews?.[r.id]||{}).includes('revisar')?2:0),0);};return candidates.sort((a,b)=>score(b)-score(a))[0]||recommend(pid,p,now);}
  const examNames={MA:'Matemática A',LA:'Lengua A',MB:'Matemática B',LB:'Lengua B',MC:'Matemática C',LC:'Lengua C'};
  const finalTips=[['Antes de responder','Leé toda la consigna. Identificá qué se pide y cómo hay que responder: escribir, marcar, transcribir o justificar.'],['Matemática','Anotá los cálculos. Si hay fracciones, identificá el entero; si hay un perímetro, seguí el contorno exterior. Revisá unidades y operaciones.'],['Lengua','Volvé al texto para verificar información. Si piden un ejemplo, escribí uno. Revisá tildes, mayúsculas, verbos y signos.'],['Entrevista','Relacioná preguntas y respuestas con el texto; respetá título, bajada y epígrafe cuando se soliciten.'],['Al entregar','Comprobá que no queden consignas sin leer y que tu letra sea legible.']];
  function weekHtml(w,pid,p,now){const today=calendarDay(now),chosen=weekDays.find(d=>d.n===(w.weekDay||today))||weekDays[0];const sug=weekSuggest(pid,p,now);
    if(today>=11)return '<section class="rb-week"><h3>¡Llegó el día!</h3><p>Confiá en todo lo que aprendiste. Leé con calma y hacé lo mejor que puedas.</p>'+button('week-tips','Ayudamemoria opcional')+'</section>';
    const action=id=>{if(examNames[id])return '<a class="secondary-button rb-week-exam" href="./semana-belgrano-simulacros.html?desde=app&amp;v=2&amp;release=6.60.2&amp;modelo='+id+'">'+examNames[id]+' · 100 puntos</a>';if(id==='reviews')return button('reviews','Mis devoluciones');if(id==='tips')return button('week-tips','Consejos para el examen');if(id==='writer')return button('writer','Taller de producción escrita');if(id==='suggested')return sug?button('start','Práctica sugerida',sug,true):'';const g=groups.find(x=>x.id===id);return g&&nextTask(id,p,now)?button('start',g.title,id):'';};
    return '<section class="rb-week"><p class="eyebrow">5 al 11 de diciembre · Ingreso 2027</p><h3>Semana Belgrano</h3><p>Elegí el momento de hoy. Las prácticas son alternativas: no hace falta hacerlas todas.</p><div class="rb-week-days" role="group" aria-label="Elegir jornada">'+weekDays.map(d=>'<button type="button" class="secondary-button" data-rb-action="week-day" data-rb-value="'+d.n+'" aria-pressed="'+(d.n===chosen.n)+'">'+d.name+' '+d.n+(d.n===today?' · Hoy':'')+'</button>').join('')+'</div><h4>'+chosen.name+' '+chosen.n+' · '+chosen.title+'</h4>'+chosen.slots.map(([time,label,ids])=>'<div class="rb-week-slot"><p class="eyebrow">'+escape(time)+'</p><strong>'+escape(label)+'</strong><div class="rb-week-actions">'+ids.map(action).join('')+'</div>'+(ids.length&&ids.every(id=>!action(id))?'<p>Podés leer tus devoluciones o descansar.</p>':'')+'</div>').join('')+'<p><small>Si hiciste un simulacro en papel, no hace falta volver a resolverlo en pantalla. Entregalo a una persona adulta para la corrección.</small></p></section>';}
  function render(root,pid,profile,commit,now=Date.now()){
    if(!root)return;
    if(!['p1','p2'].includes(pid)||!profile){reset(root);root.innerHTML='<p class="panel">Elegí un perfil individual para trabajar a tu ritmo.</p>';return;}
    if(!workspace||workspace.pid!==pid)workspace={pid,group:null,taskId:null,step:0,drafts:Object.create(null),feedback:null,showReviews:false,showWriter:false,showExams:false};
    const w=workspace;
    const requested=root.dataset?.openExam;
    if(requested){delete root.dataset.openExam;w.taskId=null;w.group=null;w.showReviews=false;w.showWriter=false;w.showExams=true;w.examFilter=requested;}
    const current=()=>byId.get(w.taskId);
    const draft=()=>w.drafts[w.taskId]||(w.drafts[w.taskId]={startedAt:Date.now()});
    function start(group){
      if((group==='personal'||group==='check')&&calendarDay(now)>=10)return;
      if(!groups.some(g=>g.id===group))return;
      const t=nextTask(group,profile,now);w.group=group;w.taskId=t?.id||null;w.step=0;w.feedback=null;w.showReviews=false;w.showWriter=false;w.showExams=false;draw();
    }
    function draw(){
      const t=current();
      if(w.showWeekTips&&!t){root.innerHTML='<article class="rb-work">'+button('home','← Volver a Semana Belgrano')+'<h3>Consejos para el examen</h3>'+[...selectedTips(profile),...finalTips].map(([title,body])=>'<h4>'+escape(title)+'</h4><p>'+escape(body)+'</p>').join('')+'</article>';return;}
      if(w.showWriter&&!t){
        root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'</div><h3>Taller de escritores</h3><p>Aprendé, imaginá, escribí y mejorá. Una historia por vez.</p><details class="rb-report-row"><summary>Secretos de escritura y lista de revisión</summary>'+tipsHtml()+'</details>'+
          writerTasks.map(task=>{const existing=records(profile)[task.id],locked=task.rewriteOf&&(!records(profile)[task.rewriteOf]||!readPath(profile).reviews?.[task.rewriteOf]);return '<section class="rb-card"><h4>'+escape(task.title)+'</h4><p>'+escape(locked?'Disponible después de la devolución de tu primera versión.':existing?'Tu texto está guardado.':'Prepará tu texto con tus propias palabras.')+'</p>'+button('written',existing?'Leer mi entrega':locked?'Esperando devolución':'Abrir actividad',task.id,false,Boolean(locked))+'</section>';}).join('')+'</article>';
        return;
      }
      if(w.showExams&&!t){
        const list=openExams.filter(task=>task.school==='belgrano'&&(!w.examFilter||task.school+'-'+task.area===w.examFilter));
        root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'</div><h3>Simulacros abiertos</h3><p>Consignas originales de entrenamiento. Escribí las respuestas, resolvé en papel cuando haga falta y entregá para recibir una devolución. Sin opciones ni nota automática.</p>'+
          (w.examFilter?button('all-exams','Ver todos los simulacros'):'')+list.map(task=>'<section class="rb-card"><h4>'+escape(task.title)+'</h4><p>'+task.questions.length+' consignas · revisión posterior</p>'+button('written',records(profile)[task.id]?'Leer mi entrega':'Comenzar',task.id,true)+'</section>').join('')+'</article>';
        return;
      }
      if(w.showReviews&&!t){
        const rows=Object.values(records(profile)).filter(r=>byId.has(r.id)).sort((a,b)=>b.at-a.at);
        root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'</div><h3>Mis devoluciones</h3><p>Volvé a leer lo que resolviste, sin repetir actividades.</p>'+
          (rows.length?rows.map(r=>{const task=byId.get(r.id),review=readPath(profile).reviews?.[r.id];return '<details class="rb-report-row"><summary>'+escape(task.title||task.prompt)+'</summary>'+studentFeedback(task,r,review)+'</details>';}).join(''):'<p>Tus devoluciones aparecerán después de guardar una actividad.</p>')+'</article>';
        return;
      }
      if(!t){
        const rec=recommend(pid,profile,now);
        const recGroup=groups.find(g=>g.id===rec);
        const visitor=typeof window!=='undefined'&&window.INGRESO_ACCESS_MODE==='visitor';
        if(!visitor&&calendarDay(now)>=11){root.innerHTML=weekHtml(w,pid,profile,now);return;}
        root.innerHTML=(visitor?'':weekHtml(w,pid,profile,now)+finalPanel(profile,now)+'<details class="rb-extra"><summary>Más prácticas y recursos</summary>')+'<div class="rb-recommend"><p class="eyebrow">Tu recorrido de hoy</p><h3>'+(recGroup?'Una propuesta para hoy: '+escape(recGroup.title):'¡Buen trabajo!')+'</h3><p>'+(recGroup?'Elegí uno o dos momentos cortos de práctica. Podés alternar con Lengua y parar cuando lo necesites.':'Ya recorriste las actividades disponibles. Podés consultar Temas o hacer un simulacro.')+'</p>'+(recGroup?button('start','Empezar práctica sugerida',rec,true):'')+'</div>'+
          '<div class="rb-review-entry">'+button('reviews','Mis devoluciones')+button('writer','Taller de escritores')+button('exams','Simulacros abiertos')+'</div><details class="rb-work"><summary><strong>Repaso del programa Belgrano</strong></summary><p>Elegí uno o dos temas por día. No hace falta repetir todo.</p><h4>Matemática</h4><p>Naturales, operaciones e inversas, divisibilidad, primos, MCM y DCM · fracciones y decimales (multiplicar y dividir decimales por naturales) · proporcionalidad directa · clasificación de ángulos, triángulos y polígonos convexos · propiedades de rectángulos, rombos y cuadrados · perímetros · problemas. Los contenidos adicionales del banco quedan disponibles como complemento.</p><h4>Lengua</h4><p>Comprensión literal e inferencial · géneros, tramas y funciones · conectores y referentes · clases de palabras y verbos · oraciones unimembres y bimembres · paratextos · ortografía y puntuación · elementos de la trama, comparación y personificación. La escritura de historias y entrevistas es práctica integradora, no un formato de examen confirmado.</p><p>Para repasar un tema puntual, entrá a Temas; para practicar una historia, entrá a Taller de escritores.</p></details><div class="rb-grid">'+groups.filter(g=>!['personal','check'].includes(g.id)).map(g=>{
            const next=nextTask(g.id,profile,now);
            return '<article class="rb-card"><span class="rb-icon" aria-hidden="true">'+escape(g.icon)+'</span><h3>'+escape(g.title)+'</h3><p>'+escape(g.desc)+'</p>'+
              button('start',next?'Practicar':g.id==='ret'?'Disponible más adelante':'Actividad realizada',g.id,false,!next)+'</article>';
          }).join('')+'</div>'+(visitor?'':'</details>');
        if(w.group)root.insertAdjacentHTML('afterbegin','<p class="rb-message">Podés elegir otra actividad o descansar. No hace falta repetir lo que ya hiciste.</p>');
        return;
      }
      const rec=records(profile)[t.id]||w.feedback;
      if(rec&&(t.group==='writer'||t.group==='exam')){
        root.innerHTML='<article class="rb-work"><p class="eyebrow">Entrega guardada</p><h3>'+escape(t.title)+'</h3>'+studentWritten(t,rec,readPath(profile).reviews?.[t.id])+button(t.group==='writer'?'writer':'exams','Volver a las actividades')+'</article>';
        return;
      }
      if(rec){
        const msg=rec.correct===null?(t.pedagogy?'¡Respuesta guardada! Compará tu razonamiento con el modelo.':'Texto guardado para leer en familia.'):rec.correct?'¡Bien resuelto!':'Guardaste tu intento. Revisá el procedimiento y comparalo con tu forma de resolver.';
        root.innerHTML='<article class="rb-work"><p class="eyebrow">Devolución</p><h3>'+escape(msg)+'</h3><p>'+escape(t.prompt)+'</p>'+diagram(t)+
          studentFeedback(t,rec,readPath(profile).reviews?.[t.id])+'<p>Tu respuesta quedó guardada. No necesitás volver a hacer este ejercicio.</p><div class="rb-actions">'+button('home','Volver al recorrido')+button('next',t.personal?'Otra consigna':'Otro problema',t.group,true,!nextTask(t.group,profile,now))+'</div></article>';
        return;
      }
      const d=draft(),guided=t.mode==='guiada'&&t.group!=='lang'&&t.group!=='writer',pre=guided&&w.step<3;
      if(t.group==='writer'||t.group==='exam'){
        const prior=t.rewriteOf?records(profile)[t.rewriteOf]:null;
        const fields=t.questions?t.questions.map((q,i)=>'<section class="rb-exam-question"><h4>'+escape((i+1)+'. '+q.prompt)+'</h4>'+(q.source?'<blockquote class="rb-reading">'+escape(q.source)+'</blockquote>':'')+'<label class="rb-field">Tu respuesta<textarea rows="'+(q.points>=30?'14':'4')+'" maxlength="12000" data-rb-field="q'+i+'">'+escape(d['q'+i]||'')+'</textarea></label></section>').join(''):'<label class="rb-field">Tu texto (incluí el título si se pide)<textarea rows="16" data-rb-field="answer">'+escape(d.answer||'')+'</textarea></label>';
        root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button(t.group==='writer'?'writer':'exams','← Volver a las actividades')+'</div><h3>'+escape(t.title)+'</h3><p>'+escape(t.prompt)+'</p>'+(t.source?'<blockquote class="rb-reading">'+escape(t.source)+'</blockquote>':'')+
          (t.guided?'<details class="rb-report-row"><summary>Antes de escribir: organizá las ideas</summary><p>¿Quién protagoniza la historia? ¿Qué problema aparece? ¿Qué hace para resolverlo? ¿Cómo termina?</p>'+tipsHtml()+'</details>':'')+
          (prior?'<details class="rb-report-row"><summary>Consigna original, primera versión y devolución</summary><p>'+escape(byId.get(t.rewriteOf).prompt)+'</p>'+(byId.get(t.rewriteOf).source?'<blockquote class="rb-reading">'+escape(byId.get(t.rewriteOf).source)+'</blockquote>':'')+studentWritten(byId.get(t.rewriteOf),prior,readPath(profile).reviews?.[t.rewriteOf])+'</details>':'')+
          fields+(t.group==='writer'?checklistHtml(d):'')+'<p class="rb-error" role="status"></p>'+button('submit',t.group==='exam'?'Entregar simulacro':'Guardar texto',t.id,true)+'<p><small>'+ (t.questions?'Las respuestas en blanco quedarán registradas como tales.':'La cantidad de renglones se comprueba en el cuaderno; el ancho de pantalla puede variar.')+' Tu texto queda guardado al entregar. Si volvés sin entregar, se conserva mientras sigas en este perfil y sesión.</small></p></article>';
        return;
      }
      const field=(key,label,large=false)=>'<label class="rb-field">'+escape(label)+(large?'<textarea data-rb-field="'+key+'" rows="4" maxlength="1200" placeholder="Escribí con tus palabras">'+escape(d[key]||'')+'</textarea>':'<input data-rb-field="'+key+'" inputmode="decimal" type="text" autocomplete="off" maxlength="40" value="'+escape(d[key]||'')+'">')+'</label>';
      let form='';
      if(pre)form=field(['data','goal','plan'][w.step],stageLabels[w.step],true)+'<small>Podés hacer un esquema en papel y anotar acá lo esencial.</small>';
      else if(t.format==='open')form='<label class="rb-field">'+(t.pedagogy?'Escribí tu respuesta y explicá cómo lo pensaste':'Tu texto')+'<textarea rows="7" maxlength="6000" data-rb-field="answer">'+escape(d.answer||'')+'</textarea></label>';
      else if(t.format==='choice')form='<div class="rb-options">'+t.options.map(o=>'<label><input type="radio" name="rb-choice" data-rb-field="answer" value="'+escape(o)+'"'+(d.answer===o?' checked':'')+'> '+escape(o)+'</label>').join('')+'</div>';
      else{
        if(t.mode==='parcial')form+=field('plan','¿Cómo lo resolverías? Anotá una idea o las cuentas (opcional).',true);
        if(t.format==='pair')form+=field('answer',t.labels[0])+field('answer2',t.labels[1]);
        else form+=field('answer',t.personal?'Resultado numérico (anotá la unidad en el procedimiento, si corresponde)':'Tu resultado (sin unidad; podés usar coma decimal)');
        if(t.mode==='autonoma')form+=field('plan',t.pedagogy?'Anotá tus cuentas y cómo lo pensaste (obligatorio). Podés hacerlo primero en papel.':'Si querés, anotá cómo lo pensaste. También podés resolver en papel.',true);
      }
      // Do not expose a topic or solution to the learner before submission in mixed practice.
      root.innerHTML='<article class="rb-work"><div class="rb-toolbar">'+button('home','← Volver al recorrido')+'<span>'+escape(modes[t.mode])+'</span></div>'+
        (guided?'<p class="rb-step">Paso '+(w.step+1)+' de 4 · '+(pre?'Pensá el problema':'Calculá y comprobá')+'</p>':'<p class="eyebrow">'+(t.group==='mix'||t.group==='ret'?'Pensá el problema':escape(groups.find(g=>g.id===t.group).title))+'</p>')+
        (t.source?'<blockquote class="rb-reading">'+escape(t.source)+'</blockquote>':'')+'<h3>'+escape(t.prompt)+'</h3>'+diagram(t)+form+
        (d.hintUsed&&t.hint?'<p class="rb-hint">'+escape(t.hint)+'</p>':'')+
        '<p class="rb-error" role="status"></p><div class="rb-actions">'+(guided&&w.step>0?button('prev','Anterior'):'')+
        ((t.mode!=='autonoma'||t.personal)&&t.hint&&!d.hintUsed?button('hint','Dame una pista'):'')+
        button(pre?'step':'submit',pre?'Siguiente':t.pedagogy?'Entregar y ver explicación':t.format==='open'?'Guardar texto':'Comprobar',t.id,true)+'</div><small>Podés parar cuando quieras. El trabajo guardado se conserva.</small></article>';
    }
    function input(e){const el=e.target;if(!el?.dataset?.rbField||!current()||records(profile)[w.taskId])return;draft()[el.dataset.rbField]=el.type==='checkbox'?el.checked:el.value;}
    root.oninput=input;root.onchange=input;
    root.onclick=e=>{
      const el=e.target?.closest?.('[data-rb-action]');if(!el||el.disabled)return;
      const action=el.dataset.rbAction,value=el.dataset.rbValue;
      if(action==='week-day'){w.weekDay=Number(value);draw();return;}
      if(action==='week-tips'){w.taskId=null;w.showWeekTips=true;w.showReviews=false;w.showWriter=false;w.showExams=false;draw();return;}
      w.showWeekTips=false;
      if(action==='start'||action==='next')return start(value);
      if(['reviews','writer','exams','all-exams'].includes(action)){w.taskId=null;w.group=null;w.feedback=null;w.showReviews=action==='reviews';w.showWriter=action==='writer';w.showExams=action==='exams'||action==='all-exams';if(action==='all-exams')w.examFilter=null;draw();return;}
      if(action==='written'){const task=byId.get(value);if(!task||!['writer','exam'].includes(task.group)||(task.group==='exam'&&task.school!=='belgrano'&&!records(profile)[task.id])||(task.rewriteOf&&(!records(profile)[task.rewriteOf]||!readPath(profile).reviews?.[task.rewriteOf])))return;w.taskId=value;w.group=task.group;w.feedback=null;draw();return;}
      if(action==='home'){w.taskId=null;w.group=null;w.feedback=null;w.showReviews=false;w.showWriter=false;w.showExams=false;w.examFilter=null;draw();return;}
      const t=current();if(!t||records(profile)[t.id]||w.feedback)return;
      const d=draft();
      if(action==='hint'&&(t.mode!=='autonoma'||t.personal)&&t.hint){d.hintUsed=true;draw();return;}
      if(action==='prev'&&w.step>0){w.step--;draw();return;}
      const error=msg=>{const node=root.querySelector('.rb-error');if(node)node.textContent=msg;};
      if(action==='step'&&t.mode==='guiada'&&w.step<3){
        if(!String(d[['data','goal','plan'][w.step]]||'').trim())return error('Anotá una idea para seguir; puede ser breve.');
        w.step++;draw();return;
      }
      if(action==='submit'){
        const rec=makeRecord(t,d);
        if(!rec)return error(t.pedagogy&&t.format!=='open'&&!String(d.plan||'').trim()?'Anotá cómo lo pensaste antes de entregar.':'Completá la respuesta antes de guardarla.');
        if(commit('answer',t.id,rec)!==true)return error('No se guardó. Revisá el perfil activo y volvé a intentar.');
        // commit persists to the current profile; this view keeps its feedback until the student chooses to continue.
        w.feedback=rec;delete w.drafts[t.id];draw();
      }
    };
    draw();
  }
  const reviewValues=['sin_evidencia','logrado','en_desarrollo','revisar'];
  const reviewLabels={sin_evidencia:'Sin evidencia suficiente',logrado:'Logrado',en_desarrollo:'En desarrollo',revisar:'Para revisar'};
  function hidePaper(){adultPaperProfile=null;}
  function report(root,pid,profile,commit){
    if(!root)return;
    root.onclick=null;
    if(!['p1','p2'].includes(pid)||!profile){root.innerHTML='<h3>Rumbo al Belgrano · revisión adulta</h3><p>Elegí un perfil individual.</p>';return;}
    const path=readPath(profile),rows=Object.values(path.answers||{}).filter(r=>byId.has(r.id)).sort((a,b)=>b.at-a.at);
    const gate='<section class="rb-work"><h3>Mapa pedagógico · para personas adultas</h3><p>Contiene observaciones de evaluación y orientaciones de acompañamiento.</p><button type="button" class="secondary-button" data-rb-paper="open">Abrir mapa para familias</button></section>';
    const map=adultPaperProfile===pid?'<button type="button" class="secondary-button" data-rb-paper="close">Ocultar mapa</button>'+paperReport(profile):gate;
    const mapAction=e=>{const action=e.target?.closest?.('[data-rb-paper]')?.dataset?.rbPaper;if(!action)return false;
      if(action==='close'){adultPaperProfile=null;report(root,pid,profile,commit);return true;}
      if(action==='open'&&typeof window!=='undefined'&&window.confirm('¿Sos una persona adulta responsable del acompañamiento?')&&window.confirm('Este diagnóstico no debe mostrarse a estudiantes. ¿Querés continuar?')){adultPaperProfile=pid;report(root,pid,profile,commit);}
      return true;
    };
    if(!rows.length){root.innerHTML=map+'<p>Todavía no hay resoluciones guardadas en esta etapa.</p>';root.onclick=mapAction;return;}
    const objective=rows.filter(r=>typeof r.correct==='boolean');
    const independent=objective.filter(r=>r.autonomous);
    const rubric=['Cumplimiento de la consigna','Título (si se pide)','Inicio, nudo y desenlace','Coherencia','Cohesión','Conectores','Narrador','Tiempos verbales','Personajes','Diálogos y puntuación','Ortografía','Vocabulario','Revisión'];
    const select=(key,label,old)=>'<label class="rb-field">'+label+'<select data-rb-review="'+key+'">'+reviewValues.map(v=>'<option value="'+v+'"'+((old?.[key]||'sin_evidencia')===v?' selected':'')+'>'+reviewLabels[v]+'</option>').join('')+'</select></label>';
    root.innerHTML=map+'<h3>Rumbo al Belgrano · revisión adulta</h3><p>'+rows.length+' entregas guardadas · '+objective.filter(r=>r.correct).length+'/'+objective.length+' resultados objetivos correctos · '+independent.filter(r=>r.correct).length+'/'+independent.length+' en modalidad autónoma.</p><p>Las respuestas numéricas se comprueban; comprensión, estrategia y cálculo escrito requieren revisión adulta. No se modifica el dominio histórico.</p>'+
      rows.map(r=>{
        const t=byId.get(r.id),old=path.reviews?.[r.id];
        const display=Array.isArray(r.answer)?r.answer.join(' · '):r.answer;
        return '<details class="rb-report-row" data-rb-review-row="'+escape(r.id)+'"><summary>'+escape(t.id)+' · '+escape(modes[r.mode])+' · '+(r.correct===null?'Texto entregado':r.correct?'Resultado correcto':'Resultado para revisar')+(old?' · Revisión guardada':'')+'</summary>'+
          '<p>'+escape(t.title||t.prompt)+'</p><p><strong>Respuesta:</strong></p>'+((t.group==='writer'||t.group==='exam')?openAnswerHtml(t,r):'<p>'+escape(display)+'</p>')+
          Object.entries(r.reasoning||{}).filter(([,v])=>v).map(([k,v])=>'<p><strong>'+escape({data:'Datos',goal:'Pregunta',plan:'Procedimiento'}[k]||k)+':</strong> '+escape(v)+'</p>').join('')+
          '<p><strong>Modelo:</strong> '+escape(t.solution)+'</p><p><strong>Acompañamiento:</strong> '+escape(modes[r.mode])+(r.hintUsed?' · pidió pista':'')+'</p>'+
          select('comprehension','Comprensión de la consigna',old)+select('strategy','Elección de operaciones / estrategia',old)+select('calculation','Ejecución / producción',old)+
          (t.group==='writer'?'<details><summary>Guía cualitativa del cuento</summary>'+rubric.map((label,i)=>'<label class="rb-field">'+escape(label)+'<select data-rb-rubric="'+i+'">'+[['','Sin observar'],['logrado','Logrado'],['en_desarrollo','En desarrollo'],['revisar','Para revisar'],['no_aplica','No corresponde']].map(([v,l])=>'<option value="'+v+'"'+((old?.rubric?.[i]||'')===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>').join('')+'</details>':'')+
          '<label class="rb-field">Para la estudiante: lo que hizo bien<textarea data-rb-review="good" rows="3">'+escape(old?.feedback?.good||'')+'</textarea></label><label class="rb-field">Para la estudiante: cómo seguir aprendiendo<textarea data-rb-review="improve" rows="3">'+escape(old?.feedback?.improve||'')+'</textarea></label><label class="rb-field">Explicaciones (una por línea)<textarea data-rb-review="steps" rows="4">'+escape((old?.feedback?.steps||[]).join('\n'))+'</textarea></label>'+
          '<label class="rb-field">Observación adulta (opcional)<textarea data-rb-review="note" rows="3" maxlength="1000">'+escape(old?.note||'')+'</textarea></label>'+
          '<button type="button" class="secondary-button" data-rb-save-review="'+escape(r.id)+'">Guardar revisión</button><small data-rb-review-status role="status"></small></details>';
      }).join('');
    root.onclick=e=>{
      if(mapAction(e))return;
      const button=e.target?.closest?.('[data-rb-save-review]');if(!button)return;
      const id=button.dataset.rbSaveReview,row=button.closest('[data-rb-review-row]');if(!row||!records(profile)[id])return;
      const previous=path.reviews?.[id];const review={...previous,at:Date.now()};for(const key of ['comprehension','strategy','calculation']){const v=row.querySelector('[data-rb-review="'+key+'"]')?.value;review[key]=reviewValues.includes(v)?v:'sin_evidencia';}
      const get=k=>row.querySelector('[data-rb-review="'+k+'"]');
      if(get('good')&&get('improve')&&get('steps')){const good=get('good').value.trim(),improve=get('improve').value.trim(),steps=get('steps').value.split('\n').map(x=>x.trim()).filter(Boolean);if(good||improve||steps.length)review.feedback={good,improve,steps};}
      if(byId.get(id)?.group==='writer'&&row.querySelectorAll){const fields=[...row.querySelectorAll('[data-rb-rubric]')];if(fields.length)review.rubric=fields.map(x=>x.value);}
      review.note=String(row.querySelector('[data-rb-review="note"]')?.value||'').slice(0,1000);
      const status=row.querySelector('[data-rb-review-status]');
      if(commit('review',id,review)===true){if(status)status.textContent=' Revisión guardada.';}else if(status)status.textContent=' No se pudo guardar.';
    };
  }
  return {groups,tasks,byId,nextTask,recommend,retDue,evaluate,makeRecord,mergePaths,render,report,reset,finalBank,finalStatus,finalNext,selectedTips,paperKey,hidePaper};
});
