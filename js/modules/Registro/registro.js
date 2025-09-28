// Actualizar total de productos seleccionados
app.updateProductosTotal = function(formId) {
    const productosList = document.getElementById(`productos-seleccionados-list-${formId}`);
    let total = 0;
    if (productosList) {
        productosList.querySelectorAll('.producto-item').forEach(item => {
            const qtyInput = item.querySelector('.producto-qty');
            const priceInput = item.querySelector('.producto-price');
            const qty = qtyInput ? parseFloat(qtyInput.value) || 0 : parseFloat(item.getAttribute('data-quantity')) || 0;
            const price = priceInput ? parseFloat(priceInput.value) || 0 : parseFloat(item.getAttribute('data-price')) || 0;
            const line = qty * price;
            total += line;
            // actualizar visual
            const display = item.querySelector('.producto-display');
            if (display) display.textContent = `${item.getAttribute('data-name')} x${qty} S/ ${line.toFixed(2)}`;
            // actualizar atributos
            item.setAttribute('data-quantity', qty);
            item.setAttribute('data-price', price);
        });
    }
    const totalEl = document.getElementById(`productos-total-${formId}`);
    if (totalEl) totalEl.textContent = `Total: S/ ${total.toFixed(2)}`;
}
// Quitar producto de la selección
app.removeProductoItem = function(button, formId) {
    const item = button.closest('.producto-item');
    if (item) item.remove();
    app.updateProductosTotal(formId);
}
// Quitar mecánico de la selección
app.removeMecanicoTag = function(button, formId) {
    const tag = button.closest('.mecanico-tag');
    if (tag) tag.remove();
}
// =============================================
// ARCHIVO: js/modules/registro/registro.js
// Devuelve un array de gastos para una fecha dada (ISO)
app.getGastosPorFecha = function(fechaISO) {
    if (!app.data || !Array.isArray(app.data.registerData)) return [];
    return app.data.registerData.filter(r => r.tipo === 'GASTO' && r.fecha === fechaISO);
};
// Módulo principal de registro - VERSIÓN OPTIMIZADA
// =============================================

// Función para obtener el HTML de la pestaña de registro
app.getRegistroHTML = function() {
    const today = this.setCurrentDate();
    return `<div class="card" style="max-width: 99vw; margin: 0 auto; box-shadow: 0 2px 12px #0002; border-radius: 12px;">
        <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">
            <h3 style="margin:0;"><i class="fas fa-plus-circle"></i> Agregar Nuevo Registro</h3>
            <button class="btn btn-success" id="add-register-btn">
                <i class="fas fa-plus"></i> Agregar Otro Registro
            </button>
        </div>
        <div id="register-notification" class="notification"></div>
        <div class="multi-register-tabs" id="register-tabs">
            <div class="register-tab active" data-form-id="1" onclick="app.activarPestañaRegistro(1)">
                <span>Registro 1</span>
                <span class="close-tab" onclick="event.stopPropagation();app.closeRegisterTab(1)">×</span>
            </div>
        </div>
        <div class="register-form-container" id="register-form-container" style="display:flex;flex-wrap:wrap;gap:1.2rem;justify-content:center;padding:0.5rem;">
            <div class="register-form active" id="register-form-1" data-form-id="1" style="background:var(--lighter,#fff);border-radius:10px;padding:1.1rem;box-shadow:0 1px 6px #0001;max-width:340px;min-width:270px;width:100%;margin:0;flex:1 1 320px;">
                <h4 style="margin-top:0;">Registro 1</h4>
                <div class="form-row">
                    <div class="form-group">
                        <label for="reg-fecha-1"><i class="fas fa-calendar"></i> Fecha</label>
                        <input type="date" id="reg-fecha-1" class="reg-fecha" value="${today}" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-tipo-1"><i class="fas fa-tag"></i> Tipo</label>
                        <select id="reg-tipo-1" class="reg-tipo" required>
                            <option value="VENTA">VENTA</option>
                            <option value="GASTO">GASTO</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-row" id="row-cliente-1">
                    <div class="form-group">
                        <label for="reg-cliente-1"><i class="fas fa-user"></i> Cliente</label>
                        <input type="text" id="reg-cliente-1" class="reg-cliente" placeholder="Nombre del cliente">
                    </div>
                    <div class="form-group" style="display:flex;align-items:center;">
                        <label for="reg-sin-vehiculo-1" style="margin-right:8px"><i class="fas fa-ban"></i> Sin vehículo</label>
                        <input type="checkbox" id="reg-sin-vehiculo-1" class="reg-sin-vehiculo" onchange="app.handleSinVehiculoChange(1)">
                    </div>
                    <div class="form-group">
                        <label for="reg-placa-1"><i class="fas fa-car"></i> Placa</label>
                        <input type="text" id="reg-placa-1" class="reg-placa" placeholder="Ej: ABC123">
                    </div>
                </div>
                <div class="form-row" id="row-modelo-1">
                    <div class="form-group">
                        <label for="reg-modelo-1"><i class="fas fa-car-side"></i> Modelo de Auto</label>
                        <select id="reg-modelo-1" class="reg-modelo" onchange="app.handleModeloChange(1)">
                            <option value="">Seleccionar modelo</option>
                            <option value="Toyota Corolla">Toyota Corolla</option>
                            <option value="Toyota Hilux">Toyota Hilux</option>
                            <option value="Nissan Sentra">Nissan Sentra</option>
                            <option value="Nissan Frontier">Nissan Frontier</option>
                            <option value="Hyundai Tucson">Hyundai Tucson</option>
                            <option value="Hyundai Accent">Hyundai Accent</option>
                            <option value="Kia Rio">Kia Rio</option>
                            <option value="Kia Sportage">Kia Sportage</option>
                            <option value="Suzuki Swift">Suzuki Swift</option>
                            <option value="Suzuki Vitara">Suzuki Vitara</option>
                            <option value="Volkswagen Gol">Volkswagen Gol</option>
                            <option value="Volkswagen Amarok">Volkswagen Amarok</option>
                            <option value="Chevrolet Spark">Chevrolet Spark</option>
                            <option value="Chevrolet Onix">Chevrolet Onix</option>
                            <option value="Mitsubishi L200">Mitsubishi L200</option>
                            <option value="Mitsubishi Outlander">Mitsubishi Outlander</option>
                            <option value="Ford Ranger">Ford Ranger</option>
                            <option value="Ford Fiesta">Ford Fiesta</option>
                            <option value="Honda Civic">Honda Civic</option>
                            <option value="Honda CR-V">Honda CR-V</option>
                            <option value="Otro">Otro (especificar)</option>
                        </select>
                    </div>
                    <div class="form-group modelo-otro-container" id="modelo-otro-container-1" style="display: none;">
                        <label for="reg-modelo-otro-1"><i class="fas fa-pen"></i> Especificar Modelo</label>
                        <input type="text" id="reg-modelo-otro-1" class="reg-modelo-otro" placeholder="Modelo del vehículo">
                    </div>
                </div>
                <div class="form-row" id="row-mecanicos-1">
                    <div class="form-group searchable-select">
                        <label for="reg-mecanico-search-1"><i class="fas fa-user-cog"></i> Mecánico(s)</label>
                        <input type="text" id="reg-mecanico-search-1" class="reg-mecanico-search" placeholder="Buscar mecánico..." oninput="app.filterMecanicoOptions(1)">
                        <div id="reg-mecanico-options-1" class="searchable-options"></div>
                    </div>
                    <div class="form-group">
                        <label style="visibility: hidden;">Agregar</label>
                        <button class="btn btn-success" onclick="document.getElementById('reg-mecanico-search-1') && document.getElementById('reg-mecanico-search-1').focus()">
                            <i class="fas fa-search"></i> Buscar
                        </button>
                    </div>
                </div>
                <div class="form-row" id="row-mecanicos-asignados-1">
                    <div class="form-group">
                        <label><i class="fas fa-users"></i> Mecánicos asignados</label>
                        <div id="mecanicos-seleccionados-1" class="mecanicos-seleccionados">
                            <p>No hay mecánicos asignados</p>
                        </div>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group searchable-select">
                        <label for="reg-producto-search-1"><i class="fas fa-box"></i> Buscar Producto/Servicio</label>
                        <input type="text" id="reg-producto-search-1" class="reg-producto-search" placeholder="Escribe para buscar..." oninput="app.filterProductOptions(1)">
                        <div id="reg-producto-options-1" class="searchable-options"></div>
                    </div>
                    <div class="form-group">
                        <label for="reg-cantidad-1"><i class="fas fa-hashtag"></i> Cantidad</label>
                        <input type="number" id="reg-cantidad-1" class="reg-cantidad" min="1" value="1">
                    </div>
                    <div class="form-group">
                        <label style="visibility: hidden;">Agregar</label>
                        <button class="btn btn-success" onclick="app.addProductToSelection(1)">
                            <i class="fas fa-plus"></i> Agregar Producto
                        </button>
                    </div>
                    <div class="form-group">
                        <label style="visibility: hidden;">Agregar Personal</label>
                        <button class="btn" onclick="app.addProductoPersonalizado(1)">
                            <i class="fas fa-pen"></i> Agregar personalizado
                        </button>
                    </div>
                </div>
                <!-- Campos específicos para GASTO -->
                <div class="form-row gasto-row" id="gasto-row-1" style="display:none; margin-top:8px;">
                    <div class="form-group">
                        <label for="reg-gasto-nombre-1">Nombre gasto</label>
                        <input type="text" id="reg-gasto-nombre-1" class="reg-gasto-nombre" placeholder="Ej: Compra de repuestos">
                    </div>
                    <div class="form-group">
                        <label for="reg-gasto-unidades-1">Unidades</label>
                        <input type="number" id="reg-gasto-unidades-1" class="reg-gasto-unidades" min="1" value="1">
                    </div>
                    <div class="form-group">
                        <label for="reg-gasto-precio-1">Precio unitario (S/)</label>
                        <input type="number" id="reg-gasto-precio-1" class="reg-gasto-precio" min="0" step="0.01" value="0.00">
                    </div>
                    <div class="form-group">
                        <label style="visibility:hidden">Agregar</label>
                        <button class="btn btn-success" onclick="app.addGastoToSelection(1)"><i class="fas fa-plus"></i> Agregar Gasto</button>
                    </div>
                </div>
                
                <div id="productos-seleccionados-container-1" class="productos-seleccionados hidden">
                    <h4><i class="fas fa-list"></i> Productos/Servicios seleccionados:</h4>
                    <div id="productos-seleccionados-list-1"></div>
                    <div id="productos-total-1" style="margin-top: 10px; font-weight: bold; text-align: right;"></div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label><i class="fas fa-credit-card"></i> Métodos de Pago</label>
                        <div id="metodos-pago-1" class="payment-methods">
                            <div class="payment-method">
                                <select class="pago-metodo">
                                    <option value="Efectivo">Efectivo</option>
                                    <option value="Tarjeta">Tarjeta</option>
                                    <option value="Yape">Yape</option>
                                    <option value="Otros">Otros</option>
                                </select>
                                <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" oninput="app.calcularTotalPagos(1)">
                                <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, 1)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                        <button class="btn btn-success" onclick="app.addPaymentMethod(1)" style="margin-top: 10px;">
                            <i class="fas fa-plus"></i> Agregar Método de Pago
                        </button>
                        <div class="payment-total" id="pago-total-1">Total: S/ 0.00</div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="reg-descripcion-1"><i class="fas fa-file-alt"></i> Descripción adicional</label>
                        <textarea id="reg-descripcion-1" class="reg-descripcion" rows="2" placeholder="Detalles adicionales..."></textarea>
                    </div>
                </div>
                
                <button class="btn btn-success" onclick="app.addRegister(1)">
                    <i class="fas fa-check"></i> Guardar Registro
                </button>
                <button class="btn" onclick="app.generateReceiptPreview(1)">
                    <i class="fas fa-receipt"></i> Vista Previa Recibo
                </button>
                <button class="btn btn-warning" onclick="app.registroUtils.limpiarFormulario(1)">
                    <i class="fas fa-times"></i> Limpiar
                </button>
            </div>
        </div>
    </div>
    
    <div class="card">
        <div class="card-header">
            <h3><i class="fas fa-history"></i> Historial de Registros</h3>
        </div>
        <div class="date-filters">
            <div class="date-filter active" data-filter="all">Todos</div>
            <div class="date-filter" data-filter="today">Hoy</div>
            <div class="date-filter" data-filter="week">Esta semana</div>
            <div class="date-filter" data-filter="month">Este mes</div>
            <div class="date-filter" data-filter="custom">Personalizado</div>
        </div>
        <div id="custom-date-filter" style="display: none; margin-bottom: 15px;">
            <div class="form-row">
                <div class="form-group">
                    <label for="filter-fecha-desde">Desde</label>
                    <input type="date" id="filter-fecha-desde">
                </div>
                <div class="form-group">
                    <label for="filter-fecha-hasta">Hasta</label>
                    <input type="date" id="filter-fecha-hasta">
                </div>
                <div class="form-group">
                    <label style="visibility: hidden;">Filtrar</label>
                    <button class="btn" onclick="app.applyCustomDateFilter()">
                        <i class="fas fa-filter"></i> Filtrar
                    </button>
                </div>
            </div>
        </div>
        <div class="search-box">
            <input type="text" id="search-register" placeholder="Buscar en registros...">
            <button class="btn" onclick="app.filterRegisterTable()">
                <i class="fas fa-search"></i> Buscar
            </button>
            <button class="btn btn-warning" onclick="app.clearSearch()">
                <i class="fas fa-times"></i> Limpiar
            </button>
        </div>
        <div class="table-container">
            <table id="register-table">
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Tipo</th>
                        <th>ID Único</th>
                        <th>Placa</th>
                        <th>Modelo</th>
                        <th>Cliente</th>
                        <th>Productos/Servicios</th>
                        <th>Mecánicos</th>
                        <th>Cantidad</th>
                        <th>Total (PEN)</th>
                        <th>Métodos de Pago</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
    </div>

    <div class="card" id="receipt-preview-container" style="display: none;">
        <div class="card-header">
            <h3><i class="fas fa-receipt"></i> Vista Previa de Recibo</h3>
            <button class="btn" onclick="app.printReceipt()">
                <i class="fas fa-print"></i> Imprimir
            </button>
            <button class="btn btn-warning" onclick="app.clearReceiptPreview()">
                <i class="fas fa-times"></i> Limpiar
            </button>
        </div>
        <div id="receipt-preview" class="receipt-preview"></div>
    </div>
    <!-- Modal flotante para voucher -->
    <div id="voucher-modal" class="modal-overlay" style="display:none;position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.4);z-index:2000;align-items:center;justify-content:center;">
        <div style="background:#fff;padding:2rem 2.5rem;border-radius:12px;max-width:480px;width:95vw;box-shadow:0 4px 24px #0003;position:relative;">
            <button class="btn btn-warning" style="position:absolute;top:10px;right:10px;" onclick="app.closeVoucherModal()"><i class="fas fa-times"></i></button>
            <button class="btn btn-info" style="position:absolute;top:10px;left:10px;" onclick="app.printReceipt()"><i class="fas fa-print"></i></button>
            <h3 style="text-align:center;"><i class="fas fa-receipt"></i> Vista Previa de Recibo</h3>
            <div id="voucher-modal-content"></div>
        </div>
    </div>
    `;
};

