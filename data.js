// Datos del monitoreo de gastos de diciembre 2026.
// Este archivo es la fuente de verdad: la página calcula todo a partir de aquí.
// Montos en soles (S/). Amigos con inicial por privacidad.
window.DATA = {
  actualizado: "2026-12-11",

  saldoInicial: { fecha: "2026-12-09", yape: 90, efectivo: 10 },

  // Último saldo de Yape que Andy revisó en la app (para el cuadre).
  yapeReal: { monto: 27, fecha: "2026-12-10 noche" },

  chocolatada: {
    fecha: "2026-12-11T16:00",
    cuota: 9.4,
    // medio: "Yape" | "Efectivo" = entró a ese medio después del saldo inicial.
    // "Yape (saldo inicial)" / "Efectivo (saldo inicial)" = ya estaba dentro del saldo inicial.
    // "Yape propio" = la cuota de Andy, sale de su propio dinero.
    personas: [
      { nombre: "X.",  pago: true,  medio: "Yape" },
      { nombre: "A.",  pago: true,  medio: "Yape (saldo inicial)" },
      { nombre: "L.",  pago: false, medio: "" },
      { nombre: "Mp.", pago: true,  medio: "Efectivo (saldo inicial)" },
      { nombre: "Mv.", pago: true,  medio: "Yape (saldo inicial)" },
      { nombre: "Y.",  pago: true,  medio: "Yape" },
      { nombre: "Yo",  pago: true,  medio: "Yape propio", propia: true }
    ],
    compras: [
      { item: "Panetón", cant: 1, precio: 11.5, estado: "Comprado", medio: "Yape" },
      { item: "Barras de chocolate", cant: 2, precio: 3, estado: "Comprado", medio: "Yape" },
      { item: "Latas de leche", cant: 2, precio: 4, estado: "Comprado", medio: "Yape" },
      { item: "Diferencia sin boleta (compra 10/12)", cant: 1, precio: 2.4, estado: "Comprado", medio: "Yape",
        nota: "Sin boleta detallada: el Yape bajó S/ 27.90 en total." },
      { item: "Petit pan con pollo", cant: 7, precio: 2.5, estado: "Pendiente", medio: "Yape", bocadito: true },
      { item: "Empanadas de carne", cant: 7, precio: 1, estado: "Pendiente", medio: "Yape", bocadito: true },
      { item: "Mini pizzas", cant: 7, precio: 1, estado: "Pendiente", medio: "Yape", bocadito: true },
      { item: "Naranja de jugo", cant: 1, precio: 0.5, estado: "Pendiente", medio: "Yape",
        nota: "Tottus S/ 2.99 x kg (~6 un)." }
    ],
    presupuestoBocaditos: 40,
    notaBocaditos: "Cotización de la empresa de bocaditos: S/ 31.50 sin delivery."
  },

  // estado: "Pagado" | "Pendiente" | "Stand by" (stand by = no se suma al reporte)
  pasajes: [
    { fecha: "2026-12-09", evento: "Ensayo recital de villancicos", tramo: "Ida al ensayo", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-09", evento: "Reunión de amiga", tramo: "Taxi a la reunión", tipo: "Taxi", monto: 7.5, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-10", evento: "Reunión de amiga", tramo: "Taxi a Musas", tipo: "Taxi", monto: 4, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-09", evento: "Reunión de amiga", tramo: "Vuelta a casa", tipo: "Pasaje", monto: 5, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-10", evento: "Ensayo misa de fin de año", tramo: "Ida", tipo: "Pasaje", monto: 3, medio: "Efectivo", estado: "Pagado" },
    { fecha: "2026-12-10", evento: "Ensayo misa de fin de año", tramo: "Vuelta a casa", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-10", evento: "Ensayo ordenaciones sacerdotales", tramo: "Ida", tipo: "Pasaje", monto: 7, medio: "Yape", estado: "Pagado" },
    { fecha: "2026-12-10", evento: "Ensayo ordenaciones sacerdotales", tramo: "Vuelta a casa", tipo: "Pasaje", monto: 4, medio: "Efectivo", estado: "Pagado" },
    { fecha: "2026-12-11", evento: "Misa de fin de año (11:00 a.m.)", tramo: "Ida", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Pendiente" },
    { fecha: "2026-12-11", evento: "Misa de fin de año (11:00 a.m.)", tramo: "Vuelta a casa", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Pendiente" },
    { fecha: "2026-12-11", evento: "Chocolatada (4:00 p.m.)", tramo: "Ida", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Pendiente" },
    { fecha: "2026-12-11", evento: "Obra de teatro - Teatro Moliné", tramo: "Chocolatada → Moliné", tipo: "Taxi", monto: 5, medio: "Yape", estado: "Pendiente" },
    { fecha: "2026-12-11", evento: "Obra de teatro - Teatro Moliné", tramo: "Moliné → casa", tipo: "Taxi", monto: 5, medio: "Yape", estado: "Pendiente" },
    { fecha: "2026-12-12", evento: "Ordenaciones (10:00 a.m.)", tramo: "Ida", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Stand by" },
    { fecha: "2026-12-12", evento: "Ordenaciones (10:00 a.m.)", tramo: "Vuelta a casa", tipo: "Pasaje", monto: 3, medio: "Yape", estado: "Stand by" }
  ],

  // tipo: "Ingreso" | "Egreso" | "Traspaso" (en traspaso, medio = a dónde va el dinero)
  movimientos: [
    { fecha: "2026-12-09", hora: "7:46 p.m.", concepto: "Pastillas para la gripe", categoria: "Salud", tipo: "Egreso", medio: "Yape", monto: 3.38 },
    { fecha: "2026-12-09", hora: "7:46 p.m.", concepto: "Propina", categoria: "Ingreso", tipo: "Ingreso", medio: "Yape", monto: 18 },
    { fecha: "2026-12-09", hora: "7:46 p.m.", concepto: "Cena", categoria: "Comida", tipo: "Egreso", medio: "Yape", monto: 8 },
    { fecha: "2026-12-09", hora: "10:52 p.m.", concepto: "Cena", categoria: "Comida", tipo: "Egreso", medio: "Yape", monto: 6 },
    { fecha: "2026-12-10", hora: "3:39 a.m.", concepto: "Smirnoff", categoria: "Ocio", tipo: "Egreso", medio: "Yape", monto: 20 },
    { fecha: "2026-12-10", hora: "3:39 a.m.", concepto: "Kilométrico", categoria: "Ocio", tipo: "Egreso", medio: "Yape", monto: 5 },
    { fecha: "2026-12-10", hora: "3:40 a.m.", concepto: "Maní y agua", categoria: "Comida", tipo: "Egreso", medio: "Yape", monto: 4.5 },
    { fecha: "2026-12-10", hora: "—", concepto: "Dulce en Tambo (cuadre)", categoria: "Comida", tipo: "Egreso", medio: "Yape", monto: 3.02 },
    { fecha: "2026-12-10", hora: "1:29 p.m.", concepto: "Propina de la abuela", categoria: "Ingreso", tipo: "Ingreso", medio: "Efectivo", monto: 5 },
    { fecha: "2026-12-10", hora: "11:32 p.m.", concepto: "Apuesta perdida", categoria: "Ocio", tipo: "Egreso", medio: "Efectivo", monto: 0.5 },
    { fecha: "2026-12-10", hora: "11:33 p.m.", concepto: "Traspaso efectivo → Yape", categoria: "Traspaso", tipo: "Traspaso", medio: "Yape", monto: 0.5 },
    { fecha: "2026-12-10", hora: "11:34 p.m.", concepto: "Traspaso efectivo → Yape", categoria: "Traspaso", tipo: "Traspaso", medio: "Yape", monto: 10 },
    { fecha: "2026-12-10", hora: "11:35 p.m.", concepto: "Traspaso Yape → efectivo", categoria: "Traspaso", tipo: "Traspaso", medio: "Efectivo", monto: 3 }
  ],

  agenda: [
    { fecha: "2026-12-11T11:00", evento: "Misa de fin de año" },
    { fecha: "2026-12-11T16:00", evento: "Chocolatada con amigos" },
    { fecha: "2026-12-11T19:00", evento: "Obra de teatro - Teatro Moliné (después de la chocolatada)" },
    { fecha: "2026-12-12T10:00", evento: "Ordenaciones" },
    { fecha: "2026-12-14T20:00", evento: "Ensayo recital de villancicos" },
    { fecha: "2026-12-16T20:00", evento: "Ensayo recital de villancicos" },
    { fecha: "2026-12-17T20:00", evento: "Recital de villancicos" }
  ],

  // Precios online (Lima) consultados el 09/12/2026, sin tarjetas de tienda.
  precios: {
    tiendas: ["Metro", "Wong", "Plaza Vea", "Tottus"],
    filas: [
      { item: "Chocolate para taza (80-90 g)", p: [2.40, 5.90, 1.80, 2.00] },
      { item: "Leche evaporada (lata)", p: [4.20, 4.20, 4.00, 4.09] },
      { item: "Canela entera (sobre)", p: [3.20, 3.20, 3.70, 3.70] },
      { item: "Clavo de olor (sobre)", p: [2.90, 2.90, 1.50, 2.90] },
      { item: "Azúcar rubia 1 kg", p: [3.90, 4.20, 4.20, 4.20] },
      { item: "Esencia de vainilla 100 ml", p: [2.90, 2.90, 2.30, 2.29] },
      { item: "Nuez moscada", p: [3.80, 3.80, 4.20, 4.20] },
      { item: "Naranja de jugo (x kg)", p: [3.39, 3.60, 3.49, 2.99] },
      { item: "Panetón ~900 g", p: [25.50, 20.90, 17.20, 11.90] }
    ]
  }
};
