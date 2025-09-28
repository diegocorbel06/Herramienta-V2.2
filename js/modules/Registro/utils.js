// =============================================
// ARCHIVO: js/modules/registro/utils.js
// Utilidades específicas para registro
// =============================================

app.registroUtils = {
    // Generar ID único para registro
    generarIdUnico: function(fecha, placa, registrosExistentes) {
        const dateParts = fecha.split('-');
        const formattedDate = `${dateParts[0]}${dateParts[1]}${dateParts[2]}`;
        
        // Contar registros del mismo día para la misma placa
        const sameDayRecords = registrosExistentes.filter(r => {
            const regDateParts = r.fecha.split('/');
            const regFormattedDate = `${regDateParts[2]}${regDateParts[1]}${regDateParts[0]}`;
            return regFormattedDate === formattedDate && r.placa === placa && r.tipo === "VENTA";
        });
        
        const recordNumber = sameDayRecords.length + 1;
        return `${formattedDate}-${placa}-${recordNumber}`;
    },

    // Formatear fecha para mostrar
    // Formatear fecha para mostrar (dd/MM/yyyy)
    toDisplayDate: function(fecha) {
        if (!fecha) return '';
        try {
            // Aceptar yyyy-mm-dd o dd/mm/yyyy
            if (fecha.indexOf('-') !== -1) {
                const parts = fecha.split('-');
                return `${parts[2]}/${parts[1]}/${parts[0]}`;
            } else if (fecha.indexOf('/') !== -1) {
                // asume dd/mm/yyyy
                return fecha;
            }
            return String(fecha);
        } catch (e) {
            return String(fecha);
        }
    },

    // Convertir cualquier fecha aceptada a formato input yyyy-MM-dd
    toInputDate: function(fecha) {
        if (!fecha) return '';
        try {
            if (fecha.indexOf('-') !== -1) {
                // ya en formato ISO
                return fecha.split('T')[0];
            }
            if (fecha.indexOf('/') !== -1) {
                const parts = fecha.split('/'); // dd/mm/yyyy
                return `${parts[2]}-${parts[1].padStart(2,'0')}-${parts[0].padStart(2,'0')}`;
            }
            // timestamp o similar
            const d = new Date(fecha);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth()+1).padStart(2,'0');
            const dd = String(d.getDate()).padStart(2,'0');
            return `${yyyy}-${mm}-${dd}`;
        } catch (e) {
            return '';
        }
    },

    // Calcular total de productos
    calcularTotalProductos: function(productos) {
        return productos.reduce((total, producto) => {
            return total + (producto.price * producto.quantity);
        }, 0);
    },

    // Obtener nombres de mecánicos por IDs
    obtenerNombresMecanicos: function(mecanicosIds) {
        return mecanicosIds.map(id => {
            const mecanico = app.data.mecanicosData.find(m => m.id === id);
            return mecanico ? mecanico.nombre : 'Desconocido';
        }).filter(nombre => nombre !== 'Desconocido');
    },

    // Filtrar registros con múltiples criterios
    filtrarRegistros: function(registros, filtros) {
        let resultados = [...registros];
        
        // Filtro por fecha
        if (filtros.fechaDesde && filtros.fechaHasta) {
            resultados = resultados.filter(registro => {
                const registroDate = new Date(registro.fecha.split('/').reverse().join('-'));
                const desde = new Date(filtros.fechaDesde);
                const hasta = new Date(filtros.fechaHasta);
                hasta.setHours(23, 59, 59, 999);
                
                return registroDate >= desde && registroDate <= hasta;
            });
        }
        
        // Filtro por tipo
        if (filtros.tipo && filtros.tipo !== 'all') {
            resultados = resultados.filter(registro => registro.tipo === filtros.tipo);
        }
        
        // Filtro por búsqueda de texto
        if (filtros.textoBusqueda) {
            const searchTerm = filtros.textoBusqueda.toLowerCase();
            resultados = resultados.filter(registro =>
                registro.id.toLowerCase().includes(searchTerm) ||
                registro.placa.toLowerCase().includes(searchTerm) ||
                registro.cliente.toLowerCase().includes(searchTerm) ||
                registro.productos.some(p => p.name.toLowerCase().includes(searchTerm))
            );
        }
        
        return resultados;
    },

    // Limpiar formulario de registro
    limpiarFormulario: function(formId) {
        // Limpiar campos básicos
        document.getElementById(`reg-placa-${formId}`).value = '';
        document.getElementById(`reg-cliente-${formId}`).value = '';
        document.getElementById(`reg-modelo-${formId}`).value = '';
        document.getElementById(`reg-descripcion-${formId}`).value = '';
        
        // Limpiar modelo "Otro"
        const modeloOtroInput = document.getElementById(`reg-modelo-otro-${formId}`);
        if (modeloOtroInput) modeloOtroInput.value = '';
        document.getElementById(`modelo-otro-container-${formId}`).style.display = 'none';
        
        // Limpiar productos seleccionados
        document.getElementById(`mecanicos-seleccionados-${formId}`).innerHTML = '<p>No hay mecánicos asignados</p>';
        document.getElementById(`productos-seleccionados-container-${formId}`).classList.add('hidden');
        document.getElementById(`productos-seleccionados-list-${formId}`).innerHTML = '';
        
        // Limpiar métodos de pago
        const metodosPagoContainer = document.getElementById(`metodos-pago-${formId}`);
        metodosPagoContainer.innerHTML = `
            <div class="payment-method">
                <select class="pago-metodo">
                    <option value="Efectivo">Efectivo</option>
                    <option value="Tarjeta">Tarjeta</option>
                    <option value="Yape">Yape</option>
                    <option value="Otros">Otros</option>
                </select>
                <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" oninput="app.calcularTotalPagos(${formId})">
                <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, ${formId})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        document.getElementById(`pago-total-${formId}`).textContent = 'Total: S/ 0.00';
    }
};