// Modal JS para agregar producto personalizado
app.openProductModal = function(formId) {
    // crear overlay si no existe
    let overlay = document.getElementById('product-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'product-modal-overlay';
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-header">Agregar Producto/Servicio personalizado</div>
                <div class="modal-body">
                    <label>Nombre</label>
                    <input id="modal-product-name" type="text">
                    <label style="margin-top:8px">Cantidad</label>
                    <input id="modal-product-qty" type="number" min="1" value="1">
                    <label style="margin-top:8px">Precio unitario (S/)</label>
                    <input id="modal-product-price" type="number" min="0" step="0.01" value="0.00">
                </div>
                <div class="modal-actions">
                    <button class="btn" id="modal-cancel">Cancelar</button>
                    <button class="btn btn-success" id="modal-add">Agregar</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);
        document.getElementById('modal-cancel').addEventListener('click', app.closeProductModal);
        document.getElementById('modal-add').addEventListener('click', () => app.submitProductModal(formId));
    }
    overlay.style.display = 'flex';
};

app.closeProductModal = function() {
    const overlay = document.getElementById('product-modal-overlay');
    if (overlay) overlay.style.display = 'none';
};

app.submitProductModal = function(formId) {
    const name = document.getElementById('modal-product-name');
    const qty = document.getElementById('modal-product-qty');
    const price = document.getElementById('modal-product-price');
    if (!name || !qty || !price) return;
    const n = name.value.trim();
    const q = parseInt(qty.value) || 1;
    const p = parseFloat(price.value) || 0;
    if (!n) { app.showNotification('Ingrese nombre del producto', 'error', 'register-notification'); return; }
    const productosList = document.getElementById(`productos-seleccionados-list-${formId}`);
    if (!productosList) return;
    const id = `OTRO-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
    const item = document.createElement('div');
    item.className = 'producto-item';
    item.setAttribute('data-producto-id', id);
    item.setAttribute('data-name', n);
    item.setAttribute('data-quantity', q);
    item.setAttribute('data-price', p);
    item.innerHTML = `
        <div class="producto-display">${n} x${q} S/ ${(p * q).toFixed(2)}</div>
        <div style="margin-top:6px;">
            Cant: <input type="number" class="producto-qty" value="${q}" min="1" style="width:70px;margin-right:8px;"> 
            Precio: S/ <input type="number" class="producto-price" value="${p.toFixed(2)}" min="0" step="0.01" style="width:100px;margin-right:8px;"> 
            <button class="btn btn-danger btn-icon" onclick="app.removeProductoItem(this, ${formId})"><i class='fas fa-times'></i></button>
        </div>
    `;
    productosList.appendChild(item);
    const qtyInput = item.querySelector('.producto-qty');
    const priceInput = item.querySelector('.producto-price');
    if (qtyInput) qtyInput.addEventListener('input', () => app.updateProductosTotal(formId));
    if (priceInput) priceInput.addEventListener('input', () => app.updateProductosTotal(formId));
    document.getElementById(`productos-seleccionados-container-${formId}`).classList.remove('hidden');
    app.updateProductosTotal(formId);
    app.closeProductModal();
};

// Inicializar la pestaña de registro
app.initRegistroTab = function() {
    console.log('Inicializando módulo de registro optimizado');
    
    // Cargar opciones de mecánicos para el primer formulario
    this.loadMecanicoOptionsForForm(1);
    // Inicializar listeners específicos del formulario 1
    this.initializeRegisterForm(1);
    // Asegurar que el título del formulario 1 coincide con su data-form-id
    const f1 = document.getElementById('register-form-1');
    if (f1) {
        const id = f1.getAttribute('data-form-id') || '1';
        const h4 = f1.querySelector('h4'); if (h4) h4.textContent = `Registro ${id}`;
    }
    
    // Configurar event listeners
    this.setupRegistroEventListeners();
    
    // Inicializar tabla de registros
    this.updateRegisterTable();
};
// Cargar opciones de mecánicos para un formulario
app.loadMecanicoOptionsForForm = function(formId) {
    const searchInput = document.getElementById(`reg-mecanico-search-${formId}`);
    const optionsContainer = document.getElementById(`reg-mecanico-options-${formId}`);
    if (!optionsContainer || !searchInput) return;
    optionsContainer.innerHTML = '';
    const mecanicos = (this.data && this.data.mecanicosData) || [];
    if (!mecanicos.length) {
        optionsContainer.innerHTML = '<div class="empty">No hay mecánicos disponibles</div>';
        return;
    }
    mecanicos.forEach(mecanico => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mecanico-option';
        btn.setAttribute('data-mecanico-id', mecanico.id);
        btn.setAttribute('tabindex', '0');
        btn.textContent = mecanico.nombre;
        // usar listener en vez de atributo inline
        btn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            app.selectMecanicoOption(formId, mecanico.id);
        });
        // permitir selección con Enter
        btn.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') btn.click(); });
        optionsContainer.appendChild(btn);
    });
    // render existing selected tags if any
    app.renderMecanicoTagsForForm(formId);
};

// Filtra las opciones de mecánicos según el texto del input
app.filterMecanicoOptions = function (formId) {
    const input = document.getElementById(`reg-mecanico-search-${formId}`);
    const container = document.getElementById(`reg-mecanico-options-${formId}`);
    if (!input || !container) return;
    const q = input.value.trim().toLowerCase();
    Array.from(container.children).forEach(btn => {
      const text = (btn.textContent || '').trim().toLowerCase();
      btn.style.display = q === '' || text.includes(q) ? '' : 'none';
    });
};

// Añade un mecánico seleccionado (como tag) al formulario
app.selectMecanicoOption = function (formId, mecanicoId) {
    const mecanicos = (app.data && app.data.mecanicosData) || [];
    const m = mecanicos.find(x => String(x.id) === String(mecanicoId));
    if (!m) return;
    const mecContainer = document.getElementById(`mecanicos-seleccionados-${formId}`);
    if (!mecContainer) return;
    // limpiar 'no hay mecánicos' placeholder
    if (mecContainer.querySelector('p')) mecContainer.innerHTML = '';
    // evitar duplicados
    if (mecContainer.querySelector(`[data-mecanico-id='${m.id}']`)) {
        const existing = mecContainer.querySelector(`[data-mecanico-id='${m.id}']`);
        existing.classList.add('highlight');
        setTimeout(() => existing.classList.remove('highlight'), 400);
        return;
    }
    const tag = document.createElement('span');
    tag.className = 'mecanico-tag';
    tag.setAttribute('data-mecanico-id', m.id);
    const txt = document.createElement('span'); txt.textContent = m.nombre;
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mecanico-remove';
    btn.innerHTML = "<i class='fas fa-times'></i>";
    btn.addEventListener('click', () => app.removeMecanicoTag(btn, formId));
    tag.appendChild(txt); tag.appendChild(btn);
    mecContainer.appendChild(tag);
    // limpiar input y refinar opciones
    const searchInput = document.getElementById(`reg-mecanico-search-${formId}`);
    if (searchInput) { searchInput.value = ''; app.filterMecanicoOptions(formId); }
};

app.renderMecanicoTagsForForm = function(formId) {
    // For now tags are stored only in DOM; this can be used to hydrate from model later
    const mecContainer = document.getElementById(`mecanicos-seleccionados-${formId}`);
    if (!mecContainer) return;
    // if empty, show placeholder
    if (!mecContainer.children.length) {
        mecContainer.innerHTML = '<p>No hay mecánicos asignados</p>';
    } else {
        // asegurar que cada tag tenga botón funcional si vienen del DOM
        mecContainer.querySelectorAll('.mecanico-tag').forEach(tag => {
            const btn = tag.querySelector('.mecanico-remove');
            if (btn && !btn._bound) { btn.addEventListener('click', () => app.removeMecanicoTag(btn, formId)); btn._bound = true; }
        });
    }
};
// Actualizar tabla de registros
app.updateRegisterTable = function() {
    const tbody = document.querySelector('#register-table tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Filtrar registros según el filtro actual
    let registrosFiltrados = [...this.data.registerData];
    
    // Aplicar filtro de fecha
    if (this.data.currentDateFilter !== 'all') {
        registrosFiltrados = this.filtrarRegistrosPorFecha(registrosFiltrados);
    }
    
    // Mostrar registros en la tabla
    registrosFiltrados.forEach(registro => {
        const row = document.createElement('tr');
        
        // Obtener nombres de mecánicos
        const nombresMecanicos = this.obtenerNombresMecanicos(registro.mecanicos);
        
        // Obtener productos como texto
        const productosTexto = registro.productos.map(p => 
            `${p.name} x${p.quantity}`
        ).join(', ');
        
        row.innerHTML = `
            <td>${(app.registroUtils && typeof app.registroUtils.toDisplayDate === 'function') ? app.registroUtils.toDisplayDate(registro.fecha) : registro.fecha}</td>
            <td>${registro.tipo}</td>
            <td>${registro.id}</td>
            <td>${registro.placa}</td>
            <td>${registro.modelo}</td>
            <td>${registro.cliente}</td>
            <td>${productosTexto}</td>
            <td>${nombresMecanicos.join(', ')}</td>
            <td>${registro.productos.reduce((sum, p) => sum + p.quantity, 0)}</td>
            <td>S/ ${registro.total.toFixed(2)}</td>
            <td>${registro.metodosPago.map(m => `${m.metodo}: S/ ${m.monto.toFixed(2)}`).join(', ')}</td>
            <td>
                <button class="btn btn-icon" onclick="app.editarRegistro('${registro.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-icon" onclick="app.previewReceiptFromRegistro('${registro.id}')">
                    <i class="fas fa-receipt"></i>
                </button>
                <button class="btn btn-danger btn-icon" onclick="app.eliminarRegistro('${registro.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
};

