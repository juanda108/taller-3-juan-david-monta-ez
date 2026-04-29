


const actividades = []


const registrarActividad = (coleccion) => {
  const nombreActividad = prompt("Ingrese el título de la actividad:")
  const detalleActividad = prompt("Ingrese la descripción de la actividad:")

  const actividadNueva = {
    titulo: nombreActividad,
    descripcion: detalleActividad,
    completada: false
  }

  coleccion.push(actividadNueva)

  console.log("Actividad registrada correctamente:")
  console.log(actividadNueva)

  return coleccion
}


const mostrarActividades = (coleccion) => {
  console.log('-----Actividades registradas-----')

  coleccion.forEach(function(actividad, posicion){
    console.log(`${posicion + 1}. ${actividad.titulo} - ${actividad.descripcion} - Completada: ${actividad.completada}`)
  })
}


const consultarPorEstado = (coleccion) => {
  const respuesta = prompt("¿Qué desea consultar? completada / no completada")

  if (respuesta === "completada") {
    console.log('-----Actividades completadas-----')

    const actividadesFinalizadas = coleccion.filter(function(actividad){
      return actividad.completada === true
    })

    console.log(actividadesFinalizadas)

  } else if (respuesta === "no completada") {
    console.log('-----Actividades no completadas-----')

    const actividadesPendientes = coleccion.filter(function(actividad){
      return actividad.completada === false
    })

    console.log(actividadesPendientes)

  } else {
    console.log("Estado ingresado no válido")
  }
}


const mostrarMenu = () => {
  const seleccion = prompt(
    "Menú de opciones:\n1. Registrar actividad\n2. Ver actividades\n3. Consultar por estado\n4. Salir"
  )

  return seleccion
}


let seleccionUsuario = ""

while (seleccionUsuario !== "4") {
  seleccionUsuario = mostrarMenu()

  if (seleccionUsuario === "1") {
    registrarActividad(actividades)

  } else if (seleccionUsuario === "2") {
    mostrarActividades(actividades)

  } else if (seleccionUsuario === "3") {
    consultarPorEstado(actividades)

  } else if (seleccionUsuario === "4") {
    console.log("Programa finalizado")

  } else {
    console.log("Opción incorrecta")
  }
}