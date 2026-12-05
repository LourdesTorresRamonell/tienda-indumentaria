// Datos de ejemplo para cargar en Firestore desde el panel de gestión.
// Cada elemento tiene un id fijo, así que cargarlos dos veces no duplica nada.

export const productosEjemplo = [
  {
    id: 'remera-olas',
    nombre: 'Remera Olas',
    descripcion:
      'Remera de algodón peinado celeste con un estampado de olas en relieve. Corte regular, cuello redondo reforzado y tacto suave. Ideal para días de calor y salidas relajadas.',
    precio: 14000,
    stock: 20,
    urlImagen: '/img/remera-olas.svg',
    oferta: true,
  },
  {
    id: 'remera-luna',
    nombre: 'Remera Luna',
    descripcion:
      'Remera negra de algodón con una luna creciente y estrellas estampadas en celeste. Tela gruesa que no se transparenta y estampa resistente a los lavados.',
    precio: 15500,
    stock: 12,
    urlImagen: '/img/remera-luna.svg',
    oferta: true,
  },
  {
    id: 'remera-montanas',
    nombre: 'Remera Montañas',
    descripcion:
      'Remera clara con un paisaje de montañas y sol en tonos azules. Algodón fresco, corte unisex y costuras dobles para que dure temporada tras temporada.',
    precio: 14500,
    stock: 18,
    urlImagen: '/img/remera-montanas.svg',
    oferta: false,
  },
  {
    id: 'remera-geometrica',
    nombre: 'Remera Geométrica',
    descripcion:
      'Remera azul noche con un diseño geométrico de círculos y rombos. Edición limitada: quedan pocas unidades. Corte ligeramente oversize.',
    precio: 16000,
    stock: 9,
    urlImagen: '/img/remera-geometrica.svg',
    oferta: false,
  },
]

// Reemplazá los nombres, roles y fotos por los de tu equipo real
export const equipoEjemplo = [
  { id: 'integrante-1', orden: 1, nombre: 'Lourdes Torres', rol: 'Desarrollo', foto: '/img/equipo/lourdes.svg' },
  { id: 'integrante-2', orden: 2, nombre: 'Martín Gómez', rol: 'Diseño', foto: '/img/equipo/martin.svg' },
  { id: 'integrante-3', orden: 3, nombre: 'Sofía Pérez', rol: 'Atención al cliente', foto: '/img/equipo/sofia.svg' },
]
