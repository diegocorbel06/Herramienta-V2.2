// =============================================
// ARCHIVO: js/modules/arqueo.js
// Módulo de Arqueo de Caja
// =============================================

/**
 * Módulo de Arqueo de Caja
 * Permite visualizar y controlar ingresos, egresos, saldo inicial/final y cierre de caja.
 * Integra registros de ventas y gastos.
 */

app.arqueoData = {
    saldoInicial: 0,
    saldoFinal: 0,
    ingresos: 0,
    egresos: 0,
    cierreRealizado: false,
    fechaCierre: null,
    registrosArqueo: [] // Historial de arqueos
};

/**
 * Genera el HTML principal del módulo de arqueo
 */
app.getArqueoHTML = function() {
    return `<div class="card">
        <div class="card-header">
            <h3><i class="fas fa-calculator"></i> Arqueo de Caja</h3>
        </div>
        <div id="arqueo-notification" class="notification"></div>
        <div class="form-row">
            <div class="form-group">
                <label for="arqueo-saldo-inicial"><i class="fas fa-money-bill-wave"></i> Saldo Inicial</label>
                <input type="number" id="arqueo-saldo-inicial" min="0" step="0.01" value="${app.arqueoData.saldoInicial}" />
            </div>
            <div class="form-group">
                <label for="arqueo-fecha"><i class="fas fa-calendar"></i> Fecha</label>
                <input type="date" id="arqueo-fecha" value="${app.setCurrentDate()}" />
            </div>
            <div class="form-group">
                <button class="btn btn-primary" onclick="app.calcularArqueoCaja()">
                    <i class="fas fa-search"></i> Calcular Arqueo
                </button>
            </div>
        </div>
        <div class="arqueo-conteo" id="arqueo-conteo" style="margin:1rem 0 1.5rem 0;padding:1rem;background:#f8f9fa;border-radius:8px;box-shadow:0 1px 4px #0001;">
            <h4 style='margin-top:0;'>Conteo de Monedas y Billetes (S/)</h4>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
                <div style="background:#fff;padding:8px;border-radius:6px;">
                    <strong>Billetes</strong>
                    <div class="denominations">
                        <div class="den-row"><label>S/ 200</label><input type="number" min="0" class="den-input" data-den="200" id="billete-200" value="0"></div>
                        <div class="den-row"><label>S/ 100</label><input type="number" min="0" class="den-input" data-den="100" id="billete-100" value="0"></div>
                        <div class="den-row"><label>S/ 50</label><input type="number" min="0" class="den-input" data-den="50" id="billete-50" value="0"></div>
                        <div class="den-row"><label>S/ 20</label><input type="number" min="0" class="den-input" data-den="20" id="billete-20" value="0"></div>
                        <div class="den-row"><label>S/ 10</label><input type="number" min="0" class="den-input" data-den="10" id="billete-10" value="0"></div>
                    </div>
                </div>
                <div style="background:#fff;padding:8px;border-radius:6px;">
                    <strong>Monedas</strong>
                    <div class="denominations">
                        <div class="den-row"><label>S/ 5</label><input type="number" min="0" class="den-input" data-den="5" id="moneda-5" value="0"></div>
                        <div class="den-row"><label>S/ 2</label><input type="number" min="0" class="den-input" data-den="2" id="moneda-2" value="0"></div>
                        <div class="den-row"><label>S/ 1</label><input type="number" min="0" class="den-input" data-den="1" id="moneda-1" value="0"></div>
                        <div class="den-row"><label>S/ 0.50</label><input type="number" min="0" class="den-input" data-den="0.5" id="moneda-050" value="0"></div>
                        <div class="den-row"><label>S/ 0.20</label><input type="number" min="0" class="den-input" data-den="0.2" id="moneda-020" value="0"></div>
                        <div class="den-row"><label>S/ 0.10</label><input type="number" min="0" class="den-input" data-den="0.1" id="moneda-010" value="0"></div>
                    </div>
                </div>
            </div>
            <div style="margin-top:1rem;display:flex;gap:1rem;align-items:center;justify-content:space-between;">
                <div style="font-size:1.1em;color:var(--text-main,#222);"><strong>Total Efectivo Contado: S/ <span id="total-efectivo-contado">0.00</span></strong></div>
                <div style="display:flex;gap:8px;">
                    <button class="btn" id="arqueo-clear-denoms">Limpiar</button>
                    <button class="btn btn-secondary" id="arqueo-fill-from-total">Usar total calculado</button>
                </div>
            </div>
        </div>
        <div class="arqueo-resumen" id="arqueo-resumen"></div>
        <div class="form-row">
            <button class="btn btn-success" onclick="app.realizarCierreCaja()" id="btn-cierre-caja">
                <i class="fas fa-lock"></i> Realizar Cierre de Caja
            </button>
        </div>
        <div class="arqueo-historial" id="arqueo-historial"></div>
    </div>`;
// Calcula el total de efectivo contado en arqueo
app.calcularConteoEfectivo = function() {
    const inputs = Array.from(document.querySelectorAll('.den-input'));
    let total = 0;
    inputs.forEach(i => {
        const den = parseFloat(i.getAttribute('data-den')) || 0;
        const qty = parseInt(i.value) || 0;
        total += den * qty;
    });
    const totalSpan = document.getElementById('total-efectivo-contado');
    if (totalSpan) totalSpan.textContent = total.toFixed(2);
    return total;
};
};

