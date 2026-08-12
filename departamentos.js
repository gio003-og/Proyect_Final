function mostrarDepartamento() {
  let dep = document.getElementById("selectDep").value;
  let info = document.getElementById("infoDep");

  if (dep === "") {
    info.innerHTML = "";
    return;
  }

  let nombre = "", cabecera = "", extension = "", poblacion = "", clima = "", turismo = "", desc = "", img = "";

  switch (dep) {
    case "alta_verapaz":
      nombre = "Alta Verapaz"; cabecera = "Cobán"; extension = "8,686 km²"; poblacion = "1,215,000"; clima = "Templado / Frío"; turismo = "Semuc Champey"; desc = "Famoso por su biodiversidad y orquídeas."; img = "alta_verapaz.jpg";
      break;
    case "baja_verapaz":
      nombre = "Baja Verapaz"; cabecera = "Salamá"; extension = "3,124 km²"; poblacion = "299,000"; clima = "Cálido / Templado"; turismo = "Biotopo del Quetzal"; desc = "Hogar del ave nacional de Guatemala."; img = "baja_verapaz.jpg";
      break;
    case "chimaltenango":
      nombre = "Chimaltenango"; cabecera = "Chimaltenango"; extension = "1,979 km²"; poblacion = "615,000"; clima = "Templado"; turismo = "Iximché"; desc = "Conocido por su agricultura y sitios arqueológicos."; img = "chimaltenango.jpg";
      break;
    case "chiquimula":
      nombre = "Chiquimula"; cabecera = "Chiquimula"; extension = "2,376 km²"; poblacion = "415,000"; clima = "Cálido"; turismo = "Basílica de Esquipulas"; desc = "La capital del santurario centroamericano."; img = "chiquimula.jpg";
      break;

    case "el_progreso":
      nombre = "El Progreso"; cabecera = "Guastatoya"; extension = "1,922 km²"; poblacion = "176,000"; clima = "Cálido seco"; turismo = "Parque Acuático Guastatoya"; desc = "Ubicado en el valle del río Motagua."; img = "el_progreso.jpg";
      break;
    case "escuintla":
      nombre = "Escuintla"; cabecera = "Escuintla"; extension = "4,384 km²"; poblacion = "733,000"; clima = "Cálido"; turismo = "Playas de Puerto San José"; desc = "Importante región agroindustrial y costera."; img = "escuintla.jpg";
      break;
    case "guatemala":
      nombre = "Guatemala"; cabecera = "Ciudad de Guatemala"; extension = "2,126 km²"; poblacion = "3,015,000"; clima = "Templado"; turismo = "Centro Histórico"; desc = "Sede de la capital y centro financiero del país."; img = "guatemala.jpg";
      break;
    case "huehuetenango":
      nombre = "Huehuetenango"; cabecera = "Huehuetenango"; extension = "7,400 km²"; poblacion = "1,170,000"; clima = "Frío / Templado"; turismo = "Cuchumatanes y Cenotes de Candelaria"; desc = "Famoso por sus altas montañas y café."; img = "huehuetenango.jpg";
      break;
    case "izabal":
      nombre = "Izabal"; cabecera = "Puerto Barrios"; extension = "9,038 km²"; poblacion = "408,000"; clima = "Cálido húmedo"; turismo = "Río Dulce y Castillo de San Felipe"; desc = "Acceso al Mar Caribe guatemalteco."; img = "izabal.jpg";
      break;
    case "jalapa":
      nombre = "Jalapa"; cabecera = "Jalapa"; extension = "2,063 km²"; poblacion = "342,000"; clima = "Templado"; turismo = "Volcán y Laguna de Jalapa"; desc = "Conocido como la morena climatológica."; img = "jalapa.jpg";
      break;
    case "jutiapa":
      nombre = "Jutiapa"; cabecera = "Jutiapa"; extension = "3,219 km²"; poblacion = "488,000"; clima = "Cálido"; turismo = "Lago de Güija"; desc = "Conocido como la cuna del sol."; img = "jutiapa.jpg";
      break;

    case "peten":
      nombre = "Petén"; cabecera = "Flores"; extension = "35,854 km²"; poblacion = "545,000"; clima = "Cálido húmedo"; turismo = "Parque Nacional Tikal"; desc = "El departamento más grande, lleno de historia Maya."; img = "peten.jpg";
      break;
    case "quetzaltenango":
      nombre = "Quetzaltenango"; cabecera = "Quetzaltenango"; extension = "1,951 km²"; poblacion = "792,000"; clima = "Frío"; turismo = "Fuentes Georginas"; desc = "Conocido como Xela, centro cultural del occidente."; img = "quetzaltenango.jpg";
      break;
    case "quiche":
      nombre = "Quiché"; cabecera = "Santa Cruz del Quiché"; extension = "8,378 km²"; poblacion = "949,000"; clima = "Frío / Templado"; turismo = "Mercado de Chichicastenango"; desc = "Rico en tradiciones e historia maya."; img = "quiche.jpg";
      break;
    case "retalhuleu":
      nombre = "Retalhuleu"; cabecera = "Retalhuleu"; extension = "1,856 km²"; poblacion = "326,000"; clima = "Cálido"; turismo = "Parques de IRTRA (Xetulul)"; desc = "La capital del mundo de la diversión."; img = "retalhuleu.jpg";
      break;
    case "sacatepequez":
      nombre = "Sacatepéquez"; cabecera = "Antigua Guatemala"; extension = "465 km²"; poblacion = "330,000"; clima = "Templado"; turismo = "Calle del Arco (Antigua)"; desc = "Famoso por su arquitectura colonial e historia."; img = "sacatepequez.jpg";
      break;
    case "san_marcos":
      nombre = "San Marcos"; cabecera = "San Marcos"; extension = "3,791 km²"; poblacion = "995,000"; clima = "Frío en la sierra, cálido en la costa"; turismo = "Volcán Tajumulco"; desc = "Contiene el punto más alto de Centroamérica."; img = "san_marcos.jpg";
      break;
    case "santa_rosa":
      nombre = "Santa Rosa"; cabecera = "Cuilapa"; extension = "2,955 km²"; poblacion = "396,000"; clima = "Cálido"; turismo = "Monterrico"; desc = "Famoso por sus playas de arena negra y tortugas."; img = "santa_rosa.jpg";
      break;
    case "solola":
      nombre = "Sololá"; cabecera = "Sololá"; extension = "1,061 km²"; poblacion = "421,000"; clima = "Frío / Templado"; turismo = "Lago de Atitlán"; desc = "Alberga uno de los lagos más bellos del mundo."; img = "solola.jpg";
      break;
    case "suchitepequez":
      nombre = "Suchitepéquez"; cabecera = "Mazatenango"; extension = "2,510 km²"; poblacion = "516,000"; clima = "Cálido"; turismo = "Playa Churirin"; desc = "Conocido por su carnaval y producción agrícola."; img = "suchitepequez.jpg";
      break;
    case "totonicapan":
      nombre = "Totonicapán"; cabecera = "Totonicapán"; extension = "1,061 km²"; poblacion = "418,000"; clima = "Frío"; turismo = "Riscos de Momostenango"; desc = "Reconocido por sus artesanías y textiles."; img = "totonicapan.jpg";
      break;

    case "zacapa":
      nombre = "Zacapa"; cabecera = "Zacapa"; extension = "2,690 km²"; poblacion = "245,000"; clima = "Cálido seco"; turismo = "Museo Paleontológico de Estanzuela"; desc = "Famoso por su queso, queso seco y clima cálido."; img = "zacapa.jpg";
      break;
  }

  info.innerHTML = `
    <div class="card" style="width: 100%;">
      <img src="../img/${img}" alt="${nombre}">
      <h3>${nombre}</h3>
      <p><strong>Cabecera:</strong> ${cabecera}</p>
      <p><strong>Extensión:</strong> ${extension}</p>
      <p><strong>Población:</strong> ${poblacion}</p>
      <p><strong>Clima:</strong> ${clima}</p>
      <p><strong>Lugar Turístico:</strong> ${turismo}</p>
      <p><strong>Descripción:</strong> ${desc}</p>
    </div>
  `;
}