// Filtrar registros por fecha
app.filtrarRegistrosPorFecha = function(registros) {
    const hoy = new Date();
    
    switch(this.data.currentDateFilter) {
        case 'today':
            return registros.filter(registro => {
                const iso = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registro.fecha) : registro.fecha.split('/').reverse().join('-');
                const registroDate = new Date(iso);
                return registroDate.toDateString() === hoy.toDateString();
            });
            
        case 'week':
            const inicioSemana = new Date(hoy);
            inicioSemana.setDate(hoy.getDate() - hoy.getDay());
            return registros.filter(registro => {
                const iso = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registro.fecha) : registro.fecha.split('/').reverse().join('-');
                const registroDate = new Date(iso);
                return registroDate >= inicioSemana;
            });
            
        case 'month':
            return registros.filter(registro => {
                const iso = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registro.fecha) : registro.fecha.split('/').reverse().join('-');
                const registroDate = new Date(iso);
                return registroDate.getMonth() === hoy.getMonth() && 
                       registroDate.getFullYear() === hoy.getFullYear();
            });
            
        default:
            return registros;
    }
};
// Editar registro existente
app.editarRegistro = function(registroId) {
    console.log('Editando registro:', registroId);
    // Buscar el registro
    const registro = this.data.registerData.find(r => r.id === registroId);
    if (!registro) {
        this.showNotification('Registro no encontrado', 'error', 'register-notification');
        return;
    }

    // Buscar un formulario libre o crear uno nuevo
    let formId = null;
    for (let i = 1; i <= this.data.currentRegisterForms; i++) {
        const form = document.getElementById(`register-form-${i}`);
        if (form && !form.classList.contains('editing')) {
            formId = i;
            break;
        }
    }
    if (!formId) {
        this.addRegisterForm();
        formId = this.data.currentRegisterForms;
    }

    // Evitar editar el mismo registro en otro formulario
    const alreadyEditing = document.querySelectorAll('.register-form.editing');
    for (const ef of alreadyEditing) {
        if (ef.dataset.editingRegistroId === registroId) {
            this.showNotification('Este registro ya está en edición en otra pestaña', 'warning', 'register-notification');
            return;
        }
    }

    // Activar la pestaña y marcar como edición
    this.activarPestañaRegistro(formId);
    const form = document.getElementById(`register-form-${formId}`);
    // Guardar snapshot del estado anterior para permitir cancelación
    if (!this._editingSnapshots) this._editingSnapshots = {};
    this._editingSnapshots[formId] = JSON.parse(JSON.stringify(registro));

    if (form) {
        form.classList.add('editing');
        form.dataset.editingRegistroId = registroId;
        // Banner visual
        if (!form.querySelector('.edit-banner')) {
            const banner = document.createElement('div');
            banner.className = 'edit-banner';
            banner.innerHTML = `<strong style="margin-right:10px;color:#fff">Modo edición</strong> Editando ID: ${registroId}`;
            form.insertBefore(banner, form.firstChild);
        }
    }

    // Cargar datos en el formulario
    const fechaInputEl = document.getElementById(`reg-fecha-${formId}`);
    if (fechaInputEl) fechaInputEl.value = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registro.fecha) : registro.fecha;
    document.getElementById(`reg-tipo-${formId}`).value = registro.tipo;
    document.getElementById(`reg-placa-${formId}`).value = registro.placa;
    document.getElementById(`reg-cliente-${formId}`).value = registro.cliente;
    document.getElementById(`reg-modelo-${formId}`).value = registro.modelo;
    // Restaurar flag sinVehiculo si existe
    const sinVehiculoEl = document.getElementById(`reg-sin-vehiculo-${formId}`);
    if (sinVehiculoEl) {
        sinVehiculoEl.checked = !!registro.sinVehiculo;
        // Aplicar UI changes
        if (typeof app.handleSinVehiculoChange === 'function') app.handleSinVehiculoChange(formId);
    }
    if (registro.modelo === 'Otro') {
        document.getElementById(`modelo-otro-container-${formId}`).style.display = 'block';
        document.getElementById(`reg-modelo-otro-${formId}`).value = registro.modelo;
    }
    document.getElementById(`reg-descripcion-${formId}`).value = registro.descripcion;

    // Mecánicos
    const mecContainer = document.getElementById(`mecanicos-seleccionados-${formId}`);
    mecContainer.innerHTML = '';
    registro.mecanicos.forEach(mId => {
        const mecanico = this.data.mecanicosData.find(m => m.id === mId);
        if (mecanico) {
            const tag = document.createElement('span');
            tag.className = 'mecanico-tag';
            tag.setAttribute('data-mecanico-id', mId);
            tag.innerHTML = `${mecanico.nombre} <button onclick="app.removeMecanicoTag(this, ${formId})"><i class='fas fa-times'></i></button>`;
            mecContainer.appendChild(tag);
        }
    });

    // Productos
    const prodList = document.getElementById(`productos-seleccionados-list-${formId}`);
    prodList.innerHTML = '';
    registro.productos.forEach(p => {
        const item = document.createElement('div');
        item.className = 'producto-item';
        item.setAttribute('data-producto-id', p.id);
        item.innerHTML = `<strong>${p.name}</strong> <span>x${p.quantity} S/ ${(p.price * p.quantity).toFixed(2)}</span> <button onclick="app.removeProductoItem(this, ${formId})"><i class='fas fa-times'></i></button>`;
        prodList.appendChild(item);
    });
    document.getElementById(`productos-seleccionados-container-${formId}`).classList.remove('hidden');
    this.updateProductosTotal(formId);

    // Métodos de pago
    const pagoContainer = document.getElementById(`metodos-pago-${formId}`);
    pagoContainer.innerHTML = '';
    registro.metodosPago.forEach(m => {
        const div = document.createElement('div');
        div.className = 'payment-method';
        div.innerHTML = `<select class="pago-metodo">
            <option value="Efectivo"${m.metodo==='Efectivo'?' selected':''}>Efectivo</option>
            <option value="Tarjeta"${m.metodo==='Tarjeta'?' selected':''}>Tarjeta</option>
            <option value="Yape"${m.metodo==='Yape'?' selected':''}>Yape</option>
            <option value="Otros"${m.metodo==='Otros'?' selected':''}>Otros</option>
        </select>
        <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" value="${m.monto}" oninput="app.calcularTotalPagos(${formId})">
        <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, ${formId})"><i class="fas fa-times"></i></button>`;
        pagoContainer.appendChild(div);
    });
    this.calcularTotalPagos(formId);

    // Cambiar el botón de guardar para actualizar el registro
    const saveBtn = form.querySelector('.btn-success');
    if (saveBtn) {
        saveBtn.textContent = 'Actualizar Registro';
        // reemplazar onclick y añadir boton cancelar
        saveBtn.onclick = () => app.actualizarRegistro(registroId, formId);
    }
    // Añadir botón cancelar si no existe
    let cancelBtn = form.querySelector('.btn-cancel-edit');
    if (!cancelBtn) {
        cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn btn-warning btn-cancel-edit';
        cancelBtn.textContent = 'Cancelar edición';
        cancelBtn.onclick = () => app.cancelarEdicionRegistro(formId);
        saveBtn.insertAdjacentElement('afterend', cancelBtn);
    }

    this.showNotification('Edite el registro y guarde los cambios', 'info', 'register-notification');
};
// Actualizar registro existente
app.actualizarRegistro = function(registroId, formId) {
    try {
        // Obtener datos editados
        const registroEditado = this.obtenerDatosFormulario(formId);
        // Validar
        const validacion = app.registroValidations.validarRegistroCompleto(registroEditado);
        if (!validacion.valido) {
            this.showNotification(validacion.mensaje, 'error', 'register-notification');
            return;
        }
        // Buscar y actualizar en el array
        const idx = this.data.registerData.findIndex(r => r.id === registroId);
        if (idx === -1) {
            this.showNotification('Registro no encontrado', 'error', 'register-notification');
            return;
        }
        // Mantener el mismo ID y fecha
        registroEditado.id = registroId;
        registroEditado.fecha = this.data.registerData[idx].fecha;
        this.data.registerData[idx] = {
            ...this.data.registerData[idx],
            ...registroEditado,
        };
        // Actualizar interfaz
        this.updateRegisterTable();
        this.updateResumenTable();
        this.updateMecanicosTable();
        // Limpiar modo edición
        const form = document.getElementById(`register-form-${formId}`);
        if (form) {
            form.classList.remove('editing');
            delete form.dataset.editingRegistroId;
            const banner = form.querySelector('.edit-banner'); if (banner) banner.remove();
            const cancel = form.querySelector('.btn-cancel-edit'); if (cancel) cancel.remove();
            // Restaurar botón
            const saveBtn = form.querySelector('.btn-success');
            if (saveBtn) {
                saveBtn.textContent = 'Guardar Registro';
                saveBtn.onclick = () => app.addRegister(formId);
            }
        }
    app.registroUtils.limpiarFormulario(formId);
    // Limpieza automática tras actualizar
    if (typeof app.onAfterEditOrCancel === 'function') app.onAfterEditOrCancel(formId);
        this.showNotification('Registro actualizado correctamente', 'success', 'register-notification');
        this.forceSave();
    } catch (error) {
        console.error('Error al actualizar registro:', error);
        this.showNotification('Error inesperado al actualizar el registro', 'error', 'register-notification');
    }
}

