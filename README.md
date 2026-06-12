prompts usados

1) Crea el código CSS y JS para una barra lateral de menú hamburguesa en un reproductor de música.
Necesito que cuando el menú se abra, aparezca una capa oscura de fondo que difumine el reproductor con un efecto blur,
y que si el usuario hace clic en cualquier parte de esa capa oscura, el menú se cierre automáticamente


error de la IA. La IA inicialmente sugirió colocar la capa del menú dentro del contenedor principal y no calculó correctamente las capas de superposición,
provocando que los botones del reproductor de música se pudieran clickear por error incluso con el menú abierto, 
y que las barras del menú hamburguesa desaparecieran detrás.


solucion. Se ajustó manualmente la propiedad z-index en el CSS.
Se asignó un z-index: 150 al botón del menú (.menu-btn) y un z-index: 130 a la barra lateral, dejando al .sidebar-overlay en z-index: 120. Además, en JavaScript se forzó el uso de pointer-events:
none por defecto y pointer-events: auto bajo la clase .active para evitar interferencias con el ratón.


2) Dame los estilos CSS para un logotipo de texto llamado 'Pmuse'.
   Quiero que sea moderno, todo en mayúsculas, tipografía Poppins,
   y que tenga un efecto de iluminación neón fluorescente que combine tonos rosa neón y morado,
    simulando que brilla en la oscuridad sobre una cabecera oscura.


   3) Escribe la lógica en JavaScript para que cuando un usuario presione el botón de retroceder (prevBtn),
      la canción actual del reproductor multimedia nativo vuelva al segundo cero,
      el texto del temporizador se reinicie a 0:00 y la barra de progreso vuelva instantáneamente.
