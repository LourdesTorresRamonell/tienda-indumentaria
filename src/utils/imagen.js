// Si una imagen no carga (URL rota), se muestra una imagen alternativa
export function imagenAlternativa(evento) {
  evento.currentTarget.onerror = null
  evento.currentTarget.src = '/img/placeholder.svg'
}