/**
 * Inicializa la pestaña de arqueo y carga datos
 */
app.initArqueoTab = function() {
    console.log('Pestaña de arqueo inicializada');
    app.renderArqueoResumen();
    app.renderArqueoHistorial();
    // enlazar inputs de denominaciones y botones
    setTimeout(() => {
        document.querySelectorAll('.den-input').forEach(inp => inp.addEventListener('input', () => app.calcularConteoEfectivo()));
        const clearBtn = document.getElementById('arqueo-clear-denoms');
        if (clearBtn) clearBtn.addEventListener('click', () => {
            document.querySelectorAll('.den-input').forEach(i => i.value = '0');
            app.calcularConteoEfectivo();
        });
        const fillBtn = document.getElementById('arqueo-fill-from-total');
        if (fillBtn) fillBtn.addEventListener('click', () => {
            // tomar total calculado y llenarlo como billetes de 10 (fallback)
            const total = app.calcularConteoEfectivo();
            // distribuir en billetes de 100, 50, 20, 10 rápidamente
            let remaining = Math.round(total * 100) / 100;
            const denoms = [100,50,20,10,5,2,1,0.5,0.2,0.1];
            denoms.forEach(d => {
                const inp = document.querySelector(`.den-input[data-den='${d}']`);
                if (!inp) return;
                const qty = Math.floor(remaining / d);
                inp.value = qty;
                remaining = +(remaining - qty * d).toFixed(2);
            });
            app.calcularConteoEfectivo();
        });
    }, 0);
};

/**
 * Calcula el arqueo de caja para la fecha seleccionada
 */
app.calcularArqueoCaja = function() {
    const fecha = document.getElementById('arqueo-fecha').value;
    const saldoInicial = parseFloat(document.getElementById('arqueo-saldo-inicial').value) || 0;
    // Filtrar registros de ventas y gastos por fecha (fechas almacenadas en ISO)
    const registros = app.data.registerData.filter(r => {
        const registroFechaIso = r.fecha;
        const selectedIso = (app.registroUtils && typeof app.registroUtils.toInputDate === 'function') ? app.registroUtils.toInputDate(fecha) : fecha;
        return registroFechaIso === selectedIso;
    });
    let ingresos = 0, egresos = 0;
    registros.forEach(r => {
        if (r.tipo === 'VENTA') ingresos += r.total;
        if (r.tipo === 'GASTO') egresos += r.total;
    });
    const saldoFinal = saldoInicial + ingresos - egresos;
    app.arqueoData = {
        ...app.arqueoData,
        saldoInicial,
        ingresos,
        egresos,
        saldoFinal,
        cierreRealizado: false,
        fechaCierre: null
    };
    app.renderArqueoResumen();
};

/**
 * Renderiza el resumen de arqueo en la interfaz
 */
