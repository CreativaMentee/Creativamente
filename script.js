function actualizarOpciones() {
    const tipo = document.getElementById("tipoTrabajo").value;
    const panel = document.getElementById("opciones-dinamicas");
    const materialSelect = document.getElementById("material");
    const estiloSelect = document.getElementById("estilo");
    const labelMaterial = document.getElementById("label-material");

    if (tipo === "") {
        panel.classList.add("hidden");
        return;
    }

    panel.classList.remove("hidden");
    materialSelect.innerHTML = "";
    estiloSelect.innerHTML = "";

    // Lógica para Tipo de Trabajo / Material
    let opcionesMaterial = [];
    if (tipo === "Canva") {
        labelMaterial.innerText = "Tipo de Documento Digital";
        opcionesMaterial = ["Presentación", "Infografía", "Logo", "Post para Redes", "Flyer Digital", "Currículum"];
    } else if (tipo === "Lamina") {
        labelMaterial.innerText = "Tipo de Papel";
        opcionesMaterial = ["Papel Bond", "Cartulina Blanca", "Cartulina de Color"];
    } else if (tipo === "Mapa" || tipo === "Dibujo") {
        labelMaterial.innerText = "Tamaño de Hoja";
        opcionesMaterial = ["Hoja Carta", "Hoja Oficio", "Doble Carta"];
    } else {
        labelMaterial.innerText = "Material/Formato";
        opcionesMaterial = ["Estándar", "Personalizado"];
    }

    opcionesMaterial.forEach(opt => {
        let el = document.createElement("option");
        el.value = opt;
        el.textContent = opt;
        materialSelect.appendChild(el);
    });

    // Lógica para Estilo (QUITANDO hecho a mano en Canva)
    let opcionesEstilo = [];
    if (tipo === "Canva") {
        opcionesEstilo = ["Minimalista", "Colorido/Creativo", "Elegante/Corporativo", "Estilo Moderno"];
    } else {
        opcionesEstilo = ["Hecho a mano / Ilustrado", "Digital / Impreso", "Mixto"];
    }

    opcionesEstilo.forEach(opt => {
        let el = document.createElement("option");
        el.value = opt;
        el.textContent = opt;
        estiloSelect.appendChild(el);
    });
}

function enviarPedido() {
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipoTrabajo").value;
    const material = document.getElementById("material").value;
    const color = document.getElementById("color").value;
    const estilo = document.getElementById("estilo").value;
    const tema = document.getElementById("tema").value;
    const fecha = document.getElementById("fechaEntrega").value;
    const detalles = document.getElementById("detalles").value;
    const adjunto = document.getElementById("archivoAdjunto").value;
    const prioridad = document.getElementById("prioridad").checked ? "SI" : "No";

    if (!nombre || !fecha || !tema) {
        alert("Por favor completa Nombre, Tema y Fecha.");
        return;
    }

    const miNumero = "584248270056";

    const mensaje = "Hola Creativa Mente!" + "\n" +
        "Quiero realizar un pedido:" + "\n\n" +
        "- Cliente: " + nombre + "\n" +
        "- Trabajo: " + tipo + "\n" +
        "- Tema: " + tema + "\n" +
        "- Formato/Material: " + material + "\n" +
        "- Color Fondo: " + color + "\n" +
        "- Estilo: " + estilo + "\n" +
        "- Archivo/Foto: " + adjunto + "\n" +
        "- Fecha Entrega: " + fecha + "\n" +
        "- Prioridad: " + prioridad + "\n" +
        "- Notas: " + detalles + "\n\n" +
        "Entiendo que debo cancelar la mitad para agregar el pedido a la lista.";

    const url = "https://wa.me/" + miNumero + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
}