// Cancelar edición y restaurar snapshot
app.cancelarEdicionRegistro = function(formId) {
    try {
        const snapshot = this._editingSnapshots && this._editingSnapshots[formId];
        const form = document.getElementById(`register-form-${formId}`);
        if (!snapshot || !form) {
            if (form) form.classList.remove('editing');
            return;
        }
        // Restaurar los campos
    const fechaInputEl2 = document.getElementById(`reg-fecha-${formId}`);
    if (fechaInputEl2) fechaInputEl2.value = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(snapshot.fecha || this.setCurrentDate()) : (snapshot.fecha || this.setCurrentDate());
        document.getElementById(`reg-tipo-${formId}`).value = snapshot.tipo || '';
        document.getElementById(`reg-placa-${formId}`).value = snapshot.placa || '';
        document.getElementById(`reg-cliente-${formId}`).value = snapshot.cliente || '';
        document.getElementById(`reg-modelo-${formId}`).value = snapshot.modelo || '';
        if (snapshot.modelo === 'Otro') {
            document.getElementById(`modelo-otro-container-${formId}`).style.display = 'block';
            document.getElementById(`reg-modelo-otro-${formId}`).value = snapshot.modelo || '';
        } else {
            document.getElementById(`modelo-otro-container-${formId}`).style.display = 'none';
        }
        document.getElementById(`reg-descripcion-${formId}`).value = snapshot.descripcion || '';
    // Restaurar sinVehiculo
    // Limpieza automática tras cancelar edición
    if (typeof app.onAfterEditOrCancel === 'function') app.onAfterEditOrCancel(formId);
        const sinVehiculoEl2 = document.getElementById(`reg-sin-vehiculo-${formId}`);
        if (sinVehiculoEl2) {
            sinVehiculoEl2.checked = !!snapshot.sinVehiculo;
            if (typeof app.handleSinVehiculoChange === 'function') app.handleSinVehiculoChange(formId);
        }

        // mecánicos
        const mecContainer = document.getElementById(`mecanicos-seleccionados-${formId}`);
        mecContainer.innerHTML = '';
        (snapshot.mecanicos||[]).forEach(mId => {
            const mecanico = this.data.mecanicosData.find(m => m.id === mId);
            if (mecanico) {
                const tag = document.createElement('span');
                tag.className = 'mecanico-tag';
                tag.setAttribute('data-mecanico-id', mId);
                tag.innerHTML = `${mecanico.nombre} <button onclick="app.removeMecanicoTag(this, ${formId})"><i class='fas fa-times'></i></button>`;
                mecContainer.appendChild(tag);
            }
        });

        // productos
        const prodList = document.getElementById(`productos-seleccionados-list-${formId}`);
        prodList.innerHTML = '';
        (snapshot.productos||[]).forEach(p => {
            const item = document.createElement('div');
            item.className = 'producto-item';
            item.setAttribute('data-producto-id', p.id);
            item.setAttribute('data-name', p.name);
            item.innerHTML = `
                <div class="producto-display">${p.name} x${p.quantity} S/ ${(p.price * p.quantity).toFixed(2)}</div>
                <div style="margin-top:6px;">
                    Cant: <input type="number" class="producto-qty" value="${p.quantity}" min="1" style="width:70px;margin-right:8px;"> 
                    Precio: S/ <input type="number" class="producto-price" value="${p.price.toFixed(2)}" min="0" step="0.01" style="width:100px;margin-right:8px;"> 
                    <button class="btn btn-danger btn-icon" onclick="app.removeProductoItem(this, ${formId})"><i class='fas fa-times'></i></button>
                </div>
            `;
            prodList.appendChild(item);
            const qtyInput = item.querySelector('.producto-qty');
            const priceInput = item.querySelector('.producto-price');
            qtyInput.addEventListener('input', () => app.updateProductosTotal(formId));
            priceInput.addEventListener('input', () => app.updateProductosTotal(formId));
        });
        document.getElementById(`productos-seleccionados-container-${formId}`).classList.toggle('hidden', !(snapshot.productos && snapshot.productos.length));
        this.updateProductosTotal(formId);

        // pagos
        const pagoContainer = document.getElementById(`metodos-pago-${formId}`);
        pagoContainer.innerHTML = '';
        (snapshot.metodosPago||[]).forEach(m => {
            const div = document.createElement('div');
            div.className = 'payment-method';
            div.innerHTML = `<select class="pago-metodo">
                <option value="Efectivo"${m.metodo==='Efectivo'?' selected':''}>Efectivo</option>
                <option value="Tarjeta"${m.metodo==='Tarjeta'?' selected':''}>Tarjeta</option>
                <option value="Yape"${m.metodo==='Yape'?' selected':''}>Yape</option>
                <option value="Otros"${m.metodo==='Otros'?' selected':''}>Otros</option>
            </select>
            <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" value="${m.monto}" oninput="app.calcularTotalPagos(${formId})">
            <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, ${formId})"><i class="fas fa-times"></i></button>`;
            pagoContainer.appendChild(div);
        });
        this.calcularTotalPagos(formId);

        // Restaurar botón guardar
        const saveBtn = form.querySelector('.btn-success');
        if (saveBtn) {
            saveBtn.textContent = 'Guardar Registro';
            saveBtn.onclick = () => app.addRegister(formId);
        }
        // Quitar boton cancelar
        const cancel = form.querySelector('.btn-cancel-edit');
        if (cancel) cancel.remove();

    form.classList.remove('editing');
    delete form.dataset.editingRegistroId;
    const banner = form.querySelector('.edit-banner'); if (banner) banner.remove();
        delete this._editingSnapshots[formId];
        this.showNotification('Edición cancelada', 'info', 'register-notification');
    } catch (e) {
        console.error('Error al cancelar edición:', e);
    }
};

// Eliminar registro
app.eliminarRegistro = function(registroId) {
    if (!confirm('¿Está seguro de eliminar este registro?')) {
        return;
    }
    
    // Buscar el índice del registro
    const index = this.data.registerData.findIndex(r => r.id === registroId);
    if (index === -1) {
        this.showNotification('Registro no encontrado', 'error', 'register-notification');
        return;
    }
    
    // Eliminar el registro
    this.data.registerData.splice(index, 1);
    
    // Actualizar interfaces
    this.updateRegisterTable();
    this.updateResumenTable();
    this.updateMecanicosTable();
    
    // Guardar cambios
    this.forceSave();
    
    this.showNotification('Registro eliminado correctamente', 'success', 'register-notification');
};

app.updateResumenTable = function() {
    // Esta función debería estar en resumen.js
    console.log('Actualizando tabla de resumen...');
    // Si existe el módulo de resumen, llamar a su función
    if (typeof app.initResumenTab === 'function') {
        // Podemos llamar a una función que actualice la tabla de resumen
        // Por ahora, si no hay error, asumimos que se actualiza correctamente.
    }
};
// Actualizar tabla de mecánicos (placeholder - debe estar en mecanicos.js)
app.updateMecanicosTable = function() {
    console.log('Actualizando tabla de mecánicos...');
    // Esta función debería estar implementada en mecanicos.js
    // Por ahora es un placeholder para evitar errores
};
// Cerrar pestaña de registro
app.closeRegisterTab = function(formId) {
    if (this.data.currentRegisterForms <= 1) {
        this.showNotification('Debe haber al menos un formulario de registro', 'warning', 'register-notification');
        return;
    }
    
    // Eliminar la pestaña y el formulario
    const tab = document.querySelector(`.register-tab[data-form-id="${formId}"]`);
    const form = document.getElementById(`register-form-${formId}`);
    
    if (tab) tab.remove();
    if (form) form.remove();
    
    // Actualizar contador (no renumerar pestañas para preservar IDs únicos)
    const tabs = document.querySelectorAll('.register-tab');
    this.data.currentRegisterForms = tabs.length;
    // Si la pestaña activa fue eliminada, activar la primera disponible
    if (parseInt(this.data.activeRegisterForm) === formId) {
        const firstTab = document.querySelector('.register-tab');
        if (firstTab) {
            const newFormId = firstTab.getAttribute('data-form-id');
            this.activarPestañaRegistro(newFormId);
        }
    }
};

