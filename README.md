
# Corbel Herramienta

Registro y gestión de ventas, gastos, arqueo de caja y proveedores para talleres mecánicos.

### Novedades UX (septiembre 2025)
- Formularios de registro en pestañas horizontales, seleccionables y numeradas dinámicamente.
- Botón "Limpiar" en cada formulario: limpia todos los campos, productos, mecánicos y métodos de pago.
- Limpieza automática tras cancelar o finalizar edición.
- Integración robusta entre formularios, historial y arqueo de caja.
- Modularización avanzada: cada formulario y servicio es independiente y reutilizable.


## Nueva Estructura Modular (en migración)

- `src/components/`: Componentes de UI (formularios, tablas, etc.)
- `src/services/`: Lógica de negocio y persistencia (ventas, gastos, arqueo, proveedores)
- `src/utils/`: Utilidades (validaciones, formateadores)
- `src/app.js`: Punto de entrada principal
- `src/styles.css`: Estilos principales

## Objetivos de la Refactorización
- Mantener todas las funcionalidades actuales
- Modularizar el código para facilitar mantenimiento y escalabilidad
- Mejorar la persistencia de datos (capa de abstracción)
- Separar lógica de UI y negocio
- Añadir validaciones sólidas y formularios dinámicos
- Documentar todos los cambios

## Guía de Migración
Consulta `src/README-migracion.md` para detalles del proceso y estructura.

## Uso
1. Clona el repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo!

## Estado actual
- Estructura modular creada
- Migración en curso
- Próximos pasos: migrar lógica de formularios y servicios
