// Ejercicio: Crea un sistema de gestión de tareas (todo list) usando closures para mantener el estado privado.
// Implementa funciones para
// agregar tareas,
// marcar como completadas,
// filtrar por estado,
// y obtener estadísticas.
// Usa arrow functions donde sea apropiado y parámetros avanzados.

function tareas() {
  let tareas = [];
  let idTarea = 1;

  return {
    crearTarea: function (mensaje = "Vácio", completado = false) {
      const nuevaTarea = {
        id: idTarea++,
        mensaje: mensaje,
        completado: completado,
      };

      tareas.push(nuevaTarea);
    },

    obtenerTodasTareas: () => tareas,

    obtenerTareasSinCompletar: () => {
      return tareas.filter((t) => t.completado === false);
    },

    obtenerTareasCompletadas: () => {
      return tareas.filter((t) => t.completado === true);
    },

    completarTarea: (id) => {
      const encontrarTarea = tareas.find((t) => t.id === id);
      if (!encontrarTarea) return "No existe una tarea con esa id";

      encontrarTarea.completado = true;
      console.log(`Se ha marcado la tarea con id ${id} como completada`);
      return encontrarTarea;
    },

    procentajeTareasCompletadas: function () {
      const cantidadTotalTareas = tareas.length;

      if (cantidadTotalTareas === 0) return "0%";

      const porcentajeCompletadas = (
        (this.obtenerTareasCompletadas().length / cantidadTotalTareas) *
        100
      ).toFixed(1);
      return `El porcentaje de tareas completadas es ${porcentajeCompletadas}%`;
    },
  };
}

const adminTareas = tareas();

//"------- Creación de tareas --------");
adminTareas.crearTarea("tarea a", true);
adminTareas.crearTarea("tarea b", true);
adminTareas.crearTarea("tarea c");

console.log("---------- Listar todas las tareas ----------");
adminTareas.obtenerTodasTareas();

console.log("---------- Listar tareas completadas ----------");
adminTareas.obtenerTareasCompletadas();

console.log("--------- Listar tareas sin completar ---------");
adminTareas.obtenerTareasSinCompletar();

console.log("--------- Porcentaje de tareas completadas ---------");
adminTareas.procentajeTareasCompletadas();

//--------- Completar una Tarea -----------";
adminTareas.completarTarea(3);
console.log("--------- Porcentaje de tareas completadas ---------");
adminTareas.procentajeTareasCompletadas();