// Activar pestaña de registro
app.activarPestañaRegistro = function(formId) {
    // Desactivar todas las pestañas y formularios
    document.querySelectorAll('.register-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.register-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Activar la pestaña y formulario seleccionados
    const tab = document.querySelector(`.register-tab[data-form-id="${formId}"]`);
    const form = document.getElementById(`register-form-${formId}`);
    if (tab) tab.classList.add('active');
    if (form) form.classList.add('active');
    // Scroll automático para que la pestaña activa sea visible (llevar formulario a la parte superior)
    if (tab && tab.scrollIntoView) tab.scrollIntoView({ behavior: 'smooth', inline: 'center' });
    if (form && form.scrollIntoView) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.data.activeRegisterForm = Number(formId);
};

// Obtener nombres de mecánicos por IDs
app.obtenerNombresMecanicos = function(mecanicosIds) {
    return mecanicosIds.map(id => {
        const mecanico = this.data.mecanicosData.find(m => m.id === id);
        return mecanico ? mecanico.nombre : 'Desconocido';
    }).filter(nombre => nombre !== 'Desconocido');
};

// Función para agregar formulario de registro (ya debería existir, pero por si acaso)
app.addRegisterForm = function() {
    // Usar contador único para evitar repetir '1' al cerrar/abrir pestañas
    const newFormId = this.data.nextFormId || (this.data.currentRegisterForms + 1);

    // Crear nueva pestaña
    const tabsContainer = document.getElementById('register-tabs');
    const newTab = document.createElement('div');
    newTab.className = 'register-tab';
    newTab.setAttribute('data-form-id', newFormId);
    newTab.innerHTML = `
        <span>Registro ${newFormId}</span>
        <span class="close-tab" onclick="event.stopPropagation();app.closeRegisterTab(${newFormId})">×</span>
    `;
    // Activar pestaña al hacer click
    newTab.addEventListener('click', () => this.activarPestañaRegistro(newFormId));
    tabsContainer.appendChild(newTab);

    // Clonar el formulario 1 y adaptar IDs/funciones
    const formsContainer = document.getElementById('register-form-container');
    const templateForm = document.getElementById('register-form-1');
    const newForm = document.createElement('div');
    newForm.className = 'register-form';
    newForm.id = `register-form-${newFormId}`;

    if (templateForm) {
        // Clonar nodo para mantener elementos y luego actualizar ids/atributos
        const clone = templateForm.cloneNode(true);
        // limpiar clase active en clone
        clone.classList.remove('active');
        clone.id = `register-form-${newFormId}`;

        // Actualizar cualquier atributo id que termine en -1 a -{newFormId}
        clone.querySelectorAll('[id]').forEach(el => {
            if (el.id && el.id.endsWith('-1')) {
                el.id = el.id.replace(/-1$/, `-${newFormId}`);
            }
        });
        // Actualizar labels 'for'
        clone.querySelectorAll('label[for]').forEach(l => {
            if (l.getAttribute('for') && l.getAttribute('for').endsWith('-1')) {
                l.setAttribute('for', l.getAttribute('for').replace(/-1$/, `-${newFormId}`));
            }
        });

        // Actualizar atributos inline que referencian al formId, ej: (1) -> (newFormId)
        const attrsToFix = ['onclick','oninput','onchange','onblur','onkeydown'];
        clone.querySelectorAll('*').forEach(el => {
            attrsToFix.forEach(attr => {
                const v = el.getAttribute && el.getAttribute(attr);
                if (v && typeof v === 'string' && v.includes('(1)')) {
                    el.setAttribute(attr, v.replace(/\(1\)/g, `(${newFormId})`));
                }
                // también reemplazar referencias con -1
                if (v && typeof v === 'string' && v.includes('-1')) {
                    el.setAttribute(attr, v.replace(/-1/g, `-${newFormId}`));
                }
            });
        });

        // Finalmente, colocar el innerHTML del clone dentro de newForm
        newForm.innerHTML = clone.innerHTML;
        // Actualizar título visible dentro del formulario clonado
        const tempTitleMatch = newForm.querySelector('h4');
        if (tempTitleMatch) tempTitleMatch.textContent = `Registro ${newFormId}`;
    } else {
        newForm.innerHTML = `<p>Formulario ${newFormId} - plantilla no encontrada</p>`;
    }

    formsContainer.appendChild(newForm);

    // Inicializar opciones y estados del nuevo formulario
    this.data.currentRegisterForms = (this.data.currentRegisterForms || 0) + 1;
    this.data.nextFormId = newFormId + 1;
    setTimeout(() => this.loadMecanicoOptionsForForm(newFormId), 0);
    // Inicializar listeners programáticamente para evitar referencias cruzadas
    setTimeout(() => this.initializeRegisterForm(newFormId), 0);
    // Asegurar que el contenedor de productos y pago exista
    const prodContainer = document.getElementById(`productos-seleccionados-container-${newFormId}`);
    if (prodContainer) prodContainer.classList.add('hidden');
    const pagoTotal = document.getElementById(`pago-total-${newFormId}`);
    if (pagoTotal) pagoTotal.textContent = 'Total: S/ 0.00';

    // Activar la nueva pestaña y desplazar con un scroll a la parte superior
    this.activarPestañaRegistro(newFormId);
    const formEl = document.getElementById(`register-form-${newFormId}`);
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// Inicializar listeners y comportamientos específicos de un formulario dado
app.initializeRegisterForm = function(formId) {
    const form = document.getElementById(`register-form-${formId}`);
    if (!form) return;

    // Producto: input búsqueda
    const prodSearch = document.getElementById(`reg-producto-search-${formId}`);
    const prodOptions = document.getElementById(`reg-producto-options-${formId}`);
    if (prodSearch) {
        // enlazar oninput de forma segura
        prodSearch.oninput = () => app.filterProductOptions(formId);
        // asegurar que Enter / flechas se manejen por la función central
        prodSearch.addEventListener('focus', () => { if (prodOptions) prodOptions.style.display = 'block'; });
    }

    // Botón agregar producto (buscar por atributo onclick existente o por texto)
    try {
        const addButtons = Array.from(form.querySelectorAll('button'));
        addButtons.forEach(btn => {
            const onclickAttr = btn.getAttribute && btn.getAttribute('onclick');
            const txt = (btn.textContent || '').trim();
            if (onclickAttr && onclickAttr.includes('addProductToSelection')) {
                btn.onclick = null;
                btn.addEventListener('click', () => app.addProductToSelection(formId));
            }
            if (onclickAttr && onclickAttr.includes('addProductoPersonalizado')) {
                btn.onclick = null;
                btn.addEventListener('click', () => app.addProductoPersonalizado(formId));
            }
            if (onclickAttr && onclickAttr.includes('addGastoToSelection')) {
                btn.onclick = null;
                btn.addEventListener('click', () => app.addGastoToSelection(formId));
            }
            if (onclickAttr && onclickAttr.includes('addPaymentMethod')) {
                btn.onclick = null;
                btn.addEventListener('click', () => app.addPaymentMethod(formId));
            }
            // botón de búsqueda de mecánicos que enfoca input
            if (onclickAttr && onclickAttr.includes("document.getElementById('reg-mecanico-search-")) {
                btn.onclick = null;
                btn.addEventListener('click', () => {
                    const inp = document.getElementById(`reg-mecanico-search-${formId}`);
                    if (inp) inp.focus();
                });
            }
        });
    } catch (e) {
        console.warn('initializeRegisterForm - error al enlazar botones', e);
    }

    // Mecánico: input búsqueda
    const mecSearch = document.getElementById(`reg-mecanico-search-${formId}`);
    const mecOptions = document.getElementById(`reg-mecanico-options-${formId}`);
    if (mecSearch) {
        mecSearch.oninput = () => app.filterMecanicoOptions(formId);
        mecSearch.addEventListener('focus', () => { if (mecOptions) mecOptions.style.display = 'block'; });
    }

    // Asegurar que las listas iniciales estén ocultas hasta usar
    if (prodOptions) prodOptions.style.display = 'none';
    if (mecOptions) mecOptions.style.display = 'none';
};
// Funciones llamadas desde HTML
// Modal flotante para voucher
app.openVoucherModal = function() {
    const modal = document.getElementById('voucher-modal');
    const content = document.getElementById('voucher-modal-content');
    if (!modal || !content) return;
    // Generar el HTML del voucher actual (usar el de receipt-preview)
    const preview = document.getElementById('receipt-preview');
    if (preview) {
        content.innerHTML = preview.innerHTML;
    } else {
        content.innerHTML = '<p>No hay datos para mostrar.</p>';
    }
    modal.style.display = 'flex';
}
app.closeVoucherModal = function() {
    const modal = document.getElementById('voucher-modal');
    if (modal) modal.style.display = 'none';
}
// Listener para el botón de previsualización
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('open-voucher-modal');
    if (btn) btn.onclick = app.openVoucherModal;
});
app.handleModeloChange = function(formId) {
    console.log('handleModeloChange llamado para formulario:', formId);
    // Mostrar/ocultar campo "Otro modelo"
    const otroContainer = document.getElementById(`modelo-otro-container-${formId}`);
    const modeloSelect = document.getElementById(`reg-modelo-${formId}`);
    if (modeloSelect.value === 'Otro') {
        otroContainer.style.display = 'block';
    } else {
        otroContainer.style.display = 'none';
    }
};

// Manejar la casilla "Sin vehículo": ocultar/limpiar placa y modelo
app.handleSinVehiculoChange = function(formId) {
    const checkbox = document.getElementById(`reg-sin-vehiculo-${formId}`);
    const placaEl = document.getElementById(`reg-placa-${formId}`);
    const modeloSelect = document.getElementById(`reg-modelo-${formId}`);
    const modeloOtroContainer = document.getElementById(`modelo-otro-container-${formId}`);
    if (!checkbox) return;
    const checked = !!checkbox.checked;
    // Ocultar o mostrar placa y modelo contenedores si existen
    if (placaEl && placaEl.parentElement) placaEl.parentElement.style.display = checked ? 'none' : '';
    if (modeloSelect && modeloSelect.parentElement) modeloSelect.parentElement.style.display = checked ? 'none' : '';
    if (modeloOtroContainer) modeloOtroContainer.style.display = checked ? 'none' : modeloOtherDisplayFallback(formId);

    // Si está marcado, limpiar valores relevantes y ocultar mecánicos
    if (checked) {
        if (placaEl) placaEl.value = '';
        if (modeloSelect) modeloSelect.value = '';
        if (modeloOtroContainer) {
            const inp = document.getElementById(`reg-modelo-otro-${formId}`);
            if (inp) inp.value = '';
        }
        // ocultar mecánicos asignados y opciones cuando no hay vehículo
        const rowMecanicos = document.getElementById(`row-mecanicos-${formId}`);
        const rowMecanicosAsignados = document.getElementById(`row-mecanicos-asignados-${formId}`);
        if (rowMecanicos) rowMecanicos.style.display = 'none';
        if (rowMecanicosAsignados) rowMecanicosAsignados.style.display = 'none';
    }
};

function modeloOtherDisplayFallback(formId) {
    try {
        const sel = document.getElementById(`reg-modelo-${formId}`);
        return (sel && sel.value === 'Otro') ? 'block' : 'none';
    } catch (e) {
        return 'none';
    }
}

app.addMecanicoToSelection = function(formId) {
    // Obtener el select y el contenedor de mecánicos seleccionados (multi)
    const select = document.getElementById(`reg-mecanico-${formId}`);
    const container = document.getElementById(`mecanicos-seleccionados-${formId}`);
    if (!select || !container) return;
    const selected = Array.from(select.selectedOptions).map(o => o.value).filter(Boolean);
    if (!selected.length) {
        app.showNotification('Seleccione al menos un mecánico', 'error', `register-notification`);
        return;
    }
    if (container.querySelector('p')) container.innerHTML = '';
    selected.forEach(mecanicoId => {
        // Evitar duplicados
        if (container.querySelector(`[data-mecanico-id="${mecanicoId}"]`)) return;
        const mecanico = app.data.mecanicosData.find(m => m.id === mecanicoId);
        if (!mecanico) return;
        const tag = document.createElement('span');
        tag.className = 'mecanico-tag';
        tag.setAttribute('data-mecanico-id', mecanicoId);
        tag.innerHTML = `${mecanico.nombre} <button onclick="app.removeMecanicoTag(this, ${formId})"><i class='fas fa-times'></i></button>`;
        container.appendChild(tag);
    });
}

