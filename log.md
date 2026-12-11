# Registro de trabajo

Este archivo mantiene la continuidad entre sesiones. Añadir una nueva entrada al finalizar cada sesión, sin borrar las anteriores.

## Sesión inicial — 2026-11-09

### Objetivo
Establecer un protocolo de trabajo continuo para el proyecto usando los archivos de definición y este registro.

### Revisión realizada
- Repositorio: GinaGuiot/Proyecto-WEB-Gina
- Rama principal identificada: main
- Se pudo localizar y leer README.md (contenido inicial: # Projecte-Inicial).
- No se encontraron en la raíz los archivos personalidad.md, criterio.md ni log.md antes de crear este registro.
- La búsqueda de código del conector no devolvió resultados; por tanto, todavía no se ha podido verificar si los archivos de definición existen en subcarpetas.

### Acuerdos de trabajo propuestos
1. Al iniciar cada sesión, leer primero este log.md y después los archivos de definición disponibles.
2. Respetar las definiciones y criterios del proyecto.
3. No modificar archivos de definición sin consultar antes.
4. Al cerrar cada sesión, añadir una entrada con cambios, decisiones, verificaciones, incidencias y próximos pasos.
5. Mantener el historial acumulativo; no sustituir entradas anteriores.

### Pendiente
- Localizar la ubicación de personalidad.md y criterio.md, o confirmar si todavía hay que crearlos.
- Revisar la estructura completa del proyecto y sus archivos relevantes.
- Completar el protocolo con las instrucciones reales de los documentos de definición cuando estén disponibles.

### Próximos pasos
Continuar la inspección del repositorio y leer los documentos de definición antes de realizar cambios funcionales.

## Sesión — 2026-11-09 (creación de documentos de definición)

### Objetivo
Crear los documentos iniciales de personalidad y criterios de desarrollo solicitados.

### Cambios realizados
- Creado personalidad.md con una propuesta inicial de identidad, tono, experiencia de usuario y forma de colaboración.
- Creado criterio.md con reglas de prioridad, revisión previa, calidad del código, accesibilidad, seguridad, verificación, Git y gestión de dudas.
- Ambos documentos quedan como bases editables; no se han inventado requisitos específicos ni preferencias personales.

### Verificación
- Los dos archivos se han creado en la raíz de la rama main mediante commits de GitHub.
- La estructura completa del proyecto y sus tecnologías todavía están pendientes de inspección.

### Próximos pasos
- Revisar y ajustar el contenido de ambos documentos según las preferencias y requisitos reales del proyecto.
- Inspeccionar la estructura del repositorio y sus archivos funcionales antes de realizar cambios de código.

## Sesión — 2026-11-24 (actualización de la documentación de CHROMA)

### Objetivo
Dejar actualizadas en GitHub las fichas de contexto e instrucciones con las decisiones visuales y funcionales de la web.

### Cambios realizados
- Actualizados CONTEXT.md e INSTRUCTIONS.md con Instrument Serif, las dos versiones del logo, la animación de las barras y el recorrido en dos zonas de scroll.
- Añadido el comportamiento esperado del botón «Empezar» y de las fichas de las composiciones.
- Definido el comportamiento de interacción del universo de artistas: artista, género y minutos de escucha al explorar un círculo.
- Añadidas dos propuestas, todavía pendientes de confirmación: anillos de escucha por año y matriz de ritmo semanal.
- Actualizado README.md con un resumen, las propuestas y los enlaces del proyecto.
- Añadida la URL prevista de GitHub Pages: https://ginaguiot.github.io/Proyecto-WEB-Gina/.

### Verificación y limitaciones
- GitHub informa que Pages está habilitado y el repositorio es GinaGuiot/Proyecto-WEB-Gina.
- La rama main todavía conserva la plantilla inicial en index.html. Por eso, la URL de Pages es la dirección prevista del proyecto, no una publicación de CHROMA confirmada.
- No se modificaron los archivos de código de la web en esta sesión.

### Próximos pasos
- Confirmar que los datos exportados cubren 2018–2026 y qué variables incluyen.
- Elegir o ajustar las composiciones 2 y 3 a partir de los datos disponibles.
- Publicar la web final en la raíz configurada para GitHub Pages y comprobar la URL.

## Sesión — 2026-11-24 (publicación de la web CHROMA)

### Objetivo
Sustituir la página inicial del repositorio por la web CHROMA y mantener actualizada su documentación.

### Cambios realizados
- Publicado el contenido de CHROMA.html como index.html en la raíz de main.
- Añadida una tercera ficha visual provisional, «Un ritmo semanal», para completar el recorrido de tres composiciones.
- Conservadas como propuestas por validar las vistas «Anillos por año» y «Ritmo semanal».
- Actualizados CONTEXT.md, INSTRUCTIONS.md y README.md para describir la web publicada y su estado real.

### Verificación
- El flujo «pages build and deployment» terminó con éxito para el commit de publicación.
- URL de GitHub Pages: https://ginaguiot.github.io/Proyecto-WEB-Gina/
- Las visualizaciones todavía usan datos de ejemplo; su validación depende de la exportación real de Spotify.

## Sesión — 2026-11-24 (fichas de los loops)

### Cambios realizados
- Añadida FICHA-LOOP-1-PORTADA.md con la portada, el logo y el botón «Empezar».
- Añadida FICHA-LOOP-2-COMPOSICIONES.md con la zona de visualizaciones y las tres fichas gráficas.
- Añadidos enlaces a ambas fichas en README.md.

### Verificación
- Los dos archivos están creados en la raíz del repositorio.

## Sesión — 2026-11-25 (ajuste de la introducción)

### Cambios realizados
- Se mantuvo la primera frase de la portada y se sustituyó la explicación específica del universo de artistas por una frase general sobre la relación personal con la música.

### Verificación
- El cambio quedó publicado en index.html de main.

## Sesión — 2026-11-25 (actualización del recorrido visual)

### Cambios realizados
- Cambiado el CTA de portada a «Ver mi universo musical».
- Convertida la zona de composiciones en una secuencia inmersiva: las tres aparecen juntas y se expanden una a una con el scroll.
- La visualización ocupa el lienzo completo sin marco rectangular; la explicación queda separada del lienzo.
- La cabecera con el logo pequeño permanece fija durante el recorrido.
- Actualizadas las fichas de ambos loops y README.md para reflejar el nuevo diseño.

### Verificación
- El flujo de publicación de GitHub Pages se comprobará tras los cambios.

## Sesión — 2026-11-25 (reparación de las composiciones)

### Incidencia y corrección
- Al reorganizar el segundo loop se había eliminado el contenedor de la leyenda de géneros, que seguía siendo necesario para inicializar el JavaScript.
- Restaurado el elemento de leyenda dentro de la explicación de la composición para que no se interrumpan el dibujo de los canvas ni la actualización por scroll.

### Verificación
- Publicación de GitHub Pages pendiente de finalizar.

## Sesión — 2026-11-25 (ajuste de visibilidad y panorámica)

### Cambios realizados
- Organizada la vista conjunta de las tres composiciones en horizontal, también en móvil.
- Ocultadas las composiciones inactivas cuando una se despliega a pantalla completa.
- Añadida una transición por desvanecimiento para que no se superpongan dos gráficos; la línea de conexión conserva la continuidad del recorrido.
- Actualizadas la ficha del loop 2 y la descripción del README.

## Sesión — 2026-11-25 (documentación consolidada)

### Cambios realizados
- Actualizado README.md con el enlace de la web publicada, el repositorio, el recorrido de dos loops y el estado provisional de las tres visualizaciones.
- Corregido CONTEXT.md e INSTRUCTIONS.md para reflejar el CTA «Ver mi universo musical», la fila horizontal inicial, el despliegue individual a pantalla completa y la ocultación de composiciones inactivas.
- Actualizadas FICHA-LOOP-1-PORTADA.md y FICHA-LOOP-2-COMPOSICIONES.md con los requisitos y enlaces actuales.
- La ficha del segundo loop ahora documenta las transiciones conectadas, el lienzo sin marco, la cabecera fija y los datos de ejemplo.

### Enlaces
- Web publicada: https://ginaguiot.github.io/Proyecto-WEB-Gina/
- Repositorio: https://github.com/GinaGuiot/Proyecto-WEB-Gina

### Verificación
- Los cinco documentos actualizados se guardaron en la rama main.
- Pendiente confirmar los enlaces y contenidos finales desde el repositorio.

## Sesión — 2026-12-06 (actualización de documentación y requisitos visuales)

### Objetivo
Sustituir en GitHub la documentación anterior de CHROMA para que describa los requisitos visuales e interactivos más recientes.

### Cambios realizados
- Actualizados README.md, CONTEXT.md e INSTRUCTIONS.md con la tercera composición centrada en géneros, los anillos interactivos por año y la identidad nueva del logo principal.
- Actualizadas las fichas de los loops para documentar la exploración por hover y clic, el detalle del artista y el recorrido vertical de sus gráficas.
- Especificado que el texto del detalle va a la derecha, las explicaciones son pequeñas y no hay línea de fondo ni punto móvil en ese recorrido.
- Conservados los datos como ejemplos hasta disponer de la exportación real de Spotify.

### Verificación y alcance
- Los seis documentos se sustituyen en la rama main de GitHub.
- Esta actualización es documental; la publicación web no se ha modificado ni vuelto a comprobar en esta sesión.
- Se mantienen intactos criterio.md, personalidad.md y SOUL.md.

### Próximos pasos
- Sincronizar la implementación web con estos requisitos y comprobar después la versión publicada en GitHub Pages.


## Sesión — 2026-12-06 (publicación del prototipo actual)

### Cambios realizados
- Sustituido index.html por el prototipo actual de CHROMA y conectado a style.css y script.js.
- Actualizados style.css y script.js para servir el diseño y las interacciones del prototipo.
- La página incluye el mapa de artistas con detalle por clic, los anillos por año y la composición de géneros.
- Conservadas las etiquetas de datos de ejemplo hasta integrar la exportación real de Spotify.

### Verificación
- Confirmados en GitHub los archivos index.html, style.css y script.js en la rama main.
- URL prevista de GitHub Pages: https://ginaguiot.github.io/Proyecto-WEB-Gina/.
- No se pudo confirmar la carga de la página publicada desde esta sesión; queda pendiente verificar el despliegue de Pages.


## Sesión — 2026-12-11 (nueva portada y recorrido de CHROMA)

### Cambios realizados
- Sustituida la portada editorial por una introducción cinética de logo y universo cromático, con respuesta al ratón y pulso visual.
- Añadida la secuencia de pausa, desaparición, fondo vacío y mensaje «entra en el universo».
- Reorganizado el scroll para presentar las visualizaciones de una en una, desde pequeño en el centro hasta pantalla completa, con recorrido inverso.
- Convertido el detalle de artista en una capa sobre la nube. Un clic fuera del texto la cierra.
- Actualizadas las fichas del proyecto para describir la nueva experiencia.

### Verificación y alcance
- Actualizados index.html, style.css y script.js en main.
- Actualizados README.md, CONTEXT.md, INSTRUCTIONS.md y las dos fichas de loops.
- La vista de GitHub Pages no se pudo abrir desde la sesión; queda pendiente confirmar el despliegue visual.


## Sesión — 2026-12-11 (ajuste de la portada y el túnel de entrada)

### Cambios realizados
- Sustituida la portada de movimiento disperso por una composición de formas cromáticas superpuestas alrededor del logo, con respuesta al cursor y pulso visual.
- Añadido el fundido entre «entra en el universo» y la primera visualización al iniciar el scroll.
- Unificadas las transiciones de las tres visualizaciones: cada una crece desde el centro hasta pantalla completa.
- Actualizadas las fichas para describir la nueva referencia visual y el recorrido continuo.

### Verificación y alcance
- Actualizados index.html, style.css y script.js en main.
- Actualizados README.md, CONTEXT.md, INSTRUCTIONS.md y las dos fichas de loops.
- Los archivos están confirmados en GitHub; la vista renderizada no se pudo abrir desde la sesión.