app.renderArqueoResumen = function() {
    const resumenDiv = document.getElementById('arqueo-resumen');
    if (!resumenDiv) return;
    // Mostrar gastos diarios detallados
    let gastosHTML = '';
    const fecha = document.getElementById('arqueo-fecha')?.value;
        let pagosHTML = '';
        if (fecha && typeof app.getGastosPorFecha === 'function') {
            const gastos = app.getGastosPorFecha(fecha);
            if (gastos.length) {
                gastosHTML = `<div class="gastos-diarios"><strong>Gastos del día:</strong><ul style='margin:0 0 8px 0;padding-left:18px;'>`;
                gastos.forEach(g => {
                    const desc = g.descripcion || g.productos?.map(p=>p.name).join(', ') || 'Sin descripción';
                    gastosHTML += `<li>${desc} <span style='color:#b00'>(S/ ${g.total?.toFixed(2) ?? '0.00'})</span></li>`;
                });
                gastosHTML += `</ul></div>`;
            }
        }
        // Desglose de medios de pago
        if (fecha && app.data && Array.isArray(app.data.registerData)) {
            const registros = app.data.registerData.filter(r => r.tipo === 'VENTA' && r.fecha === fecha);
            const totales = { Efectivo: 0, Tarjeta: 0, Yape: 0, Otros: 0 };
            registros.forEach(r => {
                (r.metodosPago||[]).forEach(m => {
                    if (totales.hasOwnProperty(m.metodo)) {
                        totales[m.metodo] += m.monto||0;
                    } else {
                        totales.Otros += m.monto||0;
                    }
                });
            });
            pagosHTML = `<div class="pagos-diarios"><strong>Ingresos por medio de pago:</strong><ul style='margin:0 0 8px 0;padding-left:18px;'>`;
            Object.entries(totales).forEach(([metodo, monto]) => {
                pagosHTML += `<li>${metodo}: <span style='color:#080'>(S/ ${monto.toFixed(2)})</span></li>`;
            });
            pagosHTML += `</ul></div>`;
        }
    resumenDiv.innerHTML = `
        <div class="resumen-box">
            <strong>Ingresos:</strong> S/ ${app.arqueoData.ingresos.toFixed(2)}<br>
            <strong>Egresos:</strong> S/ ${app.arqueoData.egresos.toFixed(2)}<br>
            ${gastosHTML}
            <strong>Saldo Final:</strong> S/ ${app.arqueoData.saldoFinal.toFixed(2)}
        </div>
    `;
        resumenDiv.innerHTML = `
            <div class="resumen-box">
                <strong>Ingresos:</strong> S/ ${app.arqueoData.ingresos.toFixed(2)}<br>
                <strong>Egresos:</strong> S/ ${app.arqueoData.egresos.toFixed(2)}<br>
                ${pagosHTML}
                ${gastosHTML}
                <strong>Saldo Final:</strong> S/ ${app.arqueoData.saldoFinal.toFixed(2)}
            </div>
        `;
};

/**
 * Realiza el cierre de caja y guarda el arqueo
 */
app.realizarCierreCaja = function() {
    if (app.arqueoData.cierreRealizado) {
        app.showNotification('El cierre de caja ya fue realizado para esta fecha.', 'warning', 'arqueo-notification');
        return;
    }
    app.arqueoData.cierreRealizado = true;
    app.arqueoData.fechaCierre = app.setCurrentDate();
    // Guardar en historial
    app.arqueoData.registrosArqueo.push({
        fecha: app.arqueoData.fechaCierre,
        saldoInicial: app.arqueoData.saldoInicial,
        ingresos: app.arqueoData.ingresos,
        egresos: app.arqueoData.egresos,
        saldoFinal: app.arqueoData.saldoFinal
    });
    app.renderArqueoHistorial();
    app.showNotification('Cierre de caja realizado correctamente.', 'success', 'arqueo-notification');
};

/**
 * Renderiza el historial de arqueos
 */
app.renderArqueoHistorial = function() {
    const historialDiv = document.getElementById('arqueo-historial');
    if (!historialDiv) return;
    if (!app.arqueoData.registrosArqueo.length) {
        historialDiv.innerHTML = '<p>No hay cierres de caja registrados.</p>';
        return;
    }
    let html = '<h4>Historial de Cierres de Caja</h4><table class="arqueo-table"><thead><tr><th>Fecha</th><th>Saldo Inicial</th><th>Ingresos</th><th>Egresos</th><th>Saldo Final</th></tr></thead><tbody>';
    app.arqueoData.registrosArqueo.forEach(r => {
        const fechaDisplay = (app.registroUtils && typeof app.registroUtils.toDisplayDate === 'function') ? app.registroUtils.toDisplayDate(r.fecha) : r.fecha;
        html += `<tr><td>${fechaDisplay}</td><td>S/ ${r.saldoInicial.toFixed(2)}</td><td>S/ ${r.ingresos.toFixed(2)}</td><td>S/ ${r.egresos.toFixed(2)}</td><td>S/ ${r.saldoFinal.toFixed(2)}</td></tr>`;
    });
    html += '</tbody></table>';
    historialDiv.innerHTML = html;
};