// Añadir gasto (como producto) desde campos de gasto
app.addGastoToSelection = function(formId) {
    const nombre = document.getElementById(`reg-gasto-nombre-${formId}`);
    const unidades = document.getElementById(`reg-gasto-unidades-${formId}`);
    const precio = document.getElementById(`reg-gasto-precio-${formId}`);
    const productosList = document.getElementById(`productos-seleccionados-list-${formId}`);
    if (!nombre || !unidades || !precio || !productosList) return;
    const name = nombre.value.trim();
    const qty = parseInt(unidades.value) || 1;
    const pr = parseFloat(precio.value) || 0;
    if (!name) { app.showNotification('Ingrese nombre del gasto', 'error', 'register-notification'); return; }
    if (qty <= 0) { app.showNotification('Unidades debe ser >= 1', 'error', 'register-notification'); return; }
    if (pr < 0) { app.showNotification('Precio no puede ser negativo', 'error', 'register-notification'); return; }
    const id = `GASTO-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
    const item = document.createElement('div');
    item.className = 'producto-item';
    item.setAttribute('data-producto-id', id);
    item.setAttribute('data-name', name);
    item.setAttribute('data-quantity', qty);
    item.setAttribute('data-price', pr);
    item.innerHTML = `
        <div class="producto-display">${name} x${qty} S/ ${(pr * qty).toFixed(2)}</div>
        <div style="margin-top:6px;">
            Cant: <input type="number" class="producto-qty" value="${qty}" min="1" style="width:70px;margin-right:8px;"> 
            Precio: S/ <input type="number" class="producto-price" value="${pr.toFixed(2)}" min="0" step="0.01" style="width:100px;margin-right:8px;"> 
            <button class="btn btn-danger btn-icon" onclick="app.removeProductoItem(this, ${formId})"><i class='fas fa-times'></i></button>
        </div>
    `;
    productosList.appendChild(item);
    const qtyInput = item.querySelector('.producto-qty');
    const priceInput = item.querySelector('.producto-price');
    if (qtyInput) qtyInput.addEventListener('input', () => app.updateProductosTotal(formId));
    if (priceInput) priceInput.addEventListener('input', () => app.updateProductosTotal(formId));
    document.getElementById(`productos-seleccionados-container-${formId}`).classList.remove('hidden');
    app.updateProductosTotal(formId);
    // limpiar campos
    nombre.value = '';
    unidades.value = '1';
    precio.value = '0.00';
}

app.addProductToSelection = function(formId) {
    console.debug('addProductToSelection called for formId=', formId);
    // Obtener producto y cantidad
    const searchInput = document.getElementById(`reg-producto-search-${formId}`);
    const cantidadInput = document.getElementById(`reg-cantidad-${formId}`);
    const productosList = document.getElementById(`productos-seleccionados-list-${formId}`);
    if (!searchInput || !cantidadInput || !productosList) return;
    const nombre = searchInput.value.trim();
    const cantidad = parseInt(cantidadInput.value);
    if (!nombre || isNaN(cantidad) || cantidad < 1) {
        app.showNotification('Ingrese nombre y cantidad válida', 'error', 'register-notification');
        return;
    }
    // Buscar producto en catálogo
    const producto = app.data.catalogData.find(p => p.name.toLowerCase() === nombre.toLowerCase());
    if (!producto) {
        app.showNotification('Producto no encontrado en catálogo', 'error', 'register-notification');
        return;
    }
    // Evitar duplicados
    if (productosList.querySelector(`[data-producto-id="${producto.id}"]`)) {
        app.showNotification('El producto ya está seleccionado', 'warning', 'register-notification');
        return;
    }
    // Crear item visual con inputs editables
    const item = document.createElement('div');
    item.className = 'producto-item';
    item.setAttribute('data-producto-id', producto.id);
    item.setAttribute('data-name', producto.name);
    item.setAttribute('data-quantity', cantidad);
    item.setAttribute('data-price', producto.price);
    item.innerHTML = `
        <div class="producto-display">${producto.name} x${cantidad} S/ ${(producto.price * cantidad).toFixed(2)}</div>
        <div style="margin-top:6px;">
            Cant: <input type="number" class="producto-qty" value="${cantidad}" min="1" style="width:70px;margin-right:8px;"> 
            Precio: S/ <input type="number" class="producto-price" value="${producto.price.toFixed(2)}" min="0" step="0.01" style="width:100px;margin-right:8px;"> 
            <button class="btn btn-danger btn-icon" onclick="app.removeProductoItem(this, ${formId})"><i class='fas fa-times'></i></button>
        </div>
    `;
    productosList.appendChild(item);
    // Escuchar cambios en qty/price para recalcular
    const qtyInput = item.querySelector('.producto-qty');
    const priceInput = item.querySelector('.producto-price');
    if (qtyInput) qtyInput.addEventListener('input', () => app.updateProductosTotal(formId));
    if (priceInput) priceInput.addEventListener('input', () => app.updateProductosTotal(formId));
    document.getElementById(`productos-seleccionados-container-${formId}`).classList.remove('hidden');
    app.updateProductosTotal(formId);
}

app.filterProductOptions = function(formId) {
    // Filtrar productos por texto
    const searchInput = document.getElementById(`reg-producto-search-${formId}`);
    const optionsDiv = document.getElementById(`reg-producto-options-${formId}`);
    if (!searchInput || !optionsDiv) return;
    const term = searchInput.value.trim().toLowerCase();
    let productos = app.data.catalogData;
    if (term) {
        productos = productos.filter(p => p.name.toLowerCase().includes(term));
    }
    optionsDiv.innerHTML = '';
    // Mejor fuzzy: usar distancia de Levenshtein (menor = mejor)
    function levenshtein(a,b) {
        a = a.toLowerCase(); b = b.toLowerCase();
        const al = a.length, bl = b.length;
        if (!al) return bl; if (!bl) return al;
        const dp = Array(al+1).fill(null).map(()=>Array(bl+1).fill(0));
        for (let i=0;i<=al;i++) dp[i][0]=i;
        for (let j=0;j<=bl;j++) dp[0][j]=j;
        for (let i=1;i<=al;i++) for (let j=1;j<=bl;j++) {
            const cost = a[i-1]===b[j-1]?0:1;
            dp[i][j]=Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost);
        }
        return dp[al][bl];
    }

    const scored = productos.map(p => ({ p, score: levenshtein(p.name, term || '') })).sort((a,b) => a.score - b.score).slice(0, 50);

    // Control de índice activo para navegación
    let activeIndex = -1;
    scored.forEach((s, idx) => {
        const p = s.p;
        const opt = document.createElement('div');
        opt.className = 'searchable-option';
        opt.tabIndex = 0;
        // Resaltar coincidencia
        let displayName = p.name;
        if (term) {
            const idx = p.name.toLowerCase().indexOf(term);
            if (idx !== -1) {
                displayName = `${p.name.slice(0, idx)}<mark>${p.name.slice(idx, idx + term.length)}</mark>${p.name.slice(idx + term.length)}`;
            }
        }
        opt.innerHTML = `${displayName} <span style="float:right;opacity:0.7;">S/ ${p.price.toFixed(2)}</span>`;
        // usar closure para enlazar correctamente al formId y producto
        opt.addEventListener('click', () => {
            searchInput.value = p.name;
            // rellenar precio si existe campo
            const precioInput = document.getElementById(`reg-precio-${formId}`);
            if (precioInput) precioInput.value = p.price.toFixed(2);
            optionsDiv.style.display = 'none';
        });
        opt.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') opt.click(); });
        opt.addEventListener('focus', () => {
            activeIndex = idx;
            optionsDiv.querySelectorAll('.searchable-option').forEach((o,i)=> o.classList.toggle('active-option', i===idx));
        });
        optionsDiv.appendChild(opt);
    });
    optionsDiv.style.display = scored.length ? 'block' : 'none';

    // Manejo de teclado específico para este optionsDiv
    const inputEl = document.getElementById(`reg-producto-search-${formId}`);
    const onKey = (e) => {
        const items = Array.from(optionsDiv.querySelectorAll('.searchable-option'));
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault(); activeIndex = Math.min(items.length-1, activeIndex+1); items[activeIndex].focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault(); activeIndex = Math.max(0, activeIndex-1); items[activeIndex].focus();
        } else if (e.key === 'Escape') {
            optionsDiv.style.display = 'none';
            inputEl.blur();
        }
    };
    // Asignar handler de teclado (no acumular listeners repetidos)
    inputEl.onkeydown = onKey;
}

app.calcularTotalPagos = function(formId) {
    // Calcular el total de los métodos de pago
    const metodosPago = app.obtenerMetodosPago(formId);
    const total = metodosPago.reduce((sum, m) => sum + m.monto, 0);
    document.getElementById(`pago-total-${formId}`).textContent = `Total: S/ ${total.toFixed(2)}`;
};

app.removePaymentMethod = function(button, formId) {
    // Eliminar método de pago visualmente
    const methodDiv = button.closest('.payment-method');
    if (methodDiv) methodDiv.remove();
    app.calcularTotalPagos(formId);
};

app.addPaymentMethod = function(formId) {
    // Agregar nuevo método de pago visual
    const container = document.getElementById(`metodos-pago-${formId}`);
    if (!container) return;
    const div = document.createElement('div');
    div.className = 'payment-method';
    div.innerHTML = `<select class="pago-metodo">
        <option value="Efectivo">Efectivo</option>
        <option value="Tarjeta">Tarjeta</option>
        <option value="Yape">Yape</option>
        <option value="Otros">Otros</option>
    </select>
    <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" oninput="app.calcularTotalPagos(${formId})">
    <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, ${formId})"><i class="fas fa-times"></i></button>`;
    container.appendChild(div);
};

app.generateReceiptPreview = function(formId) {
    // Generar vista previa de recibo
    const registroData = app.obtenerDatosFormulario(formId);
    const container = document.getElementById('receipt-preview');
    const previewCard = document.getElementById('receipt-preview-container');
    if (!container || !previewCard) return;
    const fechaDisplay = (app.registroUtils && typeof app.registroUtils.toDisplayDate === 'function') ? app.registroUtils.toDisplayDate(registroData.fecha) : registroData.fecha;
    let html = `<div class='receipt-header'><strong>Recibo de Servicio</strong><br>${fechaDisplay}</div>`;
    html += `<div><strong>Cliente:</strong> ${registroData.cliente || '-'}<br><strong>Placa:</strong> ${registroData.placa || '-'}<br><strong>Modelo:</strong> ${registroData.modelo || '-'}</div>`;
    html += `<hr><div><strong>Productos/Servicios:</strong><br>`;
    registroData.productos.forEach(p => {
        html += `<div class='receipt-item'>${p.name} x${p.quantity} <span>S/ ${(p.price * p.quantity).toFixed(2)}</span></div>`;
    });
    html += `</div><div class='receipt-total'>Total: S/ ${registroData.total.toFixed(2)}</div>`;
    if (registroData.descripcion) {
        html += `<div style="margin-top:8px;"><strong>Descripción:</strong><br>${registroData.descripcion}</div>`;
    }
    html += `<div><strong>Métodos de Pago:</strong><br>`;
    registroData.metodosPago.forEach(m => {
        html += `${m.metodo}: S/ ${m.monto.toFixed(2)}<br>`;
    });
    html += `</div>`;
    container.innerHTML = html;
    previewCard.style.display = 'block';
}

app.applyCustomDateFilter = function() {
    // Filtrar por rango de fechas personalizado
    const desdeInput = document.getElementById('filter-fecha-desde');
    const hastaInput = document.getElementById('filter-fecha-hasta');
    if (!desdeInput || !hastaInput) return;
    const desde = new Date(desdeInput.value);
    const hasta = new Date(hastaInput.value);
    let registros = app.data.registerData.filter(r => {
        const iso = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(r.fecha) : r.fecha;
        const fecha = new Date(iso);
        return fecha >= desde && fecha <= hasta;
    });
    app.updateRegisterTableFiltered(registros);
};

