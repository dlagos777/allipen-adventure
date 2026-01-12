/*!
* Allipen Adventure - Scripts Definitivos (2026)
*/

'use strict';

window.addEventListener('DOMContentLoaded', () => {

    // ---------------------------------------------------------
    // 1. FUNCIONES GENERALES (Menú, Scroll, Año)
    // ---------------------------------------------------------

    // Navbar Shrink (Efecto menú)
    const navbarShrink = () => {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) return;
        
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };
    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    // ScrollSpy
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    }

    // Cerrar menú móvil al hacer click
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = document.querySelectorAll('#navbarResponsive .nav-link');
    responsiveNavItems.forEach(responsiveNavItem => {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Año Automático
    const yearElement = document.getElementById('year');
    if (yearElement) yearElement.textContent = new Date().getFullYear();

    // Animación de Texto (Ignora espacios vacíos)
    const animatedTexts = document.querySelectorAll('.anim-text');
    animatedTexts.forEach(text => {
        const rawText = text.textContent.trim(); 
        const words = rawText.split(/\s+/); 
        text.innerHTML = ''; 
        words.forEach(word => {
            const span = document.createElement('span');
            span.textContent = word; 
            text.appendChild(span);
            text.appendChild(document.createTextNode(' ')); 
        });
    });


    // ---------------------------------------------------------
    // 2. LÓGICA DEL COTIZADOR INTELIGENTE
    // ---------------------------------------------------------
    
    // Solo ejecutamos esto si existe el cotizador en la página (para evitar errores en otras páginas)
    const cotizadorSection = document.getElementById('cotizador');
    
    if (cotizadorSection) {
        
        // Función interna para calcular
        const calcularTotal = () => {
            // A. Obtener valor Días
            const diasEl = document.getElementById('dias');
            let precioBase = diasEl ? parseInt(diasEl.value) : 0;

            // B. Obtener valor Personas
            const personasEl = document.getElementById('personas');
            let multiplicadorPersonas = personasEl ? parseFloat(personasEl.value) : 1;
            
            // C. Calcular subtotal
            let total = precioBase * multiplicadorPersonas;

            // D. Sumar extras (Verificamos que existan antes de leer su valor)
            const extraAsado = document.getElementById('extraAsado');
            if(extraAsado && extraAsado.checked) total += parseInt(extraAsado.value);
            
            const extraClase = document.getElementById('extraClase');
            if(extraClase && extraClase.checked) total += parseInt(extraClase.value);
            
            const extraLodge = document.getElementById('extraLodge');
            if(extraLodge && extraLodge.checked) total += parseInt(extraLodge.value);

            // E. Formatear y Mostrar ($150.000)
            let totalFormateado = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(total);
            
            // Actualizamos el H1 grande
            const precioDisplay = document.getElementById('totalPrecio');
            if (precioDisplay) {
                precioDisplay.innerText = totalFormateado;
            }
        };

        // Función para enviar a WhatsApp
        window.enviarCotizacion = () => {
            // Recalculamos el total para asegurarnos
            const precioDisplay = document.getElementById('totalPrecio');
            let total = precioDisplay ? precioDisplay.innerText : "$0";
            
            // Textos descriptivos
            let diasSelect = document.getElementById('dias');
            let diasTxt = diasSelect.options[diasSelect.selectedIndex].text;
            
            let persSelect = document.getElementById('personas');
            let persTxt = persSelect.options[persSelect.selectedIndex].text;
            
            // Extras
            let extras = [];
            if(document.getElementById('extraAsado').checked) extras.push("Asado al Palo");
            if(document.getElementById('extraClase').checked) extras.push("Clase de Pesca");
            if(document.getElementById('extraLodge').checked) extras.push("Alojamiento");
            
            let extrasTxt = extras.length > 0 ? " incluyendo: " + extras.join(", ") : "";

            // URL WhatsApp
            let mensaje = `Hola Allipen Adventure! Me interesa reservar: ${diasTxt}, para ${persTxt}${extrasTxt}. El estimado web es ${total}. ¿Disponibilidad?`;
            let url = `https://api.whatsapp.com/send?phone=56993988559&text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank');
        };

        // Activamos los "escuchadores" para que calculen al cambiar cualquier cosa
        const inputsDelCotizador = document.querySelectorAll('#cotizador select, #cotizador input');
        inputsDelCotizador.forEach(element => {
            element.addEventListener('change', calcularTotal);
        });

        // Calculamos una vez al inicio para que el precio coincida con lo seleccionado por defecto
        calcularTotal();
    }

});