// Vista previa del recibo a partir de un registro existente
app.previewReceiptFromRegistro = function(registroId) {
    const registro = this.data.registerData.find(r => r.id === registroId);
    if (!registro) {
        this.showNotification('Registro no encontrado', 'error', 'register-notification');
        return;
    }

    const container = document.getElementById('receipt-preview');
    const previewCard = document.getElementById('receipt-preview-container');
    if (!container || !previewCard) return;

    let html = `<div class='receipt-header'><strong>Recibo de Servicio</strong><br>${(app.registroUtils && typeof app.registroUtils.toDisplayDate === 'function') ? app.registroUtils.toDisplayDate(registro.fecha) : registro.fecha}</div>`;
    html += `<div><strong>Cliente:</strong> ${registro.cliente || '-'}<br><strong>Placa:</strong> ${registro.placa || '-'}<br><strong>Modelo:</strong> ${registro.modelo || '-'}</div>`;
    html += `<hr><div><strong>Productos/Servicios:</strong><br>`;
    registro.productos.forEach(p => {
        html += `<div class='receipt-item'>${p.name} x${p.quantity} <span>S/ ${(p.price * p.quantity).toFixed(2)}</span></div>`;
    });
    html += `</div><div class='receipt-total'>Total: S/ ${registro.total.toFixed(2)}</div>`;
    html += `<div><strong>Métodos de Pago:</strong><br>`;
    registro.metodosPago.forEach(m => {
        html += `${m.metodo}: S/ ${m.monto.toFixed(2)}<br>`;
    });
    html += `</div>`;
    container.innerHTML = html;
    previewCard.style.display = 'block';
};

app.filterRegisterTable = function() {
    // Filtrar registros por texto
    const searchInput = document.getElementById('search-register');
    let registros = app.data.registerData;
    if (searchInput && searchInput.value.trim()) {
        const term = searchInput.value.trim().toLowerCase();
        registros = registros.filter(r =>
            r.id.toLowerCase().includes(term) ||
            r.placa.toLowerCase().includes(term) ||
            r.cliente.toLowerCase().includes(term) ||
            r.productos.some(p => p.name.toLowerCase().includes(term))
        );
    }
    app.updateRegisterTableFiltered(registros);
};

app.clearSearch = function() {
    // Limpiar búsqueda y mostrar todos los registros
    const searchInput = document.getElementById('search-register');
    if (searchInput) searchInput.value = '';
    app.updateRegisterTable();
}
 // Actualizar tabla de registros con lista filtrada
app.updateRegisterTableFiltered = function(registros) {
    const tbody = document.querySelector('#register-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    registros.forEach(registro => {
        const row = document.createElement('tr');
        const nombresMecanicos = app.obtenerNombresMecanicos(registro.mecanicos);
        const productosTexto = registro.productos.map(p => `${p.name} x${p.quantity}`).join(', ');
        row.innerHTML = `
            <td>${(app.registroUtils && typeof app.registroUtils.toDisplayDate === 'function') ? app.registroUtils.toDisplayDate(registro.fecha) : registro.fecha}</td>
            <td>${registro.tipo}</td>
            <td>${registro.id}</td>
            <td>${registro.placa}</td>
            <td>${registro.modelo}</td>
            <td>${registro.cliente}</td>
            <td>${productosTexto}</td>
            <td>${nombresMecanicos.join(', ')}</td>
            <td>${registro.productos.reduce((sum, p) => sum + p.quantity, 0)}</td>
            <td>S/ ${registro.total.toFixed(2)}</td>
            <td>${registro.metodosPago.map(m => `${m.metodo}: S/ ${m.monto.toFixed(2)}`).join(', ')}</td>
            <td>
                <button class="btn btn-icon" onclick="app.editarRegistro('${registro.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-icon" onclick="app.previewReceiptFromRegistro('${registro.id}')">
                    <i class="fas fa-receipt"></i>
                </button>
                <button class="btn btn-danger btn-icon" onclick="app.eliminarRegistro('${registro.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}
app.printReceipt = function() {
    // Imprimir recibo
    const container = document.getElementById('receipt-preview');
    if (!container) return;
    const win = window.open('', 'Recibo', 'width=400,height=600');
    win.document.write(`<html><head><title>Recibo</title><link rel='stylesheet' href='css/styles.css'></head><body>${container.innerHTML}</body></html>`);
    win.document.close();
    win.print();
};

app.clearReceiptPreview = function() {
    // Limpiar vista previa de recibo
    const container = document.getElementById('receipt-preview');
    const previewCard = document.getElementById('receipt-preview-container');
    if (container) container.innerHTML = '';
    if (previewCard) previewCard.style.display = 'none';
};

// Funciones internas que faltan
app.obtenerMetodosPago = function(formId) {
    const metodosPago = [];
    const container = document.getElementById(`metodos-pago-${formId}`);
    if (!container) return metodosPago;

    container.querySelectorAll('.payment-method').forEach(methodElem => {
        try {
            const metodoSelect = methodElem.querySelector('.pago-metodo');
            const montoInput = methodElem.querySelector('.pago-monto');
            const metodo = (metodoSelect && metodoSelect.value) ? metodoSelect.value : 'Efectivo';
            const montoVal = montoInput ? (montoInput.value || montoInput.getAttribute('value') || '0') : '0';
            const monto = parseFloat(montoVal) || 0;
            metodosPago.push({ metodo, monto });
        } catch (e) {
            console.warn('Error reading payment method element', e);
        }
    });

    return metodosPago;
};

// Obtener IDs de mecánicos seleccionados
app.obtenerMecanicosSeleccionados = function(formId) {
    const container = document.getElementById(`mecanicos-seleccionados-${formId}`);
    const mecanicosIds = [];
    
    if (container) {
        container.querySelectorAll('.mecanico-tag').forEach(tag => {
            const mecanicoId = tag.getAttribute('data-mecanico-id');
            if (mecanicoId) {
                mecanicosIds.push(mecanicoId);
            }
        });
    }
    
    return mecanicosIds;
};

// Placeholder para utils hasta que cargues el módulo
if (!app.registroUtils) {
    app.registroUtils = {
        calcularTotalProductos: function(productos) {
            console.log('calculando total productos...');
            return productos.reduce((total, producto) => total + (producto.price * producto.quantity), 0);
        },
        generarIdUnico: function(fecha, placa, registros) {
            return 'TEMP_ID_' + Date.now();
        },
        formatearFechaDisplay: function(fecha) {
            return fecha;
        },
        limpiarFormulario: function(formId) {
            // Limpiar todos los campos del formulario de registro
            const form = document.getElementById(`register-form-${formId}`);
            if (!form) return;
            // Limpiar inputs de texto, número y fecha
            form.querySelectorAll('input[type="text"], input[type="number"], input[type="date"], textarea').forEach(input => {
                if (input.type === 'checkbox' || input.type === 'radio') {
                    input.checked = false;
                } else {
                    input.value = '';
                }
            });
            // Restaurar selects a su valor por defecto
            form.querySelectorAll('select').forEach(select => {
                select.selectedIndex = 0;
                select.dispatchEvent(new Event('change'));
            });
            // Limpiar productos seleccionados
            const prodList = document.getElementById(`productos-seleccionados-list-${formId}`);
            if (prodList) prodList.innerHTML = '';
            const prodTotal = document.getElementById(`productos-total-${formId}`);
            if (prodTotal) prodTotal.textContent = 'Total: S/ 0.00';
            // Limpiar mecánicos seleccionados
            const mecSel = document.getElementById(`mecanicos-seleccionados-${formId}`);
            if (mecSel) mecSel.innerHTML = '<p>No hay mecánicos asignados</p>';
            // Limpiar métodos de pago
            const pagoContainer = document.getElementById(`metodos-pago-${formId}`);
            if (pagoContainer) {
                pagoContainer.innerHTML = `<div class="payment-method">
                    <select class="pago-metodo">
                        <option value="Efectivo">Efectivo</option>
                        <option value="Tarjeta">Tarjeta</option>
                        <option value="Yape">Yape</option>
                        <option value="Otros">Otros</option>
                    </select>
                    <input type="number" class="pago-monto" min="0" step="0.01" placeholder="Monto" oninput="app.calcularTotalPagos(${formId})">
                    <button class="btn btn-danger btn-icon" onclick="app.removePaymentMethod(this, ${formId})"><i class='fas fa-times'></i></button>
                </div>`;
                const pagoTotal = document.getElementById(`pago-total-${formId}`);
                if (pagoTotal) pagoTotal.textContent = 'Total: S/ 0.00';
            }
            // Ocultar campos de modelo otro y gasto
            const modeloOtro = document.getElementById(`modelo-otro-container-${formId}`);
            if (modeloOtro) modeloOtro.style.display = 'none';
            const gastoRow = document.getElementById(`gasto-row-${formId}`);
            if (gastoRow) gastoRow.style.display = 'none';
            // Quitar modo edición si está activo
            form.classList.remove('editing');
            const banner = form.querySelector('.edit-banner'); if (banner) banner.remove();
            const cancel = form.querySelector('.btn-cancel-edit'); if (cancel) cancel.remove();
            // Restaurar botón guardar
            const saveBtn = form.querySelector('.btn-success');
            if (saveBtn) {
                saveBtn.textContent = 'Guardar Registro';
                saveBtn.onclick = () => app.addRegister(formId);
            }
        }
    };
}

// Placeholder para validations hasta que cargues el módulo
if (!app.registroValidations) {
    app.registroValidations = {
        validarRegistroCompleto: function(registroData) {
            // Validación flexible
            if (!registroData.tipo) return { valido: false, mensaje: 'Seleccione tipo de registro' };
            if (registroData.tipo === 'VENTA') {
                // Cliente NO obligatorio
                // Placa opcional
                if (!registroData.productos || registroData.productos.length === 0) return { valido: false, mensaje: 'Agregue al menos un producto/servicio' };
                if (!registroData.metodosPago || registroData.metodosPago.length === 0) return { valido: false, mensaje: 'Agregue al menos un método de pago' };
            } else if (registroData.tipo === 'GASTO') {
                if (!registroData.descripcion) return { valido: false, mensaje: 'Ingrese la descripción del gasto' };
                if (!registroData.productos || registroData.productos.length === 0) return { valido: false, mensaje: 'Agregue al menos un producto/servicio relacionado al gasto' };
                if (!registroData.metodosPago || registroData.metodosPago.length === 0) return { valido: false, mensaje: 'Agregue al menos un método de pago' };
            }
            return { valido: true, mensaje: 'Validación exitosa' };
        }
    };
}

// Configurar event listeners específicos de registro
app.setupRegistroEventListeners = function() {
    // Botón para agregar otro registro
    const addRegisterBtn = document.getElementById('add-register-btn');
    if (addRegisterBtn) {
        addRegisterBtn.addEventListener('click', () => {
            this.addRegisterForm();
        });
    }
    
    // Configurar filtros de fecha
    document.querySelectorAll('.date-filter').forEach(filter => {
        filter.addEventListener('click', (e) => {
            document.querySelectorAll('.date-filter').forEach(f => f.classList.remove('active'));
            e.target.classList.add('active');
            this.data.currentDateFilter = e.target.getAttribute('data-filter');
            
            if (this.data.currentDateFilter === 'custom') {
                document.getElementById('custom-date-filter').style.display = 'block';
            } else {
                document.getElementById('custom-date-filter').style.display = 'none';
                this.updateRegisterTable();
            }
        });
    });

    // Manejo teclado para selectores de producto (delegado)
    document.addEventListener('keydown', (e) => {
        // Encontrar cualquier opciones visibles
        const visibleOptions = document.querySelectorAll('.searchable-options');
        visibleOptions.forEach(optionsDiv => {
            if (optionsDiv.style.display === 'block') {
                const items = Array.from(optionsDiv.querySelectorAll('.searchable-option'));
                if (!items.length) return;
                const focused = document.activeElement;
                let idx = items.indexOf(focused);
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    idx = Math.min(items.length - 1, idx + 1);
                    items[idx].focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    idx = Math.max(0, idx - 1);
                    items[idx].focus();
                }
            }
        });
    });

    // Delegación: manejar cambios de tipo para cualquier formulario dinámico
    document.addEventListener('change', (e) => {
        const el = e.target;
        if (!el) return;
        if (el.classList && el.classList.contains('reg-tipo')) {
            // extraer formId desde el id, que es reg-tipo-<id>
            const parts = el.id.split('-');
            const fid = parts[parts.length - 1];
            if (fid) app.handleTipoChange(fid);
        }
        if (el.classList && el.classList.contains('reg-modelo')) {
            const parts = el.id.split('-');
            const fid = parts[parts.length - 1];
            if (fid) app.handleModeloChange(fid);
        }
        if (el.classList && el.classList.contains('reg-sin-vehiculo')) {
            const parts = el.id.split('-');
            const fid = parts[parts.length - 1];
            if (fid) app.handleSinVehiculoChange(fid);
        }
    });
};

// Función optimizada y pulida para agregar registro (VENTA/GASTO)
app.addRegister = function(formId) {
    try {
        // Obtener datos del formulario
        const registroData = this.obtenerDatosFormulario(formId);
        // Validar registro
        const validacion = app.registroValidations.validarRegistroCompleto(registroData);
        if (!validacion.valido) {
            this.showNotification(validacion.mensaje, 'error', 'register-notification');
            return;
        }
        // Validaciones estrictas: precios no negativos
        for (const p of registroData.productos) {
            if (p.price < 0) { this.showNotification('Precio no puede ser negativo', 'error', 'register-notification'); return; }
            if (p.quantity <= 0) { this.showNotification('Cantidad debe ser mayor que 0', 'error', 'register-notification'); return; }
        }
        // Validación de métodos de pago: la suma debe cubrir el total o confirmar abono parcial
        const pagosSuma = (registroData.metodosPago || []).reduce((s,m)=>s + (m.monto||0), 0);
        if (pagosSuma < registroData.total) {
            const ok = confirm(`La suma de pagos (S/ ${pagosSuma.toFixed(2)}) es menor que el total (S/ ${registroData.total.toFixed(2)}). ¿Desea registrar un abono/pendiente?`);
            if (!ok) return;
        }
        // Procesar el registro según el tipo
        if (registroData.tipo === "VENTA") {
            this.procesarRegistroVenta(registroData, formId);
        } else {
            this.procesarRegistroGasto(registroData, formId);
        }
        // Sincronizar arqueo de caja tras cada registro
        if (typeof app.calcularArqueoCaja === 'function') {
            setTimeout(() => app.calcularArqueoCaja(), 100);
        }
        // Actualizar historial de registros
        if (typeof app.updateRegisterTable === 'function') {
            setTimeout(() => app.updateRegisterTable(), 100);
        }
        // Limpiar formulario y mantener siempre un formulario guía visible
        if (typeof app.registroUtils.limpiarFormulario === 'function') {
            setTimeout(() => app.registroUtils.limpiarFormulario(formId), 100);
        }
        // UX: notificación de éxito
        this.showNotification('Registro agregado correctamente', 'success', 'register-notification');
        this.forceSave();
    } catch (error) {
        console.error('Error al agregar registro:', error);
        this.showNotification('Error inesperado al procesar el registro', 'error', 'register-notification');
    }
};

// Obtener datos del formulario
app.obtenerDatosFormulario = function(formId) {
    const fechaInput = document.getElementById(`reg-fecha-${formId}`);
    const tipoInput = document.getElementById(`reg-tipo-${formId}`);
    const placaInput = document.getElementById(`reg-placa-${formId}`);
    const clienteInput = document.getElementById(`reg-cliente-${formId}`);
    const modeloSelect = document.getElementById(`reg-modelo-${formId}`);
    const modeloOtroInput = document.getElementById(`reg-modelo-otro-${formId}`);
    const descInput = document.getElementById(`reg-descripcion-${formId}`);
    
    const rawFecha = fechaInput ? fechaInput.value : '';
    const fecha = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(rawFecha) : rawFecha;
    const tipo = tipoInput.value;
    const placa = placaInput.value.trim();
    const cliente = clienteInput.value.trim();
    const modelo = modeloSelect ? (modeloSelect.value === 'Otro' ? (modeloOtroInput ? modeloOtroInput.value.trim() : '') : modeloSelect.value) : '';
    const descripcion = descInput.value.trim();
    const sinVehiculoEl = document.getElementById(`reg-sin-vehiculo-${formId}`);
    const sinVehiculo = !!(sinVehiculoEl && sinVehiculoEl.checked);
    
    // Obtener productos seleccionados
    const productos = this.obtenerProductosSeleccionados(formId);
    const total = app.registroUtils.calcularTotalProductos(productos);
    
    // Obtener métodos de pago
    const metodosPago = this.obtenerMetodosPago(formId);
    
    // Obtener mecánicos seleccionados
    const mecanicosIds = this.obtenerMecanicosSeleccionados(formId);
    
    return {
        fecha,
        tipo,
        placa,
        cliente,
        modelo,
    descripcion,
    sinVehiculo,
        productos,
        total,
        metodosPago,
        mecanicosIds,
        formId
    };
};

// Obtener productos seleccionados del formulario
app.obtenerProductosSeleccionados = function(formId) {
    const productosList = document.getElementById(`productos-seleccionados-list-${formId}`);
    const productos = [];
    if (!productosList) return productos;

    productosList.querySelectorAll('.producto-item').forEach(item => {
        try {
            const name = item.getAttribute('data-name') || (item.querySelector('.producto-display') && item.querySelector('.producto-display').textContent) || 'Desconocido';
            const qtyInput = item.querySelector('.producto-qty');
            const priceInput = item.querySelector('.producto-price');
            const quantity = qtyInput ? parseInt(qtyInput.value) || 0 : parseInt(item.getAttribute('data-quantity')) || 0;
            const price = priceInput ? parseFloat(priceInput.value) || 0 : parseFloat(item.getAttribute('data-price')) || 0;
            const catalogProduct = (this.data && this.data.catalogData) ? this.data.catalogData.find(p => p.name === name || p.id === item.getAttribute('data-producto-id')) : null;
            const id = catalogProduct ? catalogProduct.id : (item.getAttribute('data-producto-id') || `OTRO-${Date.now()}`);
            const originalPrice = catalogProduct ? catalogProduct.price : price;
            productos.push({ id, name, quantity, price, originalPrice });
        } catch (e) {
            console.warn('Error reading producto item', e);
        }
    });

    return productos;
};

// Procesar registro de venta
app.procesarRegistroVenta = function(registroData, formId) {
    // Generar ID único
    const uniqueId = app.registroUtils.generarIdUnico(
        registroData.fecha, 
        registroData.placa, 
        this.data.registerData
    );
    
    // Normalizar fecha a ISO para almacenamiento
    const fechaFormateada = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registroData.fecha) : registroData.fecha;
    
    // Crear nuevo registro
    const nuevoRegistro = {
        id: uniqueId,
    fecha: fechaFormateada,
        tipo: registroData.tipo,
        placa: registroData.placa,
        modelo: registroData.modelo,
        cliente: registroData.cliente,
        productos: registroData.productos,
        mecanicos: registroData.mecanicosIds,
        total: registroData.total,
        metodosPago: registroData.metodosPago,
        descripcion: registroData.descripcion
        ,
        sinVehiculo: !!registroData.sinVehiculo
    };
    
    // Agregar a los datos
    this.data.registerData.push(nuevoRegistro);
    
    // Actualizar contador de servicios para mecánicos
    registroData.mecanicosIds.forEach(mecanicoId => {
        const mecanico = this.data.mecanicosData.find(m => m.id === mecanicoId);
        if (mecanico) {
            mecanico.servicios = (mecanico.servicios || 0) + 1;
        }
    });
    
    // Actualizar interfaz y limpiar formulario
    this.finalizarRegistroExitoso(formId);
};

// Procesar registro tipo GASTO (similar a venta pero clasificado como gasto)
app.procesarRegistroGasto = function(registroData, formId) {
    const uniqueId = app.registroUtils.generarIdUnico(registroData.fecha, registroData.placa, this.data.registerData);
    const fechaFormateada = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(registroData.fecha) : registroData.fecha;
    const nuevoRegistro = {
        id: uniqueId,
        fecha: fechaFormateada,
        tipo: registroData.tipo || 'GASTO',
        placa: registroData.placa || '',
        modelo: registroData.modelo || '',
        cliente: registroData.cliente || '',
        productos: registroData.productos || [],
        mecanicos: registroData.mecanicosIds || [],
        total: registroData.total || 0,
        metodosPago: registroData.metodosPago || [],
        descripcion: registroData.descripcion || '',
        sinVehiculo: !!registroData.sinVehiculo
    };
    this.data.registerData.push(nuevoRegistro);
    this.finalizarRegistroExitoso(formId);
};

// Finalizar registro exitoso
app.finalizarRegistroExitoso = function(formId) {
    this.updateRegisterTable();
    this.updateResumenTable();
    this.updateMecanicosTable();
    
    // Limpiar formulario
    app.registroUtils.limpiarFormulario(formId);
    
    this.showNotification('Registro agregado correctamente', 'success', 'register-notification');
    this.forceSave();
}

// Agregar producto personalizado (no está en catálogo) con precio manual
app.addProductoPersonalizado = function(formId) {
    // Abrir modal para agregar producto personalizado
    app.openProductModal(formId);
};

// Mostrar/ocultar campos específicos según tipo (VENTA / GASTO)
// Mostrar/ocultar campos específicos según tipo (VENTA / GASTO)
app.handleTipoChange = function(formId) {
    const tipo = document.getElementById(`reg-tipo-${formId}`);
    const gastoRow = document.getElementById(`gasto-row-${formId}`);
    // Nuevos: filas a ocultar en GASTO
    const rowCliente = document.getElementById(`row-cliente-${formId}`);
    const rowModelo = document.getElementById(`row-modelo-${formId}`);
    const rowMecanicos = document.getElementById(`row-mecanicos-${formId}`);
    const rowMecanicosAsignados = document.getElementById(`row-mecanicos-asignados-${formId}`);
    if (!tipo) return;
    if (tipo.value === 'GASTO') {
        if (gastoRow) gastoRow.style.display = 'flex';
        if (rowCliente) rowCliente.style.display = 'none';
        if (rowModelo) rowModelo.style.display = 'none';
        if (rowMecanicos) rowMecanicos.style.display = 'none';
        if (rowMecanicosAsignados) rowMecanicosAsignados.style.display = 'none';
    } else {
        if (gastoRow) gastoRow.style.display = 'none';
        if (rowCliente) rowCliente.style.display = '';
        if (rowModelo) rowModelo.style.display = '';
        if (rowMecanicos) rowMecanicos.style.display = '';
        // Si el checkbox 'sin vehículo' está activo, mantener mecánicos ocultos
        const sinVeh = document.getElementById(`reg-sin-vehiculo-${formId}`);
        if (sinVeh && sinVeh.checked) {
            if (rowMecanicos) rowMecanicos.style.display = 'none';
            if (rowMecanicosAsignados) rowMecanicosAsignados.style.display = 'none';
        } else {
            if (rowMecanicosAsignados) rowMecanicosAsignados.style.display = '';
        }
    }
};