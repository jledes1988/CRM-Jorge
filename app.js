// CRM-JORGE - Logica de la aplicacion
// Separada de index.html para facilitar el mantenimiento.
// Subir junto con index.html y estilos.css

// Version de la app: actualizar en CADA entrega para poder verificar
// que version tiene cargada cada dispositivo (login y Config > Debug)
var VERSION='10.9 - 17/12/2026';

var ET=['Nuevo Prospecto','Contactado','Propuesta Enviada','Sin Respuesta','Negociacion','Cliente Activo'];
var SA=['No Le Interesa','Perdido'];
var EC={'Nuevo Prospecto':'#fb923c','Contactado':'#2563eb','Propuesta Enviada':'#a78bfa','Sin Respuesta':'#94a3b8','Negociacion':'#facc15','Cliente Activo':'#4ade80','No Le Interesa':'#f87171','Perdido':'#f87171'};
var MSG_RONDA_DEF='Hola {nombre}! Soy {vendedor} de Sei Tu.\nEstamos armando el pedido de {negocio} para entregar el {entrega}.\n\nLa vez pasada te llevaste:\n{ultimo}\n\nQue necesitas esta semana?';
var MD={'Sin Respuesta':'Hola {nombre}, ¿cómo estás? Te escribo por la propuesta del freezer de Sei Tu que te acerqué para {negocio}. Sé que son días de mucho trabajo. ¿Pudiste pensarlo? Si te sirve, paso por el local esta semana y lo vemos en cinco minutos.','Nuevo Prospecto':'Hola! Soy de Sei Tu Helados, pase por tu local y me gustaria contarte nuestra propuesta. Tenes un minuto?','Contactado':'Hola! Te escribo para coordinar una visita y mostrarte la propuesta de Sei Tu. Que dia te viene bien?','Propuesta Enviada':'Hola! Pudiste ver la propuesta? Queda alguna duda que pueda responder?','Negociacion':'Hola! Como venimos con la propuesta? Si necesitas ajustar algo avisame.','Cliente Activo':'Hola! Como va la venta? Aviso si hay novedades o promos.','No Le Interesa':'Gracias por tu tiempo! Si cambia la situacion quedo disponible.','Perdido':'Hola! Hace tiempo no hablamos. Segui interesado en Sei Tu?'};
// Provincias donde opera la empresa. Si se suma una nueva, agregarla aca y en ARG_CIU.
var ARG_PROV=['Cordoba','Santa Fe','Catamarca','La Rioja','Santiago del Estero','Tucuman','Salta','Jujuy'];
var ARG_CIU={
  'Cordoba':['Córdoba Capital','Río Cuarto','Villa María','San Francisco','Villa Carlos Paz','Alta Gracia','Jesús María','Río Tercero','Bell Ville','La Calera','Marcos Juárez','Cruz del Eje','Villa Dolores','Arroyito','Oliva','Monte Cristo','Unquillo','Malagueño','Colonia Caroya','Las Varillas','Leones','General Cabrera','La Carlota','Hernando','Cosquín','Capilla del Monte','Villa Nueva','Almafuerte','Dean Funes','Villa Allende','Río Ceballos','Mendiolaza','Saldán','Salsipuedes','Agua de Oro','La Granja','Estación Juárez Celman','Toledo','Villa del Rosario','Laguna Larga','Pilar','Río Segundo','Río Primero','Villa General Belgrano','Santa Rosa de Calamuchita','Embalse','La Falda','Valle Hermoso','Huerta Grande','Villa Giardino','La Cumbre','Tanti','Bialet Massé','Santa María de Punilla','Icho Cruz','Mina Clavero','Villa Cura Brochero','General Deheza','Laboulaye','Corral de Bustos','Morteros','Brinkmann','Devoto','Freyre','Balnearia','Villa del Totoral','Sinsacate'],
  'Santa Fe':['Rosario','Santa Fe','Rafaela','Villa Constitución','San Lorenzo','Venado Tuerto','Reconquista','Esperanza','Casilda','Gálvez','Ceres','Las Rosas','Firmat','Sunchales','Cañada de Gómez','Santo Tomé','Villa Gobernador Gálvez','Granadero Baigorria','Funes','Roldán','Pérez','San Justo','Vera','Avellaneda','San Jorge','Carcarañá','Arroyo Seco','Coronda','San Cristóbal','Tostado','El Trébol','Rufino','Armstrong','Totoras','Capitán Bermúdez'],
  'Catamarca':['San Fernando del Valle de Catamarca','Valle Viejo','Fray Mamerto Esquiú','Tinogasta','Andalgalá','Belén','Santa María','Recreo','Los Altos','Icaño','Chumbicha','Capayán','Pomán','Saujil','Londres','Fiambalá','El Rodeo','Huillapima','Ancasti','Santa Rosa'],
  'La Rioja':['La Rioja','Chilecito','Aimogasta','Chamical','Chepes','Villa Unión','Olta','Ulapes','Famatina','Nonogasta','Sanagasta','Anillaco','Aminga','Patquía','Milagro','Villa Castelli','Vinchina','Tama'],
  'Santiago del Estero':['Santiago del Estero','La Banda','Termas de Río Hondo','Añatuya','Frías','Fernández','Quimilí','Monte Quemado','Suncho Corral','Loreto','Clodomira','Beltrán','Selva','Bandera','Nueva Esperanza','Pampa de los Guanacos','Los Juríes','Tintina','Sumampa','Villa Ojo de Agua'],
  'Tucuman':['San Miguel de Tucumán','Yerba Buena','Tafí Viejo','Banda del Río Salí','Alderetes','Concepción','Monteros','Aguilares','Lules','Famaillá','Bella Vista','Simoca','Tafí del Valle','Trancas','Burruyacú','Las Talitas','El Manantial','Juan Bautista Alberdi','La Cocha','Graneros','Amaicha del Valle','Ranchillos'],
  'Salta':['Salta','San Ramón de la Nueva Orán','Tartagal','General Güemes','Cafayate','Rosario de la Frontera','Metán','Rosario de Lerma','Cerrillos','San Lorenzo','Vaqueros','La Caldera','Campo Quijano','Chicoana','El Carril','Embarcación','Aguaray','Mosconi','Joaquín V. González','Las Lajitas','Cachi','Molinos','La Poma','Colonia Santa Rosa','Pichanal','Apolinario Saravia'],
  'Jujuy':['San Salvador de Jujuy','Palpalá','Perico','Libertador General San Martín','San Pedro de Jujuy','La Quiaca','Humahuaca','Tilcara','Maimará','Purmamarca','El Carmen','Monterrico','Fraile Pintado','Calilegua','Yuto','Abra Pampa','Susques','Volcán','León','Caimancito','Santa Clara','Cangrejillos']
};
var ARG_BARRIOS=['Alberdi','Alta Cordoba','Altamira','Altos de la Quintas','Argüello','Barra de Argüello','Bella Vista','Bimaco','Bo.13 de Diciembre','Bo.Ameghino','Bo.Calasanz Norte','Bo.Calasanz Sur','Bo.Centro','Bo.Cerro Chico','Bo.Cofico','Bo.Colinas de Velez Sarsfield','Bo.Don Bosco','Bo.General Paz','Bo.Jardin Espinosa','Bo.Jardin Hipico','Bo.Los Granados','Bo.Maipu','Bo.Muller','Bo.Naciones Unidas','Bo.Nueva Córdoba','Bo.Observatorio','Bo.Primero de Mayo','Bo.Residencial America','Bo.San Ignacio','Bo.San Lorenzo','Bo.San Vicente','Bo.Urca','Bo.Vallescondido','Bo.Velez Sarsfield','Bo.Villa Azalais','Bo.Villa Cornu','Bo.Villa del Parque','Bo.Villa Eucaristica','Bo.Villa Paez','Bo.Villa Progreso','Bo.Villa San Martin','Bo.Yapeyú','Casas Brujas','Centro','Cerro de las Rosas','Ciudad de los Cuartetos','Cofico','Colinas de Villa Allende','Country El Bosque','Country Los Cedros','Country Los Manantiales','Country Villa Allende','Estacion Juarez Celman','Ferreyra','General Bustos','General Fotheringham','General Paz','Guiñazú','Ituzaingo','Jardin','Jose Ignacio Diaz','Juniors','La Calera','La Floresta','Las Palmas','Lomas del Chateau','Los Bulevares','Los Cedros','Los Chasquis','Los Paraísos','Las Rosas','Manantiales','Marqués de Sobremonte','Mendiolaza','Miguel Cerro','Monte Cristo','Muller','Nicolas Avellaneda','Nuevo Cordoba','Palermo','Parque Capital','Parque Costanero','Parque Liceo','Parque San Martin','Parque Velez Sarsfield','Paso de los Andes','Patria Grande','Patricios','Pinar de Atenas','Pueyrredon','Quebrada Las Rosas','Quintas del Este','Quintas del Norte','Quintas del Sur','Ricardo Rojas','Rivadavia','Sagrada Familia','San Ignacio','San Juan Bautista','San Martin','San Roque','Santa Isabel','Santa Rita','Villa Acacias','Villa Allende','Villa Belgrano','Villa Bustos','Villa Cabrera','Villa Centenario','Villa Cornú','Villa del Prado','Villa Dolores','Villa Eucaristica','Villa Flores','Villa Fortabat','Villa Italia','Villa La Florida','Villa Libertad','Villa Maipú','Villa Martelli','Villa Páez','Villa Parque','Villa Poeta Lugones','Villa Progreso','Villa Rivera Indarte','Villa Rivadavia','Villa Sarmiento','Villa Sol','Villa Urquiza','Villa Warcalde','Yapeyú','Arguello','Colinas de Villa Allende'];

var CFG={msgPedido:'Hola {nombre}! Te escribo de parte de Sei Tu Helados. Nos podés pasar el pedido de {negocio}? Gracias!',barrios:['Nueva Cordoba','Cofico','Alta Cordoba','Alberdi','General Paz','Cerro de las Rosas','Urca','Villa Belgrano','Centro','Otro'],tipos:['Kiosco/Drugs/Almacén','Autoservicio','Supermercado','Minimercado','Mayorista','Bar/Resto','Parrilla','Cafeteria','Heladeria','Panaderia','Confiteria','Rotiseria','Estacion de servicio','Club/Escuela','Salón/Catering','Camping','Hotel','Hostel','Complejo turistico','Balneario','Distribuidor','Farmacia','Otro'],marcas:['Frare','Bambi','Ugarte','Propio','Otro'],razones:['Sin plata','Freezer lleno','Freezer roto','Sin tiempo','Sin interes','Precio','Otro'],fuentes:['Redes Sociales','WhatsApp','Referido','Prospeccion directa','Franquicia'],tiposProducto:['Helados','Panificacion','Fiambres y quesos','Bebidas','Congelados','Almacen','Golosinas','Lacteos','Otros'],msgs:Object.assign({},MD)};
// v10.5: catálogo armado desde la planilla que editó Jorge (16/12/2026). fam = recuadro/familia.
var PRODUCTOS_DEF=[
  {"id": "ki01", "n": "P de Agua", "u": "caja x36", "p": 21734, "linea": "Impulsivos", "fam": 1, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla", "a": "paf"}]},
  {"id": "ki02", "n": "P de Agua", "u": "caja x36", "p": 21734, "linea": "Impulsivos", "fam": 1, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Uva", "a": "pau"}]},
  {"id": "ki03", "n": "P de Agua", "u": "caja x36", "p": 21734, "linea": "Impulsivos", "fam": 1, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Limon", "a": "pal"}]},
  {"id": "ki04", "n": "P Picolle / Seitufan", "u": "caja x24", "p": 16534, "linea": "Impulsivos", "fam": 2, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Naranja, Anana y Frutilla", "a": "Pal piccole"}]},
  {"id": "ki05", "n": "Frutifrozen", "u": "caja x24", "p": 23621, "linea": "Impulsivos", "fam": 3, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla", "a": "pal frutifrozen"}]},
  {"id": "ki06", "n": "Palito Crema", "u": "caja x24", "p": 19313, "linea": "Impulsivos", "fam": 4, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Chocolate", "a": "pal crem choco"}]},
  {"id": "ki07", "n": "Palito Crema", "u": "caja x24", "p": 19313, "linea": "Impulsivos", "fam": 4, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Super Crema", "a": "pal crem super"}]},
  {"id": "ki08", "n": "Palito Crema", "u": "caja x24", "p": 19313, "linea": "Impulsivos", "fam": 4, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla", "a": "pal crem fru"}]},
  {"id": "ki09", "n": "P Granizado", "u": "caja x24", "p": 22055, "linea": "Impulsivos", "fam": 5, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Americana", "a": "pal granizado"}]},
  {"id": "ki10", "n": "P Light Funcion", "u": "caja x24", "p": 37213, "linea": "Impulsivos", "fam": 6, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal light"}]},
  {"id": "ki11", "n": "P Bombon", "u": "caja x24", "p": 28749, "linea": "Impulsivos", "fam": 7, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal bmb"}]},
  {"id": "ki12", "n": "P Bombon Croc", "u": "caja x24", "p": 30386, "linea": "Impulsivos", "fam": 7, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal bmb croc"}]},
  {"id": "ki13", "n": "Copa x 220", "u": "caja x12", "p": 27654, "linea": "Impulsivos", "fam": 8, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla y Americana", "a": "copa 220 fru"}]},
  {"id": "ki14", "n": "Copa x 220", "u": "caja x12", "p": 27654, "linea": "Impulsivos", "fam": 8, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Cookie", "a": "copa 220 cookie"}]},
  {"id": "ki15", "n": "Copa x 220", "u": "caja x12", "p": 27654, "linea": "Impulsivos", "fam": 8, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Chocolate y DDL", "a": "Copa 220 Choco"}]},
  {"id": "ki16", "n": "Copita x 110", "u": "caja x24", "p": 28915, "linea": "Impulsivos", "fam": 9, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "copita 110"}]},
  {"id": "ki17", "n": "Cono Tu (Flama)", "u": "caja x14", "p": 30836, "linea": "Impulsivos", "fam": 10, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Dulce de Leche", "a": "cono tu ddl"}]},
  {"id": "ki18", "n": "Cono Tu (Flama)", "u": "caja x14", "p": 30836, "linea": "Impulsivos", "fam": 10, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Americana", "a": "cono tu amer"}]},
  {"id": "ki19", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja x8 surtida: sabores a disponibilidad"}, "sab": [{"s": "Surtido", "a": "bombocito surtido"}], "fr": 8, "fu": "pack"},
  {"id": "ki20", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Americana", "a": "bombocito amer"}], "fr": 8, "fu": "pack"},
  {"id": "ki21", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Dulce de Leche", "a": "bombocito ddl"}], "fr": 8, "fu": "pack"},
  {"id": "ki22", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Menta", "a": "bombocito menta"}], "fr": 8, "fu": "pack"},
  {"id": "ki23", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Pistacho", "a": "bombocito pistacho"}], "fr": 8, "fu": "pack"},
  {"id": "ki24", "n": "Pack Bomboncitos", "u": "caja x8", "p": 53762, "linea": "Impulsivos", "fam": 11, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Seichoc", "a": "bmboncio seichoc"}], "fr": 8, "fu": "pack"},
  {"id": "ki25", "n": "Carita", "u": "caja x20", "p": 22006, "linea": "Impulsivos", "fam": 12, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Crema del Cielo", "a": "carita cielo"}]},
  {"id": "ki26", "n": "Carita", "u": "caja x20", "p": 22006, "linea": "Impulsivos", "fam": 12, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla", "a": "carita frut"}]},
  {"id": "ki27", "n": "Carita", "u": "caja x20", "p": 22006, "linea": "Impulsivos", "fam": 12, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Chocolate y Vainilla", "a": "carita choco"}]},
  {"id": "ki28", "n": "Sei Bom", "u": "caja x16", "p": 30388, "linea": "Impulsivos", "fam": 13, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Blanco", "a": "pal seibom blanco"}]},
  {"id": "ki29", "n": "Sei Bom", "u": "caja x16", "p": 30388, "linea": "Impulsivos", "fam": 13, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Almendras", "a": "pal seibom almendras"}]},
  {"id": "ki30", "n": "Sei Bom", "u": "caja x16", "p": 30388, "linea": "Impulsivos", "fam": 13, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Cookie", "a": "pal seibom cookie"}]},
  {"id": "ki31", "n": "Sei Bom Pistacho", "u": "caja x14", "p": 47042, "linea": "Impulsivos", "fam": 13, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal seibom pistacho"}]},
  {"id": "ki32", "n": "Palito Extra Acido", "u": "caja x24", "p": 21249, "linea": "Impulsivos", "fam": 14, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal acid"}]},
  {"id": "ki33", "n": "Frisky", "u": "caja x24", "p": 21249, "linea": "Impulsivos", "fam": 14, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "pal frisky"}]},
  {"id": "ki34", "n": "Alfajor Seichoc", "u": "caja x8", "p": 17283, "linea": "Impulsivos", "fam": 15, "fv": {"t": "caja", "txt": "Caja x8 cerrada"}, "sab": [{"s": "Chocolate y maní", "a": "Alfajor seichoc"}]},
  {"id": "kp01", "n": "Pack Almendrado", "u": "caja Master x6", "p": 55834, "linea": "Postres", "fam": 16, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "almendrado"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp02", "n": "Pack Tricolor", "u": "caja Master x6", "p": 55834, "linea": "Postres", "fam": 16, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "tricolor"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp03", "n": "Surtido Tricolor y Almendras", "u": "caja Master x6", "p": 55834, "linea": "Postres", "fam": 16, "fv": {"t": "combo", "txt": "Caja surtida"}, "sab": [{"s": "", "a": "Trico y almend surt"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp04", "n": "Pack Suizo", "u": "caja Master x6", "p": 62844, "linea": "Postres", "fam": 16, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "suizo"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp05", "n": "Pack Escoces Clasico", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 17, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "escoces clasico"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp06", "n": "Pack Escoces Nevado", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 17, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "escoces nevado"}]},
  {"id": "kp07", "n": "Pack Escoces Pistacho x8", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 17, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "escoces pistacho"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp08", "n": "Escoces Surtido", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 17, "fv": {"t": "combo", "txt": "Caja surtida x6: 3 negro + 2 nevado + 1 Pistacho"}, "sab": [{"s": "", "a": "Escoces surtido"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp09", "n": "Mini Torta Cookies x8", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 18, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "mini torta cookies"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp10", "n": "Pack Alfajor x8", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 19, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Clasico", "a": "alfajor clasico"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp11", "n": "Pack Alfajor x8", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 19, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Blanco", "a": "alfajor blanco"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp12", "n": "Pack Alfajor Surtido", "u": "caja Master x6", "p": 69881, "linea": "Postres", "fam": 19, "fv": {"t": "combo", "txt": "Caja x6: 3 Clásico + 3 Blanco"}, "sab": [{"s": "", "a": "alfajor surtido"}], "fr": 6, "fu": "caja x8"},
  {"id": "kp13", "n": "Pack Tricolor Diet Fun", "u": "caja Master x6", "p": 86951, "linea": "Postres", "fam": 20, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "", "a": "tricolor diet"}], "fr": 6, "fu": "unidad"},
  {"id": "kp15", "n": "Torta Bombom", "u": "caja Master x6", "p": 67957, "linea": "Postres", "fam": 20, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Chocolate", "a": "torta bombon"}], "fr": 8, "fu": "unidad"},
  {"id": "kp16", "n": "Torta Cookies", "u": "caja Master x6", "p": 67957, "linea": "Postres", "fam": 20, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Cookies", "a": "torta cookies"}], "fr": 8, "fu": "unidad"},
  {"id": "kp17", "n": "Torta Isabela", "u": "caja Master x6", "p": 67957, "linea": "Postres", "fam": 20, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frtilla y DDL", "a": "torta isabella"}], "fr": 6, "fu": "unidad"},
  {"id": "kp18", "n": "Torta Bombon / Lemon Pie", "u": "caja Master x6", "p": 67957, "linea": "Postres", "fam": 20, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Lemon Pie", "a": "torta lemon pie"}], "fr": 6, "fu": "unidad"},
  {"id": "kp19", "n": "Torta Surtida", "u": "caja Master x6", "p": 67957, "linea": "Postres", "fam": 20, "fv": {"t": "combo", "txt": "Caja surtida x6: 2 Cookies + 2 Bombón + 2 Isabella"}, "sab": [{"s": "", "a": "torta surtida"}], "fr": 6, "fu": "unidad"},
  {"id": "kp20", "n": "Pote Sin Guten 0,750 Lts Choco", "u": "caja x6", "p": 53158, "linea": "Postres", "fam": 21, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Choc y DDL", "a": "pote choco ddl"}], "fr": 6, "fu": "unidad"},
  {"id": "kp21", "n": "Pote Sin Guten 0,750 Lts Fru", "u": "caja x6", "p": 53158, "linea": "Postres", "fam": 21, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla y Americana", "a": "pote fru amer"}], "fr": 6, "fu": "unidad"},
  {"id": "kp22", "n": "Pote Sin Guten 0,750 Lts Limon", "u": "caja x6", "p": 53158, "linea": "Postres", "fam": 21, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Limon", "a": "pote limon"}], "fr": 6, "fu": "unidad"},
  {"id": "kp22s", "n": "Pote Sin Gluten 0,750 Lts Surtido", "u": "caja x6", "p": 53158, "linea": "Postres", "fam": 21, "fv": {"t": "caja", "txt": "Caja x6 surtida: sabores a disponibilidad"}, "sab": [{"s": "", "a": "pote sin gluten surtido"}]},
  {"id": "kp23", "n": "Pote Gelato Fru a la Crem 0,750 Lts", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Frutilla a la Crema", "a": "pote fru a la crem"}], "fr": 8, "fu": "unidad"},
  {"id": "kp24", "n": "Pote Gelato Super Choco 0,750 Lts", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Super Chocolate", "a": "pote super choco"}], "fr": 8, "fu": "unidad"},
  {"id": "kp25", "n": "Pote Gelato DDL 0,750 Lts", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "DDL Granizado", "a": "Pote ddl"}], "fr": 8, "fu": "unidad"},
  {"id": "kp26", "n": "Pote Gelato Cookies 0,750 Lts", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Crema Cookies", "a": "pote cookies"}], "fr": 8, "fu": "unidad"},
  {"id": "kp27", "n": "Pote Gelato Seichoc 0,750 Lts", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Seichoc", "a": "pote seichoc"}], "fr": 8, "fu": "unidad"},
  {"id": "kp28", "n": "Pote Gelato Surtido", "u": "caja x8", "p": 53156, "linea": "Postres", "fam": 22, "fv": {"t": "caja", "txt": "Caja x8 surtida: sabores a disponibilidad"}, "sab": [{"s": "", "a": "pote gelato surtido"}]},
  {"id": "kp29", "n": "Pack Pote Dubai 360cc", "u": "caja x8", "p": 59771, "linea": "Postres", "fam": 23, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Pistacho y Chocolate", "a": "pote dubai"}], "fr": 8, "fu": "unidad"},
  {"id": "kp30", "n": "Pack 0,750 Lts Vegano", "u": "caja x8", "p": 53173, "linea": "Postres", "fam": 24, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Choc con Almendras y Vainilla", "a": "pote vegano"}], "fr": 8, "fu": "unidad"},
  {"id": "kp32", "n": "Pote Funcional 160gr", "u": "caja x6", "p": 64552, "linea": "Postres", "fam": 24, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Chocolate y Vainilla", "a": "Pote funcional"}], "fr": 6, "fu": "unidad"},
  {"id": "kp33", "n": "Balde 2 Lt", "u": "caja x9", "p": 113940, "linea": "Postres", "fam": 25, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Pistacho, Flan y Cookies", "a": "Bade2 pist, flan y co"}]},
  {"id": "kp34", "n": "Balde 2 Lt", "u": "caja x9", "p": 113940, "linea": "Postres", "fam": 25, "fv": {"t": "caja", "txt": "Caja cerrada"}, "sab": [{"s": "Flan, Granizado y DDL", "a": "balde2 flan, gra y ddl"}]},
  {"id": "kp35", "n": "Baldes x3 Lt Banana, Flan y Graniz", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Banana, Flan y Graniz", "a": "balde3 bnana, flan y g"}]},
  {"id": "kp36", "n": "Baldes x3 Lt Choco, Fru y DDL", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Choco fru ddl", "a": "balde3 choco fru ddl"}]},
  {"id": "kp37", "n": "Baldes x3 Lt Amer DDl Fru", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Amer DDl Frut", "a": "balde3 amer ddl fru"}]},
  {"id": "kp38", "n": "Baldes x3 Lt Tiramizu DDl Tramont", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Tiramizu DDl  Tramontana", "a": "balde3 tiramis ddl tramont"}]},
  {"id": "kp39", "n": "Baldes x3 Lt Amer DDL Choco y Frut", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Amer DDL Choco y Frut", "a": "balde3 amer ddl choco y frut"}]},
  {"id": "kp40", "n": "Baldes x3 Lt Choco DDL Flan y Graniz", "u": "unidad", "p": 12659, "linea": "Postres", "fam": 26, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Choco DDL Flan y Granz", "a": "balde3 choco ddl faln y graniz"}]},
  {"id": "kp44", "n": "Baldes x5 Lt", "u": "unidad", "p": 17799, "linea": "Postres", "fam": 27, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Americana", "a": "balde5 amer"}]},
  {"id": "kp45", "n": "Baldes x5 Lt", "u": "unidad", "p": 17799, "linea": "Postres", "fam": 27, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "DDL", "a": "balde5 ddl"}]},
  {"id": "kp46", "n": "Baldes x5 Lt", "u": "unidad", "p": 17799, "linea": "Postres", "fam": 27, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Chocolate", "a": "balde5 choco"}]},
  {"id": "kp47", "n": "Baldes x5 Lt", "u": "unidad", "p": 17799, "linea": "Postres", "fam": 27, "fv": {"t": "caja", "txt": "Por unidad"}, "sab": [{"s": "Frutilla", "a": "balde5 fru"}]},
  {"id": "ki35", "n": "Pote Arandanos Bañados x12", "u": "caja x12", "p": 76430, "linea": "Impulsivos", "fam": 28, "fv": {"t": "unidades", "permitidos": [4, 6], "txt": "Por unidad: 4 o 6 (o caja x12). Sugerido: caja surtida 6 arándanos + 6 frambuesas"}, "sab": [{"s": "", "a": "arandano"}], "fr": 12, "fu": "unidad"},
  {"id": "ki36", "n": "Pote Frambuesas Bañadas x12", "u": "caja x12", "p": 76429, "linea": "Impulsivos", "fam": 28, "fv": {"t": "unidades", "permitidos": [4, 6], "txt": "Por unidad: 4 o 6 (o caja x12). Sugerido: caja surtida 6 frambuesas + 6 arándanos"}, "sab": [{"s": "", "a": "frambuesa"}], "fr": 12, "fu": "unidad"},
  {"id": "kl01", "n": "Lata Comun", "u": "lata", "p": 44768, "linea": "Granel", "fam": 30, "fv": {"t": "caja", "txt": "Lata cerrada"}, "sab": [{"s": "Americana", "a": "lata comun amer"}, {"s": "Ananá", "a": "lata comun anana"}, {"s": "Banana", "a": "lata comun banana"}, {"s": "Chocolate", "a": "lata comun choco"}, {"s": "Crema del Cielo", "a": "lata comun crema del cielo"}, {"s": "Dulce de Leche", "a": "lata comun ddl"}, {"s": "Durazno", "a": "lata comun durazno"}, {"s": "Frutilla a la Crema", "a": "lata comun frutilla a la crema"}, {"s": "Frutilla al Agua", "a": "lata comun frutilla al agua"}, {"s": "Limón", "a": "lata comun limon"}, {"s": "Limón a la Reina", "a": "lata comun limon a la reina"}, {"s": "Multisabor Kids", "a": "lata comun multisabor kids"}, {"s": "Vainilla", "a": "lata comun vain"}]},
  {"id": "kl02", "n": "Lata Especial", "u": "lata", "p": 50937, "linea": "Granel", "fam": 31, "fv": {"t": "caja", "txt": "Lata cerrada"}, "sab": [{"s": "Banana Split", "a": "lata esp banana split"}, {"s": "Bananita Dolca", "a": "lata esp bananita dolca"}, {"s": "DDL Granizado", "a": "lata esp ddl granizado"}, {"s": "Flan", "a": "lata esp flan"}, {"s": "Frutos Patagónicos", "a": "lata esp frutos patagonicos"}, {"s": "Granizado", "a": "lata esp granizado"}, {"s": "Mantecol", "a": "lata esp mantecol"}, {"s": "Mascarpone", "a": "lata esp mascarpone"}, {"s": "Menta Granizada", "a": "lata esp menta granizada"}, {"s": "Super Dulce de Leche", "a": "lata esp super dulce de leche"}, {"s": "Tiramisú", "a": "lata esp tiramisu"}, {"s": "Tramontana", "a": "lata esp tramontana"}]},
  {"id": "kl03", "n": "Lata Super Especial", "u": "lata", "p": 56644, "linea": "Granel", "fam": 32, "fv": {"t": "caja", "txt": "Lata cerrada"}, "sab": [{"s": "Cereza", "a": "lata super cereza"}, {"s": "Chocolate Blanco", "a": "lata super chocolate blanco"}, {"s": "Chocolate Dubai", "a": "lata super chocolate dubai"}, {"s": "Chocolate c/Almendras", "a": "lata super chocolate c/almendras"}, {"s": "Chocolate Marroc", "a": "lata super chocolate marroc"}, {"s": "Dulce de Leche c/Nuez", "a": "lata super dulce de leche c/nuez"}, {"s": "Dulce de Leche Sei Tu", "a": "lata super dulce de leche sei tu"}, {"s": "Oreo", "a": "lata super oreo"}, {"s": "Pistacho", "a": "lata super pistacho"}, {"s": "Sambayón", "a": "lata super sambayon"}, {"s": "Super Chocolate Sei Tu", "a": "lata super super chocolate sei tu"}]},
  {"id": "kl04", "n": "Lata Licencias", "u": "lata", "p": 59477, "linea": "Granel", "fam": 33, "fv": {"t": "caja", "txt": "Lata cerrada"}, "sab": [{"s": "Chocolate Milka Mousse", "a": "lata lic chocolate milka mousse"}, {"s": "Chocolate Shot", "a": "lata lic chocolate shot"}, {"s": "Dulce de Leche Oreo", "a": "lata lic dulce de leche oreo"}, {"s": "Frutilla Cadbury", "a": "lata lic frutilla cadbury"}]}
];
// Materiales que se entregan en comodato: van en el pedido pero NO suman al total.
var MATERIALES_DEF=['freezer + comodato','veleta','totem c/display','caja material pop','saltarines','cenefa','cartel impulsivos sei tu','display'];
var D={deudas:[],user:null,usrs:[{id:1,n:'JL',u:'jl',r:'admin',activo:true,creado:'2026-06-01',ua:''},{id:2,n:'Jorge',u:'jorge',r:'vendedor',activo:true,creado:'2026-06-01',ua:''}],cli:[],vis:[],com:[],gira:[],rec:[],ped:[],log:[],cfg:JSON.parse(JSON.stringify(CFG))};

// ════════════════════════════════════════════════════════════════════
// FIREBASE / FIRESTORE - FUENTE UNICA DE DATOS EN TIEMPO REAL
// ════════════════════════════════════════════════════════════════════
var firebaseConfig={
  apiKey:"AIzaSyDDZ2oRrdK2ZtnF0usQ-UT2-jivv5CbkVU",
  authDomain:"crm-jorge-63a40.firebaseapp.com",
  projectId:"crm-jorge-63a40",
  storageBucket:"crm-jorge-63a40.firebasestorage.app",
  messagingSenderId:"803130355928",
  appId:"1:803130355928:web:e5c2743eb2c6c961b6e7ad"
};
var fsDB=null; // se inicializa en window.load cuando los CDN están cargados
var AUTH_USER=null;          // usuario autenticado en Firebase (null = no hay sesion)
var FS_LISTENERS_ON=false;   // evita montar los listeners dos veces

var FS_READY=false;          // true cuando los 7 listeners ya bajaron al menos una vez
// CRITICO: true SOLO cuando la configuracion real bajo de Firestore.
// Mientras sea false, D.cfg todavia tiene los valores POR DEFECTO del codigo,
// y escribir eso en la base pisaria la configuracion del usuario (mensajes,
// catalogos, links). Por eso ninguna escritura de config puede salir sin esto.
var CFG_CARGADA=false;
var DEBUG_LOG=[];            // ultimos eventos tecnicos (errores, escrituras) para el Modo Debug del admin
var DEBUG_LASTSYNC={contactos:null,visitas:null,comodatos:null,gira:null,log:null,usuarios:null,config:null};
function debugLog(tipo,msg){
  DEBUG_LOG.unshift({ts:new Date().toISOString(),tipo:tipo,msg:msg});
  if(DEBUG_LOG.length>50)DEBUG_LOG=DEBUG_LOG.slice(0,50);
}
var FS_LOADED_COUNT=0;
// El historial y el recorrido GPS ya NO se descargan al abrir la app: son las dos
// colecciones que crecen sin techo y casi nunca se miran. Se cargan a pedido.
var FS_COLLECTIONS=['contactos','visitas','comodatos','gira','pedidos','deudas','usuarios','config'];

function fsBootMsg(t){var e=document.getElementById('sBootMsg');if(e)e.textContent=t;}

function fsOnFirstLoad(){
  FS_LOADED_COUNT++;
  if(FS_LOADED_COUNT>=FS_COLLECTIONS.length&&!FS_READY){
    FS_READY=true;
    fsArrancarApp();
  }
}

// ── CARGA A PEDIDO ────────────────────────────────────────────────────
// El historial (log) y el recorrido GPS son las colecciones que mas crecen y
// que casi nunca se miran. Descargarlas al abrir la app consumia la mitad de
// la cuota diaria de lecturas. Ahora se traen solo cuando se necesitan.
var LOG_CARGADO=false;
function cargarLogCompleto(cb){
  if(LOG_CARGADO){if(cb)cb();return;}
  if(!fsDB){LOG_CARGADO=true;if(cb)cb();return;}
  setSyncDot('pending');
  fsDB.collection('log').get().then(function(snap){
    D.log=fsSnapToArr(snap).sort(function(a,b){return(a.ts||'').localeCompare(b.ts||'');});
    LOG_CARGADO=true;setSyncDot('ok');
    if(cb)cb();
  }).catch(function(e){
    setSyncDot('error');debugLog('error','log get: '+e.message);
    toast('No se pudo cargar el historial','err');
    if(cb)cb();
  });
}
// Trae los puntos GPS de UN dia puntual (no todo el historico de recorridos).
function cargarRecorridoDia(dia,cb){
  if(!fsDB){if(cb)cb();return;}
  setSyncDot('pending');
  fsDB.collection('recorrido').where('f','==',dia).get().then(function(snap){
    D.rec=fsSnapToArr(snap);
    setSyncDot('ok');
    if(cb)cb();
  }).catch(function(e){
    setSyncDot('error');debugLog('error','recorrido get: '+e.message);
    toast('No se pudo cargar el recorrido','err');
    if(cb)cb();
  });
}
// Tope diario de puntos: antes se contaba sobre D.rec (que ya no se descarga).
// Ahora se lleva la cuenta en el propio equipo, que es donde se generan.
function puntosHoyLocal(){return Number(lg('jrec_'+today(),0))||0;}
function sumarPuntoHoyLocal(){ls('jrec_'+today(),puntosHoyLocal()+1);}

// Convierte snapshot de coleccion en array, usando doc.id como id del registro
function fsSnapToArr(snap){
  var out=[];
  snap.forEach(function(doc){var d=doc.data();d.id=doc.id;out.push(d);});
  return out;
}

function fsSetupListeners(){
  fsBootMsg('Conectando...');

  // TIMEOUT DE SEGURIDAD: si en 8 segundos no cargaron todos los listeners,
  // arrancar igual con los datos que haya (puede ser conexion lenta o error)
  var bootTimeout=setTimeout(function(){
    if(!FS_READY){
      debugLog('warn','Timeout de arranque - iniciando con datos parciales');
      FS_READY=true;
      fsArrancarApp();
    }
  },8000);

  // Wrapper que SIEMPRE llama fsOnFirstLoad, incluso con error
  function safeSnap(colName,onSuccess,queryFn){
    var ref=fsDB.collection(colName);
    if(queryFn)ref=queryFn(ref);
    ref.onSnapshot(
      function(snap){
        try{onSuccess(snap);}catch(e){debugLog('error',colName+' parse: '+e.message);}
        try{bootMarca(colName);}catch(e){}
        DEBUG_LASTSYNC[colName]=new Date().toISOString();
        fsOnFirstLoad();
      },
      function(err){
        debugLog('error',colName+' listener: '+err.message);
        fsOnFirstLoad(); // ← CRÍTICO: llamar igual para no bloquear el arranque
      }
    );
  }

  // Cuanto historial se trae. El admin necesita mas para los informes; el vendedor
  // trabaja con lo reciente. Asi el volumen deja de crecer para siempre.
  // v9.23: sin mails escritos en el codigo. El rol se recuerda en el equipo desde el ultimo ingreso.
  var _esAdminSes=!!(AUTH_USER&&lg('jrolAdm',null)===AUTH_USER.uid);
  function _hace(n){var d=new Date();d.setDate(d.getDate()-n);return fechaLocal(d);}
  var DESDE_VIS=_hace(_esAdminSes?365:120);
  var DESDE_GIRA=_hace(45);

  safeSnap('contactos',function(snap){
    D.cli=fsSnapToArr(snap);
    normalizarDatos();
    pedirRefresco('contactos');
  });

  safeSnap('visitas',function(snap){
    D.vis=fsSnapToArr(snap);
    pedirRefresco('visitas');
  },function(ref){return ref.where('fecha','>=',DESDE_VIS);});

  safeSnap('comodatos',function(snap){
    D.com=fsSnapToArr(snap);
    pedirRefresco('comodatos');
  });

  safeSnap('gira',function(snap){
    D.gira=fsSnapToArr(snap);
    pedirRefresco('gira');
  },function(ref){return ref.where('fecha','>=',DESDE_GIRA);});

  safeSnap('pedidos',function(snap){
    D.ped=fsSnapToArr(snap);
    pedirRefresco('pedidos');
  },function(ref){return ref.where('fecha','>=',DESDE_VIS);});

  // Las deudas NO se filtran por fecha: una deuda vieja sigue siendo una deuda.
  // El volumen es bajo (un movimiento por venta impaga y uno por pago).
  safeSnap('deudas',function(snap){
    D.deudas=fsSnapToArr(snap);
    pedirRefresco('deudas');
  });

  // recorrido y log: NO se suscriben aca. Ver cargarRecorridoDia() y cargarLogCompleto().

  var USUARIOS_DEFAULT=[
    {id:1,n:'JL',u:'jl',r:'admin',activo:true,creado:'2026-06-01',ua:''},
    {id:2,n:'Jorge',u:'jorge',r:'vendedor',activo:true,creado:'2026-06-01',ua:''}
  ];
  fsDB.collection('usuarios').onSnapshot(function(snap){
    var arr=fsSnapToArr(snap);
    // Reparar usuarios faltantes (cubre tanto coleccion vacia como parcialmente poblada,
    // que es justo lo que paso: el primer vendedor que logueo creo SOLO su propio documento
    // y el listener pisaba D.usrs entero, haciendo desaparecer a JL y al resto)
    var faltantes=USUARIOS_DEFAULT.filter(function(def){return !arr.some(function(a){return a.u===def.u;});});
    if(faltantes.length){
      var batch=fsDB.batch();
      // merge: si el documento existe en el servidor (con su email), no se le borra nada
      faltantes.forEach(function(u){batch.set(fsDB.collection('usuarios').doc(String(u.id)),u,{merge:true});});
      batch.commit().catch(function(e){console.error('reparar usuarios',e);});
      // No hace falta esperar: el propio onSnapshot se va a volver a disparar solo
      // cuando el batch se confirme, y entonces arr ya va a venir completo.
      if(!arr.length){fsOnFirstLoad();return;} // primera carga sin nada todavia: esperar la proxima vuelta
    }
    if(arr.length){D.usrs=arr.map(function(u){u.id=isNaN(u.id)?u.id:Number(u.id);return u;});window._usrsDeLaBase=true;}
    // v9.17: los vendedores dados de baja no aparecen nunca y se borran de la base
    // en cuanto entra el admin (antes se intentaba una sola vez y fallaba si los
    // usuarios todavia no habian cargado).
    var _baja=D.usrs.filter(esVendedorDeBaja);
    if(_baja.length){
      D.usrs=D.usrs.filter(function(u){return !esVendedorDeBaja(u);});
      try{borrarVendedoresDeBaja(_baja);}catch(e){debugLog('error','baja de vendedores: '+e.message);}
    }
    fsOnFirstLoad();
    // Si el usuario logueado fue desactivado o eliminado por el admin, cerrar sesion en el acto
    if(D.user&&FS_READY){
      var me=D.usrs.find(function(x){return x.u===D.user.u;});
      if(!me){toast('Tu usuario fue eliminado','err');doLogout();}
      else if(me.activo===false){toast('Tu usuario fue desactivado','err');doLogout();}
      else{D.user=me;}
    }
    DEBUG_LASTSYNC.usuarios=new Date().toISOString();
    try{bootMarca('usuarios');}catch(e){}
  },function(err){debugLog('error','usuarios: '+err.message);});

  fsDB.collection('config').doc('main').onSnapshot(function(doc){
    if(doc.exists){
      var data=doc.data();
      Object.keys(data).forEach(function(k){D.cfg[k]=data[k];});
      CFG_CARGADA=true; // ya tenemos la config real: recien ahora se puede escribir config
    } else {
      // Primera vez: no existe el doc de config, lo creamos con los valores por defecto
      fsDB.collection('config').doc('main').set(CFG).then(function(){CFG_CARGADA=true;}).catch(function(e){console.error(e);});
    }
    DEBUG_LASTSYNC.config=new Date().toISOString();
    try{bootMarca('config');}catch(e){}
    fsOnFirstLoad();
  },function(err){debugLog('error','config: '+err.message);});
}

function fsArrancarApp(){
  if(typeof bootTimeout!=='undefined')clearTimeout(bootTimeout); // limpiar timeout de seguridad
  document.getElementById('sBoot').classList.remove('on');
  // Con Firebase disponible, manda la sesion real (Firebase Auth), no la guardada en el equipo.
  if(fsDB&&typeof firebase!=='undefined'&&firebase.auth){
    if(AUTH_USER){iniciarSesionApp(AUTH_USER);}
    else{document.getElementById('sLogin').classList.add('on');}
    return;
  }
  // Modo local (sin Firebase): se usa la sesion guardada en este dispositivo
  var ses=lg('jses',null);
  if(ses){
    var fresh=D.usrs.find(function(u){return u.u===ses.u;});
    if(!fresh||fresh.activo===false){
      // El usuario fue eliminado o desactivado desde otro dispositivo: cerrar sesion
      ls('jses',null);
      document.getElementById('sLogin').classList.add('on');
      return;
    }
    D.user=fresh;
    startApp();
  } else {
    document.getElementById('sLogin').classList.add('on');
  }
}

// Refresca la pantalla que esté visible en este momento (vendedor o admin)
// Que colecciones le importan a cada pantalla. Si llega un cambio de una
// coleccion que la pantalla activa no muestra, no se redibuja nada.
var DEPENDE={
  sVH:['contactos','visitas','gira','comodatos','deudas','pedidos'],
  sVC:['contactos'],
  sVE:['contactos','visitas'],
  sVG:['gira','contactos','visitas'],
  sVV:['pedidos','deudas','contactos'],
  sVCo:['comodatos','contactos'],
  sGD:['contactos','visitas','comodatos','pedidos','deudas'],
  sGC:['contactos'],
  sGE:['contactos','visitas'],
  sGV:['visitas','contactos'],
  sGG:['gira','contactos','visitas'],
  sGCo:['comodatos','contactos'],
  sGP:['pedidos','deudas','contactos'],
  sGI:['contactos','visitas','comodatos','pedidos'],
  sGCfg:['contactos','pedidos']
};
var _refTimer=null, _refPend={};
// Junta los avisos que llegan casi al mismo tiempo en un solo redibujado.
function pedirRefresco(coleccion){
  if(!FS_READY)return;
  if(coleccion)_refPend[coleccion]=true;
  if(_refTimer)return;
  _refTimer=setTimeout(function(){
    _refTimer=null;
    var cambiadas=Object.keys(_refPend);
    _refPend={};
    var act=pantallaActiva();
    if(!act)return;
    var dep=DEPENDE[act];
    // Si no se sabe de que depende la pantalla, se redibuja por las dudas
    if(dep&&cambiadas.length&&!cambiadas.some(function(c){return dep.indexOf(c)>=0;}))return;
    refrescarVistaActual();
  },300);
}
function pantallaActiva(){
  var ids=(D.user&&D.user.r==='admin')
    ?['sGD','sGC','sGE','sGV','sGG','sGCo','sGP','sGI','sGCfg']
    :['sVH','sVC','sVE','sVG','sVV','sVCo'];
  for(var i=0;i<ids.length;i++){
    var el=document.getElementById(ids[i]);
    if(el&&el.classList.contains('on'))return ids[i];
  }
  return null;
}
function refrescarVistaActual(){
  if(!D.user)return;
  if(D.user.r==='admin'){
    var activeId=null;
    ['sGD','sGC','sGE','sGV','sGG','sGCo','sGP','sGI','sGCfg'].forEach(function(id){
      var el=document.getElementById(id);if(el&&el.classList.contains('on'))activeId=id;
    });
    var map={sGD:renderGD,sGC:renderGC,sGE:renderGE,sGV:renderGV,sGG:renderGG,sGCo:renderGCo,sGP:renderGP,sGI:renderGI,sGCfg:renderGCfg};
    if(activeId&&map[activeId]){try{map[activeId]();}catch(e){debugLog('error','refresco '+activeId+': '+e.message);}}
  } else {
    var activeIdV=null;
    ['sVH','sVC','sVE','sVG','sVV','sVCo'].forEach(function(id){
      var el=document.getElementById(id);if(el&&el.classList.contains('on'))activeIdV=id;
    });
    var mapV={sVH:renderVH,sVC:renderVC,sVE:renderVE,sVG:renderVG,sVV:renderVV,sVCo:renderVCo};
    if(activeIdV&&mapV[activeIdV]){try{mapV[activeIdV]();}catch(e){debugLog('error','refresco '+activeIdV+': '+e.message);}}
  }
}

// ── PERFIL GERENTE: SOLO LECTURA ──────────────────────────────────────
// Ve todos los datos pero no puede modificar nada. La guarda esta en el punto
// central de escritura: aunque algun boton quede visible, el dato nunca se guarda.
function soloLectura(){
  if(_permitirEtapaGerente)return false;   // el gerente puede mover etapas del embudo
  if(_permitirSaldoGerente)return false;   // y corregir saldos con la administracion
  if(D.user&&D.user.r==='gerente'){
    toast('Perfil Gerente: solo lectura, no se guardan cambios','err');
    return true;
  }
  return false;
}

// ── ESCRITURAS A FIRESTORE (cada una devuelve una promesa real, a diferencia del no-cors anterior) ──
// MODO LOCAL: si fsDB es null (el CDN de Firebase no cargo), las escrituras NO deben crashear.
// Se guarda todo el estado en localStorage y se avisa que quedo pendiente de sincronizar.
function fsGuardaLocal(){
  ls('jc',D.cli);ls('jv',D.vis);ls('jo',D.com);ls('jg',D.gira);ls('jf',D.cfg);ls('ju',D.usrs);ls('jd',D.deudas);
  setSyncDot('error');
  toast('Sin conexion a la base: guardado solo en este dispositivo','err');
  return Promise.resolve();
}
// Ubicacion confirmada de verdad: la marca Y las coordenadas. Antes alcanzaba con la
// marca, y un contacto que la tenia sin coordenadas quedaba trabado: no aparecia en
// el mapa y la ficha escondia el boton de GPS.
function tieneUbicacion(c){return !!(c&&c.gpsOk&&isFinite(c.lat)&&isFinite(c.lng)&&c.lat!==null&&c.lng!==null&&(c.lat||c.lng));}
function fsSetContacto(c){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  // _tipoViejo es una marca temporal de la migracion de categorias: no se guarda
  // Nunca se guarda "ubicacion confirmada" sin coordenadas. Si esta copia no las
  // tiene pero la version mas nueva en memoria si, se conservan (no se pisan).
  if(c.gpsOk&&!tieneUbicacion(c)){
    var fresco=D.cli.find(function(x){return x.id===c.id;});
    if(fresco&&fresco!==c&&tieneUbicacion(fresco)){c.lat=fresco.lat;c.lng=fresco.lng;if(fresco.gpsAcc)c.gpsAcc=fresco.gpsAcc;if(fresco.gpsF)c.gpsF=fresco.gpsF;}
    else c.gpsOk=false;
  }
  if(typeof c.bar==='string')c.bar=canonBarrio(c.bar); // v9.27: un solo nombre por barrio
  var doc={};for(var k in c){if(k!=='_tipoViejo'&&k!=='_barOrig')doc[k]=c[k];}
  return fsDB.collection('contactos').doc(c.id).set(doc)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','contactos write: '+e.message);toast('No se pudo guardar: '+e.message,'err');});
}
function fsDelContacto(id){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('contactos').doc(id).delete()
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','contactos delete: '+e.message);toast('Error al eliminar','err');});
}
function fsSetVisita(v){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('visitas').doc(v.id).set(v)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','visitas write: '+e.message);toast('No se pudo guardar la visita','err');});
}
function fsSetComodato(co){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('comodatos').doc(co.id).set(co)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','comodatos write: '+e.message);toast('No se pudo guardar el comodato','err');});
}
function fsDelComodato(id){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('comodatos').doc(id).delete()
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');});
}
// ── PEDIDOS ───────────────────────────────────────────────────────────
// Un movimiento de cuenta corriente: un cargo (venta que no se cobro) o un pago.
function fsSetDeuda(m){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('deudas').doc(m.id).set(m)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){
      setSyncDot('error');debugLog('error','deuda write: '+e.message);
      // Si las reglas de Firestore todavia no contemplan la coleccion nueva,
      // el error es "permission-denied" y hay que avisarlo con todas las letras:
      // si no, parece que se guardo y no se guardo nada.
      if(String(e.code||'').indexOf('permission')>=0||String(e.message||'').toLowerCase().indexOf('permission')>=0)
        toast('La base rechazo la deuda: falta habilitar la coleccion "deudas" en las reglas de Firestore','err');
      else toast('No se pudo guardar el movimiento de deuda','err');
    });
}
function fsDelDeuda(id){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  return fsDB.collection('deudas').doc(id).delete().catch(function(e){debugLog('error','deuda del: '+e.message);});
}
function fsSetPedido(p){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  return fsDB.collection('pedidos').doc(p.id).set(p)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','pedido write: '+e.message);toast('No se pudo guardar el pedido','err');});
}
function fsDelPedido(id){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  return fsDB.collection('pedidos').doc(id).delete().catch(function(e){debugLog('error','pedido del: '+e.message);});
}
function fsSetGira(g){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  // id sintetico: cid + fecha (un contacto solo puede estar una vez por dia)
  var gid=g.cid+'_'+g.fecha;
  setSyncDot('pending');
  return fsDB.collection('gira').doc(gid).set(g)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');});
}
function fsDelGira(cid,fecha){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  var gid=cid+'_'+fecha;
  setSyncDot('pending');
  return fsDB.collection('gira').doc(gid).delete()
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');});
}
function fsAddLog(entry){
  if(!fsDB){ls('jl_log',D.log);return Promise.resolve();}
  return fsDB.collection('log').doc(entry.id).set(entry).catch(function(e){console.error('log',e);});
}
// Recorrido del vendedor: puntos de rastro. Silencioso, no bloquea.
function fsAddRecorrido(pt){
  if(!fsDB)return Promise.resolve();
  return fsDB.collection('recorrido').doc(pt.id).set(pt).catch(function(e){/* silencioso */});
}
function fsSetUsuario(u){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  setSyncDot('pending');
  // La contrasena NUNCA se guarda en la base: la maneja Firebase Auth encriptada.
  var doc={};for(var k in u){if(k!=='p')doc[k]=u[k];}
  return fsDB.collection('usuarios').doc(String(u.id)).set(doc)
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','usuarios write: '+e.message);toast('No se pudo guardar el usuario','err');});
}
function fsSetConfig(cfg){
  if(soloLectura())return Promise.resolve();
  if(!fsDB)return fsGuardaLocal();
  // CANDADO ANTI-PISADA: si la config real todavia no bajo de Firestore, D.cfg son
  // los valores por defecto del codigo. Escribirlos borraria los mensajes, catalogos
  // y links que configuro el usuario. Preferimos NO guardar antes que perder datos.
  if(!CFG_CARGADA){
    debugLog('warn','Escritura de config BLOQUEADA: la configuracion todavia no cargo desde la base');
    toast('Todavia no cargo la configuracion: espera unos segundos y volve a guardar','err');
    return Promise.resolve();
  }
  setSyncDot('pending');
  return fsDB.collection('config').doc('main').set(cfg,{merge:true})
    .then(function(){setSyncDot('ok');})
    .catch(function(e){setSyncDot('error');debugLog('error','config write: '+e.message);toast('No se pudo guardar la configuracion','err');});
}

// ── MIGRACION UNICA: subir datos que hoy estan solo en localStorage (de pruebas previas) ──

// ════════════════════════════════════════════════════════════════════

// UTILS
function uid(){return Date.now()+Math.random().toString(36).slice(2,5);}
// Si falla localStorage (memoria llena o modo privado) la preferencia no se
// guarda. Se anota en el historial tecnico, sin usar ls() para no hacer bucle.
function ls(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){debugLog('warn','no se pudo guardar "'+k+'" en el dispositivo: '+e.message);}}
function lg(k,d){try{var v=localStorage.getItem(k);return v!=null?JSON.parse(v):d;}catch(e){return d;}}
// Preferencia de vista (lista o tarjetas), por dispositivo. Se cambia desde Contactos
// y aplica a Contactos, Embudo y Gira. La elige cada persona en su celular.
// En celular arranca en modo lista, que pesa 5 veces menos que las tarjetas
// (71 KB contra 366 KB). Si el usuario elige otra cosa, se respeta su eleccion.
var vistaModo=lg('jvista', (typeof window!=='undefined'&&window.innerWidth<900)?'lista':'tarjetas'); // 'tarjetas' | 'lista'
// Cuantas fichas se dibujan por tanda en cada pantalla larga
var PAGINA=40;
var paginas={};                       // {pantalla: cuantas se muestran}
function tope(k){return paginas[k]||PAGINA;}
function verMas(k){
  paginas[k]=tope(k)+PAGINA;
  refrescarVistaActual();
}
function resetPagina(k){paginas[k]=PAGINA;}
// Renglon de "mostrando X de Y" + boton. Va al final de cada lista larga.
function masHTML(k,mostrados,total){
  if(mostrados>=total)return total>PAGINA?'<div style="text-align:center;padding:14px 0 4px;font-size:11px;color:var(--muted)">Los '+total+' contactos estan a la vista</div>':'';
  return '<div style="text-align:center;padding:14px 0 4px">'+
    '<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Mostrando '+mostrados+' de '+total+'</div>'+
    '<button class="btn sec" onclick="verMas(\''+k+'\')" style="margin:0;max-width:260px;margin:0 auto">Ver '+Math.min(PAGINA,total-mostrados)+' mas</button></div>';
}
function setVistaModo(m){vistaModo=m;ls('jvista',m);refrescarVistaActual();}
function botonesVistaHTML(){
  var bl='<button class="vwb'+(vistaModo==='lista'?' on':'')+'" onclick="setVistaModo(\'lista\')" title="Ver en lista"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></button>';
  var bt='<button class="vwb'+(vistaModo==='tarjetas'?' on':'')+'" onclick="setVistaModo(\'tarjetas\')" title="Ver en tarjetas"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></button>';
  return '<div class="vwbg">'+bl+bt+'</div>';
}
function fmt(d){if(!d||d==='')return '--';try{var p=String(d).split('-');if(p.length!==3)return d;return parseInt(p[2])+'/'+parseInt(p[1])+'/'+p[0].slice(2);}catch(e){return d;}}
function dias(d){if(!d)return null;return Math.floor((Date.now()-new Date(d+'T12:00:00'))/86400000);}
// ── Deteccion de inaccion ────────────────────────────────────────────
// Dias de tolerancia sin gestion antes de considerar un contacto "inactivo", por etapa
// Umbrales de inaccion por etapa (dias sin gestion antes de marcar como "sin gestionar").
// Editables desde Config; estos son los valores por defecto.
var UMBRAL_INACCION_DEF={'Nuevo Prospecto':5,'Contactado':7,'Propuesta Enviada':7,'Sin Respuesta':30,'Negociacion':7,'Cliente Activo':30};
var PROXIMA_DIAS_DEF={'Nuevo Prospecto':3,'Contactado':5,'Propuesta Enviada':5,'Sin Respuesta':30,'Negociacion':5,'Cliente Activo':21};
function umbralEtapa(eta){
  if(D.cfg&&D.cfg.umbrales&&D.cfg.umbrales[eta]!=null)return D.cfg.umbrales[eta];
  return UMBRAL_INACCION_DEF[eta]||14;
}
function proximaDias(eta){
  if(D.cfg&&D.cfg.proxDias&&D.cfg.proxDias[eta]!=null)return D.cfg.proxDias[eta];
  return PROXIMA_DIAS_DEF[eta]||7;
}
// Sugiere una fecha de proxima visita segun la etapa, para que ningun contacto quede sin seguimiento agendado.
// Si cae sabado o domingo se corre al lunes, porque la Gira solo muestra Lunes a Viernes.
function sugerirProxima(eta){
  var n=proximaDias(eta);
  var d=new Date();d.setDate(d.getDate()+n);
  if(d.getDay()===6)d.setDate(d.getDate()+2);      // sabado -> lunes
  else if(d.getDay()===0)d.setDate(d.getDate()+1); // domingo -> lunes
  return fechaLocal(d);
}
// Si una fecha (elegida a mano o sugerida) cae sabado/domingo, correrla al lunes.
// La Gira solo muestra Lun-Vie: una entrada en finde quedaria INVISIBLE en la grilla.
function ajustarDiaHabil(f){
  if(!f)return f;
  var d=new Date(f+'T12:00:00');
  if(d.getDay()===6){d.setDate(d.getDate()+2);toast('La fecha caia sabado: se agendo para el lunes','ok');return fechaLocal(d);}
  if(d.getDay()===0){d.setDate(d.getDate()+1);toast('La fecha caia domingo: se agendo para el lunes','ok');return fechaLocal(d);}
  return f;
}
// Dias sin gestion de un contacto, con el mismo criterio en toda la app:
// referencia = ultima visita, o si nunca fue visitado, la fecha de ingreso.
function diasSinGestion(c){
  var ref=c.ul||c.ing;
  return ref?dias(ref):null;
}
// Devuelve la lista de contactos del vendedor en inaccion, ordenada de mas a menos urgente
function calcInaccion(){
  var mc=misContactos();
  var out=[];
  mc.forEach(function(c){
    var eta=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
    if(eta==='No Le Interesa'||eta==='Perdido')return;
    var d=diasSinGestion(c);
    var umb=umbralEtapa(eta);
    if(d===null||d>=umb)out.push({c:c,dias:d,etapa:eta,umbral:umb});
  });
  out.sort(function(a,b){return(b.dias===null?9999:b.dias)-(a.dias===null?9999:a.dias);});
  return out;
}
// ── SEGUIMIENTO PENDIENTE (la segunda visita) ────────────────────────
// El dato duro del negocio: los prospectos que compraron recibieron 2,7 visitas
// y los que no compraron, 1,3. El 71% se visito UNA sola vez y quedo ahi.
// Esta lista junta a los que ya tuvieron su primera visita y estan esperando
// la siguiente, ordenados por los que hace mas tiempo que esperan.
function visitasDe(cid){
  return D.vis.filter(function(v){return v.cid===cid;});
}
function calcSeguimiento(){
  var mc=misContactos();
  var out=[];
  mc.forEach(function(c){
    if(!c.esP)return; // solo prospectos
    var eta=c.etapaEmbudo||'Nuevo Prospecto';
    if(eta==='No Le Interesa'||eta==='Perdido')return;
    var n=visitasDe(c.id).length;
    if(n===0)return;              // sin primera visita todavia
    if(n>=3)return;               // ya viene con seguimiento
    var d=dias(c.ul);
    var venc=c.prox&&c.prox<today(); // tenia fecha agendada y paso
    // Entra si la cita vencio, o si hace mas de 7 dias que no se lo toca
    if(!venc&&(d===null||d<7))return;
    out.push({c:c,visitas:n,dias:d,prox:c.prox||'',vencida:!!venc});
  });
  out.sort(function(a,b){return (b.dias===null?9999:b.dias)-(a.dias===null?9999:a.dias);});
  return out;
}
function verSeguimiento(){
  var lista=calcSeguimiento();
  var h='';
  if(!lista.length){h='<div class="empty">No hay seguimientos pendientes. Muy bien!</div>';}
  else{
    h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Ya los visitaste una vez y estan esperando la siguiente. Agrupados por barrio, empezando por la zona con mas pendientes.</div>';
    agruparPorBarrio(lista).forEach(function(g){
    h+=encabezadoBarrio(g,'seg');
    g.items.forEach(function(it){
      var c=it.c;
      var col=it.dias===null?'var(--red)':it.dias>20?'var(--red)':it.dias>12?'var(--orange)':'var(--yellow)';
      h+='<div class="cc" style="margin-bottom:8px;border-left:4px solid '+col+'">';
      h+='<div style="margin-bottom:8px"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
      if(c.fan)h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
      h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">'+es(c.etapaEmbudo||'')+' &middot; '+it.visitas+' visita'+(it.visitas!==1?'s':'')+' &middot; <span style="color:'+col+'">'+(it.dias===null?'sin fecha':'hace '+it.dias+' dias')+'</span>'+(it.vencida?' &middot; <span style="color:var(--red)">cita vencida</span>':'')+'</div>';
      if(c.dir)h+='<div style="font-size:11px;color:var(--muted)">&#128205; '+es(c.dir)+'</div>';
      h+='</div>';
      h+='<div style="display:flex;gap:6px;flex-wrap:wrap">';
      h+='<button class="sm g" onclick="agregarAGiraRapido(\''+c.id+'\',\'seg\')">+ Gira de hoy</button>';
      h+='<button class="sm" onclick="cMod();abrirVisita(\''+c.id+'\')">Visitar</button>';
      if(c.tel)h+='<button class="sm wa" onclick="envWA(\''+c.id+'\')">WhatsApp</button>';
      h+='</div></div>';
    });
    });
  }
  oMod('Esperando segunda visita ('+lista.length+')',h);
}
function es(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
// Formatea un importe en pesos, con separador de miles.
function plata(n){
  n=Number(n)||0;
  return '$'+n.toLocaleString('es-AR',{maximumFractionDigits:0});
}
// Suma lo facturado por un contacto: sus pedidos entregados (v9.20)
function facturadoDe(cid){
  return sumaPedidos(D.ped.filter(function(p){return p.cid===cid&&pedidoEntregado(p);}));
}
function h2r(h){return parseInt(h.slice(1,3),16)+','+parseInt(h.slice(3,5),16)+','+parseInt(h.slice(5,7),16);}
function toast(m,t){var el=document.getElementById('toast');el.textContent=m;el.className='on';el.style.background=t==='err'?'rgba(248,113,113,.2)':t==='ok'?'rgba(74,222,128,.2)':'rgba(34,211,238,.15)';el.style.color=t==='err'?'var(--red)':t==='ok'?'var(--green)':'var(--cyan)';setTimeout(function(){el.className='';},2500);}
// Exporta filas (array de arrays, primera fila = encabezados) a un .xlsx real.
// Reemplaza el CSV manual: el CSV con comas quedaba todo amontonado en Excel
// configurado en español/Argentina (que usa ; como separador de listas).
function descargarXLSX(filas,nombreArchivo){
  try{
    if(typeof XLSX==='undefined')throw new Error('XLSX no cargó');
    var ws=XLSX.utils.aoa_to_sheet(filas);
    // Autoajustar ancho de columnas segun el contenido mas largo de cada una
    var anchos=filas[0].map(function(_,ci){
      var max=10;
      filas.forEach(function(fila){var v=fila[ci];var l=v==null?0:String(v).length;if(l>max)max=l;});
      return {wch:Math.min(max+2,45)};
    });
    ws['!cols']=anchos;
    var wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,'Datos');
    XLSX.writeFile(wb,nombreArchivo.replace(/\.csv$/i,'')+'.xlsx');
  }catch(e){
    // Fallback: si la libreria no cargo (sin conexion), exportar CSV con ; como separador
    var rows=filas.map(function(fila){return fila.map(function(f){return '"'+String(f==null?'':f).replace(/"/g,'""')+'"';}).join(';');});
    var blob=new Blob(['\ufeff'+rows.join('\n')],{type:'text/csv;charset=utf-8;'});
    var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download=nombreArchivo.replace(/\.xlsx$/i,'')+'.csv';document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  }
}
// Normaliza campos por si llegan registros viejos/incompletos desde Firestore
// Unificacion de categorias de negocio: las viejas se muestran ya como la nueva.
// Se aplica en memoria al cargar (todos lo ven bien) y el admin lo persiste una vez.
var MAPA_TIPOS={
  'Kiosco':'Kiosco/Drugs/Almacén','Drugstore':'Kiosco/Drugs/Almacén','Almacen':'Kiosco/Drugs/Almacén','Almacén':'Kiosco/Drugs/Almacén','Despensa':'Kiosco/Drugs/Almacén',
  'Bar':'Bar/Resto','Restaurante':'Bar/Resto',
  'Club':'Club/Escuela','Escuela':'Club/Escuela'
};
function tipoUnificado(t){return MAPA_TIPOS[t]||t;}
// Migracion unica de categorias: persiste en Firestore los contactos con categoria
// vieja y actualiza el catalogo guardado. Solo la corre el admin, una sola vez.
// Migracion unica: los contactos ya cargados (sin fuente) son de prospeccion directa.
// Persiste el dato en la base para que el filtro y los conteos por fuente los incluyan.
function migrarFuente(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return; // sin la config real no se sabe si ya se hizo: no tocar nada
  if(D.cfg&&D.cfg.fuenteMigrada)return;
  var sinFuente=D.cli.filter(function(c){return !c.fuente;});
  sinFuente.forEach(function(c){
    c.fuente='Prospeccion directa';
    fsSetContacto(c);
  });
  D.cfg.fuenteMigrada=true;
  fsSetConfig({fuenteMigrada:true}); // solo el dato que cambia, nunca toda la config
  if(sinFuente.length)logEvento('edicion','','','Fuente asignada a contactos existentes: '+sinFuente.length+' como Prospeccion directa','','');
}
// Migracion unica: "Instagram" paso a llamarse "Redes Sociales" (mismo significado,
// pero ahora tambien excluye el paso de confirmar GPS al terminar una visita).
function migrarInstagramARedesSociales(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return; // sin la config real no se sabe si ya se hizo: no tocar nada
  if(!D.cfg.fuentes)D.cfg.fuentes=CFG.fuentes.slice();
  if(D.cfg&&D.cfg.instagramMigrado)return;
  var afectados=D.cli.filter(function(c){return c.fuente==='Instagram';});
  afectados.forEach(function(c){c.fuente='Redes Sociales';fsSetContacto(c);});
  var idx=D.cfg.fuentes.indexOf('Instagram');
  if(idx>=0){D.cfg.fuentes[idx]='Redes Sociales';}
  else if(D.cfg.fuentes.indexOf('Redes Sociales')<0){D.cfg.fuentes.unshift('Redes Sociales');}
  D.cfg.instagramMigrado=true;
  fsSetConfig({fuentes:D.cfg.fuentes,instagramMigrado:true}); // solo lo que cambia
  if(afectados.length)logEvento('edicion','','','Fuente renombrada: Instagram -> Redes Sociales en '+afectados.length+' contactos','','');
}
// Migracion unica: contactos que quedaron con la etapa "Cliente Activo" pero que
// por dentro seguian marcados como prospecto (se les cambio la etapa desde el
// desplegable de la visita, que antes no hacia la conversion). Sin esto no
// aparecen en el filtro Clientes, ni en el dashboard, ni en la exportacion.
function migrarClientesActivos(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return; // sin la config real no se sabe si ya se hizo: no tocar nada
  if(D.cfg&&D.cfg.clientesActivosMigradoV>=1)return;
  var arreglados=D.cli.filter(function(c){return c.esP&&c.etapaEmbudo==='Cliente Activo'&&!c.eliminado;});
  arreglados.forEach(function(c){c.esP=false;fsSetContacto(c);});
  D.cfg.clientesActivosMigradoV=1;
  fsSetConfig({clientesActivosMigradoV:1});
  if(arreglados.length){
    logEvento('conversion','','','Convertidos a Cliente: '+arreglados.length+' contactos que tenian la etapa Cliente Activo pero seguian como prospecto','Prospecto','Cliente Activo');
    toast(arreglados.length+' contactos pasaron a Cliente','ok');
  }
}
// Repara la inconsistencia que dejo el bug viejo: contactos con etapa de
// prospecto pero marcados por dentro como clientes. Pasaba porque poner
// "Cliente Activo" convertia pero volver atras no revertia, asi que quedaban
// trabados contando como clientes para siempre (Kiosco vale, 6yS).
// Solo toca a los que nunca registraron una compra: al que compro no se lo mueve.
// Los freezers que ya estaban entregados antes de la 8.0 quedaron sin la carga
// inicial registrada, asi que la regla de los 45 dias los contaba desde su
// fecha de ingreso (meses atras) y los mandaba a prospecto una semana despues
// de haberles instalado el equipo. Se les pone la fecha de entrega como primer
// pedido, que es lo que realmente paso.
function migrarCargaInicial(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  if(D.cfg&&D.cfg.cargaInicialV>=1)return;
  var arreglados=[];
  (D.com||[]).forEach(function(co){
    if(estadoComodato(co)!=='activo'||!co.fe)return;
    var c=D.cli.find(function(x){return x.id===co.cid;});
    if(!c||c.eliminado)return;
    if(c.uv)return;                       // ya tiene un pedido registrado: no se toca
    c.uv=co.fe;
    c.esP=false;
    if(!c.etapaEmbudo||c.etapaEmbudo!=='Cliente Activo')c.etapaEmbudo='Cliente Activo';
    c._modBy='Sistema';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    co.cargaInicial=true;fsSetComodato(co);
    arreglados.push(c.nm);
    logEvento('venta',c.id,c.nm,'Carga inicial registrada como primer pedido (freezer entregado el '+fmt(co.fe)+')','','');
  });
  D.cfg.cargaInicialV=1;
  fsSetConfig({cargaInicialV:1});
  if(arreglados.length)toast(arreglados.length+' cliente'+(arreglados.length!==1?'s':'')+' con freezer: se registro su carga inicial','ok');
}
// Limpia de la base la marca vieja "deudor si/no". Quedaron contactos
// marcados sin ningun movimiento cargado: figuraban como deudores y en Ventas
// no les aparecia nada. El saldo real es el unico dato valido.
function limpiarMarcaDeudorVieja(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  if(D.cfg&&D.cfg.deuLimpiadaV>=1)return;
  var conMarca=D.cli.filter(function(c){return c.deu!==undefined;});
  conMarca.forEach(function(c){delete c.deu;fsSetContacto(c);});
  D.cfg.deuLimpiadaV=1;
  fsSetConfig({deuLimpiadaV:1});
  if(conMarca.length)logEvento('edicion','','','Se limpio la marca vieja de deudor en '+conMarca.length+' contactos','','');
}
// Las sucursales cargadas antes de la 9.4 quedaron todas con el mismo nombre.
// Se les suma la calle para poder distinguirlas. Solo toca las que hoy se
// llaman exactamente "<padre> - Sucursal" y tienen direccion cargada: si Jorge
// le puso un nombre propio a alguna, no se la pisa.
function migrarNombresSucursal(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  if(D.cfg&&D.cfg.nombresSucV>=1)return;
  var cambiados=[];
  D.cli.forEach(function(c){
    if(!c.sucursalDe||c.eliminado)return;
    var p=D.cli.find(function(x){return x.id===c.sucursalDe;});
    if(!p)return;
    var generico=(p.nm||'')+' - Sucursal';
    if((c.nm||'').trim()!==generico)return;      // ya tiene nombre propio
    if(!(c.dir||'').trim())return;               // sin calle no se puede distinguir
    var nuevo=nombreSucursal(p.nm,c.dir);
    if(nuevo===c.nm)return;
    c.nm=nuevo;
    c._modBy='Sistema';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    // El comodato guarda una copia del nombre para mostrar: se pone al dia
    (D.com||[]).forEach(function(co){if(co.cid===c.id&&co.cnm!==nuevo){co.cnm=nuevo;fsSetComodato(co);}});
    cambiados.push(nuevo);
  });
  D.cfg.nombresSucV=1;
  fsSetConfig({nombresSucV:1});
  if(cambiados.length){
    logEvento('edicion','','','Sucursales renombradas con su calle: '+cambiados.length,'','');
    toast(cambiados.length+' sucursales ahora llevan su calle en el nombre','ok');
  }
}
function repararEsP(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  var rotos=D.cli.filter(function(c){
    if(c.esP||c.eliminado)return false;
    var eta=c.etapaEmbudo||'';
    if(!eta||eta==='Cliente Activo')return false;   // coherente: es cliente
    if(c.uv)return false;                            // tiene compras: no se toca
    return !D.ped.some(function(p){return p.cid===c.id;});
  });
  if(!rotos.length)return;
  rotos.forEach(function(c){
    c.esP=true;
    c._modBy='Sistema';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    logEvento('etapa',c.id,c.nm,'Corregido: figuraba como cliente pero su etapa era '+(c.etapaEmbudo||'?')+' y nunca registro una compra','Cliente Activo',c.etapaEmbudo||'');
  });
  toast(rotos.length+(rotos.length===1?' contacto trabado como cliente se corrigio':' contactos trabados como clientes se corrigieron'),'ok');
}
// Freezers a retirar: entregados, en un contacto que hace mas dias que el
// plazo configurado que no registra un pedido. Usa el mismo plazo que la regla
// de recaida, porque es la misma decision comercial.
function freezersARetirar(){
  var lim=diasRecaida();
  var out=[];
  (D.com||[]).forEach(function(co){
    if(estadoComodato(co)!=='activo')return;
    var c=D.cli.find(function(x){return x.id===co.cid;});
    if(!c||c.eliminado)return;
    if(D.user&&D.user.r==='vendedor'&&c.vend!==D.user.n)return;
    var ref=c.uv||co.fe||c.ing;      // ultimo pedido; si nunca hubo, desde que se entrego
    if(!ref)return;
    var d=dias(ref);
    if(d===null||d<lim)return;
    out.push({c:c,co:co,dias:d,desde:ref,nunca:!c.uv});
  });
  out.sort(function(a,b){return b.dias-a.dias;});
  return out;
}
function retirarDesdePanel(coid){
  retCo(coid);
  verRetiros();
}
function verRetiros(){
  var lista=freezersARetirar();
  var lim=diasRecaida();
  var h='';
  if(!lista.length){h='<div class="empty">Ningun freezer para retirar. Todos los equipos estan trabajando.</div>';}
  else{
    h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Tienen nuestro freezer y hace mas de '+lim+' dias que no pasan un pedido. Agrupados por barrio, del que mas tiempo lleva al que menos.</div>';
    agruparPorBarrio(lista).forEach(function(g){
      h+=encabezadoBarrio(g,'ret');
      g.items.forEach(function(it){
        var c=it.c;
        h+='<div class="cc" style="margin-bottom:8px;border-left:4px solid var(--red)">';
        h+='<div style="margin-bottom:8px"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
        if(c.dir)h+='<div style="font-size:11px;color:var(--muted)">&#128205; '+es(c.dir)+'</div>';
        h+='<div style="font-size:11px;color:var(--red);font-weight:700">Freezer '+(it.co.nro?'#'+es(it.co.nro):'sin N°')+(it.co.marca?' · '+es(it.co.marca):'')+'</div>';
        h+='<div style="font-size:11px;color:var(--muted)">'+(it.nunca?'Nunca registro un pedido · entregado el '+fmt(it.desde):'Ultimo pedido: '+fmt(it.desde))+' · hace '+it.dias+' dias</div>';
        var salR=saldoDe(c.id);
        if(salR>0)h+='<div style="font-size:11px;color:var(--red);font-weight:800;margin-top:2px">&#9888; Ademas debe '+plata(salR)+'</div>';
        h+='</div>';
        h+='<div style="display:flex;gap:6px;flex-wrap:wrap">';
        h+='<button class="sm g" onclick="agregarAGiraRapido(\''+c.id+'\',\'ret\')">+ Gira para retirar</button>';
        h+='<button class="sm" onclick="cMod();abrirVisita(\''+c.id+'\')">Visitar</button>';
        if(c.tel)h+='<button class="sm wa" onclick="envWA(\''+c.id+'\')">WhatsApp</button>';
        h+='<button class="sm" onclick="retirarDesdePanel(\''+it.co.id+'\')" style="color:var(--orange)">Ya lo retire</button>';
        h+='</div></div>';
      });
    });
  }
  oMod('Freezers a retirar ('+lista.length+')',h);
}
// ── REGLA: cliente sin pedido vuelve a prospecto ─────────────────────
// Un contacto es Cliente Activo porque COMPRA. Si pasa mucho tiempo sin un
// pedido registrado deja de serlo y vuelve al embudo como prospecto en
// Negociacion, para trabajarlo de nuevo. Apenas se le carga un pedido vuelve
// a ser cliente solo (eso ya lo hace guardarPedido).
// Referencia: la fecha del ultimo pedido. Si nunca se le registro ninguno se
// usa la fecha de ingreso, para no castigar al cliente recien dado de alta.
var DIAS_RECAIDA_DEF=45;
function diasRecaida(){
  var n=D.cfg&&D.cfg.diasRecaida;
  return (n!=null&&!isNaN(n)&&n>0)?n:DIAS_RECAIDA_DEF;
}
// Lista de clientes que hoy caerian con el plazo configurado. Se usa tanto
// para aplicar la regla como para mostrar el impacto en Config antes de nada.
// Fecha en que se le entrego el freezer que hoy tiene puesto (el mas reciente).
function fechaFreezerPuesto(cid){
  var fs=(D.com||[]).filter(function(co){return co.cid===cid&&estadoComodato(co)==='activo'&&co.fe;})
    .map(function(co){return co.fe;}).sort();
  return fs.length?fs[fs.length-1]:'';
}
// Desde cuando se cuenta la inactividad de un cliente:
//   1) su ultimo pedido;
//   2) si nunca compro, la fecha en que se le puso el freezer (poner un equipo
//      es empezar de cero: no se puede castigar por lo que paso antes);
//   3) si tampoco hay freezer, la fecha de ingreso.
function refInactividad(c){
  var lp=ultimoPedidoVigente(c.id),u=c.uv||'';
  var ult=lp>u?lp:u;
  return ult||fechaFreezerPuesto(c.id)||c.ing;
}
function clientesEnRecaida(){
  var lim=diasRecaida();
  return D.cli.filter(function(c){
    if(c.esP||c.eliminado)return false;
    var ref=refInactividad(c);
    if(!ref)return false;            // sin ninguna fecha no hay como juzgarlo: no se toca
    var d=dias(ref);
    return d!==null&&d>=lim;
  });
}
function revisarClientesInactivos(){
  return;   // v9.23: un cliente ya no vuelve a prospecto: queda INACTIVO (ver clienteInactivo)
  if(!D.user||D.user.r!=='admin')return;   // una sola cabeza escribe, para no duplicar
  if(!CFG_CARGADA)return;                  // sin la config real no se sabe el plazo elegido
  var lista=clientesEnRecaida();
  if(!lista.length)return;
  var lim=diasRecaida();
  lista.forEach(function(c){
    var ref=refInactividad(c);
    var fz=fechaFreezerPuesto(c.id);
    var motivo=c.uv?('sin pedidos desde '+fmt(c.uv)):(fz?('nunca registro un pedido, freezer puesto el '+fmt(fz)):('nunca registro un pedido, ingreso '+fmt(c.ing)));
    c.esP=true;c.etapaEmbudo='Negociacion';
    c._modBy='Sistema';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    logEvento('etapa',c.id,c.nm,'Volvio a prospecto por la regla de '+lim+' dias ('+motivo+')','Cliente Activo','Negociacion');
  });
  toast(lista.length+(lista.length===1?' cliente volvio':' clientes volvieron')+' a prospecto: '+lim+' dias sin pedido','ok');
}
// Los productos que ya estaban guardados en la base no tienen los campos de
// fraccion. Se los copiamos del catalogo por defecto, respetando lo que Jorge
// haya editado (nombres, precios y sabores no se tocan).
// Actualiza el catalogo GUARDADO en la base con la lista del 21/09/2026.
// Clave: Jorge ya corrigio a mano sabores y abreviaciones, asi que de cada
// producto se pisan solo precio, presentacion, fraccion y linea. El nombre y
// los sabores quedan como el los dejo.
function migrarPreciosSet26(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  if(D.cfg&&D.cfg.preciosSet26>=2)return;
  var ps=D.cfg.productos;
  if(!ps||!ps.length){                       // nunca edito el catalogo: usa el nuevo por defecto
    D.cfg.preciosSet26=2;fsSetConfig({preciosSet26:2});return;
  }
  var def={};PRODUCTOS_DEF.forEach(function(p){def[p.id]=p;});
  var tocados=0,bajas=[],altas=[];
  // 1. Actualizar los que siguen vigentes
  ps.forEach(function(p){
    var d=def[p.id];
    if(!d)return;
    var antes=Number(p.p||0);
    p.p=d.p; p.u=d.u; p.linea=d.linea;
    if(d.fr>1){p.fr=d.fr;p.fu=d.fu;}else{delete p.fr;delete p.fu;}
    if(d.baja)p.baja=true;else delete p.baja;
    if(antes!==d.p)tocados++;
  });
  // 2. Sacar los que ya no estan en la lista
  var idsDef={};PRODUCTOS_DEF.forEach(function(p){idsDef[p.id]=true;});
  var quedan=ps.filter(function(p){
    if(idsDef[p.id])return true;
    bajas.push(p.n);return false;
  });
  // 3. Sumar SOLO los que son nuevos en esta lista. Si un producto no esta en
  // el catalogo es porque Jorge lo borro a proposito (por ejemplo fusiono los
  // dos escoceses en uno): la migracion no le deshace esa decision.
  var NUEVOS_SET26=['p23'];   // Pote Arandanos Banados x12
  NUEVOS_SET26.forEach(function(id){
    var d=def[id];
    if(d&&!quedan.some(function(p){return p.id===id;})){
      quedan.push(JSON.parse(JSON.stringify(d)));
      altas.push(d.n);
    }
  });
  D.cfg.productos=quedan;
  D.cfg.preciosSet26=2;
  fsSetConfig({productos:quedan,preciosSet26:2});
  var det=[];
  if(tocados)det.push(tocados+' precios');
  if(altas.length)det.push(altas.length+' alta'+(altas.length!==1?'s':''));
  if(bajas.length)det.push(bajas.length+' baja'+(bajas.length!==1?'s':''));
  logEvento('edicion','','','Lista de precios 21/09/2026 aplicada: '+(det.join(' · ')||'sin cambios')+(altas.length?' · altas: '+altas.join(', '):'')+(bajas.length?' · bajas: '+bajas.join(', '):''),'','');
  toast('Lista de precios actualizada: '+(det.join(' · ')||'sin cambios'),'ok');
}
function migrarFraccionProductos(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return;
  if(D.cfg&&D.cfg.fraccionMigradaV>=1)return;
  var ps=D.cfg.productos;
  if(ps&&ps.length){
    var def={};PRODUCTOS_DEF.forEach(function(p){def[p.id]=p;});
    var n=0;
    ps.forEach(function(p){
      if(p.fr!==undefined)return;          // ya lo tiene o Jorge lo definio
      var d=def[p.id];
      if(d&&d.fr){p.fr=d.fr;p.fu=d.fu;n++;}
    });
    if(n){D.cfg.productos=ps;fsSetConfig({productos:ps,fraccionMigradaV:1});}
    else fsSetConfig({fraccionMigradaV:1});
  } else {
    fsSetConfig({fraccionMigradaV:1});     // usa PRODUCTOS_DEF, que ya viene con fraccion
  }
  D.cfg.fraccionMigradaV=1;
}
function migrarCategorias(){
  if(!D.user||D.user.r!=='admin')return;
  if(!CFG_CARGADA)return; // sin la config real no se sabe si ya se hizo: no tocar nada
  // La marca lleva version: si se suman categorias al mapa, se sube el numero y vuelve a correr.
  var VER_MIGRACION=2;
  if(D.cfg&&D.cfg.tiposMigradosV>=VER_MIGRACION)return; // ya se hizo esta version
  var cambiados=D.cli.filter(function(c){return c._tipoViejo;});
  // Persistir contactos que cambiaron de categoria
  D.cli.forEach(function(c){
    if(c._tipoViejo){delete c._tipoViejo;fsSetContacto(c);}
  });
  // Actualizar el catalogo guardado: sacar las viejas, sumar las nuevas
  var viejas=Object.keys(MAPA_TIPOS);
  var nuevas=['Kiosco/Drugs/Almacén','Bar/Resto','Club/Escuela','Salón/Catering'];
  var lista=(D.cfg.tipos||[]).filter(function(t){return viejas.indexOf(t)<0;});
  nuevas.forEach(function(t){if(lista.indexOf(t)<0)lista.push(t);});
  // Ordenar dejando "Otro" al final
  lista.sort(function(a,b){if(a==='Otro')return 1;if(b==='Otro')return -1;return a.localeCompare(b);});
  D.cfg.tipos=lista;
  D.cfg.tiposMigradosV=VER_MIGRACION;
  fsSetConfig({tipos:lista,tiposMigradosV:VER_MIGRACION}); // solo lo que cambia
  if(cambiados.length)logEvento('edicion','','','Categorias unificadas: '+cambiados.length+' contactos actualizados','','');
}
// Borra de la base las contrasenas en texto plano que quedaron del sistema viejo.
// Ahora las maneja Firebase Auth encriptadas: no deben existir mas aca.
function limpiarPassViejas(){
  if(!D.user||D.user.r!=='admin')return;
  var conPass=D.usrs.filter(function(u){return u.p!==undefined;});
  if(!conPass.length)return;
  conPass.forEach(function(u){
    delete u.p;
    if(!u.email&&EMAILS_USUARIOS[u.u])u.email=EMAILS_USUARIOS[u.u];
    fsSetUsuario(u);
  });
  logEvento('usuario','','','Contrasenas en texto plano eliminadas de la base ('+conPass.length+')','','');
}
function normalizarDatos(){
  if(!Array.isArray(D.deudas))D.deudas=[];
  D.cli.forEach(function(c){if(c.tipo&&MAPA_TIPOS[c.tipo]){c._tipoViejo=c.tipo;c.tipo=MAPA_TIPOS[c.tipo];}});
  try{unificarBarriosEnMemoria();}catch(e){debugLog('error','barrios: '+e.message);}
  D.cli.forEach(function(c){if(!c.etapaEmbudo||c.etapaEmbudo==='')c.etapaEmbudo=c.esP?'Nuevo Prospecto':'Cliente Activo';if(!c.uv)c.uv='';if(!c.ex)c.ex={};if(c.deu!==undefined)delete c.deu;if(!c.ing)c.ing='';if(!c.vend)c.vend='';if(!c.prods)c.prods=[];if(!c.prov)c.prov='';if(!c.ciu)c.ciu='';if(c.agendado===undefined)c.agendado=false;if(!c.tel2)c.tel2='';if(!c.email)c.email='';if(c.eliminado===undefined)c.eliminado=false;if(!c.fuente)c.fuente=c.esP?'Prospeccion directa':'';});
  D.usrs.forEach(function(u){if(u.activo===undefined)u.activo=true;if(!u.creado)u.creado='';if(!u.ua)u.ua='';});
  if(!D.cfg.msgPedido)D.cfg.msgPedido='Hola {nombre}! Te escribo de parte de Sei Tu Helados. Nos podés pasar el pedido de {negocio}? Gracias!';
  if(!D.cfg.metaFreezers)D.cfg.metaFreezers=80;
  if(!D.cfg.msgLinks)D.cfg.msgLinks={};
}
function cFoto(file,cb){var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){var cv=document.createElement('canvas');var mx=800;var rt=Math.min(mx/i.width,mx/i.height,1);cv.width=Math.round(i.width*rt);cv.height=Math.round(i.height*rt);cv.getContext('2d').drawImage(i,0,0,cv.width,cv.height);cb(cv.toDataURL('image/jpeg',.68));};i.src=r.result;};r.readAsDataURL(file);}
// CHIPS
function ch(id,lbl,grp,multi,cls){return '<span class="ch'+(cls?' '+cls:'')+'" data-id="'+es(id)+'" data-g="'+grp+'" onclick="tc(this,'+(multi?'true':'false')+')" style="cursor:pointer">'+es(lbl)+'</span>';}
function tc(el,m){if(!m){document.querySelectorAll('[data-g="'+el.getAttribute('data-g')+'"]').forEach(function(e){e.classList.remove('on');});}el.classList.toggle('on');}
function gc(g){var e=document.querySelector('[data-g="'+g+'"].on');return e?e.getAttribute('data-id'):'';}
function gcs(g){var r=[];document.querySelectorAll('[data-g="'+g+'"].on').forEach(function(e){r.push(e.getAttribute('data-id'));});return r;}
function sc(g,v){document.querySelectorAll('[data-g="'+g+'"]').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-id')===v);});}
// SYNC
// AUTH
// ── AUTENTICACION REAL (Firebase Auth) ────────────────────────────────
// Los usuarios entran con su nombre de usuario de siempre; la app lo traduce
// al email de la cuenta. Las contrasenas las maneja Google encriptadas:
// NUNCA se guardan en la base de datos ni en este archivo.
// v9.23: ya no hay mails escritos en el codigo: cada usuario tiene su email
// guardado en su ficha de la base (Config > Usuarios). En un celular nuevo,
// la primera vez se entra con el email; despues alcanza con el usuario.
var EMAILS_USUARIOS={'jorge':'jledes.tf@gmail.com'};   // solo para fichas viejas sin email: al entrar se guarda en su ficha
// Traduce lo que se escribio en el login a un email. Si ya es un email, lo usa tal cual
// (asi un usuario nuevo puede entrar sin tocar el codigo).
function emailDeUsuario(u){
  var k=String(u||'').trim().toLowerCase();
  if(EMAILS_USUARIOS[k])return EMAILS_USUARIOS[k];
  if(k.indexOf('@')>0)return k;
  // Usuario creado desde el panel: puede tener el email guardado en su ficha
  var us=D.usrs.find(function(x){return x.u===k;});
  if(us&&us.email)return us.email;
  return null;
}
function msgErrorAuth(cod){
  switch(cod){
    case 'auth/user-not-found':return 'Este usuario todavia no esta dado de alta en el sistema nuevo. Avisale al administrador.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':return 'Usuario o contrasena incorrectos.';
    case 'auth/invalid-email':return 'El usuario no es valido.';
    case 'auth/user-disabled':return 'Este usuario esta desactivado.';
    case 'auth/too-many-requests':return 'Demasiados intentos fallidos. Espera unos minutos y volve a probar.';
    case 'auth/network-request-failed':return 'Sin conexion a internet. Revisa los datos o el WiFi.';
    default:return 'No se pudo ingresar ('+(cod||'error')+'). Proba de nuevo.';
  }
}
function doLogin(){
  var u=document.getElementById('lU').value.trim();
  var p=document.getElementById('lP').value.trim();
  var e=document.getElementById('lErr');e.style.display='none';
  if(!u||!p){e.textContent='Ingresa usuario y contrasena.';e.style.display='block';return;}

  // Sin Firebase (modo local): solo se puede entrar si este dispositivo ya tenia sesion iniciada.
  if(!fsDB||typeof firebase==='undefined'||!firebase.auth){
    var ses=lg('jses',null);
    if(ses&&ses.u===u.toLowerCase()){
      D.user=ses;startApp();
      toast('Sin conexion: trabajando con los datos de este dispositivo','err');
    } else {
      e.textContent='Sin conexion a internet. Para entrar la primera vez en este dispositivo se necesita conexion.';
      e.style.display='block';
    }
    return;
  }

  var email=emailDeUsuario(u);
  if(!email){e.textContent='Usuario desconocido. Si es la primera vez en este celular, entrá con tu email completo.';e.style.display='block';return;}

  var btn=document.querySelector('#sLogin .btn');
  if(btn){btn.disabled=true;btn.textContent='Ingresando...';}
  function restaurarBoton(){if(btn){btn.disabled=false;btn.textContent='Ingresar';}}

  firebase.auth().signInWithEmailAndPassword(email,p)
    .then(function(){
      // La sesion quedo abierta: onAuthStateChanged levanta los datos y arranca la app
      restaurarBoton();
      document.getElementById('lP').value='';
    })
    .catch(function(err){
      restaurarBoton();
      debugLog('error','Login: '+err.code);
      e.textContent=msgErrorAuth(err.code)+' (cuenta: '+email+')';   // v9.25: para saber con que email intento
      e.style.display='block';
    });
}
// Una vez autenticado en Firebase, ubica el registro del usuario (rol, nombre, permisos)
// y arranca la app. Se llama cuando ya cargaron los datos.
// Cualquiera puede pedir el email de restablecimiento desde el login,
// sirve tanto para recuperar la contrasena como para cambiarla.
function olvideContrasena(){
  var u=document.getElementById('lU').value.trim();
  var e=document.getElementById('lErr');
  if(!u){e.textContent='Escribi primero tu usuario y volve a tocar el link.';e.style.display='block';return;}
  var email=emailDeUsuario(u);
  if(!email){e.textContent='Usuario desconocido. Escribi tu usuario o tu email completo.';e.style.display='block';return;}
  if(typeof firebase==='undefined'||!firebase.auth){e.textContent='Se necesita conexion a internet.';e.style.display='block';return;}
  firebase.auth().sendPasswordResetEmail(email).then(function(){
    e.style.display='none';
    oMod('Email enviado','<div style="font-size:14px;margin-bottom:10px">Te mandamos un email a <b style="color:var(--cyan)">'+es(email)+'</b> con un link para elegir una contrasena nueva.</div><div style="font-size:12px;color:var(--muted)">Si no lo ves, fijate en la carpeta de spam. El link vence en unas horas.</div>');
  }).catch(function(err){
    e.textContent=msgErrorAuth(err.code);e.style.display='block';
  });
}
function iniciarSesionApp(fbUser){
  if(!fbUser)return;
  var mail=(fbUser.email||'').toLowerCase();
  var usr=buscarUsuarioDeCuenta(fbUser);   // v9.24: por uid, por el email de la ficha o por compatibilidad
  // v9.23: si los usuarios de la base todavia no llegaron, se espera un poco antes de rechazar
  if(!usr&&!window._usrsDeLaBase&&(iniciarSesionApp._esperas||0)<12){
    iniciarSesionApp._esperas=(iniciarSesionApp._esperas||0)+1;
    setTimeout(function(){iniciarSesionApp(fbUser);},1000);
    return;
  }
  if(usr&&usr.r==='admin'&&fbUser.uid)ls('jrolAdm',fbUser.uid);
  if(usr)completarFichaUsuario(usr,fbUser);   // v9.24: guarda email y uid en su ficha
  if(!usr){
    var e=document.getElementById('lErr');
    if(e){e.textContent='La cuenta '+mail+' no está asignada a ningún usuario del CRM. El administrador tiene que cargar este email en Config › Usuarios (botón "Email").';e.style.display='block';}
    document.getElementById('sBoot').classList.remove('on');
    document.getElementById('sLogin').classList.add('on');
    firebase.auth().signOut();
    return;
  }
  if(usr.activo===false){
    var e2=document.getElementById('lErr');
    if(e2){e2.textContent='Este usuario esta desactivado.';e2.style.display='block';}
    document.getElementById('sBoot').classList.remove('on');
    document.getElementById('sLogin').classList.add('on');
    firebase.auth().signOut();
    return;
  }
  usr.ua=new Date().toISOString();
  D.user=usr;
  ls('jses',D.user);
  fsSetUsuario(usr);
  document.getElementById('sBoot').classList.remove('on');
  document.getElementById('sLogin').classList.remove('on');
  startApp();
}
function startApp(){
  document.getElementById('sLogin').classList.remove('on');
  try{purgarPapeleraVieja();}catch(e){debugLog('error','purgar papelera: '+e.message);} // limpia lo que lleva +30 dias en la papelera (solo admin)
  try{migrarCategorias();}catch(e){debugLog('error','migrar categorias: '+e.message);}    // unifica categorias de negocio una sola vez (solo admin)
  try{migrarFuente();}catch(e){debugLog('error','migrar fuente: '+e.message);}        // marca los contactos existentes como Prospeccion directa (solo admin)
  try{migrarInstagramARedesSociales();}catch(e){debugLog('error','migrar Instagram: '+e.message);} // renombra Instagram -> Redes Sociales (solo admin)
  try{migrarClientesActivos();}catch(e){debugLog('error','migrar clientes activos: '+e.message);} // convierte los que tenian la etapa pero seguian como prospecto
  try{migrarNombresSucursal();}catch(e){debugLog('error','renombrar sucursales: '+e.message);}     // las sucursales pasan a llevar su calle
  try{limpiarMarcaDeudorVieja();}catch(e){debugLog('error','limpiar marca de deudor: '+e.message);}   // saca el si/no viejo de deudor
  try{migrarCargaInicial();}catch(e){debugLog('error','carga inicial: '+e.message);}         // la entrega del freezer cuenta como primer pedido
  try{repararEsP();}catch(e){debugLog('error','reparar clientes trabados: '+e.message);}                // destraba los que quedaron como clientes por el bug viejo
  try{migrarFraccionProductos();}catch(e){debugLog('error','fraccion de productos: '+e.message);}
  try{migrarPreciosSet26();}catch(e){debugLog('error','lista de precios: '+e.message);}
  try{migrarCatalogoPlanilla();}catch(e){debugLog('error','catalogo planilla: '+e.message);}
  try{migrarCatalogoV2();}catch(e){debugLog('error','catalogo v2: '+e.message);}
  try{migrarPedidosAlCatalogo();}catch(e){debugLog('error','pedidos al catalogo: '+e.message);}       // lista de precios del 21/09/2026   // suma la fraccion al catalogo ya guardado
  try{sincronizarClientesConPedidos();}catch(e){debugLog('error','clientes con pedido: '+e.message);}
  try{revisarClientesInactivos();}catch(e){debugLog('error','regla de clientes inactivos: '+e.message);}
  setTimeout(function(){try{migrarProspeccionMiercoles();}catch(e){debugLog('error','prospeccion miercoles: '+e.message);}},3000);
  setTimeout(function(){try{migrarBajaVendedores();}catch(e){debugLog('error','baja de vendedores: '+e.message);}},3500);
  setTimeout(function(){try{migrarRutaAB();}catch(e){debugLog('error','ruta A/B: '+e.message);}},4000);
  setTimeout(function(){try{restaurarClientesDeLaRegla();}catch(e){debugLog('error','clientes de la regla: '+e.message);}},4300);
  setTimeout(function(){try{migrarGestionesAuto();}catch(e){debugLog('error','gestiones auto: '+e.message);}},4600);
  setTimeout(function(){try{migrarBarrios();}catch(e){debugLog('error','unificar barrios: '+e.message);}},4900);
  // cliente sin pedido en X dias vuelve a prospecto (solo admin)
  // Aviso de backup: se espera unos segundos para que la config real ya haya
  // bajado (si no, parece que nunca se hizo un backup y avisaria de mas).
  setTimeout(function(){try{if(CFG_CARGADA)chequearAvisoBackup();}catch(e){debugLog('error','aviso de backup: '+e.message);}},4000);
  try{limpiarPassViejas();}catch(e){debugLog('error','limpiar contrasenas viejas: '+e.message);}   // borra de la base las contrasenas en texto plano
  if(D.user.r==='gerente'||D.user.r==='admin'){
    document.getElementById('sGerente').classList.add('on');
    document.getElementById('vNav').style.display='none';
    var mu=document.getElementById('gMobUser');if(mu)mu.textContent=D.user.n;
    var su=document.getElementById('gSideUserNm');if(su)su.textContent=D.user.n+' · '+(D.user.r==='gerente'?'Gerente':'Admin');
    var bCfg=document.getElementById('gbCfg');if(bCfg)bCfg.style.display=(D.user.r==='gerente'?'none':'flex');
    renderVendBtns();
    gSecActual='D';
    renderGD();
  } else {
    document.getElementById('sVen').classList.add('on');
    document.getElementById('vNav').style.display='flex';
    document.getElementById('vNm').textContent='Hola, '+D.user.n+'!';
    document.getElementById('vDt').textContent=new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
    renderVH();
    // Iniciar en tab ejecutar
    renderVG();
    try{iniciarRecorrido();}catch(e){debugLog('error','iniciar recorrido GPS: '+e.message);} // rastro pasivo, solo con la app en uso
  }
  try{bootGuardar();}catch(e){}
  try{if(restaurarVuelta())toast('Volviste donde estabas','ok');}catch(e){debugLog('error','volver donde estabas: '+e.message);}
}
function doLogout(){
  try{detenerRecorrido();}catch(e){debugLog('error','detener recorrido GPS: '+e.message);}
  D.user=null;ls('jses',null);
  document.querySelectorAll('.sc').forEach(function(s){s.classList.remove('on');});
  document.getElementById('sLogin').classList.add('on');
  document.getElementById('vNav').style.display='none';
  document.getElementById('lU').value='';document.getElementById('lP').value='';
  var le=document.getElementById('lErr');if(le)le.style.display='none';
  // Cerrar tambien la sesion real de Firebase
  if(typeof firebase!=='undefined'&&firebase.auth&&firebase.auth().currentUser){
    AUTH_USER=null;
    firebase.auth().signOut().catch(function(){});
  }
}
// NAV
// Fecha en formato YYYY-MM-DD usando la HORA LOCAL del dispositivo.
// NUNCA usar toISOString() para fechas: devuelve UTC, y en Argentina (UTC-3)
// despues de las 21:00 daria la fecha de MANANA.
function fechaLocal(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function today(){return fechaLocal();}
function vGo(t){
  document.querySelectorAll('#sVen .sc').forEach(function(s){s.classList.remove('on');});
  document.querySelectorAll('.vb').forEach(function(b){b.classList.remove('on');});
  if(t==='G')giraCont='vGB';
  var m={H:['sVH','vbH',renderVH],C:['sVC','vbC',renderVC],E:['sVE','vbE',renderVE],G:['sVG','vbG',renderVG],M:['sVM','vbM',renderVM],V:['sVV','vbV',renderVV],Co:['sVCo','vbCo',renderVCo]};
  if(m[t]){
    var el0=document.getElementById(m[t][0]);
    var el1=document.getElementById(m[t][1]);
    if(el0)el0.classList.add('on');
    if(el1)el1.classList.add('on');
    try{m[t][2]();}catch(e){
      debugLog('error','render'+t+': '+e.message);
      var cont=document.getElementById(m[t][0]);
      if(cont){
        var inner=cont.querySelector('.scr');
        if(inner)inner.innerHTML='<div style="padding:20px;color:var(--red);font-size:13px">Error al cargar. Toca Sync para reintentar.<br><small>'+e.message+'</small></div>';
      }
    }
  }
}
function showWiz(){
  var esAdmin=D.user&&D.user.r==='admin';
  W.origenAdmin=esAdmin;
  document.getElementById(esAdmin?'sGerente':'sVen').classList.remove('on');
  document.getElementById('sWiz').classList.add('on');
  if(!esAdmin)document.getElementById('vNav').style.display='none';
}
function hideWiz(){
  document.getElementById('sWiz').classList.remove('on');
  if(W.origenAdmin){
    document.getElementById('sGerente').classList.add('on');
  } else {
    document.getElementById('sVen').classList.add('on');
    document.getElementById('vNav').style.display='flex';
  }
}

// ── HOY ───────────────────────────────────────────────────────────────
var vhMesSel='';
var histVHOpen=false;
function renderVH(){
  var hoy=today();
  var misCli=misContactos();
  var misVis=D.vis.filter(function(v){return !D.user||v.vend===D.user.n;});
  var h='';
  // El dia de cierre del ciclo (entrega) se destaca el informe para la junta
  var _cierre=today()===proximaEntrega()||today()===sumarDias(finDeCicloHasta(sumarDias(today(),-1)),1);
  h+='<button class="btn'+(_cierre?'':' sec')+'" onclick="abrirInformeVendedor()" style="margin:0 0 12px">&#128196; Mi informe semanal para la junta'+(_cierre?' · cierra el ciclo':'')+'</button>';

  // Seguimiento pendiente: la segunda visita es donde se define la venta
  var seg=calcSeguimiento();
  if(seg.length){
    h+='<div style="background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.3);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="verSeguimiento()">';
    h+='<div><div style="font-size:13px;font-weight:700;color:var(--yellow)">&#128260; '+seg.length+' esperando segunda visita</div><div style="font-size:11px;color:var(--muted);margin-top:2px">Los que ya visitaste una vez. Aca se define la venta.</div></div>';
    h+='<span style="color:var(--yellow);font-size:20px">&rsaquo;</span></div>';
  }

  // Alertas de inaccion (prospectos/clientes que se estan pasando por alto)
  var inac=calcInaccion();
  if(inac.length){
    h+='<div style="background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="verInaccion()">';
    h+='<div><div style="font-size:13px;font-weight:700;color:var(--red)">&#9888; '+inac.length+' contacto'+(inac.length!==1?'s':'')+' sin gestion</div><div style="font-size:11px;color:var(--muted);margin-top:2px">Toca para ver la lista ordenada por urgencia</div></div>';
    h+='<span style="color:var(--red);font-size:20px">&rsaquo;</span></div>';
  }

  // Freezers que hay que ir a buscar
  var retL=freezersARetirar();
  if(retL.length){
    h+='<div style="background:rgba(248,113,113,.10);border:1px solid rgba(248,113,113,.35);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="verRetiros()">';
    h+='<div><div style="font-size:13px;font-weight:700;color:var(--red)">&#10052; '+retL.length+' freezer'+(retL.length!==1?'s':'')+' para retirar</div>';
    h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Sin pedidos hace mas de '+diasRecaida()+' dias · el mas viejo hace '+retL[0].dias+'</div></div>';
    h+='<span style="color:var(--red);font-size:20px">&rsaquo;</span></div>';
  }

  // Recordatorio de cobranza
  var deuL=deudores();
  if(deuL.length){
    var deuT=deuL.reduce(function(t,d){return t+d.saldo;},0);
    var viejo=deuL.reduce(function(m,d){return (d.dias!==null&&d.dias>m)?d.dias:m;},0);
    h+='<div style="background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer" onclick="verDeudores()">';
    var rotas=deuL.filter(function(d){return d.promVenc;}).length;
    var hoyProm=deuL.filter(function(d){return d.promHoy;}).length;
    h+='<div><div style="font-size:13px;font-weight:700;color:var(--red)">&#128176; '+deuL.length+' cliente'+(deuL.length!==1?'s':'')+' te debe'+(deuL.length!==1?'n':'')+' '+plata(deuT)+'</div>';
    var sub=[];
    if(hoyProm)sub.push(hoyProm+' viene'+(hoyProm!==1?'n':'')+' a pagar HOY');
    if(rotas)sub.push(rotas+' rompio'+(rotas!==1?'n':'')+' la promesa');
    if(!sub.length&&viejo)sub.push('el mas viejo hace '+viejo+' dias');
    h+='<div style="font-size:11px;color:'+(rotas?'var(--red)':'var(--muted)')+';margin-top:2px">'+(sub.join(' · ')||'Agrupados por barrio')+'</div></div>';
    h+='<span style="color:var(--red);font-size:20px">&rsaquo;</span></div>';
  }

  // Pendientes de comodato (por firmar / por entregar) con fecha de hoy o vencida
  var misComodatos=D.com.filter(function(co){
    var e=estadoComodato(co);
    if(e!=='por_firmar'&&e!=='por_entregar')return false;
    if(!co.fe||co.fe>hoy)return false; // solo hoy o vencidos
    var c=D.cli.find(function(x){return x.id===co.cid;});
    return c&&(!D.user||c.vend===D.user.n);
  });
  if(misComodatos.length){
    h+='<div style="background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.3);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px">';
    h+='<div style="font-size:13px;font-weight:700;color:#fbbf24;margin-bottom:6px">❄ '+misComodatos.length+' freezer'+(misComodatos.length!==1?'s':'')+' pendiente'+(misComodatos.length!==1?'s':'')+'</div>';
    misComodatos.forEach(function(co){
      var e=estadoComodato(co);
      var venc=co.fe<hoy;
      h+='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0">';
      h+='<div style="font-size:12px"><b>'+es(co.cnm)+'</b> — <span style="color:'+(e==='por_firmar'?'#fbbf24':'#22d3ee')+'">'+(e==='por_firmar'?'buscar firma':'entregar')+'</span>'+(venc?' <span style="color:var(--red)">(vencido)</span>':' (hoy)')+'</div>';
      h+='<button class="sm g" onclick="abrirFichaV(\''+co.cid+'\')" style="font-size:11px">Ver</button>';
      h+='</div>';
    });
    h+='</div>';
  }

  // Stat boxes de HOY
  var visHoy=misVis.filter(function(v){return v.fecha===hoy;});
  var ventasHoy=pedidosTomadosEn(misPedidos(),hoy,hoy);
  var prosHoy=misCli.filter(function(c){return c.ing===hoy;});
  h+='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px">';
  h+='<div class="sb"><div class="sn">'+visHoy.length+'</div><div class="sl2">Visitas hoy</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--green)">'+ventasHoy.length+'</div><div class="sl2">Pedidos hoy</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--orange)">'+prosHoy.length+'</div><div class="sl2">Prospectos hoy</div></div>';
  h+='</div>';

  // Pendientes en la gira de hoy
  var giraHoy=misGira().filter(function(g){return g.fecha===hoy;});
  var pendientes=giraHoy.filter(function(g){return !visHoy.some(function(v){return v.cid===g.cid;});});
  if(pendientes.length){
    h+='<div style="background:rgba(34,211,238,.07);border:1px solid rgba(34,211,238,.2);border-radius:var(--rsm);padding:10px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between">';
    h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+pendientes.length+' visita'+(pendientes.length!==1?'s':'')+' pendiente'+(pendientes.length!==1?'s':'')+' hoy</div>';
    h+='<button class="sm g" onclick="vGo(\'G\')">Ver gira</button></div>';
  }

  // Actividad de HOY solamente
  if(!visHoy.length&&!prosHoy.length){
    h+='<div class="card" style="text-align:center;padding:24px"><div style="font-size:32px;margin-bottom:10px">📅</div>';
    h+='<div style="font-size:15px;font-weight:700;margin-bottom:6px">Sin actividad hoy</div>';
    h+='<button class="btn" onclick="vGo(\'G\')" style="margin-bottom:8px">Ir a la Gira</button>';
    h+='<button class="btn sec" onclick="nuevoPros()" style="margin:0">Nuevo prospecto</button></div>';
  } else {
    h+='<div style="font-size:11px;font-weight:700;color:var(--cyan);text-transform:uppercase;letter-spacing:.5px;margin:4px 0 8px">HOY</div>';
    prosHoy.forEach(function(c){
      h+='<div class="cc" style="border-left:3px solid var(--orange);margin-bottom:8px"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
      if(c.fan)h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
      h+='<span class="tg o" style="margin-top:4px;display:inline-flex">Nuevo prospecto</span></div>';
    });
    visHoy.forEach(function(v){
      var c=D.cli.find(function(x){return x.id===v.cid;});
      h+='<div class="vh" style="border-left:3px solid '+(visitaConVenta(v)?'var(--green)':'var(--border)')+'">';
      h+='<div class="vhd">'+es(c?c.nm:'?')+(c&&c.fan?' · '+es(c.fan):'')+'</div>';
      h+='<div class="vhr">'+(visitaConVenta(v)?'Venta realizada'+(v.tipo==='prospecto'?' (prospecto)':''):v.tipo==='prospecto'?'Visita a prospecto':'Sin venta')+'</div>';
      if(v.vendio===false&&v.razones)h+='<div class="vhx" style="color:var(--muted)">'+es(Array.isArray(v.razones)?v.razones.join(', '):v.razones)+'</div>';
      if(v.nt)h+='<div class="vhx" style="font-style:italic">'+es(v.nt)+'</div>';
      h+='</div>';
    });
  }

  // Historial desplegable: dias anteriores agrupados por mes
  h+='<button class="btn sec" onclick="toggleHistorialVH()" style="margin-top:16px" id="btnHistVH">📅 '+(histVHOpen?'Ocultar':'Ver')+' dias anteriores</button>';
  h+='<div id="histVH" style="display:'+(histVHOpen?'block':'none')+';margin-top:10px"></div>';

  var _vhb=document.getElementById('vHB');if(_vhb)_vhb.innerHTML=h;
  if(histVHOpen)renderHistorialVH();
}
// Agrupa una lista de {c:contacto,...} por barrio y devuelve los grupos con
// mas contactos primero: asi la gira se arma por zona y no cruzando la ciudad.
function agruparPorBarrio(items){
  var mapa={};
  items.forEach(function(it){
    var b=(it.c.bar||'').trim()||'Sin barrio';
    if(!mapa[b])mapa[b]=[];
    mapa[b].push(it);
  });
  var gs=Object.keys(mapa).map(function(b){return {barrio:b,items:mapa[b]};});
  gs.sort(function(a,b){
    if(a.barrio==='Sin barrio')return 1;
    if(b.barrio==='Sin barrio')return -1;
    if(b.items.length!==a.items.length)return b.items.length-a.items.length;
    return a.barrio.localeCompare(b.barrio);
  });
  return gs;
}
function encabezadoBarrio(g,ctx){
  return sepHTML('bar:'+(ctx||'lista')+':'+g.barrio,{t:'&#128205; '+es(g.barrio),n:g.items.length});
}
// Panel de contactos en inaccion (abre modal)
function verInaccion(){
  var inac=calcInaccion();
  var h='';
  if(!inac.length){h='<div class="empty">Sin contactos en inaccion. Buen trabajo!</div>';}
  else{
    h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Agrupados por barrio, empezando por la zona con mas pendientes. Adentro de cada barrio, del mas urgente al menos.</div>';
    agruparPorBarrio(inac).forEach(function(g){
    h+=encabezadoBarrio(g,'inac');
    g.items.forEach(function(it){
      var c=it.c;
      h+='<div class="cc" style="margin-bottom:8px">';
      h+='<div style="margin-bottom:8px"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
      if(c.fan)h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
      h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">'+es(it.etapa)+' · '+(it.dias===null?'Sin visitas registradas':it.dias+' dias sin gestion (umbral: '+it.umbral+')')+'</div></div>';
      h+='<div style="display:flex;gap:6px">';
      h+='<button class="sm g" onclick="cMod();abrirVisita(\''+c.id+'\')">Visita</button>';
      if(c.tel)h+='<button class="sm wa" onclick="envWA(\''+c.id+'\')">WhatsApp</button>';
      h+='<button class="sm" onclick="agregarAGiraRapido(\''+c.id+'\')">+ Gira</button>';
      h+='</div></div>';
    });
    });
  }
  oMod('Contactos sin gestion ('+inac.length+')',h);
}
// Version rapida para usar dentro del panel de Sin Gestion: confirma con un
// cartel nativo (no otro modal encima) y agrega a la gira de HOY sin cerrar
// el panel — se refresca en el mismo lugar donde estaba.
function agregarAGiraRapido(cid,volverA){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  if(!confirm('Agregar "'+c.nm+'" a la gira de hoy?'))return;
  agregarAGira(cid,today());
  // Vuelve al panel desde el que se lo agrego, sin cerrarlo
  if(volverA==='seg')verSeguimiento();else if(volverA==='deu')verDeudores();else if(volverA==='ret')verRetiros();else verInaccion();
}
// Historial: desplegable por mes -> lista de dias con actividad -> detalle en modal
function toggleHistorialVH(){
  histVHOpen=!histVHOpen;
  var el=document.getElementById('histVH');var btn=document.getElementById('btnHistVH');
  if(!el||!btn)return;
  el.style.display=histVHOpen?'block':'none';
  btn.textContent='📅 '+(histVHOpen?'Ocultar':'Ver')+' dias anteriores';
  if(histVHOpen)renderHistorialVH();
}
function renderHistorialVH(){
  var el=document.getElementById('histVH');if(!el)return;
  var misCli=misContactos();
  var misVis=D.vis.filter(function(v){return !D.user||v.vend===D.user.n;});
  var hoy=today();
  var mesesSet={};mesesSet[hoy.slice(0,7)]=true;
  misVis.forEach(function(v){if(v.fecha)mesesSet[v.fecha.slice(0,7)]=true;});
  misCli.forEach(function(c){if(c.ing)mesesSet[c.ing.slice(0,7)]=true;});
  var meses=Object.keys(mesesSet).sort().reverse();
  var mesSel=vhMesSel||hoy.slice(0,7);
  var h='<select onchange="vhMesSel=this.value;renderHistorialVH()" style="background:var(--s2);border:1px solid var(--border);color:var(--text);border-radius:10px;padding:7px 12px;font-size:12px;font-weight:600;width:100%;margin-bottom:10px">';
  meses.forEach(function(m){
    var nm=new Date(m+'-15T12:00:00').toLocaleDateString('es-AR',{month:'long',year:'numeric'});
    nm=nm.charAt(0).toUpperCase()+nm.slice(1);
    h+='<option value="'+m+'"'+(m===mesSel?' selected':'')+'>'+nm+'</option>';
  });
  h+='</select>';
  var diasSet={};
  misVis.forEach(function(v){if(v.fecha&&v.fecha.slice(0,7)===mesSel&&v.fecha!==hoy)diasSet[v.fecha]=true;});
  misCli.forEach(function(c){if(c.ing&&c.ing.slice(0,7)===mesSel&&c.ing!==hoy)diasSet[c.ing]=true;});
  var diasList=Object.keys(diasSet).sort().reverse();
  if(!diasList.length){h+='<div class="empty">Sin actividad registrada ese mes</div>';el.innerHTML=h;return;}
  diasList.forEach(function(dia){
    var vDia=misVis.filter(function(v){return v.fecha===dia;});
    var pDia=misCli.filter(function(c){return c.ing===dia;});
    var nomDia=new Date(dia+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'short'});
    nomDia=nomDia.charAt(0).toUpperCase()+nomDia.slice(1);
    h+='<div class="cc" style="margin-bottom:8px;cursor:pointer" onclick="verDetalleDiaVH(\''+dia+'\')">';
    h+='<div style="display:flex;align-items:center;justify-content:space-between">';
    h+='<div style="font-size:13px;font-weight:700">'+nomDia+'</div><span style="color:var(--muted);font-size:18px">&rsaquo;</span></div>';
    h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">'+vDia.length+' visita'+(vDia.length!==1?'s':'')+(pDia.length?' · '+pDia.length+' prospecto'+(pDia.length!==1?'s':''):'')+'</div></div>';
  });
  el.innerHTML=h;
}
function verDetalleDiaVH(dia){
  var misCli=misContactos();
  var misVis=D.vis.filter(function(v){return v.fecha===dia&&(!D.user||v.vend===D.user.n);});
  var pDia=misCli.filter(function(c){return c.ing===dia;});
  var nomDia=new Date(dia+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  nomDia=nomDia.charAt(0).toUpperCase()+nomDia.slice(1);
  var h='';
  pDia.forEach(function(c){
    h+='<div class="cc" style="border-left:3px solid var(--orange);margin-bottom:8px"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
    if(c.fan)h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+='<span class="tg o" style="margin-top:4px;display:inline-flex">Nuevo prospecto</span></div>';
  });
  misVis.forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    h+='<div class="vh" style="border-left:3px solid '+(visitaConVenta(v)?'var(--green)':'var(--border)')+'">';
    h+='<div class="vhd">'+es(c?c.nm:'?')+(c&&c.fan?' · '+es(c.fan):'')+'</div>';
    h+='<div class="vhr">'+(visitaConVenta(v)?'Venta realizada'+(v.tipo==='prospecto'?' (prospecto)':''):v.tipo==='prospecto'?'Visita a prospecto':'Sin venta')+'</div>';
    if(v.vendio===false&&v.razones)h+='<div class="vhx" style="color:var(--muted)">'+es(Array.isArray(v.razones)?v.razones.join(', '):v.razones)+'</div>';
    if(v.nt)h+='<div class="vhx" style="font-style:italic">'+es(v.nt)+'</div>';
    h+='</div>';
  });
  if(!pDia.length&&!misVis.length)h='<div class="empty">Sin actividad</div>';
  oMod(nomDia,h);
}

// ── CONTACTOS ─────────────────────────────────────────────────────────
// Todos los filtros son multiseleccion (arrays): se pueden elegir varias opciones a la vez.
var vcF={tipo_ctx:[],bar:[],tipOneg:[],vis:[],frez:[],comp:[],calU:[],trans:[],prods:[],est:[]};
function vcFvacio(){return {tipo_ctx:[],bar:[],tipOneg:[],vis:[],frez:[],comp:[],calU:[],trans:[],prods:[],est:[]};}
function qFiltro(k){vcF[k]=[];resetPagina('vc');renderVC();}
function setFiltro(k,v){
  resetPagina('vc');
  var arr=vcF[k];if(!Array.isArray(arr)){vcF[k]=[];arr=vcF[k];}
  var i=arr.indexOf(v);
  if(i>=0)arr.splice(i,1);else arr.push(v);
  renderVC();
  document.querySelectorAll('[data-fk="'+k+'"]').forEach(function(el){
    el.classList.toggle('on',vcF[k].indexOf(el.getAttribute('data-fv'))>=0);
  });
}
function abrirFiltros(){
  var mc=misContactos(true);
  var barrSet={};mc.forEach(function(c){if(c.bar)barrSet[c.bar]=true;});
  var ciuSet={};mc.forEach(function(c){if(c.ciu)ciuSet[c.ciu]=true;});
  var tipoSet={};mc.forEach(function(c){if(c.tipo)tipoSet[c.tipo]=true;});
  var compSet={};mc.forEach(function(c){if(c.comp)c.comp.split(',').forEach(function(x){x=x.trim();if(x)compSet[x]=true;});});
  var lugares=Object.keys(Object.assign({},barrSet,ciuSet)).sort();
  var tipos=Object.keys(tipoSet).sort();
  var comps=Object.keys(compSet).sort();
  // Cada filtro es un grupo de chips: se pueden marcar varios de cada uno.
  // Varios marcados = "de este O de este". Sin marcar ninguno = todos.
  function fgrupo(k,lbl,opciones){
    var h='<div class="fg"><div class="fl">'+lbl+'</div><div class="chips">';
    opciones.forEach(function(o){
      var v=Array.isArray(o)?o[0]:o;var l=Array.isArray(o)?o[1]:o;
      var active=vcF[k].indexOf(v)>=0;
      h+='<span class="ch'+(active?' on':'')+'" data-fk="'+k+'" data-fv="'+es(v)+'" onclick="setFiltro(this.dataset.fk,this.dataset.fv)" style="font-size:12px;padding:6px 11px">'+es(l)+'</span>';
    });
    h+='</div></div>';
    return h;
  }
  var h='';
  h+=fgrupo('tipo_ctx','Tipo de contacto',[['prospecto','Prospecto'],['cliente','Cliente activo']]);
  h+=fgrupo('est','Estado en el embudo <span style="font-size:10px;color:var(--muted)">(por defecto no se muestran los descartados)</span>',[['fuera','Ver No Le Interesa y Perdido'],['solofuera','Ver SOLO los descartados']]);
  h+=fgrupo('vis','Visita',[['v','Visitados'],['sv','Sin visitar']]);
  h+=fgrupo('frez','Freezer',[['sin','Sin freezer'],['pro','Freezer propio'],['comp','De competencia']]);
  if(lugares.length)h+=fgrupo('bar','Barrio / Ciudad (podes elegir varias)',lugares);
  if(tipos.length)h+=fgrupo('tipOneg','Tipo de negocio (podes elegir varios)',tipos);
  h+=fgrupo('calU','Calificacion ubicacion',['A','B','C','D']);
  h+=fgrupo('trans','Transito',['Alto','Medio','Bajo']);
  if(comps.length)h+=fgrupo('comp','Competencia (podes elegir varias)',comps);
  if((D.cfg.tiposProducto||[]).length)h+=fgrupo('prods','Productos que le queremos vender (podes elegir varios)',(D.cfg.tiposProducto||[]));
  h+='<div style="display:flex;gap:8px;margin-top:4px">';
  h+='<button class="btn sec" style="flex:1;margin:0" onclick="vcF=vcFvacio();renderVC();cMod()">Limpiar</button>';
  h+='<button class="btn" style="flex:1;margin:0" onclick="renderVC();cMod()">OK</button>';
  h+='</div>';
  oMod('Filtrar contactos',h);
}

// Ficha rapida del vendedor
// Mini-mapa dentro de un modal para ubicar rapido un contacto, sin salir de su
// ficha ni perder lo que estabas mirando. Muestra la direccion en grande arriba.
var miniMapaObj=null;
function verEnMapaMini(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  // Silencio a proposito: si el mapa ya se habia destruido, remove() tira y no importa.
  if(miniMapaObj){try{miniMapaObj.remove();}catch(e){}miniMapaObj=null;}
  var h='<div style="font-size:19px;font-weight:900;line-height:1.25;margin-bottom:3px">'+es(c.dir||'Sin direccion cargada')+'</div>';
  var sub=[c.bar,c.ciu,c.prov].filter(Boolean).join(' · ');
  if(sub)h+='<div style="font-size:13px;color:var(--muted);margin-bottom:12px">'+es(sub)+'</div>';
  if(!c.gpsOk||!c.lat||!c.lng){
    h+='<div class="empty">Todavia no tiene la ubicacion confirmada en el mapa.<br>Se confirma con GPS parado en el local.</div>';
    oMod(es(c.nm),h);
    return;
  }
  h+='<div id="miniMapa" style="width:100%;height:260px;border-radius:var(--rsm);overflow:hidden;background:var(--s2);margin-bottom:10px"></div>';
  h+='<a class="btn sec" style="display:block;text-align:center;text-decoration:none;margin:0" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+c.lat+','+c.lng+'">Abrir en Google Maps (ir hasta aca)</a>';
  oMod(es(c.nm),h);
  setTimeout(function(){
    var cont=document.getElementById('miniMapa');if(!cont)return;
    if(typeof L==='undefined'){cont.innerHTML='<div style="padding:20px;text-align:center;color:var(--muted);font-size:12px">El mapa necesita internet</div>';return;}
    miniMapaObj=L.map('miniMapa',{zoomControl:true,attributionControl:false}).setView([c.lat,c.lng],16);
    capaBase(estiloMapa()).addTo(miniMapaObj);
    var etaMini=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
    L.circleMarker([c.lat,c.lng],{radius:11,fillColor:(EC[etaMini]||'#22d3ee'),color:'#0b1220',weight:2,fillOpacity:.95}).addTo(miniMapaObj);
    miniMapaObj.invalidateSize();
  },250);
}
// Muestra el vinculo de sucursal (casa central) y/o la lista de sucursales
// propias, con links para saltar directo a esa ficha.
function sucursalesInfoHTML(c,fn){
  var h='';
  if(c.sucursalDe){
    var padre=D.cli.find(function(x){return x.id===c.sucursalDe;});
    if(padre)h+='<div style="font-size:12px;margin-top:6px"><span style="color:var(--muted)">Sucursal de:</span> <a href="javascript:void(0)" onclick="'+fn+'(\''+padre.id+'\')" style="color:var(--cyan);font-weight:700;text-decoration:none">'+es(padre.nm)+'</a></div>';
  }
  var hijos=D.cli.filter(function(x){return x.sucursalDe===c.id&&!x.eliminado;});
  if(hijos.length){
    h+='<div style="font-size:12px;margin-top:6px"><span style="color:var(--muted)">Sucursales ('+hijos.length+'):</span> '+hijos.map(function(x){return '<a href="javascript:void(0)" onclick="'+fn+'(\''+x.id+'\')" style="color:var(--cyan);font-weight:700;text-decoration:none">'+es(x.nm)+'</a>';}).join(', ')+'</div>';
  }
  return h;
}
function abrirFichaV(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var vs=D.vis.filter(function(v){return v.cid===id;}).slice().reverse().slice(0,5);
  var h='<div style="margin-bottom:12px">';
  if(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase())h+='<div style="font-size:17px;font-weight:800;color:var(--cyan);margin-bottom:6px">'+es(c.fan)+'</div>';
  if(c.tel)h+='<a href="tel:'+es(c.tel)+'" style="display:block;font-size:20px;font-weight:900;color:var(--cyan);text-decoration:none">'+es(c.tel)+'</a>';
  if(c.email)h+='<a href="mailto:'+es(c.email)+'" style="display:block;font-size:13px;color:var(--muted);text-decoration:none;margin-top:2px">'+es(c.email)+'</a>';
  if(c.tel2)h+='<a href="tel:'+es(c.tel2)+'" style="display:block;font-size:14px;font-weight:600;color:var(--muted);text-decoration:none;margin-top:2px">'+es(c.tel2)+' <span style="font-size:10px">(alt)</span></a>';
  if(c.agendado)h+='<div style="font-size:11px;color:var(--green);margin-top:3px">&#10003; Agendado en tu celular</div>';
  // Ubicacion completa
  var ubicParts=[c.dir,c.ciu||c.bar,c.prov].filter(Boolean);
  h+='<div style="font-size:13px;color:var(--muted);margin-top:4px">'+es(ubicParts.join(' · '))+(c.tipo?' · '+es(c.tipo):'')+'</div>';
  h+='<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px">';
  h+=(c.esP?'<span class="tg o">'+es(c.etapaEmbudo||'PROSPECTO')+'</span>':'<span class="tg g">CLIENTE ACTIVO</span>');
  var _sal=saldoDe(c.id);
  if(_sal>0)h+='<span onclick="verCuenta(\''+c.id+'\')" style="background:var(--red);color:#fff;padding:3px 8px;border-radius:6px;font-size:10px;font-weight:900;cursor:pointer">⚠ DEBE '+plata(_sal)+'</span>';
  if(c.cFr)h+='<span class="tg m">'+es(c.cFr)+'</span>';
  if(c.calU)h+='<span class="tg m">Ubic: '+c.calU+'</span>';
  if(c.trans)h+='<span class="tg m">Transito: '+es(c.trans)+'</span>';
  if(c.fuente&&c.esP)h+='<span class="tg" style="background:rgba(139,92,246,.18);color:#a78bfa">'+iconoFuente(c.fuente)+' '+es(c.fuente)+'</span>';
  h+='</div>';
  // Productos
  if(c.prods&&c.prods.length){h+='<div style="font-size:12px;color:var(--muted);margin-top:6px">Vende: '+es(c.prods.join(' · '))+'</div>';}
  h+=sucursalesInfoHTML(c,'abrirFichaV');
  h+='</div>';
  h+='<div class="div"></div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">';
  h+='<div class="sb"><div class="fl">Ultima visita</div><div style="font-size:14px;font-weight:700;color:var(--cyan)">'+fmt(c.ul)+'</div></div>';
  h+='<div class="sb"><div class="fl">Ultima venta</div><div style="font-size:14px;font-weight:700;color:var(--green)">'+fmt(c.uv)+'</div></div>';
  h+='</div>';
  if(c.comp)h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Comp: '+es(c.comp)+'</div>';
  if(c.obs)h+='<div style="font-size:13px;color:var(--muted);margin-bottom:10px;font-style:italic">'+es(c.obs)+'</div>';
  if(vs.length){
    h+='<div class="div"></div><div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">ULTIMAS VISITAS</div>';
    vs.forEach(function(v){
      h+='<div class="vh"><div class="vhd">'+fmt(v.fecha)+'</div>';
      h+='<div class="vhr">'+(visitaConVenta(v)?'Venta realizada'+(v.tipo==='prospecto'?' (prospecto)':''):v.tipo==='prospecto'?'Visita prospecto':'Sin venta')+'</div>';
      if(v.obs)h+='<div class="vhx">'+es(v.obs)+'</div>';
      h+='</div>';
    });
  }
  h+='<div class="div"></div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">';
  h+='<button class="btn" onclick="cMod();abrirVisita(\''+id+'\')" style="margin:0">Registrar visita</button>';
  h+='<button class="btn sec" onclick="verEnMapaMini(\''+id+'\')" style="margin:0">&#128506; Ver en el mapa</button>';
  h+='<button class="btn" onclick="cMod();abrirPedido(\''+id+'\')" style="margin:0;background:var(--green);color:#000">&#128230; Tomar pedido</button>';
  h+='<button class="btn sec" onclick="cMod();editarContacto(\''+id+'\')" style="margin:0">Editar</button>';
  if(c.tel){
    h+='<button class="btn sec" onclick="envWA(\''+id+'\')" style="margin:0">Enviar WhatsApp</button>';
    h+='<button class="btn sec" onclick="exportarVCard(\''+id+'\')" style="margin:0">📋 Agregar a agenda</button>';
  }
  h+='</div>';
  // "Acordo freezer": aparece en Negociacion si todavia no tiene un comodato en curso.
  h+=giraFichaHTML(id,'v');
  h+='<button class="btn sec" onclick="verCuenta(\''+id+'\')" style="margin:0 0 8px">Cuenta corriente'+(saldoDe(id)>0?' — debe '+plata(saldoDe(id)):'')+'</button>';
  if(c.etapaEmbudo==='Negociacion'&&!D.com.some(function(co){return co.cid===id&&comVigente(co);})){
    h+='<button class="btn" onclick="acordoFreezer(\''+id+'\')" style="margin:0 0 8px;background:linear-gradient(90deg,#fbbf24,#22d3ee);color:#0b1220;font-weight:800">❄ Acordó freezer</button>';
  }
  // Ubicacion: una vez confirmada solo queda un boton chico para quitarla del mapa.
  // Si todavia no esta confirmada, se ofrecen las dos formas de ubicarla.
  if(tieneUbicacion(c)){
    h+='<div style="text-align:center;margin-bottom:8px"><button class="sm" onclick="borrarUbicacion(\''+id+'\')" style="font-size:10px;color:var(--muted);padding:3px 8px">&#9851; Quitar del mapa</button></div>';
  } else {
    h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 6px">';
    h+='<button class="btn sec" onclick="marcarUbicacion(\''+id+'\')" style="margin:0;flex:1;min-width:130px;font-size:12px">&#128205; GPS (en el local)</button>';
    if((c.dir||'').trim())h+='<button class="btn sec" onclick="ubicarPorDireccion(\''+id+'\')" style="margin:0;flex:1;min-width:130px;font-size:12px">&#128506; Ubicar por direccion</button>';
    h+='</div>';
    h+='<div style="font-size:11px;color:var(--orange);text-align:center;margin-bottom:8px">Ubicacion sin confirmar (no aparece en el mapa)</div>';
  }
  var logH=htmlLog(id,8);
  if(logH){h+='<div class="div"></div><div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">HISTORIAL</div>'+logH;}
  h+='<div class="div"></div><button class="btn red" style="margin-top:6px" onclick="elimC(\''+id+'\')">🗑 Enviar a la papelera</button>';
  h+='<div style="font-size:11px;color:var(--muted);margin-top:6px;text-align:center">Se puede recuperar desde el administrador durante 30 dias</div>';
  oMod(es(c.nm),h);
}

// ── EDITAR CONTACTO (VENDEDOR) ───────────────────────────────────────
function editarContacto(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var tH=(D.cfg.tipos||[]).map(function(t){return ch(t,t,'eTip',false,'');}).join('');
  var compOpts=['Frigor','Arcor','Grido','Glups','Sin competencia','Otra'];
  var compH=compOpts.map(function(cp){var on2=c.comp&&c.comp.includes(cp);return '<span class="ch'+(on2?' on':'')+'" data-id="'+es(cp)+'" data-g="eComp" onclick="this.classList.toggle(\'on\')" style="font-size:12px;padding:5px 10px">'+es(cp)+'</span>';}).join('');
  var frH=['Sin freezer','Propio','Competencia'].map(function(f){return ch(f,f,'eFr',false,'');}).join('');
  var prodH=(D.cfg.tiposProducto||[]).map(function(p){var on3=c.prods&&c.prods.indexOf(p)>=0;return '<span class="ch'+(on3?' on':'')+'" data-id="'+es(p)+'" data-g="eProds" onclick="this.classList.toggle(\'on\')" style="font-size:12px;padding:5px 10px">'+es(p)+'</span>';}).join('');
  var h='';
  h+='<div class="fg"><label class="fl">Nombre del local *</label><input class="fi" id="eNm" value="'+es(c.nm||'')+'"></div>';
  h+='<div class="fg"><label class="fl">Dueno / encargado</label><input class="fi" id="eFan" value="'+es(c.fan||'')+'"></div>';
  h+='<div class="fg"><label class="fl">Telefono</label><input class="fi" type="tel" id="eTel" value="'+es(c.tel||'')+'"></div>';
  h+='<div class="fg"><label class="fl">Direccion</label><input class="fi" id="eDir" value="'+es(c.dir||'')+'"></div>';
  h+='<div class="fg" style="position:relative"><label class="fl">Provincia</label><input class="fi" id="eProv" autocomplete="off" value="'+es(c.prov||'')+'" placeholder="Escribi para buscar..."><div id="eProvSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>';
  h+='<div class="fg" style="position:relative"><label class="fl">Ciudad</label><input class="fi" id="eCiudad" autocomplete="off" value="'+es(c.ciu||'')+'" placeholder="Escribi para buscar..."><div id="eCiudadSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>';
  h+='<div class="fg" id="eBarrioFg" style="position:relative;'+(c.ciu==='Córdoba Capital'?'':'display:none')+'"><label class="fl">Barrio</label><input class="fi" id="eBarrio" autocomplete="off" value="'+es(c.bar||'')+'" placeholder="Escribi para buscar..."><div id="eBarrioSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>';
  var padreAct=c.sucursalDe?D.cli.find(function(x){return x.id===c.sucursalDe;}):null;
  h+='<div class="fg" style="position:relative"><label class="fl">Es sucursal de <span style="font-size:10px;color:var(--muted)">(opcional — dejalo vacio si es un local independiente o la casa central)</span></label>';
  h+='<input class="fi" id="eSucDe" autocomplete="off" placeholder="Escribi el nombre del local principal..." value="'+es(padreAct?padreAct.nm:'')+'">';
  h+='<input type="hidden" id="eSucDeId" value="'+es(c.sucursalDe||'')+'">';
  h+='<div id="eSucDeSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div>';
  if(padreAct)h+='<button type="button" class="sm rd" style="margin-top:6px;font-size:11px" onclick="document.getElementById(\'eSucDe\').value=\'\';document.getElementById(\'eSucDeId\').value=\'\'">Quitar vinculo</button>';
  h+='</div>';
  h+='<div class="fg"><label class="fl">Tipo de negocio</label><div class="chips">'+tH+'</div></div>';
  h+='<div class="fg"><label class="fl">Productos que le queremos vender</label><div class="chips">'+prodH+'</div></div>';
  h+='<div class="fg"><label class="fl">Competencia</label><div class="chips">'+compH+'</div></div>';
  h+='<div class="fg"><label class="fl">Freezer</label><div class="chips">'+frH+'</div></div>';
  h+='<div class="fg"><label class="fl">Calificacion ubicacion</label><div class="chips">'+['A','B','C','D'].map(function(v){return ch(v,v,'eCal',false,'');}).join('')+'</div></div>';
  h+='<div class="fg"><label class="fl">Transito</label><div class="chips">'+['Alto','Medio','Bajo'].map(function(v){return ch(v,v,'eTr',false,'');}).join('')+'</div></div>';
  h+='<div class="fg"><label class="fl">Telefono adicional <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="eTel2" type="tel" value="'+es(c.tel2||'')+'"></div>';
  h+='<div class="fg"><label class="fl">Email <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="eEmail" type="email" value="'+es(c.email||'')+'"></div>';
  var fuenteEc=c.fuente||'Prospeccion directa';
  h+='<div class="fg"><label class="fl">Como llego el contacto</label><div class="chips">'+(D.cfg.fuentes||CFG.fuentes).map(function(f){return '<span class="ch'+(fuenteEc===f?' on':'')+'" data-id="'+es(f)+'" data-g="eFuente" onclick="var p=this.parentNode;p.querySelectorAll(\'.ch\').forEach(function(x){x.classList.remove(\'on\')});this.classList.add(\'on\')" style="font-size:12px;padding:5px 10px">'+es(f)+'</span>';}).join('')+'</div></div>';
  h+='<div class="div"></div><div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin:12px 0 8px">DATOS DE FACTURACION</div>';
  h+='<div class="fg"><label class="fl">Horarios <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="eHorarios" placeholder="Ej: Lun a Vie 8 a 20hs" value="'+es(c.horarios||'')+'"></div>';
  h+='<div class="fg"><label class="fl">CUIT <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="eCuit" placeholder="Ej: 20-12345678-9" value="'+es(c.cuit||'')+'"></div>';
  h+='<div class="fg"><label class="fl">Condicion impositiva <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><select class="fi" id="eCondImp"><option value=""'+(!c.condImp?' selected':'')+'>Sin definir</option>'+['Responsable Inscripto','Monotributista','Exento','Consumidor Final'].map(function(o){return '<option'+(c.condImp===o?' selected':'')+'>'+es(o)+'</option>';}).join('')+'</select></div>';
  h+='<div class="fg"><label class="fl">Observaciones</label><textarea class="fi fta" id="eObs" rows="3">'+es(c.obs||'')+'</textarea></div>';
  h+='<button class="btn or" onclick="guardarEdicionContacto(\'' + id.replace(/'/g,"\\'") + '\')">Guardar cambios</button>';
  oMod('Editar: '+es(c.nm),h);
  setTimeout(function(){
    if(c.tipo)sc('eTip',c.tipo);
    if(c.cFr)sc('eFr',c.cFr);
    if(c.calU)sc('eCal',c.calU);
    if(c.trans)sc('eTr',c.trans);
    initAuto('eProv','eProvSugg',function(){return ARG_PROV;});
    initAuto('eCiudad','eCiudadSugg',function(){var pv=document.getElementById('eProv').value;return ARG_CIU[pv]||[];});
    initAuto('eBarrio','eBarrioSugg',function(){return ARG_BARRIOS;});
    document.getElementById('eCiudad').addEventListener('change',function(){
      var bf=document.getElementById('eBarrioFg');if(bf)bf.style.display=(this.value.trim()==='Córdoba Capital')?'block':'none';
    });
    initAutoSucursal(id);
  },50);
}
// Buscador de "casa central" al marcar una sucursal: sugiere por nombre entre los
// contactos ya cargados (excluyendose a si mismo). Guarda el ID, no solo el texto.
function initAutoSucursal(propioId){
  var inp=document.getElementById('eSucDe');var sugg=document.getElementById('eSucDeSugg');
  if(!inp||!sugg)return;
  inp.oninput=function(){
    var q=inp.value.trim().toLowerCase();
    document.getElementById('eSucDeId').value='';
    if(q.length<2){sugg.style.display='none';sugg.innerHTML='';return;}
    var matches=D.cli.filter(function(c){return c.id!==propioId&&!c.eliminado&&c.nm&&c.nm.toLowerCase().indexOf(q)>=0;}).slice(0,8);
    if(!matches.length){sugg.style.display='none';sugg.innerHTML='';return;}
    sugg.innerHTML=matches.map(function(c){return '<div style="padding:11px 12px;font-size:13px;cursor:pointer;border-bottom:1px solid var(--border)" data-id="'+es(c.id)+'" data-nm="'+es(c.nm)+'" onmousedown="event.preventDefault();seleccionarSucursalDe(this.dataset.id,this.dataset.nm)">'+es(c.nm)+(c.dir?' <span style="color:var(--muted)">· '+es(c.dir)+'</span>':'')+'</div>';}).join('');
    sugg.style.display='block';
  };
  inp.onblur=function(){setTimeout(function(){sugg.style.display='none';},150);};
}
function seleccionarSucursalDe(id,nombre){
  document.getElementById('eSucDe').value=nombre;
  document.getElementById('eSucDeId').value=id;
  document.getElementById('eSucDeSugg').style.display='none';
}
function guardarEdicionContacto(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var cambios=[];
  function chk(campo,nuevoVal){if((c[campo]||'')!==(nuevoVal||'')){cambios.push(campo+': '+JSON.stringify(c[campo])+' -> '+JSON.stringify(nuevoVal));c[campo]=nuevoVal;}}
  chk('nm',document.getElementById('eNm').value.trim());
  chk('fan',document.getElementById('eFan').value.trim());
  chk('tel',document.getElementById('eTel').value.trim());
  chk('dir',document.getElementById('eDir').value.trim());
  chk('prov',document.getElementById('eProv').value);
  chk('ciu',document.getElementById('eCiudad').value.trim());
  var bEl=document.getElementById('eBarrio');var ciuVal2=document.getElementById('eCiudad').value.trim();if(bEl)chk('bar',ciuVal2==='Córdoba Capital'?bEl.value.trim():'');
  var tel2ElE=document.getElementById('eTel2');if(tel2ElE)chk('tel2',tel2ElE.value.trim());
  chk('tipo',gc('eTip'));
  var nprod=gcs('eProds');if(JSON.stringify(c.prods)!==JSON.stringify(nprod)){cambios.push('prods');c.prods=nprod;}
  var ncomp=gcs('eComp').join(', ');chk('comp',ncomp);
  chk('cFr',gc('eFr'));
  chk('calU',gc('eCal'));
  chk('trans',gc('eTr'));
  var eEmailEl=document.getElementById('eEmail');if(eEmailEl)chk('email',eEmailEl.value.trim());
  chk('fuente',gc('eFuente'));
  var eHorEl=document.getElementById('eHorarios');if(eHorEl)chk('horarios',eHorEl.value.trim());
  var eCuitEl=document.getElementById('eCuit');if(eCuitEl)chk('cuit',eCuitEl.value.trim());
  var eCondEl=document.getElementById('eCondImp');if(eCondEl)chk('condImp',eCondEl.value);
  var eSucIdEl=document.getElementById('eSucDeId');
  if(eSucIdEl){
    var nuevoPadre=eSucIdEl.value.trim();
    if(nuevoPadre===id){toast('Un local no puede ser sucursal de si mismo','err');}
    else if(nuevoPadre&&D.cli.some(function(x){return x.id===nuevoPadre&&x.sucursalDe===id;})){toast('Ese local ya es sucursal de este — no se puede encadenar al reves','err');}
    else{chk('sucursalDe',nuevoPadre);}
  }
  chk('obs',document.getElementById('eObs').value.trim());
  if(cambios.length){
    c._modBy=D.user?D.user.n:'?';
    c._modAt=new Date().toISOString();
    logEvento('modificacion',id,c.nm,'Edicion: '+cambios.slice(0,3).join(' | ')+(cambios.length>3?' (+'+(cambios.length-3)+' mas)':''),'','');
    fsSetContacto(c);
  }
  cMod();renderVC();
  toast(cambios.length?cambios.length+' cambio'+(cambios.length!==1?'s':'')+' guardado'+(cambios.length!==1?'s':''):'Sin cambios','ok');
}

// ── EMBUDO ────────────────────────────────────────────────────────────
var vEFil='Todos';
var vEChartOpen=false;
function setVEF(v){vEFil=v||'Todos';resetPagina('ve');renderVE();}
// La etapa manda sobre la marca interna de cliente. Antes esto era de ida
// nomas: poner "Cliente Activo" convertia, pero volver a Negociacion NO
// revertia, y el contacto quedaba contando como cliente para siempre sin
// forma de arreglarlo desde la app (le paso a Kiosco vale y a 6yS).
// Devuelve 'alta', 'baja' o '' segun lo que haya cambiado.
// Pide los datos que fabrica necesita antes de dar de alta el cliente.
// Devuelve true si quedaron cargados. Se llama en TODOS los caminos que
// convierten un prospecto en Cliente Activo.
function pedirDatosAlta(cid,despues){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var faltan=[];
  if(!c.cuit)faltan.push('CUIT');
  if(!c.horarios)faltan.push('horarios');
  if(!faltan.length){if(despues)despues();return;}
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  h+='<div style="font-size:12px;color:var(--red);font-weight:700;margin:6px 0 12px">Para darlo de alta como cliente falta cargar: '+faltan.join(' y ')+'.</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Son los datos que fabrica necesita en el encabezado del pedido.</div>';
  h+='<div class="fg"><label class="fl">CUIT</label><input class="fi" id="daCuit" inputmode="numeric" value="'+es(c.cuit||'')+'" placeholder="20321547460"></div>';
  h+='<div class="fg"><label class="fl">Horarios del negocio</label><input class="fi" id="daHor" value="'+es(c.horarios||'')+'" placeholder="07 A 00"></div>';
  h+='<div class="fg"><label class="fl">Condicion impositiva <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="daCond" value="'+es(c.condImp||'')+'" placeholder="MONOTRIBUTO"></div>';
  h+='<div class="fg"><label class="fl">Localidad <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="daCiu" value="'+es(c.ciu||'')+'"></div>';
  h+='<button class="btn" onclick="guardarDatosAlta(\''+cid+'\')" style="margin:0">Guardar y continuar</button>';
  _altaDespues=despues||null;
  oMod('Datos para dar de alta',h);
}
var _altaDespues=null;
function guardarDatosAlta(cid){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var cuit=(document.getElementById('daCuit')||{}).value||'';
  var hor=(document.getElementById('daHor')||{}).value||'';
  if(!cuit.trim()||!hor.trim()){toast('El CUIT y los horarios son obligatorios','err');return;}
  c.cuit=cuit.trim();
  c.horarios=hor.trim();
  var cond=(document.getElementById('daCond')||{}).value;if(cond!==undefined)c.condImp=cond.trim();
  var ciu=(document.getElementById('daCiu')||{}).value;if(ciu!==undefined&&ciu.trim())c.ciu=ciu.trim();
  c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  logEvento('edicion',c.id,c.nm,'Datos de alta cargados (CUIT y horarios)','','');
  toast('Datos guardados','ok');
  cMod();
  var f=_altaDespues;_altaDespues=null;
  if(f)f();
  refrescarVistaActual();
}
function sincronizarEsP(c,eta){
  if(eta==='Cliente Activo'){ if(c.esP){c.esP=false;c.fAlta=today();return 'alta';} return ''; }
  if(!c.esP)  { c.esP=true; delete c.fAlta; return 'baja'; }
  return '';
}
function cambiarEtapa(id,eta){
  if(!eta)return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var _esGer=D.user&&D.user.r==='gerente';
  _permitirEtapaGerente=_esGer;
  try{
  var ant=c.etapaEmbudo;
  c.etapaEmbudo=eta;
  var camb=sincronizarEsP(c,eta);
  var conv=camb==='alta';
  var baja=camb==='baja';
  c._modBy=D.user?D.user.n:'?';
  c._modAt=new Date().toISOString();
  logEvento(conv?'conversion':'etapa',c.id,c.nm,(conv?'Prospecto convertido a Cliente Activo':(baja?'Dejo de ser cliente y volvio al embudo: '+ant+' -> '+eta:'Etapa: '+ant+' -> '+eta)),ant,eta);
  fsSetContacto(c);
  }finally{_permitirEtapaGerente=false;}
  // Los datos de alta los completa el admin o el vendedor (el gerente es solo lectura)
  if(conv&&!_esGer)pedirDatosAlta(c.id);
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente')){
    try{if(gSecActual==='E')renderGE();}catch(e){}
    var _m=document.getElementById('modal');
    if(_m&&_m.classList.contains('on')&&!conv&&_modalActual&&_modalActual.tipo==='fichaA')aFicha(c.id);
  } else renderVE();
  toast(es(c.nm)+' '+(conv?'convertido a Cliente Activo':(baja?'volvio a prospecto en '+es(eta):'movido a '+es(eta))),'ok');
}

// ── GIRA ─────────────────────────────────────────────────────────────
// EJECUTAR HOY
// PLANIFICAR
// Contactos que se pueden sumar a la gira. Para el admin, los del vendedor que
// tenga elegido arriba (si eligio "Todos", cualquiera).
function contactosParaGira(){
  var base=misContactos();
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente')&&gVendSel)
    base=base.filter(function(c){return c.vend===gVendSel;});
  return base;
}
// Paradas agendadas de un contacto, de hoy en adelante.
function giraDeContacto(cid){
  var hoy=today();
  return D.gira.filter(function(g){return g.cid===cid&&g.fecha>=hoy;})
    .sort(function(a,b){return (a.fecha||'').localeCompare(b.fecha||'');});
}
// Bloque para la ficha: que dias esta agendado, con como sacarlo y como sumarlo.
// 'ctx' dice a que ficha volver despues de tocar algo ('v' vendedor / 'a' admin).
function giraFichaHTML(cid,ctx){
  var gs=giraDeContacto(cid);
  var h='<div class="card" style="margin-bottom:10px"><div class="ct">EN LA GIRA</div>';
  h+=consumoFichaHTML(cid);
  h+=visitaFijaHTML(cid);
  if(!gs.length)h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">No esta agendado en ningun dia.</div>';
  else{
    gs.forEach(function(g){
      var nom=new Date(g.fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'short'});
      var bloq=giraBloqueada(cid,g.fecha);
      h+='<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
      h+='<span style="flex:1;font-size:13px;font-weight:700;text-transform:capitalize">'+es(nom)+'</span>';
      if(bloq)h+='<span style="font-size:10px;color:var(--muted)">ya visitado</span>';
      else h+='<button class="sm rd" onclick="quitarDeGiraFicha(\''+cid+'\',\''+g.fecha+'\',\''+ctx+'\')" style="font-size:11px;padding:3px 9px">Sacar</button>';
      h+='</div>';
    });
  }
  h+='<div style="display:flex;gap:6px;align-items:center;margin-top:8px;flex-wrap:wrap">';
  h+='<input class="fi" type="date" id="gfFecha_'+es(cid)+'" min="'+today()+'" value="'+today()+'" style="margin:0;width:auto;flex:1;min-width:140px">';
  h+='<button class="sm g" onclick="agendarDesdeFicha(\''+cid+'\',\''+ctx+'\')">Agendar</button>';
  h+='</div></div>';
  return h;
}
function agendarDesdeFicha(cid,ctx){
  if(soloLectura())return;
  var el=document.getElementById('gfFecha_'+cid);
  var f=el&&el.value;
  if(!f){toast('Elegi una fecha','err');return;}
  f=ajustarDiaHabil(f);
  if(D.gira.some(function(g){return g.cid===cid&&g.fecha===f;})){toast('Ya estaba agendado ese dia','err');return;}
  agregarAGira(cid,f);
  volverAFicha(cid,ctx);
}
function quitarDeGiraFicha(cid,fecha,ctx){
  if(giraBloqueada(cid,fecha)){toast('Ya tiene una visita registrada ese dia: no se puede sacar','err');return;}
  D.gira=D.gira.filter(function(g){return !(g.cid===cid&&g.fecha===fecha);});
  fsDelGira(cid,fecha);
  recalcSiHorario(fecha);
  toast('Sacado de la gira','ok');
  volverAFicha(cid,ctx);
}
function volverAFicha(cid,ctx){
  if(ctx==='a')aFicha(cid);else abrirFichaV(cid);
  refrescarVistaActual();
}
function abrirAgregarAGira(fecha){
  var yaEnDia=D.gira.filter(function(g){return g.fecha===fecha;}).map(function(g){return g.cid;});
  var disp=contactosParaGira().filter(function(c){return yaEnDia.indexOf(c.id)<0;}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var nomDia=new Date(fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'short'});
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Fecha: '+es(nomDia)+'</div>';
  h+='<div class="srch" style="margin:0 0 10px;position:sticky;top:0;z-index:2"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="text" id="gBusq" placeholder="Buscar local, cliente o barrio..." oninput="filtrarAgregarGira(\''+fecha+'\')" style="background:none;border:none;outline:none;color:var(--text);font-size:14px;flex:1;font-family:inherit;width:100%"></div>';
  // Area de resultados con altura acotada: scrollea sola aunque este el teclado abierto
  h+='<div id="gBusqR" style="max-height:40vh;overflow-y:auto;-webkit-overflow-scrolling:touch">';
  h+=giraResultadosHTML(disp,fecha);
  h+='</div>';
  oMod('Agregar a la gira',h);
}
// Filas de resultados del buscador de gira (reutilizado en la carga inicial y en el filtrado)
function giraResultadosHTML(lista,fecha){
  if(!lista.length)return '<div style="color:var(--muted);font-size:13px;padding:10px 0">Sin resultados</div>';
  var h='';
  lista.slice(0,30).forEach(function(c){
    h+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--border)"><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    if(c.fan)h+='<div style="font-size:12px;font-weight:600;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div>';
    h+='<span class="tg '+(c.esP?'o':'g')+'">'+(c.esP?'PROS':'CLI')+'</span>';
    h+='<button class="sm g" onclick="agregarAGira(\''+c.id+'\',\''+fecha+'\');this.textContent=\'OK\';this.disabled=true">+ Agregar</button></div>';
  });
  return h;
}
function filtrarAgregarGira(fecha){
  var q=(document.getElementById('gBusq').value||'').toLowerCase();
  var yaEnDia=D.gira.filter(function(g){return g.fecha===fecha;}).map(function(g){return g.cid;});
  var disp=contactosParaGira().filter(function(c){return yaEnDia.indexOf(c.id)<0&&(c.nm.toLowerCase().includes(q)||(c.fan||'').toLowerCase().includes(q)||(c.bar||'').toLowerCase().includes(q));}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  document.getElementById('gBusqR').innerHTML=giraResultadosHTML(disp,fecha);
}
function agregarAGira(cid,fecha){
  var yaExiste=D.gira.some(function(g){return g.cid===cid&&g.fecha===fecha;});
  if(!yaExiste){
    var g={cid:cid,fecha:fecha,orden:D.gira.filter(function(x){return x.fecha===fecha;}).length};
    D.gira.push(g);
    fsSetGira(g);
    recalcSiHorario(fecha);
    toast('Agregado a la gira','ok');
  }
}
// Reglas de integridad de la gira:
// 1. Los dias pasados son historial: los vendedores no pueden modificarlos (el admin si).
// 2. Si el contacto ya tiene una visita registrada ese dia, la parada es un hecho, no un plan: no se borra.
function giraBloqueada(cid,fecha){
  var esAdmin=D.user&&D.user.r==='admin';
  if(fecha<today()&&!esAdmin){toast('Los dias pasados no se pueden modificar','err');return true;}
  var visitado=D.vis.some(function(v){return v.cid===cid&&v.fecha===fecha;});
  if(visitado&&!esAdmin){toast('Ya se registro la visita: no se puede quitar de la gira','err');return true;}
  return false;
}
// Agrupa las paradas del dia por barrio, respetando el orden que ya tenian
// dentro de cada barrio. Devuelve [{barrio, gs:[...]}] en orden de recorrido.
function gruposGiraDia(plan){
  var orden=[],mapa={};
  plan.forEach(function(g){
    var c=D.cli.find(function(x){return x.id===g.cid;});
    var b=((c&&c.bar)||'').trim()||'Sin barrio';
    if(!mapa[b]){mapa[b]=[];orden.push(b);}
    mapa[b].push(g);
  });
  return orden.map(function(b){return {barrio:b,gs:mapa[b]};});
}
// Reescribe el campo 'orden' de todas las paradas del dia segun una lista de
// barrios. Es lo que hace que el mapa dibuje la ruta por zona.
function aplicarOrdenGira(fecha,grupos){
  var n=0;
  grupos.forEach(function(gr){
    gr.gs.forEach(function(g){
      if(g.orden!==n){g.orden=n;fsSetGira(g);}
      n++;
    });
  });
}
var DIAS_NOM=['Domingo','Lunes','Martes','Miercoles','Jueves','Viernes','Sabado'];
function zonasDelDia(dow){
  var z=(D.cfg&&D.cfg.zonasPorDia)||{};
  return z[String(dow)]||[];
}
function paradasPorDia(){
  var n=D.cfg&&D.cfg.paradasPorDia;
  return (n>0&&n<=100)?n:15;
}
// Nivel de prioridad: cuanto mas bajo, antes entra.
function prioridadVisita(c){
  if(!c.esP){
    return tieneFreezerNuestro(c.id)?0:1;        // cliente con freezer / sin freezer
  }
  if((c.etapaEmbudo||'')==='Negociacion')return 2;
  return 3;
}
// Los candidatos de las zonas de ese dia, ya ordenados por prioridad y por
// antiguedad de la ultima visita. No incluye a los que ya estan en la gira.
function candidatosZonaDia(fecha){
  var dow=new Date(fecha+'T12:00:00').getDay();
  var zonas=zonasDelDia(dow);
  if(!zonas.length)return {zonas:[],lista:[]};
  var yaEnDia={};
  D.gira.filter(function(g){return g.fecha===fecha;}).forEach(function(g){yaEnDia[g.cid]=true;});
  var lista=misContactos().filter(function(c){
    if(yaEnDia[c.id])return false;
    return barrioEnZonas(c.bar,zonas);
  }).map(function(c){
    return {c:c, pri:prioridadVisita(c), dias:diasSinGestion(c)};
  });
  lista.sort(function(a,b){
    if(a.pri!==b.pri)return a.pri-b.pri;
    // sin visitas nunca = lo mas viejo de todo
    var da=a.dias===null?99999:a.dias, db=b.dias===null?99999:b.dias;
    return db-da;
  });
  return {zonas:zonas,lista:lista};
}
function etiquetaPrioridad(p){
  return ['Cliente con freezer','Cliente sin freezer','En negociacion','A visitar'][p]||'A visitar';
}
function colorPrioridad(p){
  return ['#4ade80','#22d3ee','#facc15','#6b7280'][p]||'#6b7280';
}
// Pantalla de confirmacion: se ve quien entra y por que, y se puede destildar.
function abrirCargarZona(fecha){
  precargarRutaSemanal();
  var r=candidatosZonaDia(fecha);
  var dow=new Date(fecha+'T12:00:00').getDay();
  var nomDia=DIAS_NOM[dow];
  if(!r.zonas.length){
    var h0='<div style="font-size:13px;margin-bottom:12px">No hay zonas asignadas al <b>'+nomDia.toLowerCase()+'</b>.</div>';
    h0+='<div style="font-size:12px;color:var(--muted);margin-bottom:14px">Asignale una o mas zonas a cada dia de la semana y despues este boton carga la gira solo.</div>';
    h0+='<button class="btn" onclick="abrirZonasPorDia()" style="margin:0">Asignar zonas a los dias</button>';
    oMod('Zona del dia',h0);
    return;
  }
  var tope=paradasPorDia();
  var elegidos=r.lista.slice(0,tope);
  var h='<div style="font-size:12px;color:var(--muted)">'+nomDia+' · '+r.zonas.join(' + ')+'</div>';
  h+='<div style="font-size:13px;margin:6px 0 12px">'+r.lista.length+' contactos en la zona. Te propongo los <b>'+elegidos.length+'</b> mas prioritarios.</div>';
  if(!elegidos.length){
    h+='<div class="empty">Ya estan todos en la gira de hoy.</div>';
    oMod('Cargar zona del dia',h);return;
  }
  var priAnt=-1;
  elegidos.forEach(function(it,i){
    if(it.pri!==priAnt){
      priAnt=it.pri;
      h+=sepHTML('zp:'+it.pri,{t:etiquetaPrioridad(it.pri),c:colorPrioridad(it.pri),m:'12px 0 6px'});
    }
    var c=it.c;
    h+='<label style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<input type="checkbox" class="czChk" data-cid="'+es(c.id)+'" checked style="width:18px;height:18px;flex-shrink:0;accent-color:var(--cyan)">';
    h+='<span style="flex:1;min-width:0"><span style="display:block;font-size:13px;font-weight:700">'+es(c.nm)+'</span>';
    h+='<span style="display:block;font-size:11px;color:var(--muted)">'+es(c.dir||c.bar||'')+' · '+(it.dias===null?'nunca visitado':'hace '+it.dias+' dias')+'</span></span>';
    h+='</label>';
  });
  h+=sepFinHTML();
  h+='<button class="btn" onclick="confirmarCargarZona(\''+fecha+'\')" style="margin:14px 0 8px">Agregar a la gira</button>';
  h+='<button class="btn sec" onclick="abrirZonasPorDia()" style="margin:0">Cambiar las zonas de este dia</button>';
  oMod('Cargar zona del dia',h);
}
function confirmarCargarZona(fecha){
  if(soloLectura())return;
  var chks=document.querySelectorAll('.czChk');
  var ids=[];
  for(var i=0;i<chks.length;i++){ if(chks[i].checked)ids.push(chks[i].getAttribute('data-cid')); }
  if(!ids.length){toast('No marcaste ninguno','err');return;}
  // Elegidos por prioridad, pero recorridos por cercania
  var cs=ids.map(function(id){return D.cli.find(function(x){return x.id===id;});}).filter(Boolean);
  var orden=ordenarPorCercania(cs);
  var base=D.gira.filter(function(g){return g.fecha===fecha;}).length;
  orden.forEach(function(c,i){
    if(D.gira.some(function(g){return g.cid===c.id&&g.fecha===fecha;}))return;
    var ng={cid:c.id,fecha:fecha,orden:base+i};
    D.gira.push(ng);fsSetGira(ng);
  });
  recalcSiHorario(fecha);
  logEvento('visita','','','Gira cargada por zona: '+orden.length+' contactos el '+fmt(fecha),'','');
  cMod();
  toast(orden.length+' contactos agregados a la gira','ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// ── Asignar zonas a cada dia de la semana ───────────────────────────
function abrirZonasPorDia(mantener){
  if(!mantener)_rhTmp=null;
  precargarRutaSemanal();
  var set={};
  D.cli.forEach(function(c){if(!c.eliminado&&(c.bar||'').trim())set[c.bar.trim()]=true;});
  // Los barrios asignados aparecen aunque todavia no tengan contactos
  [1,2,3,4,5,6].forEach(function(dw){zonasDelDia(dw).forEach(function(b){set[b]=true;});});
  var barrios=Object.keys(set).sort();
  var hc=cfgHorario();
  if(_rhTmp)Object.keys(_rhTmp).forEach(function(k){if(_rhTmp[k]===0||_rhTmp[k])hc[k]=_rhTmp[k];});
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Que barrios recorres cada dia y en que horario. Desde la Gira, <b>Cargar ruta</b> trae a los clientes activos de esos barrios con la hora estimada de cada visita, y <b>Zona del dia</b> te propone prospectos por prioridad.</div>';
  h+='<div style="font-size:12px;font-weight:800;color:var(--cyan);margin-bottom:6px">Horario</div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">';
  h+='<div><label class="fl">Hora de arranque</label><input class="fi" type="time" id="rhIni" value="'+es(hc.inicio)+'" style="margin:0"></div>';
  h+='<div><label class="fl">Fin de la mañana</label><input class="fi" type="time" id="rhFinM" value="'+es(hc.finManana)+'" style="margin:0"></div>';
  h+='<div><label class="fl">Tarde desde</label><input class="fi" type="time" id="rhIniT" value="'+es(hc.inicioTarde)+'" style="margin:0"></div>';
  h+='<div><label class="fl">Tarde hasta</label><input class="fi" type="time" id="rhFinT" value="'+es(hc.finTarde)+'" style="margin:0"></div>';
  h+='<div><label class="fl">Minutos por visita</label><input class="fi" type="number" min="5" max="120" id="rhMin" value="'+hc.minVisita+'" style="margin:0"></div>';
  h+='<div><label class="fl">Velocidad en la calle (km/h)</label><input class="fi" type="number" min="3" max="60" id="rhVel" value="'+hc.velKmh+'" style="margin:0"></div>';
  h+='</div>';
  h+='<div class="fg"><label class="fl">Cuantas paradas propone Zona del dia</label><input class="fi" type="number" min="1" max="100" id="zpdTope" value="'+paradasPorDia()+'" style="width:100px"></div>';
  [1,2,3,4,5,6].forEach(function(dw){
    var asig=zonasDelDia(dw);
    h+='<div style="margin-bottom:12px"><div style="font-size:12px;font-weight:800;color:var(--cyan);margin-bottom:6px">'+DIAS_NOM[dw]+'</div><div class="chips">';
    barrios.forEach(function(b){
      var on=asig.indexOf(b)>=0;
      h+='<span class="ch'+(on?' on':'')+'" onclick="togZonaDia('+dw+',this.getAttribute(\'data-b\'))" data-b="'+es(b)+'" style="font-size:11px;padding:5px 10px">'+es(b)+'</span>';
    });
    h+='</div></div>';
  });
  h+='<button class="btn" onclick="guardarZonasPorDia()" style="margin:8px 0 8px">Guardar</button>';
  h+='<button class="btn sec" onclick="abrirSemanaTipo()" style="margin:0">Semana tipo: visitas fijas y bloques</button>';
  oMod('Ruta semanal',h);
}
function leerHorarioForm(){
  var g=function(id){var e=document.getElementById(id);return e?e.value:'';};
  if(!document.getElementById('rhIni'))return null;
  return {inicio:g('rhIni'),finManana:g('rhFinM'),inicioTarde:g('rhIniT'),finTarde:g('rhFinT'),minVisita:parseInt(g('rhMin'),10),velKmh:parseFloat(g('rhVel'))};
}
function togZonaDia(dw,b){
  if(soloLectura())return;
  var rh=leerHorarioForm();if(rh)_rhTmp=rh;
  if(!D.cfg.zonasPorDia)D.cfg.zonasPorDia={};
  var k=String(dw);
  var arr=D.cfg.zonasPorDia[k]||[];
  var i=arr.indexOf(b);
  if(i>=0)arr.splice(i,1);else arr.push(b);
  D.cfg.zonasPorDia[k]=arr;
  abrirZonasPorDia(true);
}
function guardarZonasPorDia(){
  if(soloLectura())return;
  var el=document.getElementById('zpdTope');
  var n=parseInt(el&&el.value,10);
  if(!isNaN(n)&&n>0&&n<=100)D.cfg.paradasPorDia=n;
  var rh=leerHorarioForm();
  if(rh){
    if(!rh.inicio||!rh.finManana||!rh.inicioTarde||!rh.finTarde){toast('Completa los cuatro horarios','err');return;}
    if(hm2min(rh.finManana)<=hm2min(rh.inicio)){toast('El fin de la manana tiene que ser despues del arranque','err');return;}
    if(hm2min(rh.finTarde)<=hm2min(rh.inicioTarde)){toast('La tarde tiene que terminar despues de empezar','err');return;}
    if(!(rh.minVisita>=5&&rh.minVisita<=120)){toast('Minutos por visita: entre 5 y 120','err');return;}
    if(!(rh.velKmh>=3&&rh.velKmh<=60)){toast('Velocidad: entre 3 y 60 km/h','err');return;}
    D.cfg.rutaHorario=rh;
  }
  _rhTmp=null;
  fsSetConfig({zonasPorDia:D.cfg.zonasPorDia||{},paradasPorDia:paradasPorDia(),rutaHorario:D.cfg.rutaHorario||RUTA_HORARIO_DEF});
  // Los dias que ya tienen ruta con horas se acomodan al horario nuevo
  var fs={};D.gira.forEach(function(g){if(g.hora&&g.fecha>=today())fs[g.fecha]=true;});
  Object.keys(fs).forEach(calcularHorarios);
  logEvento('edicion','','','Ruta semanal actualizada (barrios y horarios)','','');
  toast('Ruta semanal guardada','ok');
  cMod();
  refrescarVistaActual();
}
// ── RUTA SEMANAL CON HORARIOS (v9.6) ─────────────────────────────────
// Cada dia tiene sus barrios (los mismos de "Zonas por dia"). "Cargar ruta"
// trae a los clientes activos de esos barrios, los ordena por cercania (GPS)
// y les pone una hora estimada: arranca a la hora de arranque, suma los
// minutos de visita y el traslado entre paradas, y lo que no entra antes del
// fin de la manana pasa a la tarde (desde las 16:00).
// Cada vez que se mueve, se agrega o se saca una parada, las horas se recalculan.
var RUTA_PRECARGA={'1':['Nueva Cordoba','Centro','Alberdi'],'4':['Alta Cordoba','Cofico'],'5':['General Paz','Pueyrredon','Yofre']};
var RUTA_HORARIO_DEF={inicio:'09:00',finManana:'14:00',inicioTarde:'16:00',finTarde:'18:00',minVisita:20,velKmh:20};
function cfgHorario(){
  var o={},c=(D.cfg&&D.cfg.rutaHorario)||{};
  Object.keys(RUTA_HORARIO_DEF).forEach(function(k){o[k]=(c[k]!==undefined&&c[k]!==null&&c[k]!=='')?c[k]:RUTA_HORARIO_DEF[k];});
  o.minVisita=parseInt(o.minVisita,10)||RUTA_HORARIO_DEF.minVisita;
  o.velKmh=parseFloat(o.velKmh)||RUTA_HORARIO_DEF.velKmh;
  return o;
}
function hm2min(s){var p=String(s||'').split(':');var h=parseInt(p[0],10),m=parseInt(p[1],10);if(isNaN(h))return 0;return h*60+(isNaN(m)?0:m);}
function min2hm(n){n=Math.round(n);var h=Math.floor(n/60),m=n%60;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');}
// Mismo barrio aunque este escrito con o sin acento, mayusculas o espacios
function barrioEnZonas(bar,zonas){
  for(var i=0;i<zonas.length;i++){if(mismoBarrio(bar,zonas[i]))return true;}
  return false;
}
// Carga una sola vez los barrios de lunes, jueves y viernes. Solo completa los
// dias que estan vacios: si ya asignaste zonas a un dia, no se tocan. Usa el
// nombre del barrio tal como esta escrito en tus contactos.
function precargarRutaSemanal(){
  if(D.cfg&&D.cfg.rutaPrecargada)return;
  if(typeof CFG_CARGADA!=='undefined'&&!CFG_CARGADA&&fsDB)return;
  if(soloLectura())return;
  if(!D.cfg.zonasPorDia)D.cfg.zonasPorDia={};
  var reales={};
  D.cli.forEach(function(c){var b=(c.bar||'').trim();if(b&&!c.eliminado)reales[b]=(reales[b]||0)+1;});
  var cambio=false;
  Object.keys(RUTA_PRECARGA).forEach(function(dw){
    if((D.cfg.zonasPorDia[dw]||[]).length)return;
    var arr=[];
    RUTA_PRECARGA[dw].forEach(function(nom){
      var enc=Object.keys(reales).filter(function(b){return mismoBarrio(b,nom);});
      // Si hay dos formas de escribirlo, entran las dos (el filtro ya las trata igual)
      if(enc.length)enc.forEach(function(b){if(arr.indexOf(b)<0)arr.push(b);});
      else if(arr.indexOf(nom)<0)arr.push(nom);
    });
    D.cfg.zonasPorDia[dw]=arr;cambio=true;
  });
  D.cfg.rutaPrecargada=true;
  fsSetConfig({zonasPorDia:D.cfg.zonasPorDia,rutaPrecargada:true});
  if(cambio)logEvento('edicion','','','Ruta semanal precargada: lunes, jueves y viernes','','');
}
// Minutos de traslado entre dos paradas. La distancia en linea recta se
// estira un 30% por las calles. Sin GPS se asumen 5 minutos.
function minutosTraslado(a,b,h){
  if(!a||!b||!a.lat||!a.lng||!b.lat||!b.lng)return 5;
  var km=distancia(a,b)*1.3/1000;
  return Math.max(2,Math.round(km/(h||cfgHorario()).velKmh*60));
}
function largoRuta(cs){
  var t=0;for(var i=1;i<cs.length;i++)t+=distancia(cs[i-1],cs[i]);return t;
}
// Orden por GPS: arranca por la punta (el mas alejado del centro de la zona),
// va al mas cercano cada vez y despues desarma los cruces (2-opt).
// Los que no tienen GPS van al final.
function ordenarRutaGPS(cs){
  var con=cs.filter(function(c){return c.lat&&c.lng;});
  var sin=cs.filter(function(c){return !(c.lat&&c.lng);});
  if(con.length<3)return con.concat(sin);
  var la=0,ln=0;con.forEach(function(c){la+=c.lat;ln+=c.lng;});
  var centro={lat:la/con.length,lng:ln/con.length};
  var ini=0,dMax=-1;
  con.forEach(function(c,i){var d=distancia(centro,c);if(d>dMax){dMax=d;ini=i;}});
  var resto=con.slice(),out=[resto.splice(ini,1)[0]];
  while(resto.length){
    var ult=out[out.length-1],mej=0,dMin=Infinity;
    resto.forEach(function(c,i){var d=distancia(ult,c);if(d<dMin){dMin=d;mej=i;}});
    out.push(resto.splice(mej,1)[0]);
  }
  // 2-opt sobre recorrido abierto: si dar vuelta un tramo acorta, se da vuelta
  var mejora=true,vueltas=0;
  while(mejora&&vueltas<50){
    mejora=false;vueltas++;
    for(var i=0;i<out.length-2;i++){
      for(var k=i+2;k<out.length;k++){
        var a=out[i],b=out[i+1],c=out[k],d=out[k+1];
        var antes=distancia(a,b)+(d?distancia(c,d):0);
        var desp=distancia(a,c)+(d?distancia(b,d):0);
        if(desp+1<antes){
          var tramo=out.slice(i+1,k+1).reverse();
          Array.prototype.splice.apply(out,[i+1,tramo.length].concat(tramo));
          mejora=true;
        }
      }
    }
  }
  return out.concat(sin);
}
// Calcula la hora de cada parada de una lista de clientes ya ordenada.
// fijos: {cid:'tarde'|'manana'} para las paradas que se pasaron a mano de turno.
// Devuelve [{c, hora, turno, fuera}] en orden de recorrido (manana y despues tarde).
function horariosDeLista(cs,fijos,horas){
  var h=cfgHorario();fijos=fijos||{};horas=horas||{};
  var finM=hm2min(h.finManana),finT=hm2min(h.finTarde),iniT=hm2min(h.inicioTarde);
  var man=[],tar=[],t=hm2min(h.inicio),prev=null,cortado=false;
  cs.forEach(function(c){
    // Hora fija (semana tipo): se respeta tal cual y el reloj sigue desde ahi
    if(horas[c.id]){
      var hf=hm2min(horas[c.id]);
      if(hf>=iniT){tar.push(c);return;}
      man.push({c:c,hora:horas[c.id],turno:'manana',fuera:hf+h.minVisita>finM});
      t=hf+h.minVisita;prev=c;return;
    }
    if(fijos[c.id]==='tarde'){tar.push(c);return;}
    if(cortado&&fijos[c.id]!=='manana'){tar.push(c);return;}
    var llega=prev?t+minutosTraslado(prev,c,h):t;
    // Si la visita termina despues del fin de la manana, de aca en mas va a la tarde
    if(llega+h.minVisita>finM&&fijos[c.id]!=='manana'){cortado=true;tar.push(c);return;}
    man.push({c:c,hora:min2hm(llega),turno:'manana',fuera:llega+h.minVisita>finM});
    t=llega+h.minVisita;prev=c;
  });
  var res=man.slice();
  // La tarde respeta el orden original de las paradas
  var ordT=cs.filter(function(c){return tar.indexOf(c)>=0;});
  t=hm2min(h.inicioTarde);prev=null;
  ordT.forEach(function(c){
    var llega=prev?t+minutosTraslado(prev,c,h):t;
    if(horas[c.id])llega=hm2min(horas[c.id]);
    res.push({c:c,hora:min2hm(llega),turno:'tarde',fuera:llega+h.minVisita>finT});
    t=llega+h.minVisita;prev=c;
  });
  return res;
}
function diaConHorario(fecha){
  return D.gira.some(function(g){return g.fecha===fecha&&g.hora;});
}
// Recalcula y guarda horas, turno y orden de un dia. Si hay varios vendedores
// el mismo dia, cada uno tiene su propio recorrido y su propio reloj.
function calcularHorarios(fecha){
  var plan=D.gira.filter(function(g){return g.fecha===fecha;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  if(!plan.length)return;
  var porVend={},vends=[];
  plan.forEach(function(g){
    var c=D.cli.find(function(x){return x.id===g.cid;});
    var v=(c&&c.vend)||'';
    if(!porVend[v]){porVend[v]=[];vends.push(v);}
    porVend[v].push({g:g,c:c});
  });
  var n=0;
  vends.forEach(function(v){
    var items=porVend[v].filter(function(it){return it.c;});
    var fijos={};
    var horas={};
    items.forEach(function(it){
      if(it.g.turnoMan&&it.g.turno)fijos[it.c.id]=it.g.turno;
      if(it.g.horaFija&&/^\d\d:\d\d$/.test(it.g.hora||''))horas[it.c.id]=it.g.hora;
    });
    var res=horariosDeLista(items.map(function(it){return it.c;}),fijos,horas);
    res.forEach(function(r){
      var g=items.find(function(it){return it.c.id===r.c.id;}).g;
      var cambio=g.hora!==r.hora||g.turno!==r.turno||!!g.fuera!==r.fuera||g.orden!==n;
      g.hora=r.hora;g.turno=r.turno;g.fuera=r.fuera;g.orden=n;n++;
      if(cambio)fsSetGira(g);
    });
    // Paradas cuyo contacto ya no existe: al final, sin hora
    porVend[v].filter(function(it){return !it.c;}).forEach(function(it){if(it.g.orden!==n){it.g.orden=n;fsSetGira(it.g);}n++;});
  });
}
// Se llama despues de cualquier cambio en un dia: solo actua si ese dia ya
// tiene la ruta con horarios cargada.
function recalcSiHorario(fecha){
  if(fecha&&diaConHorario(fecha))calcularHorarios(fecha);
}
// Resumen del dia para el encabezado de la Gira
function resumenHorarioHTML(plan,fecha){
  var con=plan.filter(function(g){return g.hora;});
  if(!con.length)return '';
  var h=cfgHorario();
  var fin=function(gs){if(!gs.length)return '';var u=gs[gs.length-1];return min2hm(hm2min(u.hora)+h.minVisita);};
  var m=con.filter(function(g){return g.turno!=='tarde';}),t=con.filter(function(g){return g.turno==='tarde';});
  var fuera=con.filter(function(g){return g.fuera;}).length;
  var x='<div style="margin:0 14px 8px;padding:8px 10px;background:var(--s1);border:1px solid var(--border);border-radius:8px;font-size:12px;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center">';
  if(m.length)x+='<span><b style="color:var(--cyan)">Mañana</b> '+m[0].hora+' → '+fin(m)+' · '+m.length+'</span>';
  if(t.length)x+='<span><b style="color:var(--orange)">Tarde</b> '+t[0].hora+' → '+fin(t)+' · '+t.length+'</span>';
  if(fuera)x+='<span style="color:var(--red);font-weight:700">⚠ '+fuera+' no entra'+(fuera>1?'n':'')+' en el horario</span>';
  if(fecha&&(fecha>=today()||(D.user&&D.user.r==='admin')))x+='<button class="sm" onclick="quitarHorariosDia(\''+fecha+'\')" style="margin-left:auto;font-size:10px;padding:3px 8px">Quitar horas</button>';
  x+='</div>';
  return x;
}
function chipHora(g){
  if(!g||!g.hora)return '';
  var col=g.fuera?'var(--red)':g.turno==='tarde'?'var(--orange)':'var(--cyan)';
  return '<span style="font-size:11px;font-weight:800;color:'+col+';font-variant-numeric:tabular-nums;flex-shrink:0">'+g.hora+'</span>';
}
// ── Cargar ruta: vista previa con horas, se puede destildar ──
var _rutaTmp=null;
var _rhTmp=null;   // horario tipeado y no guardado, para no perderlo al tocar un barrio
function abrirCargarRuta(fecha){
  precargarRutaSemanal();
  var dow=new Date(fecha+'T12:00:00').getDay();
  var zonas=zonasDelDia(dow);
  var nomDia=DIAS_NOM[dow];
  if(!zonas.length){
    var h0='<div style="font-size:13px;margin-bottom:12px">El <b>'+nomDia.toLowerCase()+'</b> no tiene barrios asignados.</div>';
    h0+='<button class="btn" onclick="abrirZonasPorDia()" style="margin:0">Armar la ruta semanal</button>';
    oMod('Cargar ruta',h0);return;
  }
  var enDia=misGira().filter(function(g){return g.fecha===fecha;});
  var yaIds={};enDia.forEach(function(g){yaIds[g.cid]=true;});
  var nuevos=contactosParaGira().filter(function(c){
    return !c.esP&&!yaIds[c.id]&&barrioEnZonas(c.bar,zonas);
  });
  var ya=enDia.map(function(g){return D.cli.find(function(x){return x.id===g.cid;});}).filter(Boolean);
  if(!nuevos.length&&!ya.length){
    oMod('Cargar ruta','<div style="font-size:13px">No hay clientes activos en '+es(zonas.join(', '))+'.</div><button class="btn sec" onclick="abrirZonasPorDia()" style="margin:14px 0 0">Cambiar los barrios del dia</button>');
    return;
  }
  var orden=ordenarRutaGPS(ya.concat(nuevos));
  var marc={};orden.forEach(function(c){marc[c.id]=true;});
  // Lo que no entra ni a la tarde arranca destildado (salvo lo que ya estaba en la gira)
  horariosDeLista(orden).forEach(function(r){if(r.fuera&&!yaIds[r.c.id])marc[r.c.id]=false;});
  _rutaTmp={fecha:fecha,zonas:zonas,orden:orden,ya:yaIds,marc:marc};
  var hc=cfgHorario();
  var h='<div style="font-size:12px;color:var(--muted)">'+nomDia+' · '+es(zonas.join(' + '))+'</div>';
  h+='<div style="font-size:12px;margin:6px 0 4px">Arranque '+hc.inicio+' · mañana hasta '+hc.finManana+' · tarde '+hc.inicioTarde+'–'+hc.finTarde+' · '+hc.minVisita+' min por visita</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Ordenado por cercanía. Si ya había paradas ese día, entran al recorrido y todo se reordena. Destildá los que no van y las horas se recalculan.</div>';
  h+='<div id="rutaPrev"></div>';
  h+='<button class="btn" onclick="confirmarCargarRuta()" style="margin:14px 0 8px">Cargar la ruta</button>';
  h+='<button class="btn sec" onclick="abrirZonasPorDia()" style="margin:0">Barrios y horarios</button>';
  oMod('Cargar ruta',h);
  pintarPrevRuta();
}
function pintarPrevRuta(){
  var el=document.getElementById('rutaPrev');if(!el||!_rutaTmp)return;
  var t=_rutaTmp;
  var activos=t.orden.filter(function(c){return t.marc[c.id];});
  var horas={};horariosDeLista(activos).forEach(function(r){horas[r.c.id]=r;});
  var km=largoRuta(activos.filter(function(c){return c.lat&&c.lng;}))/1000;
  var sinGPS=activos.filter(function(c){return !(c.lat&&c.lng);}).length;
  var h='<div style="font-size:13px;margin:4px 0 8px"><b>'+activos.length+'</b> paradas · '+km.toFixed(1).replace('.',',')+' km'+(sinGPS?' · <span style="color:var(--orange)">'+sinGPS+' sin GPS (van al final)</span>':'')+'</div>';
  // Se muestra en el orden real del recorrido: manana y despues tarde
  var lista=t.orden.slice().sort(function(a,b){
    var ra=horas[a.id],rb=horas[b.id];
    if(!ra&&!rb)return 0;if(!ra)return 1;if(!rb)return -1;
    if(ra.turno!==rb.turno)return ra.turno==='manana'?-1:1;
    return hm2min(ra.hora)-hm2min(rb.hora);
  });
  var turnoAnt='';
  lista.forEach(function(c){
    var r=horas[c.id];
    var tu=r?r.turno:'off';
    if(tu!==turnoAnt){
      turnoAnt=tu;
      var lbl=tu==='manana'?'Mañana':tu==='tarde'?'Tarde':'Fuera de la ruta';
      var col=tu==='manana'?'var(--cyan)':tu==='tarde'?'var(--orange)':'var(--muted)';
      h+=sepHTML('rt:'+tu,{t:lbl,c:col,m:'12px 0 6px'});
    }
    var yaEsta=t.ya[c.id];
    h+='<label style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<input type="checkbox" data-cid="'+es(c.id)+'" onchange="togPrevRuta(this)"'+(t.marc[c.id]?' checked':'')+(yaEsta?' disabled':'')+' style="width:18px;height:18px;flex-shrink:0;accent-color:var(--cyan)">';
    h+='<span style="width:42px;flex-shrink:0;font-size:12px;font-weight:800;font-variant-numeric:tabular-nums;color:'+(r?(r.fuera?'var(--red)':'var(--text)'):'var(--muted)')+'">'+(r?r.hora:'—')+'</span>';
    h+='<span style="flex:1;min-width:0"><span style="display:block;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.nm)+'</span>';
    h+='<span style="display:block;font-size:11px;color:var(--muted)">'+es(c.bar||'')+(c.dir?' · '+es(c.dir):'')+(yaEsta?' · ya estaba en la gira':'')+(!(c.lat&&c.lng)?' · sin GPS':'')+(r&&r.fuera?' · <span style="color:var(--red)">no entra en el horario</span>':'')+'</span></span>';
    h+='<span class="tg '+(c.esP?'o':'g')+'">'+(c.esP?'PROS':'CLI')+'</span>';
    h+='</label>';
  });
  el.innerHTML=h;
}
function togPrevRuta(el){
  if(!_rutaTmp)return;
  _rutaTmp.marc[el.getAttribute('data-cid')]=el.checked;
  pintarPrevRuta();
}
function confirmarCargarRuta(){
  if(soloLectura())return;
  var t=_rutaTmp;if(!t)return;
  var fecha=t.fecha;
  var elegidos=t.orden.filter(function(c){return t.marc[c.id];});
  if(!elegidos.length){toast('No marcaste ninguno','err');return;}
  var agregados=0;
  elegidos.forEach(function(c,i){
    var g=D.gira.find(function(x){return x.cid===c.id&&x.fecha===fecha;});
    if(!g){g={cid:c.id,fecha:fecha,orden:i};D.gira.push(g);agregados++;}
    g.orden=i;
    // La carga de ruta reparte de nuevo manana/tarde: se olvidan los turnos puestos a mano
    delete g.turnoMan;delete g.horaFija;
    g.hora=g.hora||'--';   // marca de dia con horario; calcularHorarios pone la real
  });
  calcularHorarios(fecha);
  logEvento('visita','','','Ruta cargada: '+elegidos.length+' paradas ('+agregados+' nuevas) el '+fmt(fecha)+' · '+t.zonas.join(', '),'','');
  _rutaTmp=null;
  cMod();
  toast('Ruta cargada: '+elegidos.length+' paradas','ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// Saca los horarios de un dia (vuelve a ser una gira comun)
function quitarHorariosDia(fecha){
  if(soloLectura())return;
  D.gira.filter(function(g){return g.fecha===fecha&&g.hora;}).forEach(function(g){
    delete g.hora;delete g.fuera;delete g.turnoMan;delete g.horaFija;
    // Firestore: set() sin merge reemplaza el documento, asi que los campos borrados desaparecen
    fsSetGira(g);
  });
  toast('Horarios quitados','ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// ── SEMANA TIPO (v9.7) ───────────────────────────────────────────────
// La semana que Jorge definio: visitas fijas con su hora y bloques de trabajo
// (prospeccion, revisitas, cierre del pedido, entrega, cobros). Se guarda en
// la config. "Cargar semana" la pone en la Gira de la semana que estas viendo;
// los bloques se ven siempre en el dia que corresponde.
// Cada visita se escribe con el nombre del local y se vincula a un contacto
// (cid). Lo que no se pudo vincular solo no se carga hasta que lo elijas.
var SEMANA_TIPO_DEF={
  '1':{visitas:[['09:00','Autoservicio NC'],['09:24','Pecorino'],['09:49','24/7 Sucursal'],['10:12','Sur Almacén'],['10:37','Di Navarro'],['11:03','Coco Loco'],['11:31','24/7'],['11:54','Max Candy'],['12:18','Unagi']],
       bloques:[['12:38','13:30','Revisitas a interesados de Nueva Córdoba'],['14:00','15:30','Cerrar el pedido']]},
  '2':{visitas:[],bloques:[['09:00','14:00','Prospección'],['16:00','18:00','Revisitas a los que dijeron "me interesa"']]},
  '3':{visitas:[],bloques:[['09:00','14:00','Entrega con el chofer'],['16:00','18:00','Cobros pendientes y carga de datos en el CRM']]},
  '4':{visitas:[['09:00','Club Municipal'],['09:30','Despensa Hidalgo'],['09:54','Al lado'],['10:17','Minimarket Vale']],
       bloques:[['10:40','14:00','Prospección en Alta Córdoba y Cofico']]},
  '5':{visitas:[['09:00','La Esquina Market'],['09:24','Despensa MyM'],['09:51','Corner'],['10:16','Alto Paz Patria'],['10:42','Ohana'],['11:05','Alto Paz Roma'],['11:29','Alto Paz'],['11:53','Colegio Garzón']],
       bloques:[['12:15','14:00','Prospección en Pueyrredón y Yofre']]}
};
function semanaTipo(){return (D.cfg&&D.cfg.semanaTipo)||null;}
function diaTipo(dow){var s=semanaTipo();return (s&&s[String(dow)])||{visitas:[],bloques:[]};}
// Busca el contacto por nombre: primero exacto (nombre, nombre de fantasia o
// los dos juntos, sin acentos ni mayusculas); si no, uno solo que lo contenga.
// 'usados' evita vincular dos visitas del mismo dia al mismo contacto.
function buscarContactoPorNombre(nom,usados){
  var n=normTxt(nom);if(!n)return '';
  usados=usados||{};
  var cs=D.cli.filter(function(c){return !c.eliminado&&!usados[c.id];});
  var exac=cs.filter(function(c){
    return normTxt(c.nm)===n||normTxt(c.fan)===n||normTxt((c.nm||'')+' '+(c.fan||''))===n||normTxt((c.fan||'')+' '+(c.nm||''))===n;
  });
  if(exac.length===1)return exac[0].id;
  if(exac.length>1)return '';   // dos con el mismo nombre: que elija Jorge
  var cont=cs.filter(function(c){
    var a=normTxt(c.nm),b=normTxt(c.fan);
    return (a&&(a.indexOf(n)>=0||n.indexOf(a)>=0&&a.length>=4))||(b&&(b.indexOf(n)>=0||n.indexOf(b)>=0&&b.length>=4));
  });
  return cont.length===1?cont[0].id:'';
}
// Intenta vincular las visitas que todavia no tienen contacto. Devuelve si cambio algo.
function vincularSemanaTipo(st){
  var cambio=false;
  Object.keys(st).forEach(function(dw){
    // v9.22: un semanal va dos veces el mismo dia (A y B): los usados se cuentan por letra
    var usados={A:{},B:{}};
    (st[dw].visitas||[]).forEach(function(v){
      if(v.cid&&D.cli.some(function(c){return c.id===v.cid&&!c.eliminado;}))letrasDe(v).forEach(function(l){usados[l][v.cid]=true;});
      else if(v.cid){v.cid='';cambio=true;}
    });
    (st[dw].visitas||[]).forEach(function(v){
      if(v.cid)return;
      var ocup={};letrasDe(v).forEach(function(l){Object.keys(usados[l]).forEach(function(k){ocup[k]=true;});});
      var id=buscarContactoPorNombre(v.n,ocup);
      if(id){v.cid=id;letrasDe(v).forEach(function(l){usados[l][id]=true;});cambio=true;}
    });
  });
  return cambio;
}
// La primera vez arma la semana tipo con lo que definiste y la guarda.
function asegurarSemanaTipo(){
  if(semanaTipo()){
    if(vincularSemanaTipo(D.cfg.semanaTipo)&&!soloLectura())fsSetConfig({semanaTipo:D.cfg.semanaTipo});
    return D.cfg.semanaTipo;
  }
  var st={};
  Object.keys(SEMANA_TIPO_DEF).forEach(function(dw){
    var d=SEMANA_TIPO_DEF[dw];
    st[dw]={
      visitas:d.visitas.map(function(x){return {h:x[0],n:x[1],cid:''};}),
      bloques:d.bloques.map(function(x){return {d:x[0],a:x[1],t:x[2]};})
    };
  });
  vincularSemanaTipo(st);
  D.cfg.semanaTipo=st;
  if(!soloLectura()){
    fsSetConfig({semanaTipo:st});
    logEvento('edicion','','','Semana tipo precargada','','');
  }
  return st;
}
function nombreContacto(cid){
  var c=D.cli.find(function(x){return x.id===cid;});
  return c?(c.nm+(c.fan?' · '+c.fan:'')):'';
}
// ── Bloques en el dia ──
function bloquesDelDia(fecha){
  var s=semanaTipo();if(!s)return [];
  var dow=new Date(fecha+'T12:00:00').getDay();
  return ((s[String(dow)]||{}).bloques||[]).filter(function(b){return b.d&&b.t;})
    .map(function(b){return {d:b.d,a:b.a,t:b.t,f:fecha};})
    .sort(function(a,b){return hm2min(a.d)-hm2min(b.d);});
}
function filaBloqueHTML(b,chico){
  var tarde=hm2min(b.d)>=hm2min(cfgHorario().inicioTarde);
  var col=tarde?'var(--orange)':'var(--purple, #a78bfa)';
  if(esBloqueProspeccion(b)&&b.f){
    var x=filaBloqueHTMLBase(b,chico,col);
    return '<div onclick="abrirProspeccion(\''+b.f+'\')" style="cursor:pointer" title="Ver prospectos y cargar locales nuevos">'+x.replace(es(b.t)+'</','&#128269; '+es(b.t)+' <span style="opacity:.7">›</span></')+'</div>';
  }
  return filaBloqueHTMLBase(b,chico,col);
}
function filaBloqueHTMLBase(b,chico,col){
  if(chico)return '<div style="margin:2px 6px;padding:5px 8px;border-radius:6px;border:1px dashed '+col+';font-size:10px;color:'+col+'"><b style="font-variant-numeric:tabular-nums">'+es(b.d)+(b.a?'–'+es(b.a):'')+'</b> '+es(b.t)+'</div>';
  return '<div style="margin:6px 10px;padding:9px 12px;border-radius:8px;border:1px dashed '+col+';background:rgba(167,139,250,.06);display:flex;gap:10px;align-items:center">'+
    '<span style="font-size:12px;font-weight:800;color:'+col+';font-variant-numeric:tabular-nums;flex-shrink:0">'+es(b.d)+(b.a?'–'+es(b.a):'')+'</span>'+
    '<span style="font-size:13px;font-weight:700">'+es(b.t)+'</span></div>';
}
// Devuelve los bloques que van antes de una parada (segun su hora) y los saca
// de la cola. Sin hora, la parada no consume bloques.
function bloquesAntesDe(cola,g){
  var h='';
  if(!g||!g.hora||!/^\d\d:\d\d$/.test(g.hora))return h;
  while(cola.length&&hm2min(cola[0].d)<=hm2min(g.hora)){h+=filaBloqueHTML(cola.shift());}
  return h;
}
// ── Cargar semana ──
// Fechas Lun-Vie de la semana que se esta mirando en la Gira
function fechasSemanaGira(){
  var lunes=new Date();
  var dow=lunes.getDay()===0?6:lunes.getDay()-1;
  lunes.setDate(lunes.getDate()-dow+(gSemOffset*7));
  var out=[];
  for(var i=0;i<5;i++){var d=new Date(lunes);d.setDate(lunes.getDate()+i);out.push(fechaLocal(d));}
  return out;
}
function abrirCargarSemana(){
  var st=asegurarSemanaTipo();
  var hoy=today();
  var fechas=fechasSemanaGira();
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Carga las visitas fijas con su hora en cada dia de esta semana. Los quincenales entran solo en su semana (A o B; el ciclo va de jueves a miércoles). Los dias que ya pasaron no se tocan. Lo que ya tenias agendado se queda, despues de las visitas fijas.</div>';
  var total=0,sinVinc=0;
  fechas.forEach(function(f){
    var dow=new Date(f+'T12:00:00').getDay();
    var dt=st[String(dow)]||{visitas:[],bloques:[]};
    var pasado=f<hoy;
    var nom=new Date(f+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'numeric'});
    var _let=letraSemana(f);
    h+=sepHTML('sem:'+f,{t:es(nom)+' <span style="text-transform:none;font-size:10px;padding:1px 6px;border-radius:8px;border:1px solid currentColor">semana '+_let+'</span>',tt:'capitalize',c:pasado?'var(--muted)':'var(--cyan)',r:pasado?'<span style="font-size:10px;color:var(--muted)">ya pasó</span>':''});
    var items=[];
    (dt.visitas||[]).forEach(function(v){if(visitaVaEnFecha(v,f))items.push({h:v.h,v:v});});
    (dt.bloques||[]).forEach(function(b){items.push({h:b.d,b:b});});
    items.sort(function(a,b){return hm2min(a.h)-hm2min(b.h);});
    if(!items.length)h+='<div style="font-size:12px;color:var(--muted)">Nada cargado para este día</div>';
    items.forEach(function(it){
      if(it.b){h+='<div style="font-size:12px;color:var(--muted);padding:3px 0"><b style="font-variant-numeric:tabular-nums">'+es(it.b.d)+'–'+es(it.b.a||'')+'</b> '+es(it.b.t)+'</div>';return;}
      var v=it.v,ok=!!v.cid;
      if(!pasado){if(ok)total++;else sinVinc++;}
      var ya=ok&&D.gira.some(function(g){return g.cid===v.cid&&g.fecha===f;});
      h+='<div style="font-size:13px;padding:4px 0;display:flex;gap:8px;'+(pasado?'opacity:.45':'')+'"><b style="width:42px;flex-shrink:0;font-variant-numeric:tabular-nums">'+es(v.h)+'</b><span style="flex:1;min-width:0">'+es(v.n)+
        (ok?'<span style="display:block;font-size:11px;color:var(--muted)">'+es(nombreContacto(v.cid))+(ya?' · ya estaba agendado':'')+'</span>':'<span style="display:block;font-size:11px;color:var(--red)">sin vincular a un contacto: no se carga</span>')+'</span></div>';
    });
  });
  h+=sepFinHTML();
  h+='<div style="font-size:13px;margin:14px 0 4px"><b>'+total+'</b> visitas para cargar'+(sinVinc?' · <span style="color:var(--red)">'+sinVinc+' sin vincular</span>':'')+'</div>';
  if(total)h+='<button class="btn" onclick="confirmarCargarSemana()" style="margin:10px 0 8px">Cargar la semana</button>';
  h+='<button class="btn sec" onclick="abrirSemanaTipo()" style="margin:0">'+(sinVinc?'Vincular y editar la semana tipo':'Editar la semana tipo')+'</button>';
  oMod('Cargar semana',h);
}
function confirmarCargarSemana(){
  if(soloLectura())return;
  var st=asegurarSemanaTipo();
  var hoy=today(),cargadas=0,dias=0;
  fechasSemanaGira().forEach(function(f){
    if(f<hoy)return;
    var dow=new Date(f+'T12:00:00').getDay();
    var vs=((st[String(dow)]||{}).visitas||[]).filter(function(v){return v.cid&&/^\d\d:\d\d$/.test(v.h||'')&&visitaVaEnFecha(v,f);})
      .slice().sort(function(a,b){return hm2min(a.h)-hm2min(b.h);});
    if(!vs.length)return;
    dias++;
    var fijos={};
    vs.forEach(function(v,i){
      var g=D.gira.find(function(x){return x.cid===v.cid&&x.fecha===f;});
      if(!g){g={cid:v.cid,fecha:f};D.gira.push(g);}
      g.orden=i;g.hora=v.h;g.horaFija=true;
      delete g.turnoMan;delete g.fuera;
      fijos[v.cid]=true;cargadas++;
    });
    // Lo que ya estaba agendado ese dia va despues, en el orden que tenia
    var n=vs.length;
    D.gira.filter(function(g){return g.fecha===f&&!fijos[g.cid];})
      .sort(function(a,b){return(a.orden||0)-(b.orden||0);})
      .forEach(function(g){g.orden=n++;if(!g.hora)g.hora='--';});
    calcularHorarios(f);
    // calcularHorarios solo guarda lo que cambio: las nuevas se guardan seguro
    D.gira.filter(function(g){return g.fecha===f&&fijos[g.cid];}).forEach(function(g){fsSetGira(g);});
  });
  logEvento('visita','','','Semana tipo cargada: '+cargadas+' visitas en '+dias+' dias','','');
  cMod();
  toast(cargadas?'Semana cargada: '+cargadas+' visitas':'No habia visitas para cargar','ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// ── Editar la semana tipo ──
var _stEdit=null;
function abrirSemanaTipo(){
  var st=asegurarSemanaTipo();
  _stEdit=JSON.parse(JSON.stringify(st));   // copia: nada cambia hasta Guardar
  pintarSemanaTipo();
}
function pintarSemanaTipo(){
  var st=_stEdit;
  var _hoyL=letraSemana(today()),_juev=juevesDelCiclo(today());
  var _sig=new Date(_juev+'T12:00:00');_sig.setDate(_sig.getDate()+7);
  var h='<div style="padding:9px 12px;border-radius:8px;border:1px solid var(--cyan);margin-bottom:10px;font-size:13px"><b>Hoy es semana '+_hoyL+'</b> <span style="font-size:11px;color:var(--muted)">(ciclo de jueves a miércoles; el jueves '+fmt(fechaLocal(_sig))+' arranca la semana '+(_hoyL==='A'?'B':'A')+')</span></div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Tu semana fija. Al lado de la hora elegís <b>A+B</b> (todas las semanas), <b>A</b> o <b>B</b> (quincenal). Un cliente semanal va dos veces: una A y una B. Las visitas en rojo no están vinculadas a un contacto: tocá <b>Elegir</b>. Los cambios se guardan al tocar <b>Guardar</b>.</div>';
  [1,2,3,4,5].forEach(function(dw){
    var dt=st[String(dw)]||(st[String(dw)]={visitas:[],bloques:[]});
    h+='<div style="margin:14px 0 6px;font-size:12px;font-weight:800;color:var(--cyan)">'+DIAS_NOM[dw]+'</div>';
    (dt.visitas||[]).forEach(function(v,i){
      var ok=!!v.cid;
      h+='<div style="display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
      h+='<input class="fi" type="time" value="'+es(v.h||'')+'" data-dw="'+dw+'" data-i="'+i+'" onchange="stSetHora(this)" style="margin:0;width:88px;flex-shrink:0;padding:6px">';
      h+='<select class="fi" data-dw="'+dw+'" data-i="'+i+'" onchange="stSetSem(this)" title="Semana" style="margin:0;width:62px;flex-shrink:0;padding:6px 4px;font-size:12px;font-weight:800;'+(v.sem?'color:var(--cyan);border-color:var(--cyan)':'')+'"><option value=""'+(!v.sem?' selected':'')+'>A+B</option><option value="A"'+(v.sem==='A'?' selected':'')+'>A</option><option value="B"'+(v.sem==='B'?' selected':'')+'>B</option></select>';
      h+='<span style="flex:1;min-width:0;font-size:12px"><b>'+es(v.n)+'</b><span style="display:block;font-size:11px;color:'+(ok?'var(--muted)':'var(--red)')+'">'+(ok?es(nombreContacto(v.cid)):'sin vincular')+'</span></span>';
      h+='<button class="sm" data-dw="'+dw+'" data-i="'+i+'" onclick="stElegir(this)" style="font-size:11px;padding:3px 8px">'+(ok?'Cambiar':'Elegir')+'</button>';
      h+='<button class="lx" data-dw="'+dw+'" data-i="'+i+'" data-k="visitas" onclick="stQuitar(this)">✕</button>';
      h+='</div>';
    });
    (dt.bloques||[]).forEach(function(b,i){
      h+='<div style="display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px dashed rgba(255,255,255,.08)">';
      h+='<input class="fi" type="time" value="'+es(b.d||'')+'" data-dw="'+dw+'" data-i="'+i+'" data-f="d" onchange="stSetBloque(this)" style="margin:0;width:88px;flex-shrink:0;padding:6px">';
      h+='<input class="fi" type="time" value="'+es(b.a||'')+'" data-dw="'+dw+'" data-i="'+i+'" data-f="a" onchange="stSetBloque(this)" style="margin:0;width:88px;flex-shrink:0;padding:6px">';
      h+='<input class="fi" type="text" value="'+es(b.t||'')+'" data-dw="'+dw+'" data-i="'+i+'" data-f="t" onchange="stSetBloque(this)" style="margin:0;flex:1;min-width:0;padding:6px;font-size:12px">';
      h+='<button class="lx" data-dw="'+dw+'" data-i="'+i+'" data-k="bloques" onclick="stQuitar(this)">✕</button>';
      h+='</div>';
    });
    h+='<div style="display:flex;gap:6px;margin-top:6px"><button class="sm g" data-dw="'+dw+'" onclick="stAgregarVisita(this)" style="font-size:11px">+ Visita</button><button class="sm" data-dw="'+dw+'" onclick="stAgregarBloque(this)" style="font-size:11px">+ Bloque</button></div>';
  });
  h+='<button class="btn" onclick="guardarSemanaTipo()" style="margin:16px 0 8px">Guardar</button>';
  h+='<button class="btn sec" onclick="_stEdit=null;cMod()" style="margin:0">Cancelar</button>';
  oMod('Semana tipo',h);
}
function stDia(el){return _stEdit[el.getAttribute('data-dw')];}
function stSetHora(el){var v=stDia(el).visitas[+el.getAttribute('data-i')];if(v)v.h=el.value;}
function stSetSem(el){var v=stDia(el).visitas[+el.getAttribute('data-i')];if(!v)return;if(el.value)v.sem=el.value;else delete v.sem;pintarSemanaTipo();}
function stSetBloque(el){var b=stDia(el).bloques[+el.getAttribute('data-i')];if(b)b[el.getAttribute('data-f')]=el.value;}
function stQuitar(el){stDia(el)[el.getAttribute('data-k')].splice(+el.getAttribute('data-i'),1);pintarSemanaTipo();}
function stAgregarBloque(el){var d=stDia(el);d.bloques=d.bloques||[];d.bloques.push({d:'',a:'',t:''});pintarSemanaTipo();}
// Elegir contacto: buscador. Para una visita nueva, el nombre sale del contacto.
var _stSel=null;
function stAgregarVisita(el){_stSel={dw:el.getAttribute('data-dw'),i:-1,n:''};stBuscador();}
function stElegir(el){var dw=el.getAttribute('data-dw'),i=+el.getAttribute('data-i');_stSel={dw:dw,i:i,n:_stEdit[dw].visitas[i].n};stBuscador();}
function stBuscador(){
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">'+(_stSel.i<0?'Nueva visita del '+DIAS_NOM[+_stSel.dw].toLowerCase():'Contacto para <b>'+es(_stSel.n)+'</b>')+'</div>';
  h+='<input class="fi" type="text" id="stQ" placeholder="Buscar por nombre o barrio..." oninput="stFiltrar()" value="'+es(_stSel.n||'')+'" style="margin:0 0 8px">';
  h+='<div id="stR" style="max-height:45vh;overflow-y:auto"></div>';
  h+='<button class="btn sec" onclick="pintarSemanaTipo()" style="margin:10px 0 0">Volver</button>';
  oMod('Elegir contacto',h);
  stFiltrar();
}
function stFiltrar(){
  var q=normTxt((document.getElementById('stQ')||{}).value||'');
  var cs=contactosParaGira().filter(function(c){return !q||normTxt(c.nm).indexOf(q)>=0||normTxt(c.fan).indexOf(q)>=0||normTxt(c.bar).indexOf(q)>=0;})
    .sort(function(a,b){return (a.nm||'').localeCompare(b.nm||'');}).slice(0,40);
  var h=cs.length?'':'<div style="font-size:12px;color:var(--muted);padding:8px 0">Sin resultados. Probá con una parte del nombre.</div>';
  cs.forEach(function(c){
    h+='<div onclick="stUsar(this.getAttribute(\'data-cid\'))" data-cid="'+es(c.id)+'" style="padding:9px 0;border-bottom:1px solid var(--border);cursor:pointer"><div style="font-size:13px;font-weight:700">'+es(c.nm)+(c.fan?' <span style="color:var(--cyan)">· '+es(c.fan)+'</span>':'')+'</div><div style="font-size:11px;color:var(--muted)">'+es(c.bar||'')+(c.dir?' · '+es(c.dir):'')+' · '+(c.esP?'Prospecto':'Cliente')+'</div></div>';
  });
  var el=document.getElementById('stR');if(el)el.innerHTML=h;
}
function stUsar(cid){
  var d=_stEdit[_stSel.dw];
  if(_stSel.i<0){
    var ult=d.visitas.length?d.visitas[d.visitas.length-1].h:'';
    var c=D.cli.find(function(x){return x.id===cid;});
    var nA=d.visitas.filter(function(v){return v.sem==='A';}).length,nB=d.visitas.filter(function(v){return v.sem==='B';}).length;
    var hayAB=nA||nB;
    var nv={h:ult?min2hm(hm2min(ult)+cfgHorario().minVisita+5):cfgHorario().inicio,n:c?c.nm:'',cid:cid};
    if(hayAB)nv.sem=nA<=nB?'A':'B';   // v9.22: en un dia con quincenales, va a la semana con menos visitas
    d.visitas.push(nv);
  } else d.visitas[_stSel.i].cid=cid;
  _stSel=null;
  pintarSemanaTipo();
}
function guardarSemanaTipo(){
  if(soloLectura())return;
  var st=_stEdit;var err='';
  Object.keys(st).forEach(function(dw){
    var d=st[dw];
    d.bloques=(d.bloques||[]).filter(function(b){return b.d||b.a||b.t;});
    d.visitas.forEach(function(v){if(!/^\d\d:\d\d$/.test(v.h||''))err='Falta la hora de '+v.n+' ('+DIAS_NOM[+dw]+')';});
    var _oc={A:{},B:{}};
    d.visitas.forEach(function(v){if(!v.cid)return;letrasDe(v).forEach(function(l){if(_oc[l][v.cid])err=v.n+' está dos veces en la semana '+l+' del '+DIAS_NOM[+dw].toLowerCase();_oc[l][v.cid]=true;});});
    d.bloques.forEach(function(b){
      if(!b.d||!b.a||!b.t)err='Completá desde, hasta y texto de cada bloque ('+DIAS_NOM[+dw]+')';
      else if(hm2min(b.a)<=hm2min(b.d))err='Un bloque del '+DIAS_NOM[+dw].toLowerCase()+' termina antes de empezar';
    });
    d.visitas.sort(function(a,b){return hm2min(a.h)-hm2min(b.h);});
  });
  if(err){toast(err,'err');return;}
  D.cfg.semanaTipo=st;_stEdit=null;
  fsSetConfig({semanaTipo:st});
  logEvento('edicion','','','Semana tipo actualizada','','');
  toast('Semana tipo guardada','ok');
  cMod();
  refrescarVistaActual();
}
// Agrupa en tramos consecutivos (turno + barrio) respetando el orden real:
// en un dia con horarios, la lista tiene que leerse de arriba a abajo como el reloj.
function tramosGiraDia(plan){
  var out=[];
  plan.forEach(function(g){
    var c=D.cli.find(function(x){return x.id===g.cid;});
    var b=((c&&c.bar)||'').trim()||'Sin barrio';
    var tu=g.turno==='tarde'?'tarde':'manana';
    var u=out[out.length-1];
    if(u&&u.turno===tu&&mismoBarrio(u.barrio,b))u.gs.push(g);
    else out.push({barrio:b,turno:tu,gs:[g]});
  });
  return out;
}
function agruparGiraPorBarrio(fecha){
  if(soloLectura())return;
  var plan=misGira().filter(function(g){return g.fecha===fecha;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  if(!plan.length)return;
  var grupos=gruposGiraDia(plan);
  // Los barrios con mas paradas primero: se arranca por la zona mas cargada
  grupos.sort(function(a,b){
    if(a.barrio==='Sin barrio')return 1;
    if(b.barrio==='Sin barrio')return -1;
    return b.gs.length-a.gs.length;
  });
  aplicarOrdenGira(fecha,grupos);
  recalcSiHorario(fecha);
  toast('Gira agrupada en '+grupos.length+' barrio'+(grupos.length!==1?'s':''),'ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// Mueve un barrio entero al principio o al final del recorrido
function moverBarrio(fecha,barrio,dir){
  if(soloLectura())return;
  var plan=misGira().filter(function(g){return g.fecha===fecha;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  var grupos=gruposGiraDia(plan);
  var i=grupos.findIndex(function(gr){return gr.barrio===barrio;});
  if(i<0)return;
  var gr=grupos.splice(i,1)[0];
  if(dir==='arriba')grupos.unshift(gr);else grupos.push(gr);
  aplicarOrdenGira(fecha,grupos);
  recalcSiHorario(fecha);
  if(giraCont==='gGB')renderGG();else renderVG();
}
function encabezadoBarrioGira(fecha,barrio,cuantos,esPrimero,esUltimo){
  var r='';
  if(!esPrimero)r+='<button class="lx" title="Llevar este barrio al principio" style="color:var(--cyan)" onclick="event.stopPropagation();moverBarrio(\''+fecha+'\',\''+es(barrio).replace(/'/g,"")+'\',\'arriba\')">&#9650;</button>';
  if(!esUltimo)r+='<button class="lx" title="Llevar este barrio al final" style="color:var(--cyan)" onclick="event.stopPropagation();moverBarrio(\''+fecha+'\',\''+es(barrio).replace(/'/g,"")+'\',\'abajo\')">&#9660;</button>';
  return sepHTML('gira:'+barrio,{t:'&#128205; '+es(barrio),n:cuantos,r:r,m:'12px 14px 6px'});
}
function quitarDeGira(cid,fecha){
  if(giraBloqueada(cid,fecha))return;
  D.gira=D.gira.filter(function(g){return !(g.cid===cid&&g.fecha===fecha);});
  fsDelGira(cid,fecha);
  recalcSiHorario(fecha);
  if(giraCont==='gGB')renderGG();else renderVG();
  toast('Quitado de la gira','ok');
}

// ── NUEVA VISITA: adaptada segun tipo de contacto ─────────────────────
function abrirVisita(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  if(c.esP){abrirVisitaProspecto(id);}else{aVisita(id);}
}
// Visita simple para PROSPECTOS
function abrirVisitaProspecto(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  vpCid=id;
  if(!vpEstado||vpEstado.cid!==id){vpVendio=null;vpPedidoId='';}
  // v9.21: si hoy ya se le tomo un pedido, queda vinculado a esta visita
  var _vpAuto=false;
  if(!vpPedidoId){var _pp=pedidoDelDiaSinVisita(id);if(_pp){vpPedidoId=_pp.id;vpVendio=true;_vpAuto=true;}}
  var h='<div style="font-size:22px;font-weight:800;margin-bottom:6px">'+es(c.nm)+'</div>';
  h+='<div style="font-size:13px;color:var(--muted);margin-bottom:16px">'+es(c.etapaEmbudo||'Prospecto')+(c.bar?' · '+es(c.bar):'')+'</div>';
  h+='<div id="deuPros">'+deudaEnVisitaHTML(id,'pros')+'</div>';
  h+='<div class="fg"><label class="fl">Observaciones de la visita</label><textarea class="fi fta" id="vpObs" rows="3" placeholder="Que paso en la visita? Mostro interes? Datos importantes..."></textarea></div>';
  h+='<div class="fg"><label class="fl">Se realizo una venta?</label>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">';
  h+='<div id="vpSi" onclick="togVP(true)" style="padding:16px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-size:16px;font-weight:800;cursor:pointer;background:var(--s2);color:var(--muted)">SI</div>';
  h+='<div id="vpNo" onclick="togVP(false)" style="padding:16px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-size:16px;font-weight:800;cursor:pointer;background:var(--s2);color:var(--muted)">NO</div></div></div>';
  h+='<div id="vpVentaBox" style="display:none">'+pedidoEnVisitaProsHTML()+'</div>';
  h+='<div class="fg"><label class="fl">Mover en el embudo</label>';
  h+='<select class="fi" id="vpEta"><option value="">Mantener etapa actual ('+es(c.etapaEmbudo||'Nuevo Prospecto')+')</option>';
  ET.concat(SA).forEach(function(et){if(et!==c.etapaEmbudo)h+='<option value="'+es(et)+'">'+es(et)+'</option>';});
  h+='</select></div>';
  // CAMPO CLAVE: próxima visita -> se agrega sola a la Gira
  h+='<div class="fg"><label class="fl">Proxima visita <span style="color:var(--cyan);font-size:11px">(se agrega automaticamente a la Gira)</span></label>';
  h+='<input class="fi" type="date" id="vpProx" min="'+today()+'" value="'+(c.prox||'')+'"></div>';
  h+='<button class="btn or" onclick="guardarVisitaProspecto(\''+id+'\')">Guardar visita</button>';
  oMod('Visita a prospecto',h);
  // Si venimos de cargar el pedido, se repone lo que ya estaba escrito
  if(vpEstado&&vpEstado.cid===id){
    var o=document.getElementById('vpObs');if(o)o.value=vpEstado.obs||'';
    var e=document.getElementById('vpEta');if(e)e.value=vpEstado.eta||'';
    var p=document.getElementById('vpProx');if(p&&vpEstado.prox)p.value=vpEstado.prox;
    if(vpEstado.vendio!==null&&vpEstado.vendio!==undefined)togVP(vpEstado.vendio);
  } else if(_vpAuto)togVP(true);
}
// Recordatorio de deuda para el paso Venta de cualquier visita. Si el cliente
// no debe nada no muestra nada, para no ensuciar la pantalla.
// 'ctx': 'wiz' vuelve al wizard de cliente, 'pros' a la visita a prospecto.
function deudaEnVisitaHTML(cid,ctx){
  var sal=saldoDe(cid);
  if(sal<=0)return '';
  var prom=compromisoDe(cid), desde=deudaDesde(cid), d=desde?dias(desde):null;
  var venc=prom&&prom<today();
  var h='<div class="card" style="border:1px solid var(--red);margin-bottom:12px"><div class="ct" style="color:var(--red)">&#9888; TE DEBE PLATA</div>';
  h+='<div style="font-size:22px;font-weight:900;color:var(--red)">'+plata(sal)+'</div>';
  h+='<div style="font-size:11px;color:var(--muted)">'+(d!==null?'arrastra hace '+d+' dias':'sin fecha')+'</div>';
  if(prom)h+='<div style="font-size:11px;font-weight:700;color:'+(venc?'var(--red)':'var(--yellow)')+';margin-top:2px">'+(venc?'Prometio pagar el '+fmt(prom)+' y no pago':'Se comprometio a pagar el '+fmt(prom))+'</div>';
  h+='<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
  h+='<button class="sm g" onclick="cobrarEnVisita(\''+cid+'\',\''+ctx+'\')">Registrar el cobro</button>';
  h+='<button class="sm" onclick="verCuenta(\''+cid+'\')">Ver la cuenta</button>';
  h+='</div></div>';
  return h;
}
// Abre el cobro desde la visita y al volver refresca el bloque, sin perder nada
// de lo que el vendedor ya haya cargado en el formulario.
function cobrarEnVisita(cid,ctx){
  registrarPago(cid,ctx==='pros'?'vpros':'vwiz');
}
function refrescarDeudaEnVisita(){
  var w=document.getElementById('deuWiz');
  if(w)w.innerHTML=deudaEnVisitaHTML(W.cid,'wiz');
  var p=document.getElementById('deuPros');
  if(p&&vpCid)p.innerHTML=deudaEnVisitaHTML(vpCid,'pros');
}
// Estado del formulario mientras se va a cargar el pedido, para no perder lo escrito
var vpEstado=null;
var vpPedidoId='';
function pedidoEnVisitaProsHTML(){
  var p=vpPedidoId?D.ped.find(function(x){return x.id===vpPedidoId;}):null;
  if(p){
    var debe=p.cobrado!==undefined?(Number(p.total||0)-Number(p.cobrado||0)):0;
    var h='<div class="card" style="border:1px solid var(--green)"><div class="ct" style="color:var(--green)">PEDIDO CARGADO</div>';
    h+='<div style="font-size:20px;font-weight:900;color:var(--green)">'+plata(p.total)+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">'+(p.items?p.items.length:0)+' renglones · pasa a Cliente Activo al guardar</div>';
    if(debe>0)h+='<div style="font-size:12px;color:var(--red);font-weight:700;margin-top:4px">Quedo debiendo '+plata(debe)+'</div>';
    h+='<button class="sm" onclick="tomarPedidoEnVisitaPros()" style="margin-top:8px">Corregir el pedido</button>';
    h+='</div>';
    return h;
  }
  return '<div class="card"><div style="font-size:12px;color:var(--muted);margin-bottom:8px">Carga el pedido con los productos: de ahi salen el total, el texto para fabrica y la deuda si no lo cobraste entero. Al guardarlo el prospecto pasa a Cliente Activo.</div>'+
    '<button class="btn" onclick="tomarPedidoEnVisitaPros()" style="margin:0">Tomar el pedido</button></div>';
}
// Guarda lo escrito, abre el pedido, y al volver repone el formulario
function tomarPedidoEnVisitaPros(){
  var id=vpCid;if(!id)return;
  var o=document.getElementById('vpObs'),e=document.getElementById('vpEta'),p=document.getElementById('vpProx');
  vpEstado={cid:id,obs:o?o.value:'',eta:e?e.value:'',prox:p?p.value:'',vendio:vpVendio};
  volverAVisitaPros=id;
  abrirPedido(id);
}
var volverAVisitaPros='';
var vpCid='';
var vpVendio=null;
function togVP(si){
  vpVendio=si;
  var bS=document.getElementById('vpSi');var bN=document.getElementById('vpNo');var box=document.getElementById('vpVentaBox');
  if(bS){bS.style.background=si?'rgba(74,222,128,.2)':'var(--s2)';bS.style.borderColor=si?'var(--green)':'var(--border)';bS.style.color=si?'var(--green)':'var(--muted)';}
  if(bN){bN.style.background=!si?'rgba(248,113,113,.2)':'var(--s2)';bN.style.borderColor=!si?'var(--red)':'var(--border)';bN.style.color=!si?'var(--red)':'var(--muted)';}
  if(box)box.style.display=si?'block':'none';
}
function guardarVisitaProspecto(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var _limpiar=function(){vpEstado=null;vpPedidoId='';vpVendio=null;vpCid='';};
  var obs=document.getElementById('vpObs').value;
  var eta=document.getElementById('vpEta').value;
  var hoy=today();
  var v={id:uid(),cid:id,fecha:hoy,vend:D.user?D.user.n:'',tipo:'prospecto',vendio:vpVendio,obs:obs};
  var conv=false;
  // Elegir "Cliente Activo" en el desplegable tiene que convertirlo tambien por
  // dentro. Si no, queda con la etapa puesta pero sigue contando como prospecto:
  // no aparece en el filtro Clientes, ni en el dashboard, ni en la exportacion.
  if(eta){v.eta=eta;c.etapaEmbudo=eta;if(sincronizarEsP(c,eta)==='alta'){v.conversion=true;conv=true;}}
  if(vpVendio===true){
    // El pedido ya dejo uv, la deuda y la conversion a Cliente Activo.
    var ped=vpPedidoId?D.ped.find(function(x){return x.id===vpPedidoId;}):null;
    if(ped){
      v.pid=ped.id;v.fechaPedido=ped.fecha;v.monto=Number(ped.total||0);
      c.uv=ped.fecha;
      if(c.esP){c.esP=false;c.etapaEmbudo='Cliente Activo';c.fAlta=hoy;v.eta='Cliente Activo';v.conversion=true;conv=true;}
    } else {
      toast('Marcaste que vendiste pero no cargaste el pedido','err');
      return;
    }
  }
  c.ul=hoy;
  // Próxima visita → agregar automáticamente a la Gira. Si no se cargó una fecha
  // y el contacto sigue activo en el embudo, se sugiere una automáticamente para
  // que ningún contacto quede sin seguimiento agendado.
  var proxEl=document.getElementById('vpProx');
  var prox=proxEl?ajustarDiaHabil(proxEl.value):'';
  var autoSug=false;
  if(!prox&&!conv&&vpVendio!==true){
    var etaRef=eta||c.etapaEmbudo||'Nuevo Prospecto';
    if(etaRef!=='No Le Interesa'&&etaRef!=='Perdido'){prox=sugerirProxima(etaRef);autoSug=true;}
  }
  if(prox){
    c.prox=prox;
    v.prox=prox;
    var yaEnGira=D.gira.some(function(g){return g.cid===id&&g.fecha===prox;});
    if(!yaEnGira){
      var ng={cid:id,fecha:prox,orden:D.gira.filter(function(x){return x.fecha===prox;}).length};
      D.gira.push(ng);
      fsSetGira(ng);
    }
  }
  v=fusionarConAuto(v);
  D.vis.push(v);
  // Trazabilidad
  if(conv){logEvento('conversion',c.id,c.nm,'Prospecto convertido a Cliente Activo','Prospecto','Cliente Activo');}
  else if(vpVendio===true){logEvento('venta',c.id,c.nm,'Venta registrada en visita a prospecto','','');}
  else{logEvento('visita',c.id,c.nm,'Visita registrada'+(prox?' — Proxima: '+prox:''),'','');}
  fsSetVisita(v);
  fsSetContacto(c);
  cMod();
  toast(prox?'Visita guardada · Gira agendada para '+fmt(prox)+(autoSug?' (sugerida)':''):vpVendio===true?'Venta registrada!':'Visita guardada','ok');
  _limpiar();
  renderVH();
  refrescarVistaActual();
  if(gTab==='ejec')renderVG();
  // Confirmar ubicacion la primera vez, si el vendedor esta en el local
  if(!tieneUbicacion(c)&&(!D.user||D.user.r==='vendedor')){setTimeout(function(){confirmarUbicacion(c.id);},400);}
}
// ── MAPA DE CONTACTOS (Leaflet + OpenStreetMap, sin API key) ──────────
// Objetivo: ver donde estan los clientes y donde falta entrar (desarrollo de zona).
var vMapaObj=null,vMapaCapa=null;   // mapa del vendedor
var gMapaObj=null,gMapaCapa=null;   // mapa del admin
var vMFiltroEtapa='';               // filtro por etapa en el mapa del vendedor
var gMFiltroEtapa='';
var vMFiltroTipo='';                 // '' todos | 'cli' | 'pros'
var gMFiltroTipo='';

function crearMapa(contId){
  var mapa=L.map(contId,{zoomControl:true,attributionControl:true}).setView([-31.4201,-64.1888],12); // Cordoba Capital
  ponerCapasMapa(mapa);           // v9.23: fondo claro por defecto, selector de fondo y plan B
  observarTamanoMapa(mapa,contId);
  mapa._ajustar=true;
  return mapa;
}
function pintarMarcadores(mapa,capaVieja,lista,filtroEtapa,esAdmin,filtroTipo){
  if(capaVieja)mapa.removeLayer(capaVieja);
  var capa=L.layerGroup();
  var bounds=[];
  lista.forEach(function(c){
    if(!c.gpsOk||!c.lat||!c.lng)return;
    if(filtroTipo==='cli'&&c.esP)return;
    if(filtroTipo==='pros'&&!c.esP)return;
    // Acordo el freezer pero todavia no esta activo (por firmar / por entregar):
    // se distingue con el mismo color del boton "Acordar freezer", no es cliente activo todavia.
    var coAcordado=D.com.some(function(co){return co.cid===c.id&&comVigente(co)&&estadoComodato(co)!=='activo';});
    if(filtroTipo==='freezerPend'&&!coAcordado)return;
    var eta=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
    var inact=clienteInactivo(c);
    if(filtroEtapa==='__inactivo'){if(!inact)return;}
    else if(filtroEtapa==='Cliente Activo'){if(eta!==filtroEtapa||inact)return;}
    else if(filtroEtapa&&eta!==filtroEtapa)return;
    // RELLENO = etapa del embudo. En el mapa el cliente activo va celeste y el inactivo gris.
    var col=inact?'#64748b':eta==='Cliente Activo'?'#22d3ee':(EC[eta]||'#94a3b8');
    var esNeg=(eta==='Negociacion');
    // BORDE = situacion del freezer, que antes pisaba el relleno y confundia.
    var bordeCol='#0b1220', bordeAncho=2;
    var tieneFz=!c.esP&&tieneFreezerNuestro(c.id);
    if(tieneFz){bordeCol='#4ade80';bordeAncho=4;}          // freezer nuestro puesto
    else if(coAcordado){bordeCol='#ec4899';bordeAncho=4;}  // lo acordo, falta entregar
    // Sucursal: punto mas chico, pero con SU color, no el de la casa central.
    var radio=esNeg?12:9;
    if(c.sucursalDe)radio=6;
    var m=L.circleMarker([c.lat,c.lng],{radius:radio,fillColor:col,color:bordeCol,weight:bordeAncho,fillOpacity:.92});
    var pop='<div style="font-family:inherit;min-width:170px">';
    pop+='<div style="font-weight:800;font-size:14px;margin-bottom:2px">'+es(c.nm)+'</div>';
    if(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase())pop+='<div style="font-size:12px;font-weight:700;color:#0891b2">'+es(c.fan)+'</div>';
    pop+='<div style="font-size:11px;color:#666">'+es(c.bar||c.ciu||'')+(c.tipo?' · '+es(c.tipo):'')+'</div>';
    pop+='<div style="font-size:11px;margin-top:3px"><span style="background:'+col+';color:'+(esNeg?'#0b1220':'#fff')+';padding:2px 8px;border-radius:10px;font-weight:700">'+(inact?'Cliente inactivo':es(eta))+'</span>'+(!c.esP?' '+chipCategoria(categoriaDe(c),true):'')+'</div>';
    if(inact)pop+='<div style="font-size:11px;color:#475569;margin-top:3px">Sin pedido hace '+dias(refInactividad(c))+' días</div>';
    if(tieneFz)pop+='<div style="font-size:11px;color:#16a34a;font-weight:700;margin-top:3px">&#10052; Freezer nuestro puesto</div>';
    else if(coAcordado)pop+='<div style="font-size:11px;color:#db2777;font-weight:700;margin-top:3px">&#10052; Acordo freezer, falta entregar</div>';
    if(c.sucursalDe){var padrePop=D.cli.find(function(x){return x.id===c.sucursalDe;});if(padrePop)pop+='<div style="font-size:10px;color:#888;margin-top:3px">Sucursal de '+es(padrePop.nm)+'</div>';}
    pop+='<div style="display:flex;gap:6px;margin-top:8px">';
    pop+='<button onclick="'+(esAdmin?'aFicha':'abrirFichaV')+'(\''+c.id+'\')" style="background:#0891b2;color:#fff;border:none;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer">Ver ficha</button>';
    if(!esAdmin)pop+='<button onclick="agregarAGiraDesdeMapa(\''+c.id+'\')" style="background:#22223a;color:#4ade80;border:1px solid #4ade80;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer">+ Gira</button>';
    pop+='</div></div>';
    m.bindPopup(pop);
    capa.addLayer(m);
    bounds.push([c.lat,c.lng]);
  });
  capa.addTo(mapa);
  mapa._ultBounds=bounds;
  if(bounds.length)mapa.fitBounds(bounds,{padding:[35,35],maxZoom:15});
  return capa;
}
function barraMapaHTML(lista,filtroActual,fnFiltro,fnCentro,filtroTipo,fnFiltroTipo,rubro,fnRubro,listaTodos){
  var conf=lista.filter(function(c){return c.gpsOk&&c.lat&&c.lng;}).length;
  var sinConf=lista.length-conf;
  var selEstilo='background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer';
  var h='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">';
  h+='<select onchange="'+fnFiltroTipo+'(this.value)" style="'+selEstilo+'">';
  h+='<option value=""'+(!filtroTipo?' selected':'')+'>Todos</option>';
  h+='<option value="cli"'+(filtroTipo==='cli'?' selected':'')+'>Solo clientes</option>';
  h+='<option value="pros"'+(filtroTipo==='pros'?' selected':'')+'>Solo prospectos</option>';
  h+='<option value="freezerPend"'+(filtroTipo==='freezerPend'?' selected':'')+'>Freezer pendiente</option>';
  h+='</select>';
  h+='<select onchange="'+fnFiltro+'(this.value)" style="'+selEstilo+'">';
  h+='<option value="">Todas las etapas</option>';
  ET.concat(SA).forEach(function(e){h+='<option value="'+es(e)+'"'+(filtroActual===e?' selected':'')+'>'+es(e)+'</option>';});
  h+='<option value="__inactivo"'+(filtroActual==='__inactivo'?' selected':'')+'>Clientes inactivos (gris)</option>';
  h+='</select>';
  // v9.21: tipo de negocio (solo los que tienen contactos cargados)
  if(fnRubro){
    var cnt={};(listaTodos||lista).forEach(function(c){if(c.tipo)cnt[c.tipo]=(cnt[c.tipo]||0)+1;});
    var tipos=Object.keys(cnt).sort(function(a,b){return a.localeCompare(b);});
    h+='<select onchange="'+fnRubro+'(this.value)" style="'+selEstilo+(rubro?';border-color:var(--cyan);color:var(--cyan)':'')+'">';
    h+='<option value="">Todos los tipos de negocio</option>';
    tipos.forEach(function(t){h+='<option value="'+es(t)+'"'+(rubro===t?' selected':'')+'>'+es(t)+' ('+cnt[t]+')</option>';});
    h+='<option value="__sin"'+(rubro==='__sin'?' selected':'')+'>Sin tipo cargado</option>';
    h+='</select>';
  }
  h+='<button class="sm g" onclick="'+fnCentro+'()" style="font-size:11px">&#128205; Mi ubicacion</button>';
  h+='<span style="font-size:11px;color:var(--muted);margin-left:auto">'+conf+' en el mapa</span>';
  if(sinConf)h+='<button class="sm" onclick="abrirSinUbicacion(\'todos\')" style="font-size:11px;color:var(--orange);border-color:var(--orange)">&#128205; Sin ubicación ('+sinConf+')</button>';
  h+='</div>';
  h+='<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">';
  ET.forEach(function(e){h+='<span style="font-size:10px;color:var(--muted);display:flex;align-items:center;gap:4px"><span style="width:9px;height:9px;border-radius:50%;background:'+(e==='Cliente Activo'?'#22d3ee':(EC[e]||'#94a3b8'))+';display:inline-block'+''+'"></span>'+es(e)+'</span>';});
  h+='<span style="font-size:10px;color:var(--muted);display:flex;align-items:center;gap:4px"><span style="width:11px;height:11px;border-radius:50%;background:var(--muted);border:3px solid #ec4899;display:inline-block;box-sizing:border-box"></span>borde rosa: acordo freezer</span>';
  h+='<span style="font-size:10px;color:var(--muted);display:flex;align-items:center;gap:4px"><span style="width:6px;height:6px;border-radius:50%;background:var(--muted);display:inline-block"></span>punto chico: sucursal</span>';
  h+='<span style="font-size:10px;color:var(--muted);display:flex;align-items:center;gap:4px"><span style="width:9px;height:9px;border-radius:50%;background:#22d3ee;border:2px solid #4ade80;box-sizing:border-box;display:inline-block"></span>Cliente con freezer nuestro</span>';
  h+='</div>';
  if(!conf)h+='<div style="font-size:11px;color:var(--orange);margin-top:6px">Todavia no hay contactos confirmados en el mapa. La ubicacion se confirma con GPS al crear un prospecto o en la primera visita a un cliente, parado en el local.</div>';
  return h;
}
function setVMFiltroEtapa(v){vMFiltroEtapa=v;renderVM();}
function setGMFiltroEtapa(v){gMFiltroEtapa=v;renderGM();}
function setVMFiltroTipo(v){vMFiltroTipo=v;renderVM();}
function setGMFiltroTipo(v){gMFiltroTipo=v;renderGM();}
var vMRubro='',gMRubro='';
function setVMRubro(v){vMRubro=v;renderVM();}
function setGMRubro(v){gMRubro=v;renderGM();}
function filtrarRubroMapa(lista,r){
  if(!r)return lista;
  if(r==='__sin')return lista.filter(function(c){return !c.tipo;});
  return lista.filter(function(c){return c.tipo===r;});
}
// P3: desde el popup del mapa, agendar una visita eligiendo solo la fecha.
function agregarAGiraDesdeMapa(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  if(vMapaObj)vMapaObj.closePopup();
  var hoy=today();
  var man=new Date();man.setDate(man.getDate()+1);var manStr=fechaLocal(man);
  var h='<div style="margin-bottom:10px"><div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  if(c.fan)h+='<div style="font-size:12px;color:var(--cyan)">'+es(c.fan)+'</div>';
  if(c.dir)h+='<div style="font-size:12px;color:var(--muted)">📍 '+es(c.dir)+'</div>';
  h+='</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:6px">¿Para que dia lo agendas?</div>';
  h+='<div style="display:flex;gap:8px;margin-bottom:10px">';
  h+='<button class="btn" style="flex:1;margin:0" onclick="confirmarGiraMapa(\''+cid+'\',\''+hoy+'\')">Hoy</button>';
  h+='<button class="btn sec" style="flex:1;margin:0" onclick="confirmarGiraMapa(\''+cid+'\',\''+manStr+'\')">Mañana</button>';
  h+='</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:4px">O elegi una fecha:</div>';
  h+='<input type="date" id="giraMapaFecha" value="'+hoy+'" min="'+hoy+'" style="width:100%;background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:9px;font-size:14px;font-family:inherit;margin-bottom:10px">';
  h+='<button class="btn" style="width:100%;margin:0" onclick="confirmarGiraMapa(\''+cid+'\',document.getElementById(\'giraMapaFecha\').value)">Agendar</button>';
  oMod('Agregar a la gira',h);
}
function confirmarGiraMapa(cid,fecha){
  if(!fecha){toast('Elegi una fecha','err');return;}
  agregarAGira(cid,fecha);
  cMod();
}
var vMiUbicMarker=null;
function centrarMiUbicacion(mapa){
  capturarGPS(function(g){
    if(!g){toast('No se pudo obtener tu ubicacion','err');return;}
    mapa.setView([g.lat,g.lng],15);
    dibujarMiUbicacion(mapa,g);
  });
}
// P2A: dibuja/actualiza el punto "estas aca" (azul con halo, distinto de los clientes)
function dibujarMiUbicacion(mapa,g){
  // Silencio a proposito: la capa puede no estar puesta todavia.
  if(vMiUbicMarker){try{mapa.removeLayer(vMiUbicMarker);}catch(e){}}
  var grp=L.layerGroup();
  L.circleMarker([g.lat,g.lng],{radius:14,fillColor:'#3b82f6',color:'#3b82f6',weight:1,fillOpacity:.18}).addTo(grp);
  L.circleMarker([g.lat,g.lng],{radius:7,fillColor:'#3b82f6',color:'#fff',weight:3,fillOpacity:1}).addTo(grp).bindPopup('Estas aca');
  grp.addTo(mapa);
  vMiUbicMarker=grp;
}
function centrarVM(){if(vMapaObj)centrarMiUbicacion(vMapaObj);}
function centrarGM(){if(gMapaObj)centrarMiUbicacion(gMapaObj);}
function renderVM(){
  var top=document.getElementById('vMTop');var cont=document.getElementById('vMapa');
  if(!top||!cont)return;
  var mcTodos=misContactos();
  var mc=filtrarRubroMapa(mcTodos,vMRubro);
  top.innerHTML=barraMapaHTML(mc,vMFiltroEtapa,'setVMFiltroEtapa','centrarVM',vMFiltroTipo,'setVMFiltroTipo',vMRubro,'setVMRubro',mcTodos);
  if(typeof L==='undefined'){cont.innerHTML='<div class="empty" style="padding-top:40px">El mapa necesita conexion a internet la primera vez que se abre.</div>';return;}
  if(!vMapaObj){cont.innerHTML='';vMapaObj=crearMapa('vMapa');}
  vMapaCapa=pintarMarcadores(vMapaObj,vMapaCapa,mc,vMFiltroEtapa,false,vMFiltroTipo);
  capturarGPS(function(g){if(g&&vMapaObj)dibujarMiUbicacion(vMapaObj,g);}); // P2A: tu ubicacion en vivo
  asegurarMapaVisible(vMapaObj);
}
// ── FREEZERS DEL VENDEDOR ─────────────────────────────────────────────
// Ve solo los comodatos de SUS clientes. Puede avanzar estados (firmado/entregado)
// y registrar retiros, pero no crear desde cero ni eliminar (eso es del admin).
var vCoF2='pend';
function renderVCo(){
  var top=document.getElementById('vCoF');var cont=document.getElementById('vCoB');
  if(!top||!cont)return;
  var misIds={};misContactos(true).forEach(function(c){misIds[c.id]=true;});
  var cs=D.com.filter(function(co){return misIds[co.cid];});

  top.innerHTML='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+['pend','act','ret','cae','all'].map(function(f){return '<span class="fb'+(vCoF2===f?' on':'')+'" onclick="vCoF2=\''+f+'\';renderVCo()">'+(f==='pend'?'Pendientes':f==='act'?'Activos':f==='ret'?'Retirados':f==='cae'?'Caidos':'Todos')+'</span>';}).join('')+'<button class="btn" onclick="nuevoAcuerdoFreezer()" style="margin:0 0 0 auto;width:auto;padding:8px 14px;font-size:13px;background:linear-gradient(90deg,#fbbf24,#22d3ee);color:#0b1220;font-weight:800">❄ Acordar freezer</button></div>';

  var nAct=cs.filter(function(co){return estadoComodato(co)==='activo';}).length;
  var nFirm=cs.filter(function(co){return estadoComodato(co)==='por_firmar';}).length;
  var nEntr=cs.filter(function(co){return estadoComodato(co)==='por_entregar';}).length;
  var h='';
  h+='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border);display:flex;gap:12px;flex-wrap:wrap;align-items:center">';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--green)">'+nAct+'</div><div style="font-size:10px;color:var(--muted)">ACTIVOS</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:#22d3ee">'+nEntr+'</div><div style="font-size:10px;color:var(--muted)">POR ENTREGAR</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:#fbbf24">'+nFirm+'</div><div style="font-size:10px;color:var(--muted)">POR FIRMAR</div></div>';
  h+='</div>';

  var lista=cs;
  if(vCoF2==='pend')lista=cs.filter(function(co){var e=estadoComodato(co);return e==='por_firmar'||e==='por_entregar';});
  else if(vCoF2==='act')lista=cs.filter(function(co){return estadoComodato(co)==='activo';});
  else if(vCoF2==='ret')lista=cs.filter(function(co){return estadoComodato(co)==='ret';});
  else if(vCoF2==='cae')lista=cs.filter(function(co){return estadoComodato(co)==='cancel';});

  var ordenEst={por_firmar:0,por_entregar:1,activo:2,ret:3,cancel:4};
  lista.sort(function(a,b){var ea=ordenEst[estadoComodato(a)],eb=ordenEst[estadoComodato(b)];if(ea!==eb)return ea-eb;return (a.fe||'').localeCompare(b.fe||'');});

  if(!lista.length){h+='<div class="empty">Sin freezers en esta vista</div>';cont.innerHTML=h;return;}

  var hoyS=today();var estadoAnterior=null;
  lista.forEach(function(co){
    var e=estadoComodato(co);
    if(e!==estadoAnterior){
      var titulos={por_firmar:'⏳ POR FIRMAR',por_entregar:'📦 POR ENTREGAR',activo:'✅ ACTIVOS',ret:'❌ RETIRADOS',cancel:'⛔ ACUERDOS CAIDOS'};
      h+='<div style="padding:12px 14px 6px;font-size:12px;font-weight:800;color:'+colorEstadoCom(e)+'">'+titulos[e]+'</div>';
      estadoAnterior=e;
    }
    var vencido=(e==='por_firmar'||e==='por_entregar')&&co.fe&&co.fe<hoyS;
    h+='<div class="cc"'+(vencido?' style="border-left:3px solid var(--red)"':'')+'><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700">'+es(co.cnm||'?')+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">'+(co.nro?'Freezer #'+es(co.nro):'Sin N° asignado')+(co.marca?' · '+es(co.marca):'')+'</div>';
    if(e==='por_firmar')h+='<div style="font-size:11px;color:'+(vencido?'var(--red)':'var(--muted)')+';margin-top:2px">'+(vencido?'⚠ Volver a buscar firma: ':'Volver a buscar firma: ')+fmt(co.fe)+'</div>';
    else if(e==='por_entregar')h+='<div style="font-size:11px;color:'+(vencido?'var(--red)':'var(--muted)')+';margin-top:2px">'+(vencido?'⚠ Entrega vencida: ':'Entrega pactada: ')+fmt(co.fe)+'</div>';
    else if(e==='activo')h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Entregado: '+fmt(co.fe)+'</div>';
    else if(e==='cancel')h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Se cayo el '+fmt(co.fcancel)+(co.motivoCancel?' · '+es(co.motivoCancel):'')+'</div>';
    else h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Retiro: '+fmt(co.fr)+'</div>';
    h+='</div><span class="tg" style="background:rgba('+h2r(colorEstadoCom(e))+',.15);color:'+colorEstadoCom(e)+'">'+labelEstadoCom(e)+'</span></div>';
    h+='<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
    if(e==='por_firmar')h+='<button class="sm g" onclick="avanzarComodatoV(\''+co.id+'\',\'por_entregar\')">✍ Marcar firmado</button>';
    if(e==='por_entregar')h+='<button class="sm g" onclick="avanzarComodatoV(\''+co.id+'\',\'activo\')">📦 Marcar entregado</button>';
    if(e==='activo')h+='<button class="sm" onclick="retCoV(\''+co.id+'\')" style="color:var(--orange)">Registrar retiro</button>';
    if(e==='por_firmar'||e==='por_entregar')h+='<button class="sm" onclick="caerComodato(\''+co.id+'\',\'v\')" style="color:var(--muted)">Se cayo el acuerdo</button>';
    if(e==='cancel')h+='<button class="sm g" onclick="revivirComodato(\''+co.id+'\',\'v\')">Volver a ponerlo en juego</button>';
    if(e!=='ret'&&e!=='cancel')h+='<button class="sm" onclick="editarPendiente(\''+co.id+'\')" style="color:var(--cyan)">Editar</button>';
    h+='</div></div>';
  });
  cont.innerHTML=h;
}
function avanzarComodatoV(id,estado){avanzarComodato(id,estado);renderVCo();}
function retCoV(id){retCo(id);renderVCo();}
// Cargar un acuerdo de freezer desde la propia pestaña Freezers, sin salir:
// primero se elige el contacto, despues se completan los datos (reusa acordoFreezer).
function nuevoAcuerdoFreezer(){
  var conFreezer={};D.com.forEach(function(co){if(comVigente(co))conFreezer[co.cid]=true;});
  var disp=misContactos(true).filter(function(c){return !conFreezer[c.id];}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var h='<div class="srch" style="margin:0 0 10px;position:sticky;top:0"><input type="text" id="afqBusq" placeholder="Buscar cliente o prospecto..." oninput="filtrarAcuerdoFreezer()" style="background:none;border:none;outline:none;color:var(--text);font-size:14px;width:100%;font-family:inherit"></div>';
  h+='<div id="afqLista" style="max-height:50vh;overflow-y:auto">'+listaAcuerdoFreezerHTML(disp)+'</div>';
  oMod('Acordar freezer - elegir cliente',h);
}
function listaAcuerdoFreezerHTML(lista){
  if(!lista.length)return '<div style="color:var(--muted);font-size:13px;padding:10px 0">Sin resultados. Los que ya tienen freezer en curso no aparecen.</div>';
  var h='';
  lista.slice(0,40).forEach(function(c){
    h+='<div onclick="acordoFreezer(\''+c.id+'\')" style="display:flex;align-items:center;gap:8px;padding:10px 4px;border-bottom:1px solid var(--border);cursor:pointer">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    if(c.fan&&normTxt(c.fan)!==normTxt(c.nm))h+='<div style="font-size:12px;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||c.ciu||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div>';
    h+='<span class="tg '+(c.esP?'o':'g')+'">'+(c.esP?'PROS':'CLI')+'</span>';
    h+='<span style="color:var(--cyan);font-size:18px">›</span>';
    h+='</div>';
  });
  return h;
}
function filtrarAcuerdoFreezer(){
  var q=(document.getElementById('afqBusq').value||'').toLowerCase();
  var conFreezer={};D.com.forEach(function(co){if(comVigente(co))conFreezer[co.cid]=true;});
  var disp=misContactos(true).filter(function(c){return !conFreezer[c.id]&&(c.nm.toLowerCase().includes(q)||(c.fan||'').toLowerCase().includes(q)||(c.bar||'').toLowerCase().includes(q));}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  document.getElementById('afqLista').innerHTML=listaAcuerdoFreezerHTML(disp);
}
// ══════════════════════════════════════════════════════════════════════
// VENTAS: los pedidos que se cargaron y la plata que esta en la calle.
// Antes los pedidos solo se veian entrando cliente por cliente, y el panel de
// deudores solo aparecia si ya habia alguien debiendo: si estaba vacio no
// habia forma de llegar. Ahora es una pestania fija.
// ══════════════════════════════════════════════════════════════════════
var vVSolapa='ped';   // 'ped' | 'ronda' | 'entr' | 'deu' | 'pagos'
var vVPer='sem';      // hoy | sem | mes | todo
function setVVSolapa(x){vVSolapa=x;renderVV();}
function setVVPer(p){vVPer=p;refrescarPedidosYDeudas();}
// Pedidos que le corresponden al usuario actual
function misPedidos(){
  if(!D.user||D.user.r==='admin'||D.user.r==='gerente')return D.ped.slice();
  var mios={};D.cli.forEach(function(c){if(c.vend===D.user.n)mios[c.id]=true;});
  return D.ped.filter(function(p){return mios[p.cid]||p.vend===D.user.n;});
}
function desdePeriodo(p){
  var d=new Date();
  if(p==='hoy')return today();
  if(p==='sem'){d.setDate(d.getDate()-(d.getDay()===0?6:d.getDay()-1));return fechaLocal(d);}
  if(p==='mes')return today().slice(0,7)+'-01';
  return '2000-01-01';
}
function pedidosDelPeriodo(lista,per){
  var desde=desdePeriodo(per);
  return lista.filter(function(p){return enPeriodo(p.fecha,per);})
    .sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');});
}
// El admin ve lo mismo, pero sobre todos los vendedores.
var gPSolapa='ped';
function setGPSolapa(x){gPSolapa=x;renderGP();}
function renderGP(){
  var top=document.getElementById('gPF'),cont=document.getElementById('gPB');
  if(!top||!cont)return;
  var deuL=deudores();
  var totDeu=deuL.reduce(function(t,d){return t+d.saldo;},0);
  var _faltaG=faltanPreguntar(), _pendG=misPendientes().length;
  top.innerHTML='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+
    '<span class="fb'+(gPSolapa==='ronda'?' on':'')+'" onclick="setGPSolapa(\'ronda\')">Ronda'+(_faltaG?' ('+_faltaG+')':'')+'</span>'+
    '<span class="fb'+(gPSolapa==='entr'?' on':'')+'" onclick="setGPSolapa(\'entr\')">Entregas'+(_pendG?' ('+_pendG+')':'')+'</span>'+
    '<span class="fb'+(gPSolapa==='ped'?' on':'')+'" onclick="setGPSolapa(\'ped\')">Pedidos</span>'+
    '<span class="fb'+(gPSolapa==='deu'?' on':'')+'" onclick="setGPSolapa(\'deu\')">Deudores'+(deuL.length?' ('+deuL.length+')':'')+'</span>'+
    '<span class="fb'+(gPSolapa==='pagos'?' on':'')+'" onclick="setGPSolapa(\'pagos\')">Pagos</span>'+
    '</div>';
  // gVendSel: si el admin esta mirando a un vendedor puntual, se respeta
  var base=D.ped.slice();
  if(gVendSel)base=pedidosAlcanceAdmin();
  cont.innerHTML=gPSolapa==='ronda'?htmlRondaPanel():
                 gPSolapa==='entr'?htmlEntregasPanel():
                 gPSolapa==='pagos'?htmlPagosPanel():
                 gPSolapa==='deu'?htmlDeudoresPanel(deuL,totDeu):
                 htmlPedidosPanel(base);
}
function renderVV(){
  var top=document.getElementById('vVF'),cont=document.getElementById('vVB');
  if(!top||!cont)return;
  var deuL=deudores();
  var totDeu=deuL.reduce(function(t,d){return t+d.saldo;},0);
  var _falta=faltanPreguntar(), _pend=misPendientes().length;
  top.innerHTML='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+
    '<span class="fb'+(vVSolapa==='ronda'?' on':'')+'" onclick="setVVSolapa(\'ronda\')">Ronda'+(_falta?' ('+_falta+')':'')+'</span>'+
    '<span class="fb'+(vVSolapa==='entr'?' on':'')+'" onclick="setVVSolapa(\'entr\')">Entregas'+(_pend?' ('+_pend+')':'')+'</span>'+
    '<span class="fb'+(vVSolapa==='ped'?' on':'')+'" onclick="setVVSolapa(\'ped\')">Pedidos</span>'+
    '<span class="fb'+(vVSolapa==='deu'?' on':'')+'" onclick="setVVSolapa(\'deu\')">Deudores'+(deuL.length?' ('+deuL.length+')':'')+'</span>'+
    '<span class="fb'+(vVSolapa==='pagos'?' on':'')+'" onclick="setVVSolapa(\'pagos\')">Pagos</span>'+
    '</div>';
  cont.innerHTML=vVSolapa==='ronda'?htmlRondaPanel():
                 vVSolapa==='entr'?htmlEntregasPanel():
                 vVSolapa==='pagos'?htmlPagosPanel():
                 vVSolapa==='deu'?htmlDeudoresPanel(deuL,totDeu):
                 htmlPedidosPanel(misPedidos());
}
// ── Solapa Pedidos ───────────────────────────────────────────────────
function htmlPedidosPanel(base){
  var ps=pedidosDelPeriodo(base,vVPer);
  var _canc=ps.filter(function(p){return estadoPedido(p)==='anulado';});
  var tot=ps.reduce(function(t,p){return t+Number(p.total||0);},0);
  // Solo debe lo ENTREGADO y no cobrado: lo tomado se cobra al entregar
  var cob=ps.reduce(function(t,p){return t+(pedidoEntregado(p)&&p.cobrado!==undefined?Math.min(Number(p.cobrado||0),Number(p.total||0)):Number(p.total||0));},0);
  var h='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">';
  [['hoy','Hoy'],['sem','Esta semana'],['mes','Este mes'],['rango','Desde–hasta'],['todo','Todo']].forEach(function(o){
    h+='<span class="fb'+(vVPer===o[0]?' on':'')+'" onclick="setVVPer(\''+o[0]+'\')">'+o[1]+'</span>';
  });
  h+='</div>';
  if(vVPer==='rango')h+=filtroRangoHTML('ped');
  h+='<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">';
  h+='<div><div style="font-size:22px;font-weight:800">'+ps.length+'</div><div style="font-size:10px;color:var(--muted)">PEDIDOS</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--green)">'+plata(tot)+'</div><div style="font-size:10px;color:var(--muted)">TOMADO</div></div>';
  if(_canc.length)h+='<div><div style="font-size:22px;font-weight:800;color:var(--muted)">'+_canc.length+'</div><div style="font-size:10px;color:var(--muted)">CANCELADOS</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:'+(tot-cob>0?'var(--red)':'var(--muted)')+'">'+plata(tot-cob)+'</div><div style="font-size:10px;color:var(--muted)">SIN COBRAR</div></div>';
  h+='</div></div>';
  if(!ps.length){
    h+='<div class="empty">Sin pedidos en este periodo.<br><span style="font-size:11px">Los pedidos se cargan desde la ficha del cliente o desde la visita.</span></div>';
    return h;
  }
  h+='<div style="padding:10px 14px">';
  var diaAnt='';
  ps.forEach(function(p){
    if(p.fecha!==diaAnt){
      diaAnt=p.fecha;
      var delDia=ps.filter(function(x){return x.fecha===p.fecha;});
      var tDia=delDia.reduce(function(t,x){return t+Number(x.total||0);},0);
      h+=sepHTML('pd:'+p.fecha,{t:fmt(p.fecha),tt:'none',n:delDia.length,x:'<span style="font-size:12px;color:var(--green);font-weight:800">'+plata(tDia)+'</span>'});
    }
    var debe=pedidoEntregado(p)&&p.cobrado!==undefined?(Number(p.total||0)-Number(p.cobrado||0)):0;
    var _est=estadoPedido(p);
    h+='<div onclick="verPedido(\''+p.id+'\')" style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(p.cliente||'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+(p.items?p.items.length:0)+' renglones'+(p.vend?' · '+es(p.vend):'')+(_est==='tomado'?' · <span style="color:#fbbf24">por entregar</span>':_est==='anulado'?' · <span style="color:var(--red)">no entregado</span>':'')+(p.corr?' · corregido el '+fmt(p.corr):'')+'</div></div>';
    h+='<div style="text-align:right;flex-shrink:0"><div style="font-size:14px;font-weight:800;color:var(--green)">'+plata(p.total)+'</div>';
    if(debe>0)h+='<div style="font-size:10px;color:var(--red);font-weight:800">debe '+plata(debe)+'</div>';
    h+='</div><span style="color:var(--muted)">&rsaquo;</span></div>';
  });
  h+='</div>';
  return h;
}
// ── Solapa PAGOS: todo lo que se cobro, aunque el cliente ya este al dia ──
function pagosDelPeriodo(per){
  var desde=desdePeriodo(per);
  var ms=(D.deudas||[]).filter(function(m){return m.tipo==='pago'&&!m.aFavor&&!m.ajuste&&enPeriodo(m.fecha,per);});
  if(D.user&&D.user.r==='vendedor'){
    var mios={};D.cli.forEach(function(c){if(c.vend===D.user.n)mios[c.id]=true;});
    ms=ms.filter(function(m){return mios[m.cid]||m.vend===D.user.n;});
  } else if(gVendSel){
    var ids={};cliGlobal().forEach(function(c){ids[c.id]=true;});
    ms=ms.filter(function(m){return ids[m.cid];});
  }
  return ms.sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');});
}
var vPagosPer='mes';
function setPagosPer(p){vPagosPer=p;if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGP();else renderVV();}
function htmlPagosPanel(){
  var ms=pagosDelPeriodo(vPagosPer);
  var tot=ms.reduce(function(t,m){return t+Number(m.monto||0);},0);
  var h='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">';
  [['hoy','Hoy'],['sem','Esta semana'],['mes','Este mes'],['rango','Desde–hasta'],['todo','Todo']].forEach(function(o){
    h+='<span class="fb'+(vPagosPer===o[0]?' on':'')+'" onclick="setPagosPer(\''+o[0]+'\')">'+o[1]+'</span>';
  });
  h+='</div>';
  if(vPagosPer==='rango')h+=filtroRangoHTML('pagos');
  h+='<div style="display:flex;gap:14px;flex-wrap:wrap">';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--green)">'+plata(tot)+'</div><div style="font-size:10px;color:var(--muted)">COBRADO</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800">'+ms.length+'</div><div style="font-size:10px;color:var(--muted)">PAGOS</div></div>';
  h+='</div></div><div style="padding:10px 14px">';
  if(!ms.length){h+='<div class="empty">Sin pagos en este periodo.</div></div>';return h;}
  var diaAnt='';
  ms.forEach(function(m){
    if(m.fecha!==diaAnt){
      diaAnt=m.fecha;
      var tDia=ms.filter(function(x){return x.fecha===m.fecha;}).reduce(function(t,x){return t+Number(x.monto||0);},0);
      h+=sepHTML('pg:'+m.fecha,{t:fmt(m.fecha),tt:'none',x:'<span style="font-size:12px;color:var(--green);font-weight:800">'+plata(tDia)+'</span>'});
    }
    var sal=saldoDe(m.cid);
    h+='<div onclick="verCuenta(\''+m.cid+'\')" style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(m.cliente||'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+(m.concepto?es(m.concepto)+' · ':'')+(m.vend?es(m.vend):'')+'</div></div>';
    h+='<div style="text-align:right;flex-shrink:0"><div style="font-size:14px;font-weight:800;color:var(--green)">'+plata(m.monto)+'</div>';
    h+='<div style="font-size:10px;color:'+(sal>0?'var(--red)':'var(--muted)')+'">'+(sal>0?'debe '+plata(sal):'al dia')+'</div></div>';
    h+='<span style="color:var(--muted)">&rsaquo;</span></div>';
  });
  h+='</div>';
  return h;
}
// ── Solapa RONDA: a quien falta preguntarle el pedido esta semana ────
// Marcar "no pide esta vez" se guarda en el contacto con la fecha del ciclo,
// asi la marca se cae sola cuando arranca el ciclo siguiente.
function clientesDeLaRonda(){
  var base=misContactos(true).filter(function(c){return !c.esP&&!c.eliminado;});
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente')&&gVendSel)
    base=base.filter(function(c){return c.vend===gVendSel;});
  var ciclo=cicloActual();
  return base.map(function(c){
    var ped=D.ped.find(function(p){return p.cid===c.id&&estadoPedido(p)!=='anulado'&&(p.fecha||'')>=ciclo.desde;});
    var paso=c.sinPedido===ciclo.hasta;
    return {c:c, ped:ped||null, estado: ped?'pidio':(paso?'paso':'falta')};
  }).sort(function(a,b){
    var o={falta:0,paso:1,pidio:2};
    if(o[a.estado]!==o[b.estado])return o[a.estado]-o[b.estado];
    return (a.c.nm||'').localeCompare(b.c.nm||'');
  });
}
function faltanPreguntar(){
  return clientesDeLaRonda().filter(function(x){return x.estado==='falta';}).length;
}
// "Esta vez no pide": se marca con la fecha de entrega del ciclo
function marcarSinPedido(cid,deshacer){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  c.sinPedido=deshacer?'':cicloActual().hasta;
  c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGP();else renderVV();
}
function htmlRondaPanel(){
  var lista=clientesDeLaRonda();
  var ciclo=cicloActual();
  var pidio=lista.filter(function(x){return x.estado==='pidio';}).length;
  var paso=lista.filter(function(x){return x.estado==='paso';}).length;
  var falta=lista.filter(function(x){return x.estado==='falta';}).length;
  var f=function(d){return new Date(d+'T12:00:00').toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short'});};
  var h='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  h+='<div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Ciclo en curso</div>';
  h+='<div style="font-size:13px;font-weight:700;text-transform:capitalize;margin-bottom:8px">'+es(f(ciclo.desde))+' &rarr; entrega '+es(f(ciclo.hasta))+'</div>';
  h+='<div style="display:flex;gap:14px;flex-wrap:wrap">';
  h+='<div><div style="font-size:22px;font-weight:800;color:'+(falta?'var(--red)':'var(--green)')+'">'+falta+'</div><div style="font-size:10px;color:var(--muted)">FALTA PREGUNTAR</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--green)">'+pidio+'</div><div style="font-size:10px;color:var(--muted)">YA PIDIERON</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--muted)">'+paso+'</div><div style="font-size:10px;color:var(--muted)">NO PIDEN</div></div>';
  h+='</div></div><div style="padding:10px 14px">';
  if(!lista.length){h+='<div class="empty">Todavia no tenes clientes activos.</div></div>';return h;}
  if(!falta)h+='<div style="background:rgba(74,222,128,.10);border:1px solid rgba(74,222,128,.3);border-radius:var(--rsm);padding:10px 12px;margin-bottom:10px;font-size:13px;font-weight:700;color:var(--green)">&#10003; No falta preguntarle a nadie</div>';
  var grupoAnt='';
  lista.forEach(function(it){
    if(it.estado!==grupoAnt){
      grupoAnt=it.estado;
      var tit={falta:'FALTA PREGUNTAR',paso:'NO PIDEN ESTA VEZ',pidio:'YA PASARON PEDIDO'}[it.estado];
      var colT={falta:'var(--red)',paso:'var(--muted)',pidio:'var(--green)'}[it.estado];
      var _nG=lista.filter(function(x){return x.estado===it.estado;});
      var _tG=it.estado==='pidio'?_nG.reduce(function(t,x){return t+Number((x.ped&&x.ped.total)||0);},0):0;
      h+=sepHTML('ronda:'+it.estado,{t:tit,c:colT,n:_nG.length,x:_tG?'<span style="font-size:12px;color:var(--green);font-weight:800">'+plata(_tG)+'</span>':''});
    }
    var c=it.c;
    h+='<div class="cc" style="margin-bottom:8px;padding:11px">';
    h+='<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0">';
    h+='<div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||c.ciu||'')+(c.uv?' · ultimo pedido '+fmt(c.uv):'')+'</div>';
    if(it.ped)h+='<div style="font-size:12px;font-weight:700;color:var(--green)">'+plata(it.ped.total)+' · '+labelEstadoPed(estadoPedido(it.ped)).toLowerCase()+'</div>';
    h+='</div></div>';
    h+='<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
    if(it.estado==='pidio'){
      h+='<button class="sm" onclick="verPedido(\''+it.ped.id+'\')">Ver el pedido</button>';
    } else {
      h+='<button class="sm g" onclick="abrirPedido(\''+c.id+'\')">Tomar pedido</button>';
      if(c.tel)h+='<button class="sm wa" onclick="verMensajeRonda(\''+c.id+'\')">Pedir por WhatsApp</button>';
      if(it.estado==='falta')h+='<button class="sm" onclick="marcarSinPedido(\''+c.id+'\')">Esta vez no pide</button>';
      else h+='<button class="sm" onclick="marcarSinPedido(\''+c.id+'\',1)">Deshacer</button>';
    }
    h+='</div></div>';
  });
  h+='</div>';
  return h;
}
// ── Solapa ENTREGAS: los pedidos tomados esperando el miercoles ──────
// Aca es donde la mercaderia realmente baja y, por lo tanto, donde nace la
// deuda. Marcar entregado hace tres cosas: actualiza la ultima compra del
// cliente, lo convierte en Cliente Activo si era prospecto, y carga a su
// cuenta lo que no se cobro.
// Las paradas del reparto, ya ordenadas: primero por el orden de zonas que
// definio Jorge, y adentro de cada zona por cercania.
function rutaDelReparto(){
  var ps=misPendientes();
  var conCli=ps.map(function(p){
    var c=D.cli.find(function(x){return x.id===p.cid;});
    return {p:p,c:c,bar:((c&&c.bar)||'').trim()||'Sin barrio'};
  });
  var zonas={},orden=[];
  conCli.forEach(function(it){
    if(!zonas[it.bar]){zonas[it.bar]=[];orden.push(it.bar);}
    zonas[it.bar].push(it);
  });
  orden.sort(function(a,b){
    var pa=posicionZona(a), pb=posicionZona(b);
    if(pa!==pb)return pa-pb;
    if(a==='Sin barrio')return 1;
    if(b==='Sin barrio')return -1;
    return a.localeCompare(b);
  });
  return orden.map(function(b){
    var its=zonas[b];
    // Ordenar por cercania usando el contacto, y volver a atar cada pedido
    var cs=ordenarPorCercania(its.map(function(x){return x.c;}).filter(Boolean));
    var ord=[];
    cs.forEach(function(c){
      var it=its.find(function(x){return x.c&&x.c.id===c.id;});
      if(it&&ord.indexOf(it)<0)ord.push(it);
    });
    its.forEach(function(it){if(ord.indexOf(it)<0)ord.push(it);});
    return {barrio:b,items:ord};
  });
}
// Cuanto hay que cobrar en una parada, en palabras del que reparte
function cobroDeParada(p){
  var debe=Number(p.total||0)-(p.cobrado!==undefined?Number(p.cobrado||0):Number(p.total||0));
  var cobrar=Number(p.cobrado!==undefined?p.cobrado:p.total)||0;
  if(cobrar<=0)return {txt:'NO COBRAR',monto:0,detalle:debe>0?'queda en cuenta corriente':''};
  if(debe>0)return {txt:'COBRAR SOLO $'+plata(cobrar).slice(1),monto:cobrar,detalle:'el resto ('+plata(debe)+') queda en cuenta'};
  return {txt:'COBRAR '+plata(cobrar),monto:cobrar,detalle:''};
}
// El texto que se manda por WhatsApp o se imprime
function textoHojaDeRuta(){
  var grupos=rutaDelReparto();
  var total=0,aCobrar=0,n=0;
  grupos.forEach(function(g){g.items.forEach(function(it){
    total+=Number(it.p.total||0);
    aCobrar+=cobroDeParada(it.p).monto;
    n++;
  });});
  if(!n)return '';
  var f=new Date(proximaEntrega()+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  var L=[];
  L.push('*HOJA DE RUTA — '+f+'*');
  L.push(n+' paradas · entregar '+plata(total)+' · cobrar '+plata(aCobrar));
  L.push('Cargar al reves: la parada '+n+' al fondo, la 1 en la puerta.');
  var i=0;
  grupos.forEach(function(g){
    L.push('');
    L.push('── '+g.barrio.toUpperCase()+' ('+g.items.length+') ──');
    g.items.forEach(function(it){
      i++;
      var c=it.c||{}, p=it.p, cob=cobroDeParada(p);
      L.push('');
      L.push('*'+i+') '+(p.cliente||'').toUpperCase()+'*');
      if(c.dir)L.push(c.dir+(c.horarios?' · '+c.horarios+' hs':''));
      if(c.tel)L.push('Tel '+c.tel);
      L.push('Entregar: '+(p.items?p.items.length:0)+' renglones — '+plata(p.total));
      L.push('*'+cob.txt+'*'+(cob.detalle?' — '+cob.detalle:''));
      if(p.notaPago)L.push(p.notaPago);
      if(p.notaConv)L.push(p.notaConv);
      if(p.instr)L.push('⚠ '+p.instr);
    });
  });
  L.push('');
  L.push('Cualquier cambio, consultar antes.');
  var u=D.usrs.find(function(x){return x.n===(D.user&&D.user.n);});
  if(u&&u.tel)L.push(u.tel);
  return L.join('\n');
}
function verHojaDeRuta(){
  var t=textoHojaDeRuta();
  if(!t){toast('No hay pedidos para repartir','err');return;}
  var sinZona=rutaDelReparto().filter(function(g){return g.barrio==='Sin barrio';});
  var h='';
  if(sinZona.length)h+='<div style="background:rgba(251,191,36,.10);border:1px solid rgba(251,191,36,.35);border-radius:var(--rsm);padding:9px 11px;margin-bottom:10px;font-size:12px;color:var(--yellow)">'+sinZona[0].items.length+' parada(s) sin barrio cargado: quedaron al final. Cargales el barrio para que entren en su zona.</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Mandasela al chofer o imprimila.</div>';
  h+='<textarea class="fi fta" id="rutaTxt" rows="16" style="font-size:12px;font-family:monospace">'+es(t)+'</textarea>';
  h+='<button class="btn" onclick="copiarTexto(\'rutaTxt\')" style="margin:10px 0 6px">Copiar la hoja de ruta</button>';
  h+='<button class="btn sec" onclick="abrirOrdenZonas()" style="margin:0 0 6px">Cambiar el orden de las zonas</button>';
  oMod('Hoja de ruta',h);
}
// ── Orden de las zonas: se define una vez ────────────────────────────
function abrirOrdenZonas(){
  // Barrios que existen entre los clientes, mas los ya ordenados
  var set={};
  D.cli.forEach(function(c){if(!c.esP&&!c.eliminado&&(c.bar||'').trim())set[c.bar.trim()]=true;});
  var guardadas=ordenZonas().filter(function(b){return set[b];});
  var resto=Object.keys(set).filter(function(b){return guardadas.indexOf(b)<0;}).sort();
  var lista=guardadas.concat(resto);
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">El reparto recorre los barrios en este orden. Se define una vez y la hoja de ruta sale sola todas las semanas.</div>';
  lista.forEach(function(b,i){
    h+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<span style="width:24px;height:24px;border-radius:50%;background:var(--s3);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0">'+(i+1)+'</span>';
    h+='<span style="flex:1;font-size:13px;font-weight:700">'+es(b)+'</span>';
    if(i>0)h+='<button class="lx" style="color:var(--cyan)" onclick="moverZona('+i+',-1)">&#9650;</button>';
    if(i<lista.length-1)h+='<button class="lx" style="color:var(--cyan)" onclick="moverZona('+i+',1)">&#9660;</button>';
    h+='</div>';
  });
  h+='<button class="btn sec" onclick="verHojaDeRuta()" style="margin:14px 0 0">Volver a la hoja</button>';
  _zonasTmp=lista;
  oMod('Orden del reparto',h);
}
var _zonasTmp=[];
function moverZona(i,dir){
  if(soloLectura())return;
  var j=i+dir;
  if(j<0||j>=_zonasTmp.length)return;
  var t=_zonasTmp[i];_zonasTmp[i]=_zonasTmp[j];_zonasTmp[j]=t;
  D.cfg.ordenZonas=_zonasTmp.slice();
  fsSetConfig({ordenZonas:D.cfg.ordenZonas});
  abrirOrdenZonas();
}
function htmlEntregasPanel(){
  return htmlEntregasPendientes()+entregadosRecientesHTML();
}
function htmlEntregasPendientes(){
  var ps=misPendientes();
  var tot=ps.reduce(function(t,p){return t+Number(p.total||0);},0);
  var prox=proximaEntrega();
  var h='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  h+='<div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Proxima entrega</div>';
  h+='<div style="font-size:15px;font-weight:800;color:var(--cyan);text-transform:capitalize;margin-bottom:8px">'+es(new Date(prox+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}))+'</div>';
  h+='<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">';
  h+='<div><div style="font-size:22px;font-weight:800">'+ps.length+'</div><div style="font-size:10px;color:var(--muted)">PEDIDOS TOMADOS</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--green)">'+plata(tot)+'</div><div style="font-size:10px;color:var(--muted)">A ENTREGAR</div></div>';
  if(ps.length){
    h+='<button class="sm cy" onclick="verHojaDeRuta()" style="margin-left:auto">&#128220; Hoja de ruta</button>';
    h+='<button class="sm g" onclick="entregarTodos()">Cerrar la entrega</button>';
  }
  h+='</div></div><div style="padding:10px 14px">';
  if(!ps.length){
    h+='<div class="empty">No hay pedidos esperando entrega.<br><span style="font-size:11px">Los pedidos que tomes quedan aca hasta que los marques entregados.</span></div></div>';
    return h;
  }
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Al marcar entregado elegís si pagó. Solo queda debiendo el que recibe y no paga.</div>';
  ps.forEach(function(p){
    var debe=p.cobrado!==undefined?(Number(p.total||0)-Number(p.cobrado||0)):0;
    var c=D.cli.find(function(x){return x.id===p.cid;});
    h+='<div class="cc" style="margin-bottom:8px;border-left:4px solid #fbbf24">';
    h+='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><div style="flex:1;min-width:0">';
    h+='<div style="font-size:14px;font-weight:700">'+es(p.cliente||'')+'</div>';
    if(c&&c.dir)h+='<div style="font-size:11px;color:var(--muted)">&#128205; '+es(c.dir)+(c.bar?' · '+es(c.bar):'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">Tomado el '+fmt(p.fecha)+' · '+(p.items?p.items.length:0)+' renglones'+(p.vend?' · '+es(p.vend):'')+'</div>';
    if(p.entrega){var _atr=p.entrega<today();h+='<div style="font-size:11px;font-weight:700;color:'+(_atr?'var(--red)':p.entrega===today()?'var(--green)':'var(--cyan)')+'">Entrega: '+es(fechaLarga(p.entrega))+(_atr?' · atrasado':p.entrega===today()?' · hoy':'')+'</div>';}
    h+='</div><div style="font-size:16px;font-weight:900;color:var(--green);flex-shrink:0">'+plata(p.total)+'</div></div>';
    h+='<div style="display:flex;gap:6px;flex-wrap:wrap">';
    h+='<button class="sm g" onclick="marcarEntrega(\''+p.id+'\',\'entregado\')">Entregado</button>';
    h+='<button class="sm cy" onclick="abrirCambiarDiaEntrega(\''+p.id+'\')">Cambiar día</button>';
    h+='<button class="sm" onclick="verPedido(\''+p.id+'\')">Ver / corregir</button>';
    h+='<button class="sm rd" onclick="marcarEntrega(\''+p.id+'\',\'anulado\')">No se entrego</button>';
    h+='</div></div>';
  });
  h+='</div>';
  return h;
}
// El momento en que la mercaderia baja de verdad
function marcarEntrega(pid,estado){
  if(soloLectura())return;
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  var c=D.cli.find(function(x){return x.id===p.cid;});
  // "No se entrego": se elige si va otro dia o se cancela (abrirNoEntregado).
  // "Entregado": se pregunta si pago (abrirEntrega).
  if(estado==='anulado')abrirNoEntregado(pid);
  else abrirEntrega(pid);
}
function entregarTodos(){
  abrirCierreEntrega();
}
// ── Solapa Deudores (misma info que el panel, pero como pantalla fija) ─
function htmlDeudoresPanel(lista,tot){
  var h='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border);display:flex;gap:14px;align-items:center;flex-wrap:wrap">';
  h+='<div><div style="font-size:22px;font-weight:800;color:'+(tot>0?'var(--red)':'var(--green)')+'">'+plata(tot)+'</div><div style="font-size:10px;color:var(--muted)">EN LA CALLE</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800">'+lista.length+'</div><div style="font-size:10px;color:var(--muted)">DEUDORES</div></div>';
  if(D.user&&D.user.r==='admin')h+='<button class="sm" onclick="abrirRevisarDeudas()" style="margin-left:auto">&#128269; Revisar deudas</button>';
  if(puedeCorregirSaldo())h+='<button class="sm" onclick="elegirClienteCorreccion()"'+(D.user.r==='admin'?'':' style="margin-left:auto"')+'>&#9878; Corregir saldo</button>';
  if(!D.user||D.user.r!=='gerente')h+='<button class="sm g" onclick="elegirClienteDeuda()"'+(D.user&&D.user.r==='admin'?'':' style="margin-left:auto"')+'>+ Cargar deuda</button>';
  h+='</div><div style="padding:10px 14px">';
  if(D.user&&D.user.r==='admin'){
    var _an=anomaliasDeudas().length;
    if(_an)h+='<div onclick="abrirRevisarDeudas()" style="margin:0 0 10px;padding:9px 12px;border-radius:8px;border:1px solid var(--orange);color:var(--orange);font-size:12px;font-weight:700;cursor:pointer">&#9888; Hay '+_an+' deuda'+(_an>1?'s':'')+' que no coincide'+(_an>1?'n':'')+' con los pedidos. Tocá para revisar.</div>';
  }
  if(puedeCorregirSaldo()&&lista.length)h+=resumenCtrlHTML(lista);
  if(D.user&&D.user.r==='admin')h+='<button class="btn sec" onclick="abrirSaldosMasivo()" style="margin:0 0 10px">&#9998; Editar saldos en masa (A-Z)</button>';
  if(!lista.length){
    h+='<div class="empty">Nadie debe nada.<br><span style="font-size:11px">La deuda se genera sola cuando guardas un pedido y elegis que no lo cobraste entero.</span></div></div>';
    return h;
  }
  h+='<div style="position:relative;margin:0 0 6px"><input class="fi" id="deuQ" autocomplete="off" placeholder="&#128269; Buscar deudor: nombre, negocio, barrio, teléfono..." value="'+es(gDeuQ)+'" oninput="buscarDeudores(this.value)" style="padding-right:34px"><span id="deuQx" onclick="limpiarBuscarDeudores()" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);cursor:pointer;color:var(--muted);font-size:16px;'+(gDeuQ?'':'display:none')+'">&#10005;</span></div>';
  h+='<div id="deuLista">'+deudoresListaHTML(lista)+'</div>';
  h+='</div>';
  return h;
}
// Elegir a quien cargarle una deuda vieja, sin tener que entrar a su ficha
function elegirClienteDeuda(mantenerModo){
  if(!mantenerModo)_dqModo='deuda';
  var lista=misContactos(true).filter(function(c){return !c.esP;}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var h='<div class="srch" style="margin:0 0 10px"><input type="text" id="dqBusq" placeholder="Buscar cliente..." oninput="filtrarClienteDeuda()" style="background:none;border:none;outline:none;color:var(--text);font-size:14px;width:100%;font-family:inherit"></div>';
  h+='<div id="dqLista" style="max-height:52vh;overflow-y:auto">'+listaClienteDeudaHTML(lista)+'</div>';
  oMod(_dqModo==='corr'?'Corregir saldo - elegir cliente':'Cargar deuda - elegir cliente',h);
}
function listaClienteDeudaHTML(lista){
  if(!lista.length)return '<div style="color:var(--muted);font-size:13px;padding:10px 0">Sin resultados.</div>';
  var h='';
  lista.slice(0,40).forEach(function(c){
    var sal=saldoDe(c.id);
    h+='<div onclick="cMod();'+(_dqModo==='corr'?'abrirCorregirSaldo':'cargarDeudaManual')+'(\''+c.id+'\')" style="display:flex;align-items:center;gap:8px;padding:10px 4px;border-bottom:1px solid var(--border);cursor:pointer">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||c.ciu||'')+'</div></div>';
    if(sal>0)h+='<span style="font-size:12px;font-weight:800;color:var(--red)">'+plata(sal)+'</span>';
    h+='<span style="color:var(--cyan);font-size:18px">&rsaquo;</span></div>';
  });
  return h;
}
function filtrarClienteDeuda(){
  var q=(document.getElementById('dqBusq').value||'').toLowerCase();
  var lista=misContactos(true).filter(function(c){return !c.esP&&((c.nm||'').toLowerCase().indexOf(q)>=0||(c.fan||'').toLowerCase().indexOf(q)>=0||(c.bar||'').toLowerCase().indexOf(q)>=0);}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  document.getElementById('dqLista').innerHTML=listaClienteDeudaHTML(lista);
}
// ── VER RECORRIDO (solo admin): trazado del vendedor en un dia ────────
var recorridoActivo={vend:'',dia:''};
function barraRecorridoHTML(){
  var vends=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var estilo='background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer';
  var h='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">';
  h+='<span style="font-size:11px;color:var(--cyan);font-weight:700">VER RECORRIDO</span>';
  h+='<select id="recVend" onchange="setRecorridoVend(this.value)" style="'+estilo+'">';
  h+='<option value="">— vendedor —</option>';
  vends.forEach(function(u){h+='<option value="'+es(u.u)+'"'+(recorridoActivo.vend===u.u?' selected':'')+'>'+es(u.n)+'</option>';});
  h+='</select>';
  h+='<input type="date" id="recDia" value="'+(recorridoActivo.dia||today())+'" max="'+today()+'" onchange="setRecorridoDia(this.value)" style="'+estilo+'">';
  if(recorridoActivo.vend){
    var pts=D.rec.filter(function(p){return p.vend===recorridoActivo.vend&&p.f===(recorridoActivo.dia||today());});
    h+='<span style="font-size:11px;color:var(--muted)">'+pts.length+' puntos</span>';
    h+='<button class="sm" onclick="salirRecorrido()" style="font-size:11px;color:var(--red)">Salir del recorrido</button>';
  }
  h+='</div>';
  return h;
}
function setRecorridoVend(v){
  recorridoActivo.vend=v;
  if(!recorridoActivo.dia)recorridoActivo.dia=today();
  giraVerActiva={vend:'',dia:''};
  if(v)cargarRecorridoDia(recorridoActivo.dia,renderGM);else renderGM();
}
function setRecorridoDia(d){
  recorridoActivo.dia=d;
  if(recorridoActivo.vend)cargarRecorridoDia(d,renderGM);else renderGM();
}
function salirRecorrido(){recorridoActivo={vend:'',dia:''};renderGM();}
function pintarRecorrido(mapa,capaVieja,vend,dia){
  if(capaVieja)mapa.removeLayer(capaVieja);
  var capa=L.layerGroup();
  dia=dia||today();
  var pts=D.rec.filter(function(p){return p.vend===vend&&p.f===dia;}).sort(function(a,b){return a.t-b.t;});
  if(!pts.length){capa.addTo(mapa);return capa;}
  var latlngs=pts.map(function(p){return [p.lat,p.lng];});
  L.polyline(latlngs,{color:'#22d3ee',weight:3,opacity:.8}).addTo(capa);
  L.circleMarker(latlngs[0],{radius:8,fillColor:'#4ade80',color:'#fff',weight:2,fillOpacity:1}).addTo(capa).bindPopup('Inicio del recorrido');
  L.circleMarker(latlngs[latlngs.length-1],{radius:8,fillColor:'#f87171',color:'#fff',weight:2,fillOpacity:1}).addTo(capa).bindPopup('Ultimo punto');
  for(var i=1;i<latlngs.length-1;i++){
    L.circleMarker(latlngs[i],{radius:3,fillColor:'#22d3ee',color:'#22d3ee',weight:1,fillOpacity:.7}).addTo(capa);
  }
  capa.addTo(mapa);
  mapa.fitBounds(latlngs,{padding:[40,40],maxZoom:15});
  return capa;
}
function renderGM(){
  var top=document.getElementById('gMTop');var cont=document.getElementById('gMapa');
  if(!top||!cont)return;
  var baseTodos=cliGlobal();
  var base=filtrarRubroMapa(baseTodos,gMRubro);
  // El recorrido (rastro GPS del dia) es informacion sensible: solo el admin lo ve, no el gerente.
  // La gira PLANIFICADA (a diferencia del recorrido) la pueden ver admin y gerente por igual.
  var esAdmin=D.user&&D.user.r==='admin';
  if(!esAdmin&&recorridoActivo.vend)recorridoActivo={vend:'',dia:''};
  top.innerHTML=barraMapaHTML(base,gMFiltroEtapa,'setGMFiltroEtapa','centrarGM',gMFiltroTipo,'setGMFiltroTipo',gMRubro,'setGMRubro',baseTodos)+(esAdmin?barraRecorridoHTML():'')+barraGiraVerHTML();
  if(typeof L==='undefined'){cont.innerHTML='<div class="empty" style="padding-top:40px">El mapa necesita conexion a internet la primera vez que se abre.</div>';return;}
  if(!gMapaObj){cont.innerHTML='';gMapaObj=crearMapa('gMapa');}
  if(esAdmin&&recorridoActivo.vend){
    gMapaCapa=pintarRecorrido(gMapaObj,gMapaCapa,recorridoActivo.vend,recorridoActivo.dia);
  } else if(giraVerActiva.vend){
    gMapaCapa=pintarGiraPlanVendedor(gMapaObj,gMapaCapa,giraVerActiva.vend,giraVerActiva.dia||today());
  } else {
    gMapaCapa=pintarMarcadores(gMapaObj,gMapaCapa,base,gMFiltroEtapa,true,gMFiltroTipo);
  }
  asegurarMapaVisible(gMapaObj);
}

// ── UBICACION GPS DE LOS CONTACTOS ────────────────────────────────────
// La captura es silenciosa y no bloquea: si el celular no da la ubicacion, no pasa nada.
var gpsPend=null;
function capturarGPS(cb){
  if(!navigator.geolocation){if(cb)cb(null);return;}
  navigator.geolocation.getCurrentPosition(function(pos){
    if(cb)cb({lat:pos.coords.latitude,lng:pos.coords.longitude,acc:Math.round(pos.coords.accuracy||0),f:today()});
  },function(){if(cb)cb(null);},{enableHighAccuracy:true,timeout:8000,maximumAge:60000});
}

// ── RECORRIDO DEL VENDEDOR (rastro pasivo, solo con la app en uso) ─────
// Deja un punto cada 5 minutos MIENTRAS el vendedor usa la app. No corre en segundo
// plano: no gasta bateria ni datos extra. Filtros: no agrega si no se movio (~60m),
// maximo 200 puntos por dia. Solo el administrador ve el trazado, despues de la gira.
var REC_INTERVALO=2.5*60*1000;
var REC_MAX_DIA=400; // subido en proporcion al bajar el intervalo, para cubrir la misma duracion de jornada
var REC_MIN_MOV=0.00055;   // ~60 metros en grados (aprox)
var recUltimaPos=null;
var recTimer=null;
function iniciarRecorrido(){
  if(!D.user||D.user.r!=='vendedor')return;
  if(recTimer)return;
  setTimeout(tomarPuntoRecorrido,15000);
  recTimer=setInterval(tomarPuntoRecorrido,REC_INTERVALO);
}
function detenerRecorrido(){if(recTimer){clearInterval(recTimer);recTimer=null;}}
// Cada vez que el vendedor vuelve a abrir/mirar la app (no solo cada X minutos por
// temporizador) se marca un punto al toque. Es lo que mas hueco dejaba en el
// recorrido: si abria la app recien al llegar a un local, entre medio no habia
// quedado nada registrado porque el temporizador no llega a disparar con la
// pantalla apagada.
document.addEventListener('visibilitychange', function(){
  if(!document.hidden && recTimer){tomarPuntoRecorrido();}
});
function tomarPuntoRecorrido(){
  if(!D.user||D.user.r!=='vendedor')return;
  if(document.hidden)return;
  var hoy=today();
  if(puntosHoyLocal()>=REC_MAX_DIA)return;
  capturarGPS(function(g){
    if(!g)return;
    if(recUltimaPos){
      var dl=Math.abs(g.lat-recUltimaPos.lat),dg=Math.abs(g.lng-recUltimaPos.lng);
      if(dl<REC_MIN_MOV&&dg<REC_MIN_MOV)return;
    }
    var pt={id:D.user.u+'_'+Date.now(),vend:D.user.u,lat:g.lat,lng:g.lng,f:hoy,t:Date.now()};
    D.rec.push(pt);
    sumarPuntoHoyLocal();
    recUltimaPos={lat:g.lat,lng:g.lng};
    fsAddRecorrido(pt);
  });
}
// Boton "Marcar ubicacion" de las fichas: captura GPS y CONFIRMA la ubicacion (gpsOk=true)
function marcarUbicacion(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  toast('Obteniendo ubicacion...','ok');
  capturarGPS(function(g){
    if(!g){toast('No se pudo obtener la ubicacion. Verifica el GPS del celular','err');return;}
    if(!isFinite(g.lat)||!isFinite(g.lng)){toast('El GPS no devolvio una posicion valida. Proba de nuevo','err');return;}
    c=D.cli.find(function(x){return x.id===id;})||c;
    c.lat=g.lat;c.lng=g.lng;c.gpsAcc=g.acc;c.gpsF=g.f;c.gpsOk=true;delete c.gpsAprox;
    fsSetContacto(c);
    logEvento('edicion',c.id,c.nm,'Ubicacion GPS confirmada','','');
    toast('Ubicacion confirmada, ya aparece en el mapa','ok');
    cMod();
  });
}
// Ubica UN contacto usando su direccion de texto (para corregir desde el escritorio,
// distinto del boton GPS que usa la posicion fisica del celular).
function ubicarPorDireccion(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  if(!(c.dir||'').trim()){toast('Este contacto no tiene direccion cargada','err');return;}
  if(typeof fetch==='undefined'){toast('Este navegador no soporta la funcion','err');return;}
  toast('Buscando la direccion en el mapa...','ok');
  var ciu=(!c.ciu||/c[oó]rdoba capital/i.test(c.ciu))?'Córdoba':c.ciu;
  var dir=(c.dir||'').replace(/\bB[o°]\.?\s/gi,'').replace(/\s+/g,' ').replace(/,+/g,',').trim();
  var intentos=[dir+', '+ciu+', Argentina'];
  if(c.bar)intentos.push(dir+', '+c.bar+', '+ciu+', Argentina');
  if(c.prov)intentos.push(dir+', '+c.prov+', Argentina');
  var t=0;
  function probar(){
    if(t>=intentos.length){toast('No se encontro la direccion. Revisa que este bien escrita, o usa el GPS parado en el local','err');return;}
    fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ar&q='+encodeURIComponent(intentos[t]))
      .then(function(r){return r.json();}).then(function(res){
        t++;
        if(res&&res[0]){
          var la=parseFloat(res[0].lat),lo=parseFloat(res[0].lon);
          if(la<-20&&la>-56&&lo<-53&&lo>-74){
            c.lat=la;c.lng=lo;c.gpsAprox=true;c.gpsF=today();delete c.gpsAcc;
            fsSetContacto(c);
            logEvento('edicion',c.id,c.nm,'Ubicado por direccion','','');
            toast('Ubicado en el mapa (aproximado por direccion)','ok');
            cMod();
            return;
          }
        }
        setTimeout(probar,1100);
      }).catch(function(){t++;setTimeout(probar,1100);});
  }
  probar();
}
// Borra la ubicacion de un contacto para poder re-geocodificarla (util tras corregir la direccion)
// Lista los contactos con ubicacion confirmada, para revisarlos y quitar los mal marcados.
function renderRevisarUbic(){
  var vend=document.getElementById('mapaRevVend').value;
  var cont=document.getElementById('mapaRevLista');if(!cont)return;
  if(!vend){cont.innerHTML='';return;}
  var lista=D.cli.filter(function(c){return !c.eliminado&&c.gpsOk&&(vend==='__todos'||c.vend===vend);}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var h='';
  if(!lista.length){cont.innerHTML='<div class="empty" style="padding:14px">Sin ubicaciones confirmadas</div>';return;}
  // Barra de accion: seleccionar todos + quitar los tildados
  h+='<div style="display:flex;align-items:center;gap:8px;margin:10px 0 6px">';
  h+='<label style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" id="revTodos" onchange="document.querySelectorAll(\'.revChk\').forEach(function(x){x.checked=this.checked}.bind(this))" style="width:16px;height:16px">Seleccionar todos</label>';
  h+='<button class="btn sec" onclick="quitarSeleccionadosDelMapa()" style="margin:0 0 0 auto;font-size:12px;color:var(--red);padding:7px 12px">Quitar del mapa los tildados</button>';
  h+='</div>';
  h+='<div style="max-height:280px;overflow-y:auto">';
  lista.forEach(function(c){
    h+='<label style="display:flex;align-items:center;gap:9px;padding:8px 4px;border-bottom:1px solid var(--border);cursor:pointer">';
    h+='<input type="checkbox" class="revChk" value="'+es(c.id)+'" style="width:18px;height:18px;flex-shrink:0">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||c.ciu||'')+(c.vend?' · '+es(c.vend):'')+'</div></div>';
    h+='</label>';
  });
  h+='</div>';
  cont.innerHTML=h;
}
function quitarUnoDelMapa(c){
  delete c.gpsAcc;delete c.gpsAprox;delete c.gpsF;
  c.lat=null;c.lng=null;c.gpsOk=false;
  fsSetContacto(c);
  logEvento('edicion',c.id,c.nm,'Ubicacion quitada del mapa (revision)','','');
}
function quitarSeleccionadosDelMapa(){
  if(soloLectura())return;
  var ids=Array.prototype.map.call(document.querySelectorAll('.revChk:checked'),function(x){return x.value;});
  if(!ids.length){toast('No seleccionaste ninguno','err');return;}
  if(!confirm('Quitar del mapa '+ids.length+' contacto'+(ids.length!==1?'s':'')+'? Van a poder volver a ubicarse por GPS o direccion.'))return;
  ids.forEach(function(id){var c=D.cli.find(function(x){return x.id===id;});if(c)quitarUnoDelMapa(c);});
  toast(ids.length+' contacto'+(ids.length!==1?'s':'')+' quitado'+(ids.length!==1?'s':'')+' del mapa','ok');
  renderRevisarUbic();
  renderGCfg();
}
function quitarDelMapaAdmin(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  quitarUnoDelMapa(c);
  toast('"'+es(c.nm)+'" quitado del mapa','ok');
  renderRevisarUbic();
  renderGCfg();
}
function borrarUbicacion(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  if(!confirm('Quitar la ubicacion de "'+es(c.nm)+'"? Va a desaparecer del mapa y despues podras volver a ubicarlo por GPS o por direccion.'))return;
  delete c.lat;delete c.lng;delete c.gpsAcc;delete c.gpsAprox;delete c.gpsF;delete c.gpsOk;
  c.lat=null;c.lng=null;c.gpsOk=false; // dejar explicito el estado "sin ubicacion" para que se sincronice
  fsSetContacto(c);
  toast('Quitado del mapa','ok');
  cMod();
  // Refrescar la vista que corresponda
  if(D.user&&D.user.r==='vendedor'){if(document.getElementById('sVM').classList.contains('on'))renderVM();}
  else{if(document.getElementById('sGM')&&document.getElementById('sGM').classList.contains('on'))renderGM();}
}
// ── DETECCION DE DUPLICADOS ───────────────────────────────────────────
// Normaliza texto para comparar (sin acentos, minusculas, sin puntuacion)
function normTxt(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');}
// Busca posibles duplicados de un contacto que se esta creando/editando.
// Devuelve array de {c, motivo}. Incluye los de la papelera (avisa que esta eliminado).
function buscarDuplicados(nm,tel,bar,excluirId){
  var tn=(tel||'').replace(/\D/g,'');
  var nmN=normTxt(nm);
  var res=[];
  D.cli.forEach(function(c){
    if(c.id===excluirId)return;
    var motivo='';
    if(tn&&tn.length>=6&&c.tel&&c.tel.replace(/\D/g,'')===tn)motivo='mismo telefono';
    else if(tn&&tn.length>=6&&c.tel2&&c.tel2.replace(/\D/g,'')===tn)motivo='mismo telefono (adicional)';
    else if(nmN&&nmN.length>=4&&normTxt(c.nm)===nmN)motivo='mismo nombre';
    else if(nmN&&nmN.length>=5&&bar&&c.bar===bar&&normTxt(c.nm).indexOf(nmN)>=0)motivo='nombre parecido en el mismo barrio';
    if(motivo)res.push({c:c,motivo:motivo});
  });
  return res;
}
// Aviso en vivo mientras se escribe (no bloquea). Se llama desde onblur del telefono y el nombre.
function chequearDupVivo(){
  var cont=document.getElementById('pDupAviso');if(!cont)return;
  var nmEl=document.getElementById('pNm'),telEl=document.getElementById('pTel'),barEl=document.getElementById('pBarrio');
  var nm=nmEl?nmEl.value.trim():'';
  var tel=telEl?telEl.value.trim():'';
  var bar=(barEl&&barEl.offsetParent!==null)?barEl.value.trim():'';
  if(!nm&&!tel){cont.innerHTML='';return;}
  var dups=buscarDuplicados(nm,tel,bar,W.cid);
  if(!dups.length){cont.innerHTML='';return;}
  var h='<div style="background:rgba(251,146,60,.1);border:1px solid rgba(251,146,60,.3);border-radius:var(--rsm);padding:10px 12px;margin-bottom:4px">';
  h+='<div style="font-size:12px;font-weight:700;color:var(--orange);margin-bottom:5px">&#9888; Puede que este contacto ya exista</div>';
  dups.slice(0,3).forEach(function(d){
    var eta=d.c.etapaEmbudo||'';
    // Por que no aparece en la lista: o esta en la papelera, o quedo fuera del
    // embudo (No Le Interesa / Perdido), que las vistas esconden por defecto.
    var oculto=d.c.eliminado?'EN PAPELERA':((eta==='No Le Interesa'||eta==='Perdido')?('marcado como '+eta+': por eso no aparece en la lista'):'');
    h+='<div style="font-size:12px;margin-bottom:3px"><b>'+es(d.c.nm)+'</b>'+(d.c.fan&&normTxt(d.c.fan)!==normTxt(d.c.nm)?' ('+es(d.c.fan)+')':'')+' — <span style="color:var(--muted)">'+d.motivo+(d.c.vend?', vendedor '+es(d.c.vend):'')+'</span>'+(oculto?' <span style="color:var(--orange)">· '+es(oculto)+'</span>':'')+'</div>';
    if(oculto)h+='<div style="margin:2px 0 6px"><button class="sm g" onclick="reactivarContacto(\''+d.c.id+'\')" style="font-size:11px">Reactivarlo en vez de cargarlo de nuevo</button></div>';
  });
  h+='<div style="font-size:11px;color:var(--muted);margin-top:4px">Podes seguir igual si es un local distinto.</div>';
  h+='</div>';
  cont.innerHTML=h;
}
// Saca de la papelera / del limbo a un contacto que ya existia, en vez de
// cargar un duplicado. Vuelve al embudo en Contactado, que es donde estaba
// antes de que se lo descartara.
function reactivarContacto(cid){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  if(!confirm('Reactivar "'+c.nm+'"?\n\nVuelve al embudo en Contactado y podes seguir trabajandolo.'))return;
  var ant=(c.eliminado?'papelera':(c.etapaEmbudo||''));
  c.eliminado=false;
  c.etapaEmbudo='Contactado';
  if(!c.esP)c.esP=true;
  if(!c.vend&&D.user)c.vend=D.user.n;
  c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  logEvento('etapa',c.id,c.nm,'Contacto reactivado desde el aviso de duplicado',ant,'Contactado');
  cMod();
  toast(es(c.nm)+' reactivado en Contactado','ok');
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGC();else renderVC();
}
// Fuente del lead: recuerda la ultima elegida durante esta sesion, para cargar
// tandas del mismo origen (ej: varias consultas de Instagram) sin re-seleccionar.
// Fuente del lead: recuerda la ultima elegida durante la sesion de carga.
// Si pasan mas de 30 minutos sin cargar un prospecto, vuelve sola a "Prospeccion directa"
// (evita seguir en "Instagram" cuando ya volviste a la calle).
var ultimaFuente='';
var ultimaFuenteHora=0;
var FUENTE_TIMEOUT=30*60*1000; // 30 minutos
function fuenteVigente(){
  if(ultimaFuente&&(Date.now()-ultimaFuenteHora)>FUENTE_TIMEOUT){
    ultimaFuente=''; // se enfrio: vuelve al default
  }
  return ultimaFuente||'Prospeccion directa';
}
function iconoFuente(f){
  if(f==='Instagram')return '&#128247;';
  if(f==='WhatsApp')return '&#128241;';
  if(f==='Referido')return '&#129309;';
  return '&#128694;';
}
function setFuenteWizard(el){
  var cont=document.getElementById('pFuenteChips');
  if(cont)cont.querySelectorAll('.fb').forEach(function(x){x.classList.remove('on');});
  el.classList.add('on');
  ultimaFuente=el.getAttribute('data-fuente');
  ultimaFuenteHora=Date.now();
  if(W&&W.data)W.data.fuente=ultimaFuente;
}
// El boton "+" ahora pregunta primero que se va a cargar: un local nuevo (carga
// completa, wizard de 4 pasos) o una sucursal de un negocio que ya existe
// (carga corta: solo direccion y GPS, el resto se hereda de la casa central).
function nuevoPros(){
  var h='<div style="font-size:13px;color:var(--muted);margin-bottom:14px">Que vas a cargar?</div>';
  h+='<button class="btn" onclick="cMod();nuevoProsNormal()" style="margin:0 0 10px">Local nuevo</button>';
  h+='<button class="btn sec" onclick="nuevaSucursalPaso1()" style="margin:0">Sucursal de un negocio que ya tengo</button>';
  oMod('Nuevo contacto',h);
}
// ── ALTA RAPIDA DE SUCURSAL ───────────────────────────────────────────
var sucNueva={padre:null,g:null};
function nuevaSucursalPaso1(){
  var h='<div style="font-size:13px;color:var(--muted);margin-bottom:8px">De que negocio es sucursal?</div>';
  h+='<div class="srch" style="margin:0 0 10px"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="text" id="sucBusq" placeholder="Buscar por nombre..." oninput="filtrarSucursalPadre()" style="background:none;border:none;outline:none;color:var(--text);font-size:14px;flex:1;font-family:inherit;width:100%"></div>';
  h+='<div id="sucBusqR" style="max-height:45vh;overflow-y:auto;-webkit-overflow-scrolling:touch"></div>';
  oMod('Nueva sucursal',h);
  filtrarSucursalPadre();
}
function filtrarSucursalPadre(){
  var el=document.getElementById('sucBusq');
  var q=(el&&el.value||'').toLowerCase();
  // Solo locales que no son sucursales de otro: evita cadenas de sucursal de sucursal.
  var lista=misContactos().filter(function(c){return !c.sucursalDe;});
  if(q)lista=lista.filter(function(c){return (c.nm||'').toLowerCase().indexOf(q)>=0||(c.fan||'').toLowerCase().indexOf(q)>=0;});
  lista.sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  lista=lista.slice(0,40);
  var h=lista.length?lista.map(function(c){
    return '<div onclick="nuevaSucursalPaso2(\''+c.id+'\')" style="padding:10px;border-bottom:1px solid var(--border);cursor:pointer"><div style="font-size:14px;font-weight:700">'+es(c.nm)+(c.fan?' <span style="color:var(--cyan)">· '+es(c.fan)+'</span>':'')+'</div><div style="font-size:11px;color:var(--muted)">'+es(c.dir||c.ciu||c.bar||'')+'</div></div>';
  }).join(''):'<div class="empty">Sin resultados</div>';
  var cont=document.getElementById('sucBusqR');if(cont)cont.innerHTML=h;
}
function nuevaSucursalPaso2(padreId){
  var p=D.cli.find(function(x){return x.id===padreId;});if(!p)return;
  sucNueva={padre:padreId,g:null};
  var h='<div style="font-size:12px;color:var(--muted)">Sucursal de</div>';
  h+='<div style="font-size:17px;font-weight:800;color:var(--cyan);margin-bottom:14px">'+es(p.nm)+'</div>';
  h+='<div class="fg"><label class="fl">Direccion *</label><input class="fi" id="sucDir" placeholder="Calle y numero" oninput="sucAutoNombre()"></div>';
  h+='<div class="fg"><label class="fl">Nombre de la sucursal <span style="font-size:10px;color:var(--muted)">(se arma solo con la calle)</span></label><input class="fi" id="sucNm" value="'+es(p.nm+' - Sucursal')+'" oninput="sucNmTocado=true"></div>';
  h+='<div class="fg"><label class="fl">Telefono <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="sucTel" type="tel" inputmode="numeric" value="'+es(p.tel||'')+'"></div>';
  h+='<button class="btn sec" onclick="sucursalMarcarGPS()" style="margin:0 0 6px">&#128205; Estoy en el local (marcar GPS)</button>';
  h+='<div id="sucGpsEstado" style="font-size:12px;color:var(--muted);text-align:center;margin-bottom:12px">Si no estas en el local, guardala igual y ubicala despues.</div>';
  h+='<button class="btn" onclick="guardarNuevaSucursal()" style="margin:0">Guardar sucursal</button>';
  oMod('Nueva sucursal',h);
}
function sucursalMarcarGPS(){
  var e=document.getElementById('sucGpsEstado');if(e)e.textContent='Obteniendo ubicacion...';
  capturarGPS(function(g){
    var e2=document.getElementById('sucGpsEstado');
    if(!g){if(e2)e2.innerHTML='<span style="color:var(--red)">No se pudo obtener el GPS. Verifica que este activado.</span>';return;}
    sucNueva.g=g;
    if(e2)e2.innerHTML='<span style="color:var(--green)">Ubicacion marcada'+(g.acc?' (precision '+g.acc+'m)':'')+'</span>';
  });
}
// El nombre se arma solo a partir de la direccion, salvo que se lo edite a mano.
var sucNmTocado=false;
function sucAutoNombre(){
  if(sucNmTocado)return;
  var p=D.cli.find(function(x){return x.id===sucNueva.padre;});if(!p)return;
  var dir=(document.getElementById('sucDir')||{}).value||'';
  var el=document.getElementById('sucNm');
  if(el)el.value=nombreSucursal(p.nm,dir);
}
// "Drugstore Argentina - Sucursal Velez Sarsfield 168"
function nombreSucursal(nmPadre,dir){
  var calle=(dir||'').trim();
  return (nmPadre||'')+' - Sucursal'+(calle?' '+calle:'');
}
function guardarNuevaSucursal(){
  var p=D.cli.find(function(x){return x.id===sucNueva.padre;});
  if(!p){toast('Elegi primero el negocio principal','err');return;}
  var nm=(document.getElementById('sucNm').value||'').trim();
  var dir=(document.getElementById('sucDir').value||'').trim();
  var tel=(document.getElementById('sucTel').value||'').trim();
  if(!dir){toast('Poné la direccion de la sucursal','err');return;}
  if(!nm)nm=nombreSucursal(p.nm,dir);
  sucNmTocado=false;
  var tid=uid();
  // Hereda de la casa central lo que casi siempre se repite (rubro, productos,
  // zona, vendedor); lo propio de la sucursal es la direccion y su ubicacion.
  var nuevo={id:tid,nm:nm,fan:p.fan||'',tel:tel,tel2:'',email:'',dir:dir,bar:p.bar||'',tipo:p.tipo||'',prov:p.prov||'',ciu:p.ciu||'',
    esP:p.esP,etapaEmbudo:p.esP?(p.etapaEmbudo||'Nuevo Prospecto'):'Cliente Activo',
    calU:'',trans:'',comp:p.comp||'',cFr:'',cEx:'',obs:'',uv:'',ul:'',prox:'',ing:today(),ex:{},deu:false,
    vend:p.vend||(D.user?D.user.n:''),prods:(p.prods||[]).slice(),fuente:p.fuente||fuenteVigente(),
    sucursalDe:p.id,eliminado:false,agendado:false};
  if(sucNueva.g){nuevo.lat=sucNueva.g.lat;nuevo.lng=sucNueva.g.lng;nuevo.gpsAcc=sucNueva.g.acc;nuevo.gpsF=sucNueva.g.f;nuevo.gpsOk=true;}
  D.cli.push(nuevo);
  fsSetContacto(nuevo);
  logEvento('prospecto',tid,nm,'Alta de sucursal de '+p.nm,'','');
  cMod();
  toast('Sucursal creada'+(sucNueva.g?' y ubicada en el mapa':''),'ok');
  sucNueva={padre:null,g:null};
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGC();else renderVC();
}
function nuevoProsNormal(){
  gpsPend=null; // La ubicacion ya NO se captura automaticamente: se confirma a mano
  // (con "Estoy en el local"), asi cargar desde casa no marca una ubicacion equivocada.
  var tid=uid();
  var vend=D.user?D.user.n:'';
  var nuevo={id:tid,nm:'',fan:'',tel:'',dir:'',bar:'',tipo:'',prov:'',ciu:'',esP:true,etapaEmbudo:'Nuevo Prospecto',calU:'',trans:'',comp:'',cFr:'',cEx:'',obs:'',uv:'',ul:'',prox:'',ing:today(),ex:{},deu:false,vend:vend,prods:[],fuente:fuenteVigente()};
  D.cli.push(nuevo);
  fsSetContacto(nuevo);
  aVisPros(tid,true);
}


// ── DASHBOARD GERENTE: INTELIGENCIA COMERCIAL ─────────────────────────
// Meses (YYYY-MM) que tienen datos cargados (visitas o altas de contactos), de mas nuevo a mas viejo
function mesesConDatos(){
  var s={};s[today().slice(0,7)]=true;
  D.vis.forEach(function(v){if(v.fecha)s[v.fecha.slice(0,7)]=true;});
  D.cli.forEach(function(c){if(c.ing&&!c.eliminado)s[c.ing.slice(0,7)]=true;});
  return Object.keys(s).sort().reverse();
}
function nombreMes(m){
  var nm=new Date(m+'-15T12:00:00').toLocaleDateString('es-AR',{month:'long',year:'numeric'});
  return nm.charAt(0).toUpperCase()+nm.slice(1);
}
var gPer='mes';
var gMesEsp=''; // 'YYYY-MM' cuando gPer==='mesEsp'
// gDVend eliminado: reemplazado por el filtro global gVendSel (botones del sidebar)
function getPer(){
  var hoy=today();var d=new Date();var desde,hasta=hoy;
  if(gPer==='hoy')desde=hoy;
  else if(gPer==='sem'){d.setDate(d.getDate()-(d.getDay()===0?6:d.getDay()-1));desde=fechaLocal(d);}
  else if(gPer==='mes'){desde=hoy.slice(0,7)+'-01';}
  else if(gPer==='mesEsp'){
    var m=gMesEsp||hoy.slice(0,7);
    desde=m+'-01';
    var ult=new Date(Number(m.slice(0,4)),Number(m.slice(5,7)),0).getDate();
    hasta=m+'-'+String(ult).padStart(2,'0');
  }
  else{desde=hoy.slice(0,4)+'-01-01';}
  return{desde:desde,hasta:hasta};
}
function getLunesSem(){var d=new Date();var dow=d.getDay()===0?6:d.getDay()-1;d.setDate(d.getDate()-dow);return fechaLocal(d);}
function visEnPer(){var r=getPer();return visGlobal().filter(function(v){return v.fecha>=r.desde&&v.fecha<=r.hasta;});}
function sG(titulo,cont){return '<div class="card" style="margin-bottom:12px"><div class="ct">'+es(titulo)+'</div>'+cont+'</div>';}

function renderGD(){
  var hoy=today();var per=getPer();var vis=visEnPer();
  var cliBase=cliGlobal();
  var clientes=cliBase.filter(function(c){return !c.esP;});
  var prospectos=cliBase.filter(function(c){return c.esP;});
  var vendedores=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  // Metricas
  var pros_nuevos=contactosNuevosEn(cliBase,per.desde,per.hasta);
  var cli_visit=clientes.filter(function(c){return vis.some(function(v){return v.cid===c.id;});});
  // v9.20: ventas y facturacion salen de los PEDIDOS (como en la pestaña Pedidos)
  var _peds=pedidosAlcanceAdmin();
  var tom=pedidosTomadosEn(_peds,per.desde,per.hasta);
  var ent=pedidosEntregadosEn(_peds,per.desde,per.hasta);
  var canc=tom.filter(function(p){return estadoPedido(p)==='anulado';});
  var conv=convertidosEn(clientes,per.desde,per.hasta);
  var _idsBase={};cliBase.forEach(function(c){_idsBase[c.id]=true;});
  var com_per=D.com.filter(function(co){return _idsBase[co.cid]&&comodatoFirmadoEn(co,per.desde,per.hasta);});
  // Alertas
  var alertas=[];
  var sv30=clientes.filter(function(c){return !c.ul||dias(c.ul)>30;});
  if(sv30.length)alertas.push({t:'r',msg:sv30.length+' cliente'+(sv30.length!==1?'s':'')+' sin visita hace +30 dias',ids:sv30.map(function(c){return c.id;})});
  var ps7=prospectos.filter(fueraDePlazo);
  if(ps7.length)alertas.push({t:'r',msg:ps7.length+' prospecto'+(ps7.length!==1?'s':'')+' sin seguimiento (pasaron el plazo de su etapa)',ids:ps7.map(function(c){return c.id;})});
  var pest=prospectos.filter(function(c){var e=etapaDe(c);return c.ul&&dias(c.ul)>14&&e!=='Cliente Activo'&&e!=='Sin Respuesta'&&SA.indexOf(e)<0;});
  if(pest.length)alertas.push({t:'o',msg:pest.length+' prospecto'+(pest.length!==1?'s':'')+' estancado'+(pest.length!==1?'s':'')+' en el embudo sin avance +14 dias',ids:pest.map(function(c){return c.id;})});
  var msv=clientes.filter(function(c){var vc=D.vis.filter(function(v){return v.cid===c.id&&v.tipo==='cliente';}).slice(-3);return vc.length>=3&&vc.every(function(v){return v.vendio===false;});});
  if(msv.length)alertas.push({t:'o',msg:msv.length+' cliente'+(msv.length!==1?'s':'')+' con 3+ visitas consecutivas sin compra',ids:msv.map(function(c){return c.id;})});
  var ls=getLunesSem();
  var vb=vendedores.filter(function(u){return D.vis.filter(function(v){return v.vend===u.n&&v.fecha>=ls;}).length<3;});
  if(vb.length)alertas.push({t:'y',msg:'Baja actividad esta semana: '+vb.map(function(u){return u.n;}).join(', '),ids:null});
  var retAdm=freezersARetirar();
  if(retAdm.length)alertas.push({t:'r',msg:retAdm.length+' freezer'+(retAdm.length!==1?'s':'')+' para retirar: sin pedidos hace +'+diasRecaida()+' dias',ids:retAdm.map(function(r){return r.c.id;})});
  // v9.23: inactivos y clasificacion
  var _inac=clientesInactivos(cliBase);
  if(_inac.length)alertas.push({t:'y',msg:_inac.length+' cliente'+(_inac.length!==1?'s':'')+' inactivo'+(_inac.length!==1?'s':'')+': sin pedido hace +'+diasRecaida()+' días',ids:_inac.map(function(c){return c.id;})});
  var _cl=clasificacion(cliBase);
  var _rev=_cl.filter(function(x){return x.k==='R'&&x.fz;});
  if(_rev.length)alertas.push({t:'y',msg:_rev.length+' freezer'+(_rev.length!==1?'s':'')+' sin reponer hace más de '+aj('clasDiasRevisar')+' días (revisar)',ids:_rev.map(function(x){return x.c.id;})});
  var _camb=_cl.filter(function(x){return x.cambio;});
  if(_camb.length)alertas.push({t:'y',msg:_camb.length+' cliente'+(_camb.length!==1?'s':'')+' para cambiar de frecuencia de visita (ver Informes)',ids:_camb.map(function(x){return x.c.id;})});
  var deuAdm=deudores();
  if(deuAdm.length)alertas.push({t:'r',msg:deuAdm.length+' cliente'+(deuAdm.length!==1?'s':'')+' con deuda por '+plata(deuAdm.reduce(function(t,d){return t+d.saldo;},0)),ids:deuAdm.map(function(d){return d.c.id;})});
  var csv=D.com.filter(function(co){return estadoComodato(co)==='activo';}).filter(function(co){var c=D.cli.find(function(x){return x.id===co.cid;});return c&&(!c.ul||dias(c.ul)>30);});
  if(csv.length)alertas.push({t:'y',msg:csv.length+' cliente'+(csv.length!==1?'s':'')+' con comodato activo sin visita +30 dias',ids:csv.map(function(co){var c=D.cli.find(function(x){return x.id===co.cid;});return c?c.id:null;}).filter(Boolean)});
  var h='';
  // Filtro periodo
  h+='<div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap">';
  [{k:'hoy',l:'Hoy'},{k:'sem',l:'Esta semana'},{k:'mes',l:'Este mes'},{k:'ano',l:'Este ano'},{k:'mesEsp',l:'Elegir mes'}].forEach(function(p){
    h+='<span class="fb'+(gPer===p.k?' on':'')+'" onclick="gPer=\''+p.k+'\';renderGD()">'+p.l+'</span>';
  });
  h+='</div>';
  h+='<div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap">';
  if(gPer==='mesEsp'){
    var mSel=gMesEsp||hoy.slice(0,7);
    h+='<select onchange="gMesEsp=this.value;renderGD()" style="background:var(--s2);border:1px solid var(--border);color:var(--text);border-radius:20px;padding:7px 12px;font-size:12px;font-weight:600">';
    mesesConDatos().forEach(function(m){h+='<option value="'+m+'"'+(m===mSel?' selected':'')+'>'+nombreMes(m)+'</option>';});
    h+='</select>';
  }
  h+='</div>';
  // Alertas
  if(alertas.length){
    h+='<div style="margin-bottom:14px"><div class="ct">ALERTAS Y ACCIONES RECOMENDADAS</div>';
    alertas.forEach(function(a){
      var col=a.t==='r'?'var(--red)':a.t==='o'?'var(--orange)':'var(--yellow)';
      var bg=a.t==='r'?'rgba(248,113,113,.08)':a.t==='o'?'rgba(251,146,60,.08)':'rgba(251,191,36,.08)';
      var bc=a.t==='r'?'rgba(248,113,113,.25)':a.t==='o'?'rgba(251,146,60,.25)':'rgba(251,191,36,.25)';
      var emo=a.t==='r'?'🔴':a.t==='o'?'🟠':'🟡';
      h+='<div style="background:'+bg+';border:1px solid '+bc+';border-radius:var(--rsm);padding:10px 12px;margin-bottom:6px;display:flex;align-items:center;gap:10px;'+(a.ids?'cursor:pointer':'')+'"'+(a.ids?' onclick="abrirListaDash('+JSON.stringify(a.ids).replace(/"/g,"'")+')"':'')+'>';
      h+='<span>'+emo+'</span><span style="font-size:13px;font-weight:600;color:'+col+';flex:1">'+es(a.msg)+'</span>';
      if(a.ids)h+='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="'+col+'" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';
      h+='</div>';
    });
    h+='</div>';
  }
  // KPIs clickeables
  h+='<div class="ct">PERIODO: '+({hoy:'HOY',sem:'ESTA SEMANA',mes:'ESTE MES',ano:'ESTE ANO',mesEsp:(gMesEsp||hoy.slice(0,7))}[gPer])+(gVendSel?' · '+es(gVendSel).toUpperCase():'')+'</div>';
  h+='<div class="sg" style="margin-bottom:14px">';
  [{n:pros_nuevos.length,l:'Prospectos nuevos',c:'var(--orange)',ids:pros_nuevos.map(function(c){return c.id;})},
   {n:cli_visit.length,l:'Clientes visitados',c:'var(--cyan)',ids:cli_visit.map(function(c){return c.id;})},
   {n:vis.length,l:'Visitas totales',c:'var(--text)',ids:null},
   {n:tom.length,l:'Pedidos tomados',c:'var(--green)',ids:cidsUnicos(tom)},
   {n:ent.length,l:'Pedidos entregados',c:'var(--green)',ids:cidsUnicos(ent)},
   {n:conv.length,l:'Pasaron a cliente',c:'var(--purple)',ids:conv.map(function(c){return c.id;})},
   {n:com_per.length,l:'Comodatos firmados',c:'var(--yellow)',ids:null}
  ].forEach(function(k){
    var click=k.ids&&k.ids.length?' onclick="abrirListaDash('+JSON.stringify(k.ids).replace(/"/g,"'")+')" style="cursor:pointer"':' style="cursor:default"';
    h+='<div class="sb"'+click+'><div class="sn" style="color:'+k.c+'">'+k.n+'</div><div class="sl2">'+es(k.l)+'</div></div>';
  });
  h+='</div>';
  // Facturacion del periodo (v9.20): lo ENTREGADO, por fecha de entrega
  var totalFact=sumaPedidos(ent);
  var ticket=ent.length?Math.round(totalFact/ent.length):0;
  h+='<div class="sg" style="margin-bottom:14px">';
  h+='<div class="sb"><div class="sn" style="color:var(--green);font-size:22px">'+plata(totalFact)+'</div><div class="sl2">Facturado (entregado)</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--cyan);font-size:22px">'+plata(ticket)+'</div><div class="sl2">Ticket promedio</div></div>';
  h+='<div class="sb"><div class="sn" style="font-size:22px">'+plata(sumaPedidos(tom))+'</div><div class="sl2">Tomado en el período</div></div>';
  h+='</div>';
  if(canc.length)h+='<div style="font-size:11px;color:var(--muted);margin:-6px 0 14px">'+canc.length+' de los '+tom.length+' pedidos tomados se cancelaron ('+plata(sumaPedidos(canc))+').</div>';
  // Ranking vendedores
  if(vendedores.length){
    var rvh='<div class="bc">';
    var mx=0;
    var rvd=vendedores.map(function(u){var vv=vis.filter(function(v){return v.vend===u.n;});var vtas=pedidosTomadosEn(pedidosDeVendedor(u.n),per.desde,per.hasta).length;mx=Math.max(mx,vv.length);return{n:u.n,v:vv.length,vtas:vtas};}).sort(function(a,b){return b.v-a.v;});
    rvd.forEach(function(d){rvh+='<div class="br" style="cursor:pointer" onclick="oMod(\'Informe: '+es(d.n)+'\',\'\');_renderInformeVendedor(\''+es(d.n)+'\')"><div class="bl" style="color:var(--cyan);text-decoration:underline">'+es(d.n)+'</div><div class="bt"><div class="bf" style="width:'+(mx>0?Math.round(d.v/mx*100):0)+'%;background:var(--cyan)"></div></div><div class="bv">'+d.v+'</div><div style="font-size:10px;color:var(--green);width:44px;text-align:right">'+d.vtas+' ped.</div></div>';});
    rvh+='</div>';
    h+=sG('Ranking de vendedores',rvh);
  }
  // Embudo completo con conversion
  var emh='<div>';
  var totCli=cliBase.length||1;
  ET.forEach(function(et){
    var n=cliBase.filter(function(c){return etapaDe(c)===et;}).length;if(!n)return;
    var col=EC[et]||'var(--muted)';var pct=Math.round(n/totCli*100);
    emh+='<div class="br" style="cursor:pointer;margin-bottom:4px" onclick="abrirListaEtapa(\''+es(et)+'\')"><div class="bl">'+es(et)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(n/Math.max(totCli,1)*100)+'%;background:'+col+'"></div></div><div class="bv">'+n+'</div><div style="font-size:10px;color:var(--muted);width:30px;text-align:right">'+pct+'%</div></div>';
  });
  SA.forEach(function(et){var n=cliBase.filter(function(c){return etapaDe(c)===et;}).length;if(!n)return;emh+='<div class="br"><div class="bl" style="color:var(--red)">'+es(et)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(n/totCli*100)+'%;background:var(--red);opacity:.4"></div></div><div class="bv">'+n+'</div></div>';});
  emh+='</div>';
  h+=sG('Embudo de ventas (clickeable por etapa)',emh);
  // Clientes sin visitar
  var sv30l=clientes.filter(function(c){return !c.ul||dias(c.ul)>30;});
  var sv14l=clientes.filter(function(c){return c.ul&&dias(c.ul)>14&&dias(c.ul)<=30;});
  var sv7l=clientes.filter(function(c){return c.ul&&dias(c.ul)>7&&dias(c.ul)<=14;});
  var svh='';
  [{l:'+30 dias sin visita',n:sv30l.length,c:'var(--red)',ids:sv30l.map(function(c){return c.id;})},
   {l:'14 a 30 dias sin visita',n:sv14l.length,c:'var(--orange)',ids:sv14l.map(function(c){return c.id;})},
   {l:'7 a 14 dias sin visita',n:sv7l.length,c:'var(--yellow)',ids:sv7l.map(function(c){return c.id;})}
  ].forEach(function(item){
    if(!item.n)return;
    svh+='<div class="br" style="cursor:pointer;margin-bottom:4px" onclick="abrirListaDash('+JSON.stringify(item.ids).replace(/"/g,"'")+')">';
    svh+='<div class="bl">'+es(item.l)+'</div><div class="bt"><div class="bf" style="width:100%;background:'+item.c+';opacity:.2"></div></div>';
    svh+='<div class="bv" style="color:'+item.c+'">'+item.n+'</div>';
    svh+='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="'+item.c+'" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></div>';
  });
  if(!svh)svh='<div style="color:var(--green);font-size:13px">Todos los clientes visitados recientemente</div>';
  h+=sG('Clientes sin visitar',svh);
  // Causas no venta
  var nv=vis.filter(function(v){return v.vendio===false&&v.razones;});
  if(nv.length){
    var cau={};nv.forEach(function(v){var rs=Array.isArray(v.razones)?v.razones:[v.razones];rs.forEach(function(r){if(r)cau[r]=(cau[r]||0)+1;});});
    var cak=Object.keys(cau).map(function(k){return{k:k,n:cau[k]};}).sort(function(a,b){return b.n-a.n;});var mxc=cak[0]?cak[0].n:1;
    var cvh='<div class="bc">';cak.slice(0,6).forEach(function(x){cvh+='<div class="br"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxc*100)+'%;background:var(--red)"></div></div><div class="bv">'+x.n+'</div></div>';});cvh+='</div>';
    h+=sG('Causas de no venta',cvh);
  }
  // Competencia
  var cmp={};cliBase.forEach(function(c){if(c.comp){c.comp.split(',').forEach(function(cv){var t=cv.trim();if(t&&t!=='Sin competencia')cmp[t]=(cmp[t]||0)+1;});}});
  var ca2=Object.keys(cmp).map(function(k){return{k:k,n:cmp[k]};}).sort(function(a,b){return b.n-a.n;});
  if(ca2.length){var mxk2=ca2[0].n;var cph='<div class="bc">';ca2.forEach(function(x){cph+='<div class="br"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxk2*100)+'%;background:var(--orange)"></div></div><div class="bv">'+x.n+'</div></div>';});cph+='</div>';h+=sG('Presencia de competencia',cph);}
  // Tipos de negocio (clickeables)
  var tp={};cliBase.forEach(function(c){if(c.tipo)tp[c.tipo]=(tp[c.tipo]||0)+1;});
  var tpa=Object.keys(tp).map(function(k){return{k:k,n:tp[k]};}).sort(function(a,b){return b.n-a.n;});
  if(tpa.length){var mxt=tpa[0].n;var tph='<div class="bc">';tpa.forEach(function(x){tph+='<div class="br" style="cursor:pointer" onclick="abrirListaTipo(\''+es(x.k)+'\')"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxt*100)+'%;background:var(--purple)"></div></div><div class="bv">'+x.n+'</div><div style="font-size:10px;color:var(--muted);width:28px;text-align:right">'+Math.round(x.n/Math.max(cliBase.length,1)*100)+'%</div></div>';});tph+='</div>';h+=sG('Tipos de negocio',tph);}
  // Barrios
  var bp={};cliBase.forEach(function(c){if(c.bar)bp[c.bar]=(bp[c.bar]||0)+1;});
  var bpa=Object.keys(bp).map(function(k){return{k:k,n:bp[k]};}).sort(function(a,b){return b.n-a.n;});
  if(bpa.length){var mxb=bpa[0].n;var bph='<div class="bc">';bpa.slice(0,10).forEach(function(x){bph+='<div class="br"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxb*100)+'%;background:var(--cyan)"></div></div><div class="bv">'+x.n+'</div></div>';});bph+='</div>';h+=sG('Cobertura por barrio',bph);}
  // Tiempo en etapas embudo
  var teh='<div>';
  ET.filter(function(et){return et!=='Cliente Activo';}).forEach(function(et){
    var enE=prospectos.filter(function(c){return c.etapaEmbudo===et;});if(!enE.length)return;
    var ts=enE.map(function(c){return c.ul?dias(c.ul):null;}).filter(function(d){return d!==null;});
    var prom=ts.length?Math.round(ts.reduce(function(a,b){return a+b;},0)/ts.length):null;
    var col=EC[et]||'var(--muted)';
    teh+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border)">';
    teh+='<div style="flex:1;font-size:13px;font-weight:600">'+es(et)+'</div>';
    teh+='<span style="background:rgba('+h2r(col)+',.15);color:'+col+';padding:3px 8px;border-radius:10px;font-size:11px;font-weight:700">'+enE.length+'</span>';
    if(prom!==null)teh+='<span style="font-size:11px;color:var(--muted);width:65px;text-align:right">~'+prom+' dias</span>';
    teh+='</div>';
  });
  teh+='</div>';
  h+=sG('Prospectos por etapa y tiempo promedio',teh);
  // Actividad reciente (v9.21): visitas y tambien los pedidos tomados sin visita
  var recItems=[];
  visGlobal().filter(function(v){return dias(v.fecha)<=2;}).forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    var pv=v.pid?D.ped.find(function(p){return p.id===v.pid;}):null;
    var lbl=visitaConVenta(v)?'VENTA'+(v.tipo==='prospecto'?' (prospecto)':''):v.tipo==='prospecto'?'Visita prospecto':'Sin venta';
    if(visitaConVenta(v)&&!pv)pv=D.ped.find(function(p){return p.cid===v.cid&&p.fecha===v.fecha&&estadoPedido(p)!=='anulado';});
    recItems.push({f:v.fecha,k:String(v.id),h:'<div class="vh"><div class="vhd">'+fmt(v.fecha)+(v.vend?' · '+es(v.vend):'')+'</div><div class="vhr">'+es(c?c.nm:'?')+' — '+lbl+(pv?' · '+plata(pv.total):'')+'</div>'+(v.vendio===false&&v.razones?'<div class="vhx">'+es(Array.isArray(v.razones)?v.razones.join(', '):v.razones)+'</div>':'')+'</div>'});
  });
  pedidosAlcanceAdmin().filter(function(p){return p.fecha&&dias(p.fecha)<=2&&!D.vis.some(function(v){return v.cid===p.cid&&v.fecha===p.fecha;});}).forEach(function(p){
    var c=D.cli.find(function(x){return x.id===p.cid;});
    recItems.push({f:p.fecha,k:String(p.id),h:'<div class="vh" style="cursor:pointer" onclick="verPedido(\''+p.id+'\')"><div class="vhd">'+fmt(p.fecha)+(p.vend?' · '+es(p.vend):'')+'</div><div class="vhr">'+es(c?c.nm:(p.cliente||'?'))+' — PEDIDO '+(estadoPedido(p)==='anulado'?'cancelado':'tomado')+' · '+plata(p.total)+'</div></div>'});
  });
  recItems.sort(function(a,b){return b.f.localeCompare(a.f)||b.k.localeCompare(a.k);});
  if(recItems.length)h+=sG('Actividad reciente (48hs)',recItems.slice(0,20).map(function(x){return x.h;}).join(''));
  // ── EMBUDO EN BARRAS DE PORCENTAJE ─────────────────────────────────
  h+=sG('Embudo de ventas - % por etapa'+(gVendSel?' ('+es(gVendSel)+')':''),embudoBarrasHTML(cliBase));
  // Distribucion por fuente del lead (de donde vienen los prospectos)
  var porFuente={};cliBase.forEach(function(c){if(c.esP){var f=c.fuente||'Prospeccion directa';porFuente[f]=(porFuente[f]||0)+1;}});
  var fuentesArr=Object.keys(porFuente);
  if(fuentesArr.length){
    var totF=fuentesArr.reduce(function(s,k){return s+porFuente[k];},0);
    var colF={'Instagram':'#e1306c','WhatsApp':'#25d366','Referido':'#a78bfa','Prospeccion directa':'#64748b'};
    var fh2='<div>';
    fuentesArr.sort(function(a,b){return porFuente[b]-porFuente[a];}).forEach(function(f){
      var n=porFuente[f],pct=Math.round(n/totF*100);
      fh2+='<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="font-weight:700">'+iconoFuente(f)+' '+es(f)+'</span><span style="font-weight:800">'+n+' · '+pct+'%</span></div>';
      fh2+='<div style="height:14px;background:var(--s2);border-radius:7px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+(colF[f]||'#64748b')+';border-radius:7px"></div></div></div>';
    });
    fh2+='</div>';
    h+=sG('Prospectos por fuente'+(gVendSel?' ('+es(gVendSel)+')':''),fh2);
  }

  // ── GRAFICOS DE TORTA ──────────────────────────────────────────────
  var paleta=['#22d3ee','#fb923c','#4ade80','#a78bfa','#fbbf24','#f87171','#38bdf8','#f472b6','#94a3b8','#facc15'];
  // 1. Distribucion por etapa del embudo
  var pEta=[];
  ET.concat(SA).forEach(function(et){var n=cliBase.filter(function(c){return (c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo'))===et;}).length;if(n)pEta.push({label:et,value:n,color:EC[et]||'var(--muted)'});});
  if(pEta.length)h+=sG('Distribucion por etapa del embudo',pieChartHTML(pEta));
  // 2. Distribucion por tipo de negocio
  var tpObj={};cliBase.forEach(function(c){if(c.tipo)tpObj[c.tipo]=(tpObj[c.tipo]||0)+1;});
  var tpArr=Object.keys(tpObj).map(function(k){return{label:k,value:tpObj[k]};}).sort(function(a,b){return b.value-a.value;});
  if(tpArr.length){
    var pTipo=tpArr.slice(0,7).map(function(x,i){return{label:x.label,value:x.value,color:paleta[i%paleta.length]};});
    var restoTipo=tpArr.slice(7).reduce(function(s,x){return s+x.value;},0);
    if(restoTipo)pTipo.push({label:'Otros',value:restoTipo,color:'var(--muted)'});
    h+=sG('Distribucion por tipo de negocio',pieChartHTML(pTipo));
  }
  // 3. Resultado de visitas en el periodo
  var vVenta=vis.filter(function(v){return visitaConVenta(v);}).length;
  var vSinVenta=vis.filter(visitaSinVenta).length;
  var vSinDef=vis.length-vVenta-vSinVenta;
  var pRes=[];
  if(vVenta)pRes.push({label:'Con venta',value:vVenta,color:'var(--green)'});
  if(vSinVenta)pRes.push({label:'Sin venta',value:vSinVenta,color:'var(--red)'});
  if(vSinDef)pRes.push({label:'Sin definir',value:vSinDef,color:'var(--muted)'});
  if(pRes.length)h+=sG('Resultado de visitas en el periodo',pieChartHTML(pRes));
  // 4. Actividad por vendedor (solo si no hay un vendedor especifico seleccionado)
  if(!gVendSel&&vendedores.length){
    var pVend=vendedores.map(function(u,i){return{label:u.n,value:D.vis.filter(function(v){var r=getPer();return v.vend===u.n&&v.fecha>=r.desde&&v.fecha<=r.hasta;}).length,color:paleta[i%paleta.length]};}).filter(function(x){return x.value>0;});
    if(pVend.length)h+=sG('Visitas por vendedor en el periodo',pieChartHTML(pVend));
  }
  h+='<button class="btn sec" onclick="expCSVAll()" style="margin-bottom:20px">Exportar todos los datos (Excel)</button>';
  document.getElementById('gDB').innerHTML=h;
}
// Grafico de torta con CSS conic-gradient + leyenda de porcentajes. datos=[{label,value,color}]
// Grafico de barras del embudo: % de contactos en cada etapa sobre el total.
// Usado en el Dashboard del admin (con filtro global) y en el EMBUDO del vendedor (sus datos).
function embudoBarrasHTML(lista){
  var total=lista.filter(function(c){
    var e=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
    return e!=='No Le Interesa'&&e!=='Perdido';
  }).length;
  if(!total)return '<div class="empty">Sin contactos en el embudo</div>';
  var h='<div>';
  ET.forEach(function(et){
    var n=lista.filter(function(c){return(c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo'))===et;}).length;
    var pct=Math.round(n/total*100);
    var col=EC[et]||'var(--muted)';
    h+='<div style="margin-bottom:10px">';
    h+='<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="font-weight:700">'+es(et)+'</span><span style="color:'+col+';font-weight:800">'+n+' · '+pct+'%</span></div>';
    h+='<div style="height:16px;background:var(--s2);border-radius:8px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+col+';border-radius:8px;transition:width .3s"></div></div>';
    h+='</div>';
  });
  var salidas=lista.filter(function(c){return c.etapaEmbudo==='No Le Interesa'||c.etapaEmbudo==='Perdido';}).length;
  if(salidas)h+='<div style="font-size:11px;color:var(--muted);margin-top:4px">+ '+salidas+' fuera del embudo (No Le Interesa / Perdido)</div>';
  h+='</div>';
  return h;
}
function pieChartHTML(datos){
  var total=datos.reduce(function(s,d){return s+d.value;},0);
  if(!total)return '<div class="empty">Sin datos</div>';
  var acc=0;
  var stops=datos.map(function(d){
    var pct=d.value/total*100;var from=acc;acc+=pct;
    return d.color+' '+from.toFixed(2)+'% '+acc.toFixed(2)+'%';
  }).join(',');
  var h='<div class="pieWrap"><div class="pieChart" style="background:conic-gradient('+stops+')"></div><div class="pieLeg">';
  datos.forEach(function(d){
    var pct=Math.round(d.value/total*100);
    h+='<div class="pieLegItem"><span class="pieDot" style="background:'+d.color+'"></span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(d.label)+'</span><span style="color:var(--muted);flex-shrink:0">'+d.value+' ('+pct+'%)</span></div>';
  });
  h+='</div></div>';
  return h;
}
function abrirListaDash(ids){
  var cs=D.cli.filter(function(c){return ids.indexOf(c.id)>=0&&!c.eliminado;});
  var h='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">'+cs.length+' contactos</div>';
  cs.forEach(function(c){
    var d7=dias(c.ul);var col=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
    h+='<div class="vh"><div class="vhd">'+es(c.nm)+(c.bar?' · '+es(c.bar):'')+'</div>';
    h+='<div class="vhr">'+(c.esP?es(c.etapaEmbudo||'Prospecto'):'Cliente activo')+(c.tipo?' · '+es(c.tipo):'')+'</div>';
    h+='<div class="vhx" style="color:'+col+'">Ultima visita: '+fmt(c.ul)+(c.uv?' · Ultima venta: '+fmt(c.uv):'')+'</div></div>';
  });
  oMod('Detalle ('+cs.length+')',h);
}
function abrirListaEtapa(eta){
  var cs=D.cli.filter(function(c){return c.etapaEmbudo===eta&&!c.eliminado;});
  var h='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">'+cs.length+' en "'+eta+'"</div>';
  cs.forEach(function(c){h+='<div class="vh"><div class="vhd">'+es(c.nm)+(c.bar?' · '+es(c.bar):'')+'</div><div class="vhr">'+(c.tipo?es(c.tipo):'Sin tipo')+'</div><div class="vhx">Ultima visita: '+fmt(c.ul)+'</div></div>';});
  oMod('Embudo: '+eta,h);
}
function abrirListaTipo(tipo){
  var cs=D.cli.filter(function(c){return c.tipo===tipo&&!c.eliminado;});
  var h='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">'+cs.length+' contactos de tipo '+tipo+'</div>';
  cs.forEach(function(c){h+='<div class="vh"><div class="vhd">'+es(c.nm)+(c.bar?' · '+es(c.bar):'')+'</div><div class="vhr">'+(c.esP?'Prospecto: '+es(c.etapaEmbudo||''):'Cliente activo')+'</div><div class="vhx">Ultima visita: '+fmt(c.ul)+'</div></div>';});
  oMod(tipo,h);
}
function expCSVAll(){
  var filas=[['Nombre','Tipo','Barrio','Direccion','Telefono','Es Prospecto','Etapa Embudo','Ultima Visita','Ultima Venta','Competencia','Freezer','Cal Ubic','Transito','Ingreso']];
  D.cli.forEach(function(c){
    filas.push([c.nm,c.tipo||'',c.bar||'',c.dir||'',c.tel||'',c.esP?'SI':'NO',c.etapaEmbudo||'',c.ul||'',c.uv||'',c.comp||'',c.cFr||'',c.calU||'',c.trans||'',c.ing||'']);
  });
  descargarXLSX(filas,'CRM-datos-'+today()+'.xlsx');
  toast('Excel exportado','ok');
}
// GERENTE CONTACTOS
var gCF2='Todos';
function renderGC(){
  var fs=['Todos','Clientes','Prospectos','Sin visitar','Con freezer','Deudores'];
  var fh=fs.map(function(f){return '<span class="fb'+(gCF2===f?' on':'')+'" onclick="sGCF(\''+f+'\')">'+f+'</span>';}).join('');
  document.getElementById('gCF').innerHTML=fh;
  var gvDiv=document.getElementById('gCVista');if(gvDiv)gvDiv.innerHTML=botonesVistaHTML();
  var base0=cliGlobal();
  var q=(document.getElementById('gCS')&&document.getElementById('gCS').value||'').toLowerCase();
  var cs=base0.slice();
  if(gCFo.bar.length)cs=cs.filter(function(c){return gCFo.bar.indexOf(c.bar)>=0||gCFo.bar.indexOf(c.ciu)>=0;});
  if(gCFo.tipNeg.length)cs=cs.filter(function(c){return gCFo.tipNeg.indexOf(c.tipo)>=0;});
  if(gCFo.comp.length)cs=cs.filter(function(c){return gCFo.comp.some(function(cp){return c.comp&&c.comp.includes(cp);});});
  if(gCFo.frez.length)cs=cs.filter(function(c){return gCFo.frez.indexOf(c.cFr)>=0;});
  if(gCFo.eta.length)cs=cs.filter(function(c){return gCFo.eta.indexOf(c.etapaEmbudo)>=0;});
  if(gCFo.calU.length)cs=cs.filter(function(c){return gCFo.calU.indexOf(c.calU)>=0;});
  if(gCFo.fuente.length)cs=cs.filter(function(c){return gCFo.fuente.indexOf(c.fuente)>=0;});
  if(gCF2==='Clientes')cs=cs.filter(function(c){return !c.esP;});
  else if(gCF2==='Prospectos')cs=cs.filter(function(c){return c.esP;});
  else if(gCF2==='Sin visitar')cs=cs.filter(function(c){return !c.ul;});
  else if(gCF2==='Con freezer')cs=cs.filter(function(c){return c.cFr==='Propio';});
  else if(gCF2==='Deudores')cs=cs.filter(function(c){return saldoDe(c.id)>0;});
  if(q)cs=cs.filter(function(c){return c.nm.toLowerCase().includes(q)||(c.dir||'').toLowerCase().includes(q)||(c.bar||'').toLowerCase().includes(q);});
  cs.sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  // Resumen de filtros activos (fuera del flujo normal, arriba de la lista) + boton para limpiar todo.
  var actChips='';
  function chipG(k,txt){return '<span class="ch on" onclick="qGCF(\''+k+'\')" style="font-size:11px;padding:5px 10px">'+txt+' &#215;</span>';}
  if(gCFo.bar.length)actChips+=chipG('bar',es(gCFo.bar.join(', ')));
  if(gCFo.tipNeg.length)actChips+=chipG('tipNeg',es(gCFo.tipNeg.join(', ')));
  if(gCFo.comp.length)actChips+=chipG('comp','Comp: '+es(gCFo.comp.join(', ')));
  if(gCFo.frez.length)actChips+=chipG('frez','Freezer: '+es(gCFo.frez.join(', ')));
  if(gCFo.eta.length)actChips+=chipG('eta','Etapa: '+es(gCFo.eta.join(', ')));
  if(gCFo.calU.length)actChips+=chipG('calU','Ubic: '+es(gCFo.calU.join(', ')));
  if(gCFo.fuente.length)actChips+=chipG('fuente','Fuente: '+es(gCFo.fuente.join(', ')));
  if(actChips)actChips+='<button class="sm" onclick="limpiarGCFo()" style="font-size:11px;color:var(--red)">Limpiar todo</button>';
  var gaDiv=document.getElementById('gCActivos');
  if(gaDiv){gaDiv.innerHTML=actChips;gaDiv.style.display=actChips?'block':'none';}
  var h='<div style="padding:8px 14px;font-size:11px;color:var(--muted);font-weight:700">'+cs.length+' REGISTROS</div>';
  if(!cs.length){h+='<div class="empty">Sin resultados</div>';document.getElementById('gCB').innerHTML=h;return;}
  var _totGC=cs.length, _topeGC=tope('gc');
  cs=cs.slice(0,_topeGC);
  if(vistaModo==='lista'){
    cs.forEach(function(c){
      var d7=dias(c.ul);var col=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
      h+='<div class="lrow" onclick="aFicha(\''+c.id+'\')">';
      h+='<span class="ldot" style="background:'+col+'"></span>';
      h+='<div class="ln"><div class="lnm">'+es(c.nm)+(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase()?' <span class="lfan">· '+es(c.fan)+'</span>':'')+'</div>';
      h+='<div class="lsub">'+es(c.dir||c.bar||c.ciu||'')+(c.vend?' · '+es(c.vend):'')+'</div></div>';
      h+=(c.esP?'<span class="tg o ltg">PROS</span>':'<span class="tg g ltg">CLI</span>');
      if(saldoDe(c.id)>0)h+='<span style="background:var(--red);color:#fff;padding:2px 6px;border-radius:5px;font-size:9px;font-weight:900;flex-shrink:0">DEU</span>';
      h+='</div>';
    });
    h+=masHTML('gc',cs.length,_totGC);
    document.getElementById('gCB').innerHTML=h;return;
  }
  cs.forEach(function(c){
    var d7=dias(c.ul);var col=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
    h+='<div class="cc" onclick="aFicha(\''+c.id+'\')">';
    h+='<div style="display:flex;align-items:flex-start;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
    if(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase())h+='<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">'+es(c.dir||'')+(c.bar?' · '+es(c.bar):'')+'</div>';
    h+='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px">';
    h+=(c.esP?'<span class="tg o">'+es(c.etapaEmbudo||'PROSPECTO')+'</span>':'<span class="tg g">CLIENTE</span>');
    if(c.vend)h+='<span class="tg m">'+es(c.vend)+'</span>';
    if(saldoDe(c.id)>0)h+='<span style="background:var(--red);color:#fff;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:900;letter-spacing:.5px">⚠ DEBE '+plata(saldoDe(c.id))+'</span>';
    h+='</div></div>';
    h+='<div style="font-size:11px;color:'+col+';text-align:right;flex-shrink:0">'+(c.ul?fmt(c.ul):'Sin visitar')+'</div></div></div>';
  });
  h+=masHTML('gc',cs.length,_totGC);
  document.getElementById('gCB').innerHTML=h;
}
function sGCF(f){gCF2=f;resetPagina('gc');renderGC();}
function qGCF(k){gCFo[k]=[];renderGC();}
function toggleGCFo(k,v){
  if(!Array.isArray(gCFo[k]))gCFo[k]=[];
  var i=gCFo[k].indexOf(v);
  if(i>=0)gCFo[k].splice(i,1);else gCFo[k].push(v);
  renderGC();
  document.querySelectorAll('[data-gfk="'+k+'"]').forEach(function(el){
    el.classList.toggle('on',gCFo[k].indexOf(el.getAttribute('data-gfv'))>=0);
  });
}
var gCFo={bar:[],comp:[],frez:[],tipNeg:[],eta:[],calU:[],fuente:[]};
function limpiarGCFo(){gCFo={bar:[],comp:[],frez:[],tipNeg:[],eta:[],calU:[],fuente:[]};renderGC();}

// ── EXPORTAR CLIENTES PARA FACTURACION ─────────────────────────────────
// Solo clientes activos (no prospectos, no eliminados), con los datos que
// pide el alta en el sistema de facturacion.
// ── SINCERAR CLIENTES SIN NINGUNA COMPRA ─────────────────────────────
// Quedaron marcados como "Cliente Activo" contactos que nunca registraron un
// pedido (en su mayoria por una conversion masiva anterior). Eso infla el
// tablero. A diferencia de aquella vez, esta herramienta MUESTRA la lista
// primero y recien despues aplica el cambio, uno por uno o todos juntos.
var reclasF={vend:'',soloSin:true};
function clientesReclas(){
  return D.cli.filter(function(c){
    if(c.esP||c.eliminado)return false;
    if(reclasF.vend&&c.vend!==reclasF.vend)return false;
    if(reclasF.soloSin&&c.uv)return false;
    return true;
  }).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
}
function setReclasVend(v){reclasF.vend=v;revisarClientesSinCompra();}
function togReclasSin(){reclasF.soloSin=!reclasF.soloSin;revisarClientesSinCompra();}
function revisarClientesSinCompra(){
  var lista=clientesReclas();
  var vends=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var estilo='background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:7px 10px;font-size:13px;width:100%';
  var h='<div class="fg"><label class="fl">Vendedor</label><select id="reclasV" onchange="setReclasVend(this.value)" style="'+estilo+'">';
  h+='<option value="">Todos</option>';
  vends.forEach(function(u){h+='<option value="'+es(u.n)+'"'+(reclasF.vend===u.n?' selected':'')+'>'+es(u.n)+'</option>';});
  h+='</select></div>';
  h+='<div class="sr" style="margin-bottom:10px"><span style="font-size:13px">Solo los que nunca registraron un pedido</span><label class="sw"><input type="checkbox" '+(reclasF.soloSin?'checked':'')+' onchange="togReclasSin()"><span class="sl3"></span></label></div>';
  if(!lista.length){
    h+='<div class="empty">No hay clientes que coincidan con ese filtro.</div>';
    oMod('Reclasificar clientes',h);return;
  }
  var conCompra=lista.filter(function(c){return c.uv;}).length;
  h+='<div style="font-size:13px;margin-bottom:6px"><b>'+lista.length+'</b> cliente'+(lista.length!==1?'s':'')+' seleccionado'+(lista.length!==1?'s':'')+'</div>';
  if(conCompra){
    h+='<div style="font-size:12px;color:var(--orange);margin-bottom:10px">&#9888; '+conCompra+' de ellos SI tienen compras registradas. Al pasarlos a prospecto las ventas quedan en el historial, pero dejan de contar como clientes.</div>';
  }
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Pasan a etapa Negociacion y vuelven al seguimiento. Si despues les cargas un pedido, se convierten en clientes solos.</div>';
  h+='<button class="btn or" onclick="devolverTodosAProspecto()" style="margin:0 0 12px">Pasar los '+lista.length+' a prospecto</button>';
  lista.forEach(function(c){
    h+='<div style="display:flex;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.vend||'sin vendedor')+(c.uv?' &middot; <span style="color:var(--green)">compro '+fmt(c.uv)+'</span>':' &middot; sin compras')+'</div></div>';
    h+='<button class="sm" onclick="devolverAProspecto(\''+c.id+'\')" style="font-size:10px;padding:3px 8px">Pasar</button>';
    h+='</div>';
  });
  oMod('Reclasificar clientes ('+lista.length+')',h);
}
function devolverAProspecto(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  c.esP=true;
  c.etapaEmbudo='Negociacion';
  c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  logEvento('etapa',c.id,c.nm,'Devuelto a prospecto: figuraba como cliente sin ninguna compra','Cliente Activo','Negociacion');
  revisarClientesSinCompra();
}
function devolverTodosAProspecto(){
  var lista=clientesReclas();
  if(!lista.length)return;
  var conCompra=lista.filter(function(c){return c.uv;}).length;
  var msg='Pasar '+lista.length+' contactos a prospecto (etapa Negociacion)?';
  if(conCompra)msg+='\n\nOJO: '+conCompra+' de ellos tienen compras registradas.';
  if(!confirm(msg))return;
  lista.forEach(function(c){
    c.esP=true;c.etapaEmbudo='Negociacion';
    c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
    fsSetContacto(c);
  });
  logEvento('etapa','','','Reclasificados '+lista.length+' contactos de cliente a prospecto'+(reclasF.vend?' (vendedor '+reclasF.vend+')':''),'Cliente Activo','Negociacion');
  toast(lista.length+' pasaron a prospecto','ok');
  cMod();
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGC();else renderVC();
}
// ══ TOMA DE PEDIDOS ═════════════════════════════════════════════════
// El formato de salida replica el que se usa en el grupo de fabrica:
// encabezado del cliente, materiales en comodato (sin costo) y despues
// el pedido, con las abreviaciones de cada producto+sabor.
function productos(){ return (D.cfg.productos&&D.cfg.productos.length)?D.cfg.productos:PRODUCTOS_DEF; }
function materiales(){ return (D.cfg.materiales&&D.cfg.materiales.length)?D.cfg.materiales:MATERIALES_DEF; }
function pedidosDe(cid){ return D.ped.filter(function(p){return p.cid===cid;}).sort(function(a,b){return(b.fecha||'').localeCompare(a.fecha||'');}); }
// v9.21: un pedido es el PRIMERO si no hay otro (no cancelado) anterior del mismo
// cliente. Asi, al volver a abrir o copiar el primer pedido ya guardado, sigue
// saliendo con el encabezado completo.
function esPrimerPedido(cid,pid){
  var me=pid?D.ped.find(function(p){return p.id===pid;}):null;
  var otros=D.ped.filter(function(p){return p.cid===cid&&p.id!==pid&&estadoPedido(p)!=='anulado';});
  if(!me)return otros.length===0;
  var fm=me.fecha||'';
  return !otros.some(function(p){var f=p.fecha||'';return f<fm||(f===fm&&String(p.id)<String(me.id));});
}
// ── Calendario del negocio ───────────────────────────────────────────
// Los pedidos se toman de jueves a lunes y se entregan el miercoles siguiente.
// Los dias son editables desde Config por si el dia de entrega cambia.
// Orden en que se recorren los barrios en el reparto. Se define una vez y de
// ahi en mas la hoja de ruta sale sola. Los barrios que no esten en la lista
// van al final, en orden alfabetico.
function ordenZonas(){ return (D.cfg&&D.cfg.ordenZonas)||[]; }
function posicionZona(b){
  var i=ordenZonas().indexOf(b);
  return i<0?9999:i;
}
// Distancia aproximada entre dos puntos, en metros. Alcanza y sobra para
// ordenar paradas dentro de un barrio.
function distancia(a,b){
  if(!a||!b||!a.lat||!b.lat)return 0;
  var R=6371000, t=Math.PI/180;
  var dLat=(b.lat-a.lat)*t, dLng=(b.lng-a.lng)*t;
  var la=a.lat*t, lb=b.lat*t;
  var x=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.sin(dLng/2)*Math.sin(dLng/2)*Math.cos(la)*Math.cos(lb);
  return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));
}
// Ordena una lista de clientes por cercania, arrancando por el primero.
// Es un "vecino mas cercano": no da la ruta perfecta, pero saca los zigzag.
function ordenarPorCercania(cs){
  var conGPS=cs.filter(function(c){return c.lat&&c.lng;});
  var sinGPS=cs.filter(function(c){return !(c.lat&&c.lng);});
  if(conGPS.length<3)return conGPS.concat(sinGPS);
  var out=[conGPS.shift()];
  while(conGPS.length){
    var ult=out[out.length-1], mejor=0, dMin=Infinity;
    conGPS.forEach(function(c,i){var d=distancia(ult,c);if(d<dMin){dMin=d;mejor=i;}});
    out.push(conGPS.splice(mejor,1)[0]);
  }
  return out.concat(sinGPS);   // los que no tienen GPS van al final de su zona
}
function diaEntrega(){ var n=D.cfg&&D.cfg.diaEntrega; return (n>=0&&n<=6)?n:3; }   // 3 = miercoles
// Proximo dia de entrega a partir de hoy (si hoy es el dia, es hoy)
// v10.2: proximaEntrega y cicloActual pasaron al módulo de fechas de entrega especiales (al final)
function estadoPedido(p){ return p.estado||'entregado'; }
function pedidoEntregado(p){ return estadoPedido(p)==='entregado'; }
function pedidosPendientes(){
  return D.ped.filter(function(p){return estadoPedido(p)==='tomado';})
    .sort(function(a,b){return (a.fecha||'').localeCompare(b.fecha||'');});
}
// Los pedidos pendientes del usuario actual
function misPendientes(){
  var ps=pedidosPendientes();
  if(!D.user||D.user.r==='admin'||D.user.r==='gerente'){
    if(!gVendSel)return ps;
    var ids={};cliGlobal().forEach(function(c){ids[c.id]=true;});
    return ps.filter(function(p){return ids[p.cid];});
  }
  var mios={};D.cli.forEach(function(c){if(c.vend===D.user.n)mios[c.id]=true;});
  return ps.filter(function(p){return mios[p.cid]||p.vend===D.user.n;});
}
function labelEstadoPed(e){ return {tomado:'TOMADO',entregado:'ENTREGADO',anulado:'NO ENTREGADO'}[e]||'ENTREGADO'; }
function colorEstadoPed(e){ return {tomado:'#fbbf24',entregado:'#4ade80',anulado:'#f87171'}[e]||'#4ade80'; }

// Fraccion de un producto: cuantas sub-unidades entran en la caja cerrada y
// como se llaman. Ej: un pack de postres viene en caja de 6 cajitas x8, y las
// frambuesas en caja de 12 potes que tambien se venden sueltos.
function fracDe(p){
  var fr=Number(p&&p.fr)||0;
  if(fr<2)return null;
  return {fr:fr,fu:(p.fu||'unidad'),pu:Math.round(Number(p.p||0)/fr)};
}
// "caja" -> "cajas", "unidad" -> "unidades". Solo la primera palabra.
function plu(u,n){
  if(n===1||!u)return u;
  var ps=String(u).split(' ');
  ps[0]=/[aeiouk]$/i.test(ps[0])?ps[0]+'s':ps[0]+'es';
  return ps.join(' ');
}
var pedActual={cid:null,items:{},frac:{},mats:{},notaPago:'',notaConv:'',obs:'',instr:'',cobro:'todo',cobrado:0,prom:''};

// Regla de la casa: no se le baja mercaderia a quien debe. No se bloquea a
// ciegas (a veces baja igual porque le paga la mitad en el momento), pero
// tiene que ser una decision consciente, no un descuido.
// Reabre un pedido guardado en el formulario completo, con todo lo que tenia.
// Al guardar se pisa el mismo pedido (no se crea uno nuevo) y se ajusta la
// deuda que habia generado.
function editarPedidoCompleto(pid){
  if(soloLectura())return;
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  var c=D.cli.find(function(x){return x.id===p.cid;});if(!c){toast('No encuentro el cliente de este pedido','err');return;}
  var r=pedActualDesdePedido(p);
  pedActual=r.ped;
  if(r.perdidos.length)toast('Ojo: '+r.perdidos.length+' renglon(es) ya no existen en el catalogo y no se pudieron recuperar: '+r.perdidos.join(', '),'err');
  renderPedido();
}
// v9.26: arma el pedido "en edicion" a partir de uno guardado (lo usan editar y enviar)
function pedActualDesdePedido(p){
  var items={},frac={},mats={},perdidos=[];
  (p.items||[]).forEach(function(it){
    var prod=productos().find(function(x){return x.id===it.id;});
    if(!prod){var _m=buscarRenglonViejo(it);if(_m){var _k=_m.p.id+'|'+_m.i;if(it.fr&&fracDe(_m.p))frac[_k]=(frac[_k]||0)+Number(it.q||0);else items[_k]=(items[_k]||0)+Number(it.q||0);return;}perdidos.push(it.n+(it.s?' '+it.s:''));return;}
    // El renglon guardado no trae el indice del sabor: se busca por sabor y,
    // si no, por abreviacion. Asi sobrevive a que se reordenen los sabores.
    var idx=(prod.sab||[]).findIndex(function(sb){return (sb.s||'')===(it.s||'');});
    if(idx<0)idx=(prod.sab||[]).findIndex(function(sb){return (sb.a||'')===(it.a||'');});
    // v10.1: sabores renombrados en la lista nueva: se reconocen por su nombre viejo
    if(idx<0)idx=(prod.sab||[]).findIndex(function(sb){return (sb.ant||[]).some(function(x){return x===(it.a||'')||x===(it.s||'');});});
    if(idx<0){perdidos.push(it.n+(it.s?' '+it.s:''));return;}
    var k=prod.id+'|'+idx;
    if(it.fr)frac[k]=(frac[k]||0)+Number(it.q||0);
    else items[k]=(items[k]||0)+Number(it.q||0);
  });
  (p.mats||[]).forEach(function(m){mats[m]=1;});
  // Como se habia cobrado, para no volver a preguntarlo desde cero
  var cobradoPrev=p.cobrado!==undefined?Number(p.cobrado||0):Number(p.total||0);
  var debePrev=Number(p.total||0)-cobradoPrev;
  var cobro=debePrev<=0?'todo':(cobradoPrev>0?'parte':'nada');
  return {ped:{cid:p.cid,editId:p.id,fechaOrig:p.fecha,items:items,frac:frac,mats:mats,
    notaPago:p.notaPago||'',notaConv:p.notaConv||'',obs:p.obs||'',instr:p.instr||'',
    cobro:cobro,cobrado:cobradoPrev,prom:compromisoDe(p.cid)||''},perdidos:perdidos};
}
// Texto para la fabrica de un pedido ya guardado, sin abrir el editor
function textoPedidoGuardado(pid){
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return '';
  var prev=pedActual;
  try{pedActual=pedActualDesdePedido(p).ped;_lineasForzadas=lineasDePedidoGuardado(p);return textoFabrica();}
  finally{pedActual=prev;_lineasForzadas=null;}
}
function enviarPedidoGuardadoWA(pid,fijo){
  var txt=textoPedidoGuardado(pid);
  if(!txt.trim()){toast('No se pudo armar el texto del pedido','err');return;}
  var num=fijo?String(aj('waPedidos')||'').replace(/\D/g,''):'';
  window.open('https://wa.me/'+num+'?text='+encodeURIComponent(txt),'_blank');
}
function copiarPedidoGuardado(pid){
  var txt=textoPedidoGuardado(pid);
  var ok=function(){toast('Pedido copiado','ok');};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,function(){prompt('Copiá el pedido:',txt);});
  else prompt('Copiá el pedido:',txt);
}
function abrirPedido(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var sal=saldoDe(cid);
  if(sal>0){
    var prom=compromisoDe(cid);
    var msg='"'+c.nm+'" DEBE '+plata(sal)+'.';
    if(prom)msg+='\nSe comprometio a pagar el '+fmt(prom)+(prom<today()?' (ya vencio)':'')+'.';
    msg+='\n\nLa regla es no bajar mercaderia con saldo pendiente.\n\n¿Cargas el pedido igual?';
    if(!confirm(msg)){verCuenta(cid);return;}
  }
  pedActual={cid:cid,items:{},frac:{},mats:{},notaPago:'',notaConv:'',obs:'',instr:'',cobro:'todo',cobrado:0,prom:''};
  renderPedido();
}
function setPedLinea(l){pedActual.linea=l;renderPedido();}
// Como se cobro esta entrega: todo, una parte, o nada.
function setPedCobro(m){
  pedActual.cobro=m;
  if(m!=='parte')pedActual.cobrado=0;
  renderPedido();
}
function setPedCobrado(v){pedActual.cobrado=Math.max(0,Math.round(Number(v)||0));}
// Lo que queda debiendo esta entrega
function pedEditandoEntregado(){
  var pe=pedActual.editId&&D.ped.find(function(x){return x.id===pedActual.editId;});
  return !!(pe&&pedidoEntregado(pe));
}
// Lo que queda debiendo: solo existe si el pedido ya se entrego (negativo = a favor)
function deudaDelPedido(){
  if(!pedEditandoEntregado())return 0;
  return totalPedido()-Math.round(Number(pedActual.cobrado)||0);
}
function setPedQty(key,v){
  var n=Math.max(0,Number(v)||0);
  if(n===0)delete pedActual.items[key];else pedActual.items[key]=n;
  refrescarTotalPed();
}
// Refresca el total y la vista previa sin volver a dibujar todo el formulario
// (si se redibujara, el teclado del celular se cerraria en cada tecla).
function deudaPedHTML(){
  var d=deudaDelPedido();
  if(d<0)return '<div style="font-size:12px;color:var(--cyan);font-weight:700">Se cobró '+plata(-d)+' de más: queda a favor del cliente.</div>';
  if(d===0)return '<div style="font-size:12px;color:var(--green);font-weight:700">Queda saldado: no genera deuda.</div>';
  return '<div style="font-size:12px;color:var(--red);font-weight:700">Queda debiendo '+plata(d)+' — se carga a su cuenta al guardar.</div>';
}
function refrescarDeudaPed(){
  var d=document.getElementById('pedDeuda');if(d)d.innerHTML=deudaPedHTML();
}
function refrescarTotalPed(){
  var t=document.getElementById('pedTotal');if(t)t.innerHTML=totalPedidoHTML();
  refrescarDeudaPed();
  var v=document.getElementById('pedTxt');
  if(v&&document.activeElement!==v)v.value=textoFabrica();
}
// Cantidad de fracciones sueltas (cajitas o unidades) de un renglon
function setPedFrac(key,v){
  var n=Math.max(0,Number(v)||0);
  if(!pedActual.frac)pedActual.frac={};
  if(n===0)delete pedActual.frac[key];else pedActual.frac[key]=n;
  refrescarTotalPed();
}
function togMat(m){
  if(pedActual.mats[m])delete pedActual.mats[m];else pedActual.mats[m]=1;
  renderPedido();
}
function totalPedido(){
  var tot=0;
  productos().forEach(function(p){
    var fq=fracDe(p);
    (p.sab||[]).forEach(function(sb,i){
      var k=p.id+'|'+i;
      if(pedActual.items[k])tot+=pedActual.items[k]*Number(p.p||0);
      if(fq&&pedActual.frac&&pedActual.frac[k])tot+=pedActual.frac[k]*fq.pu;
    });
  });
  return tot;
}
function totalPedidoHTML(){
  var _fv=erroresFormaVentaHTML();
  var n=Object.keys(pedActual.items).length+Object.keys(pedActual.frac||{}).length;
  return _fv+'<span style="font-size:12px;color:var(--muted)">'+n+' renglon'+(n!==1?'es':'')+'</span> <span style="font-size:20px;font-weight:900;color:var(--green);margin-left:8px">'+plata(totalPedido())+'</span>';
}
function renderPedido(){
  var c=D.cli.find(function(x){return x.id===pedActual.cid;});if(!c)return;
  var lineas=['Impulsivos','Postres','Granel'];
  if(!pedActual.linea)pedActual.linea=lineas[0];
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  if(pedActual.editId)h+='<div style="font-size:12px;font-weight:700;color:var(--yellow);margin-bottom:10px">Editando el pedido del '+fmt(pedActual.fechaOrig)+'. Al guardar se pisa ese mismo pedido.'+(esPrimerPedido(c.id,pedActual.editId)?' Es su primer pedido: lleva el encabezado completo.':'')+'</div>';
  else h+='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">'+(esPrimerPedido(c.id,pedActual.editId)?'Primer pedido: se manda el encabezado completo':'Ya tuvo pedidos: encabezado corto')+'</div>';
  // Materiales en comodato
  h+='<div class="card" style="margin-bottom:10px"><div class="ct">MATERIALES EN COMODATO (sin costo)</div><div class="chips">';
  materiales().forEach(function(m){
    var on=!!pedActual.mats[m];
    h+='<span class="ch'+(on?' on':'')+'" onclick="togMat(this.getAttribute(\'data-m\'))" data-m="'+es(m)+'" style="font-size:11px;padding:5px 9px">'+es(m)+'</span>';
  });
  h+='</div></div>';
  // Tabs de linea
  h+='<div style="display:flex;gap:6px;margin-bottom:8px">';
  lineas.forEach(function(l){
    h+='<button class="fb'+(pedActual.linea===l?' on':'')+'" onclick="setPedLinea(\''+l+'\')">'+l+'</button>';
  });
  h+='</div>';
  // Productos de la linea, un renglon por sabor
  h+='<div style="max-height:44vh;overflow-y:auto;-webkit-overflow-scrolling:touch">';
  var hay=false,_fam=null,_nPrev=null,_fvPrev=null;
  productos().filter(function(p){return p.linea===pedActual.linea&&productoVisibleEnPedido(p);}).forEach(function(p){
    hay=true;
    var fq=fvDe(p)&&(fvDe(p).t==='combo'||fvDe(p).t==='caja')?null:fracDe(p);
    // v10.5: los productos de una misma familia van juntos en un recuadro
    var _f=p.fam!==undefined?p.fam:p.id;
    if(_f!==_fam){if(_fam!==null)h+='</div>';h+='<div style="border:1px solid var(--border);border-radius:10px;padding:8px 8px 4px;margin-bottom:10px">';_fam=_f;_nPrev=null;_fvPrev=null;}
    var _mismo=_nPrev===p.n+'|'+p.u+'|'+p.p;_nPrev=p.n+'|'+p.u+'|'+p.p;
    var _fvT=fvTexto(p),_fvRep=_fvT===_fvPrev;_fvPrev=_fvT;
    if(_mismo)h+='<div style="margin-bottom:2px">';
    else h+='<div style="margin-bottom:6px"><div style="font-size:12px;font-weight:800">'+es(p.n)+' <span style="font-weight:400;color:var(--muted)">'+es(p.u)+' · '+plata(p.p)+'</span></div>';
    if(fvDe(p)&&!(_mismo&&_fvRep))h+='<div style="font-size:10.5px;color:var(--yellow,#fbbf24);padding-left:8px;margin:1px 0 2px">&#9888; '+es(fvTexto(p))+'</div>';
    if(p.oculto)h+='<div style="font-size:10.5px;color:var(--red);padding-left:8px">Ya no se vende así: pasalo a la caja surtida.</div>';
    if(fq)h+='<div style="font-size:10px;color:var(--cyan);padding-left:8px">Suelto: '+es(plu(fq.fu,2))+' · '+plata(fq.pu)+' c/u ('+fq.fr+' por caja)</div>';
    if(fq)h+='<div style="display:flex;gap:8px;padding-left:8px;margin-top:3px"><span style="flex:1"></span><span style="width:62px;text-align:center;font-size:9px;color:var(--muted);text-transform:uppercase">Cajas</span><span style="width:62px;text-align:center;font-size:9px;color:var(--muted);text-transform:uppercase">'+es(plu(fq.fu,2))+'</span></div>';
    (p.sab||[]).forEach(function(sb,i){
      var k=p.id+'|'+i;
      var val=pedActual.items[k]||'';
      var valF=(pedActual.frac&&pedActual.frac[k])||'';
      h+='<div style="display:flex;align-items:center;gap:8px;padding:3px 0 3px 8px">';
      h+='<span style="flex:1;font-size:12px;color:var(--text)">'+es(sb.s||'(sin sabor)')+' <span style="color:var(--muted);font-size:10px">'+es(sb.a||'')+'</span></span>';
      h+='<input type="number" min="0" inputmode="numeric" value="'+val+'" onchange="setPedQty(\''+k+'\',this.value)" style="width:62px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--text);padding:5px;text-align:center;font-size:14px">';
      if(fq)h+='<input type="number" min="0" inputmode="numeric" value="'+valF+'" onchange="setPedFrac(\''+k+'\',this.value)" style="width:62px;background:var(--s2);border:1px solid var(--cyan);border-radius:6px;color:var(--text);padding:5px;text-align:center;font-size:14px">';
      h+='</div>';
    });
    h+='</div>';
  });
  if(_fam!==null)h+='</div>';
  if(!hay)h+='<div class="empty">No hay productos en esta linea</div>';
  h+='</div>';
  // Notas
  h+='<div class="fg" style="margin-top:10px"><label class="fl">Forma de pago (va en negrita al pie)</label><input class="fi" id="pedPago" value="'+es(pedActual.notaPago)+'" placeholder="Ej: FIRMA, PAGA LOS LUNES"></div>';
  h+='<div class="fg"><label class="fl">Convenio particular con el cliente <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="pedConv" value="'+es(pedActual.notaConv)+'" placeholder="Ej: entrega en efectivo o transf la mitad"></div>';
  h+='<div class="fg"><label class="fl">Aclaraciones <span style="font-size:10px;color:var(--muted)">(ej: que productos acepta cambiar)</span></label><textarea class="fi fta" id="pedObs" rows="2" placeholder="Ej: carita cielo y seibom blanco los puede cambiar por otro">'+es(pedActual.obs)+'</textarea></div>';
  h+='<div class="fg"><label class="fl">Indicaciones para el repartidor <span style="font-size:10px;color:var(--muted)">(sale en la hoja de ruta, no va a fabrica)</span></label><textarea class="fi fta" id="pedInstr" rows="2" placeholder="Ej: si no esta la duena no dejar la mercaderia. Entrar por la puerta de atras.">'+es(pedActual.instr||'')+'</textarea></div>';
  h+='<div id="pedTotal" style="text-align:right;margin:10px 0">'+totalPedidoHTML()+'</div>';
  // ── Cobro: se registra AL ENTREGAR. Aca solo se ve si se corrige un pedido ya entregado ──
  var salPrev=saldoDe(c.id);
  if(!pedEditandoEntregado()){
    h+='<div class="card" style="margin-bottom:10px"><div class="ct">COBRO</div>';
    if(salPrev>0)h+='<div style="font-size:11px;color:var(--red);margin-bottom:6px">Ojo: ya venia debiendo '+plata(salPrev)+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">Se registra cuando se entrega: ahí marcás si pagó todo, una parte o nada. Hasta que no recibe la mercadería no debe nada.</div></div>';
  } else {
    h+='<div class="card" style="margin-bottom:10px"><div class="ct">COBRADO EN LA ENTREGA</div>';
    h+='<div style="font-size:11px;color:var(--muted);margin-bottom:6px">Lo que de verdad te dio. Si pagó solo lo que recibió, poné ese monto.</div>';
    h+='<input class="fi" type="number" min="0" id="pedCobrado" value="'+Math.round(Number(pedActual.cobrado)||0)+'" oninput="setPedCobrado(this.value);refrescarDeudaPed()" style="font-size:16px;font-weight:700;margin:0">';
    h+='<div id="pedDeuda" style="margin-top:8px">'+deudaPedHTML()+'</div></div>';
  }
  // Vista previa del texto para fabrica, siempre visible y en vivo
  h+='<div class="card" style="margin-bottom:10px"><div class="ct">VISTA PREVIA PARA FABRICA</div>';
  h+='<textarea class="fi fta" id="pedTxt" rows="10" style="font-size:12px;font-family:monospace;margin:0">'+es(textoFabrica())+'</textarea>';
  h+='<button class="btn" onclick="enviarPedidoWAElegir()" style="margin:8px 0 0;background:#25D366;color:#0b1220">Enviar por WhatsApp (elegir chat)</button>';
  if(aj('waPedidos'))h+='<button class="btn sec" onclick="enviarPedidoWA()" style="margin:8px 0 0;border-color:#25D366;color:#25D366">Enviar al chat fijo (+'+es(aj('waPedidos'))+')</button>';
  h+='<button class="btn sec" onclick="copiarTexto(\'pedTxt\')" style="margin:8px 0 0">Copiar al portapapeles</button>';
  h+='<div style="font-size:11px;color:var(--muted);margin-top:6px">Si el boton no funciona en tu telefono, manten apretado el texto de arriba y elegi Copiar.</div>';
  h+='</div>';
  h+='<button class="btn" onclick="guardarPedido()" style="margin:0 0 8px">'+(pedActual.editId?'Guardar los cambios':'Guardar pedido')+'</button>';
  h+='<button class="btn sec" onclick="pedidoAlCliente()" style="margin:0">Enviar comprobante al cliente</button>';
  oMod('Tomar pedido',h);
}
function leerNotas(){
  var a=document.getElementById('pedPago'),b=document.getElementById('pedConv'),c=document.getElementById('pedObs');
  if(a)pedActual.notaPago=a.value;
  if(b)pedActual.notaConv=b.value;
  if(c)pedActual.obs=c.value;
  var i2=document.getElementById('pedInstr');if(i2)pedActual.instr=i2.value;
}
// Arma las lineas del pedido con la abreviacion de cada producto+sabor
function lineasPedido(){
  var out=[];
  productos().forEach(function(p){
    var fq=fracDe(p);
    (p.sab||[]).forEach(function(sb,i){
      var k=p.id+'|'+i, q=pedActual.items[k];
      var ab=sb.a||((p.n+' '+(sb.s||'')).trim());
      if(q)out.push(q+' '+ab);
      var qf=(pedActual.frac&&pedActual.frac[k])||0;
      if(fq&&qf)out.push(qf+' '+plu(fq.fu,qf)+' '+ab);
    });
  });
  return out;
}
function textoFabrica(){
  var c=D.cli.find(function(x){return x.id===pedActual.cid;});if(!c)return '';
  leerNotas();
  if(!Object.keys(pedActual.items).length&&!Object.keys(pedActual.frac||{}).length&&!Object.keys(pedActual.mats).length)return '';
  var L=[];
  if(esPrimerPedido(c.id,pedActual.editId)){
    L.push('Nombre del negocio: *'+(c.nm||'')+'*');
    L.push('Direccion: '+(c.dir||''));
    L.push('Localidad: '+(c.ciu||''));
    L.push('Provincia: '+(c.prov||''));
    L.push('Horarios: '+(c.horarios||''));
    L.push('Datos del cliente: '+(c.fan||''));
    L.push('Cuit: '+(c.cuit||''));
    L.push('Condicion impositiva: '+(c.condImp||''));
    L.push('Cel: '+(c.tel||''));
  } else {
    // Encabezado corto: negocio en NEGRITA (los asteriscos los interpreta
    // WhatsApp), ciudad y horarios.
    L.push('*'+(c.nm||'')+'*');
    if(c.dir)L.push(c.dir);
    L.push('Localidad: '+(c.ciu||''));
    L.push('Horarios: '+(c.horarios||''));
  }
  var mats=Object.keys(pedActual.mats);
  if(mats.length){L.push('');mats.forEach(function(m){L.push('1 '+m);});}
  var li=_lineasForzadas||lineasPedido();
  if(li.length){L.push('');L.push('pedido');li.forEach(function(x){L.push(x);});}
  if(pedActual.obs){L.push('');L.push(pedActual.obs);}
  if(pedActual.notaPago){L.push('');L.push(pedActual.notaPago.toUpperCase());}
  if(pedActual.notaConv){L.push(pedActual.notaConv);}
  return L.join('\n');
}
// Copiar al portapapeles. El metodo viejo (execCommand) DEVUELVE false en el
// Chrome del celular en vez de tirar error, asi que avisaba "Copiado" cuando en
// realidad no habia copiado nada. Ahora se usa primero la API moderna y solo se
// confirma si el navegador dice que salio bien.
function copiarTexto(id){
  var el=document.getElementById(id);if(!el)return;
  var txt=el.value!==undefined?el.value:el.textContent;
  if(!txt||!txt.trim()){toast('No hay nada para copiar: carga el pedido primero','err');return;}
  function aMano(){
    try{el.focus();el.setSelectionRange(0,txt.length);}catch(e){debugLog('warn','seleccion de texto: '+e.message);}
    toast('Tu telefono no dejo copiar solo: el texto quedo seleccionado, manten apretado y elegi Copiar','err');
  }
  if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){
    navigator.clipboard.writeText(txt).then(function(){toast('Copiado','ok');},function(){aMano();});
    return;
  }
  var ok=false;
  try{
    el.focus();el.select();
    if(el.setSelectionRange)el.setSelectionRange(0,txt.length);
    ok=document.execCommand('copy');
  }catch(e){ok=false;}
  if(ok)toast('Copiado','ok');else aMano();
}
function pedidoAlCliente(){
  var c=D.cli.find(function(x){return x.id===pedActual.cid;});if(!c)return;
  if(!c.tel){toast('Este contacto no tiene telefono','err');return;}
  leerNotas();
  var li=lineasPedido();
  if(!li.length){toast('Cargá el pedido primero','err');return;}
  var m='Hola '+(c.fan||c.nm||'')+'! Te paso el detalle de tu pedido de Sei Tu:\n\n'+li.join('\n')+'\n\nTotal: '+plata(totalPedido());
  if(pedActual.notaPago)m+='\n\n'+pedActual.notaPago;
  window.open('https://wa.me/54'+c.tel.replace(/\D/g,'')+'?text='+encodeURIComponent(m),'_blank');
}
function guardarPedido(){
  var c=D.cli.find(function(x){return x.id===pedActual.cid;});if(!c)return;
  leerNotas();
  var li=lineasPedido();
  if(!li.length){toast('Cargá al menos un producto','err');return;}
  if(!controlarFormaVenta())return;
  var items=[];
  productos().forEach(function(p){
    var fq=fracDe(p);
    (p.sab||[]).forEach(function(sb,i){
      var k=p.id+'|'+i,q=pedActual.items[k];
      if(q)items.push({id:p.id,n:p.n,s:sb.s||'',a:sb.a||'',u:p.u,p:Number(p.p||0),q:q});
      var qf=(pedActual.frac&&pedActual.frac[k])||0;
      if(fq&&qf)items.push({id:p.id,n:p.n,s:sb.s||'',a:sb.a||'',u:plu(fq.fu,qf),p:fq.pu,q:qf,fr:true});
    });
  });
  var tot=totalPedido();
  var editando=!!pedActual.editId;
  var debe=deudaDelPedido();
  // (El aviso de deuda previa ya salio al abrir el pedido: tomar un pedido no suma deuda.)
  var ped;
  if(editando){
    ped=D.ped.find(function(x){return x.id===pedActual.editId;});
    if(!ped){toast('No encuentro el pedido que estabas editando','err');return;}
    var totAnt=Number(ped.total||0);
    ped.items=items;ped.total=tot;ped.mats=Object.keys(pedActual.mats);
    ped.notaPago=pedActual.notaPago;ped.notaConv=pedActual.notaConv;ped.obs=pedActual.obs;ped.instr=pedActual.instr||'';
    if(pedidoEntregado(ped)){ped.cobrado=Math.max(0,Math.round(Number(pedActual.cobrado)||0));debe=tot-ped.cobrado;}
    else delete ped.cobrado;           // tomado: el cobro se registra al entregar
    // La fecha del pedido NO cambia al corregir: queda anotado cuando se corrigio
    ped.corr=today();ped.corrPor=D.user?D.user.n:'?';
    ped._modBy=D.user?D.user.n:'?';ped._modAt=new Date().toISOString();
    // Editar un pedido que no se entrego es volver a tomarlo: queda pendiente de entrega
    if(estadoPedido(ped)==='anulado')reactivarPedido(ped,(ped.entrega&&ped.entrega>=today())?ped.entrega:proximaEntrega());
    logEvento('venta',c.id,c.nm,'Pedido del '+fmt(ped.fecha)+' editado: '+plata(totAnt)+' -> '+plata(tot),'','');
  } else {
    ped={id:uid(),cid:c.id,cliente:c.nm,fecha:today(),vend:D.user?D.user.n:'',
      items:items,total:tot,mats:Object.keys(pedActual.mats),
      notaPago:pedActual.notaPago,notaConv:pedActual.notaConv,obs:pedActual.obs,instr:pedActual.instr||'',
      estado:'tomado', entrega:proximaEntrega()};
    D.ped.push(ped);
    // v9.21: al tomarle el pedido pasa a Cliente Activo (en todas las pestañas y
    // en el embudo). c.uv (ultima compra) se sigue marcando al entregar.
    pasarAClientePorPedido(c,ped.fecha);
    registrarGestionAuto(c,ped.fecha,'pedido',{pid:ped.id,monto:Number(ped.total||0)});   // v9.23: pasar un pedido cuenta como visita
    logEvento('venta',c.id,c.nm,'Pedido TOMADO por '+plata(tot)+' · entrega '+fmt(ped.entrega),'','');
    // Queda agendado solo en la gira del dia de entrega, para que aparezca
    // en el recorrido del miercoles sin que haya que acordarse.
    if(ped.entrega&&!D.gira.some(function(g){return g.cid===c.id&&g.fecha===ped.entrega;})){
      var ng={cid:c.id,fecha:ped.entrega,orden:D.gira.filter(function(x){return x.fecha===ped.entrega;}).length,reparto:true};
      D.gira.push(ng);fsSetGira(ng);
    }
  }
  fsSetPedido(ped);
  // La deuda solo existe si la mercaderia ya bajo.
  if(pedidoEntregado(ped))ajustarDeudaDePedido(ped,debe);
  if(estadoPedido(ped)==='tomado'){
    toast((editando?'Pedido actualizado':'Pedido tomado')+': '+plata(tot)+' — se entrega el '+fmt(ped.entrega),'ok');
  } else if(debe<0){
    toast('Pedido actualizado. Quedan '+plata(-debe)+' a favor del cliente','ok');
  } else if(debe>0){
    var pEl=document.getElementById('pedProm');
    var prom=(pEl&&pEl.value)||pedActual.prom||'';
    if(prom){setCompromiso(c.id,prom);logEvento('venta',c.id,c.nm,'Se comprometio a pagar '+plata(debe)+' el '+fmt(prom),'','');}
    toast((editando?'Pedido actualizado':'Pedido guardado')+'. Quedo debiendo '+plata(debe)+(prom?' — vuelve el '+fmt(prom):''),'ok');
  } else {
    toast((editando?'Pedido actualizado':'Pedido guardado')+' y cobrado: '+plata(tot),'ok');
  }
  // Si el pedido se tomo desde una visita, se vuelve al wizard con el resumen.
  // Se lee el flag ANTES de cMod(), porque cMod lo consume.
  var desdeVisita=volverAlWizard;
  if(desdeVisita){W.data.pid=ped.id;W.data.vendio=true;W.data.monto=tot;}
  var desdePros=volverAVisitaPros;
  if(desdePros){vpPedidoId=ped.id;vpVendio=true;if(vpEstado)vpEstado.vendio=true;volverAVisitaPros='';}
  var eraEdicion=editando;
  pedActual.editId=null;
  cMod();
  if(desdeVisita){refrescarPedidoEnVisita();return;}
  if(desdePros){abrirVisitaProspecto(desdePros);return;}
  if(eraEdicion){verPedido(ped.id);refrescarVistaActual();return;}
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGC();else renderVC();
}
// ══════════════════════════════════════════════════════════════════════
// CUENTA CORRIENTE / DEUDORES
// Cada movimiento es un 'cargo' (mercaderia bajada y no cobrada) o un 'pago'.
// El saldo de un cliente es la suma de los cargos menos la de los pagos. No se
// guarda un saldo suelto en ningun lado: siempre se recalcula, asi nunca queda
// un numero desincronizado del historial.
// ══════════════════════════════════════════════════════════════════════
function movimientosDe(cid){
  return (D.deudas||[]).filter(function(m){return m.cid===cid;})
    .sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');});
}
function saldoDe(cid){
  return (D.deudas||[]).reduce(function(t,m){
    if(m.cid!==cid)return t;
    return t+(m.tipo==='pago'?-Number(m.monto||0):Number(m.monto||0));
  },0);
}
// Fecha del cargo impago mas viejo: sirve para saber cuanto hace que arrastra deuda.
// v9.23: con los pagos aplicados a la deuda mas vieja y el minimo de $5.000 (ver infoDeuda)
function deudaDesde(cid){return infoDeuda(cid).desde;}
// Fecha en que el cliente se comprometio a pagar el saldo, si dio una.
function compromisoDe(cid){
  var c=D.cli.find(function(x){return x.id===cid;});
  return (c&&c.promPago)||'';
}
// Guarda (o borra) el compromiso de pago del cliente
function setCompromiso(cid,fecha){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var ant=c.promPago||'';
  c.promPago=fecha||'';
  if(ant!==c.promPago){
    c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
    fsSetContacto(c);
  }
}
// Todos los que hoy deben plata, del que mas debe al que menos
function deudores(){
  var vistos={},out=[];
  (D.deudas||[]).forEach(function(m){
    if(vistos[m.cid])return;
    vistos[m.cid]=true;
    var c=D.cli.find(function(x){return x.id===m.cid;});
    if(!c||c.eliminado)return;
    if(D.user&&D.user.r==='vendedor'&&c.vend!==D.user.n)return;
    var sal=saldoDe(m.cid);
    if(sal<=0)return;
    var desde=deudaDesde(m.cid);
    var prom=compromisoDe(m.cid);
    out.push({c:c,saldo:sal,desde:desde,dias:desde?dias(desde):null,
      prom:prom,
      promVenc:!!(prom&&prom<today()),      // prometio pagar y no pago
      promHoy:!!(prom&&prom===today())});
  });
  // Primero el que rompio la promesa, despues el que la tiene para hoy, y
  // dentro de cada grupo el que mas debe.
  out.sort(function(a,b){
    var pa=a.promVenc?0:(a.promHoy?1:2), pb=b.promVenc?0:(b.promHoy?1:2);
    if(pa!==pb)return pa-pb;
    return b.saldo-a.saldo;
  });
  return out;
}
function totalDeuda(){
  return deudores().reduce(function(t,d){return t+d.saldo;},0);
}
// Mantiene la marca "DEUDOR" del contacto en linea con el saldo real, para que
// el filtro y los badges que ya existian sigan funcionando sin tocarlos.
// Antes esto mantenia una marca "deu" si/no en el contacto. Esa marca se saco:
// el saldo se calcula siempre de los movimientos. Lo unico que queda es soltar
// el compromiso de pago cuando el cliente termina de pagar.
function sincronizarMarcaDeudor(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  if(saldoDe(cid)<=0&&c.promPago){
    c.promPago='';
    c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
    fsSetContacto(c);
  }
}
// Registra un movimiento. concepto y pid son opcionales.
function nuevoMovimiento(cid,tipo,monto,concepto,pid,extra){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return null;
  var m={id:uid(),cid:cid,cliente:c.nm,fecha:today(),tipo:tipo,
    monto:Math.round(Number(monto)||0),concepto:concepto||'',pid:pid||'',
    vend:D.user?D.user.n:''};
  if(extra&&extra.fecha)m.fecha=extra.fecha;
  if(extra&&extra.aFavor)m.aFavor=true;
  if(extra&&extra.ajuste)m.ajuste=true;
  if(extra&&extra.corr)m.corr=true;
  if(m.monto<=0)return null;
  D.deudas.push(m);
  fsSetDeuda(m);
  sincronizarMarcaDeudor(cid);
  logEvento('venta',cid,c.nm,(m.ajuste?'Ajuste de saldo: ':m.aFavor?'Saldo a favor: ':tipo==='pago'?'Pago recibido: ':'Deuda cargada: ')+plata(m.monto)+(m.concepto?' · '+m.concepto:''),'','');
  return m;
}
// ── Registrar un pago ────────────────────────────────────────────────
function registrarPago(cid,volverA){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var sal=saldoDe(cid);
  if(sal<=0){toast('Este cliente no tiene deuda','err');return;}
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Debe <b style="color:var(--red);font-size:15px">'+plata(sal)+'</b>'+(deudaDesde(cid)?' desde el '+fmt(deudaDesde(cid)):'')+'</div>';
  h+='<div class="fg"><label class="fl">Cuanto pago ahora</label><input class="fi" type="number" min="1" id="pgMonto" value="'+sal+'" style="font-size:18px;font-weight:700"></div>';
  h+='<div style="display:flex;gap:6px;margin-bottom:10px"><button class="sm g" onclick="document.getElementById(\'pgMonto\').value='+sal+'">Pago todo</button><button class="sm" onclick="document.getElementById(\'pgMonto\').value=\'\';document.getElementById(\'pgMonto\').focus()">Pago una parte</button></div>';
  h+='<div class="fg"><label class="fl">Nota <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="pgNota" placeholder="Ej: efectivo / transferencia"></div>';
  // Compromiso: solo tiene sentido si queda saldo. El campo esta siempre y se
  // ignora si paga todo, para no hacer dos pantallas distintas.
  var sem=new Date();sem.setDate(sem.getDate()+7);
  h+='<div class="fg"><label class="fl">Si queda debiendo, cuando viene por el resto <span style="font-size:10px;color:var(--muted)">(opcional)</span></label>';
  h+='<input class="fi" type="date" id="pgProm" min="'+today()+'" value="'+(compromisoDe(cid)||fechaLocal(sem))+'"></div>';
  h+='<button class="btn" onclick="guardarPago(\''+cid+'\',\''+(volverA||'')+'\')" style="margin:0 0 8px">Registrar el pago</button>';
  h+='<button class="btn sec" onclick="verCuenta(\''+cid+'\')" style="margin:0">Ver la cuenta completa</button>';
  oMod('Registrar pago',h);
}
function guardarPago(cid,volverA){
  if(soloLectura())return;
  var el=document.getElementById('pgMonto');
  var monto=Math.round(Number(el&&el.value)||0);
  var sal=saldoDe(cid);
  if(monto<=0){toast('Poné cuanto pago','err');return;}
  if(monto>sal&&!confirm('Está pagando '+plata(monto)+' y debe '+plata(sal)+'.\n\nLe va a quedar '+plata(monto-sal)+' a favor. ¿Seguimos?'))return;
  var nota=document.getElementById('pgNota');
  var promEl=document.getElementById('pgProm');
  nuevoMovimiento(cid,'pago',monto,nota?nota.value.trim():'','');
  var resto=saldoDe(cid);
  // El compromiso se guarda solo si quedo saldo (si pago todo, sincronizarMarcaDeudor ya lo limpio)
  if(resto>0&&promEl&&promEl.value){
    setCompromiso(cid,promEl.value);
    logEvento('venta',cid,(D.cli.find(function(x){return x.id===cid;})||{}).nm||'','Se comprometio a pagar '+plata(resto)+' el '+fmt(promEl.value),'','');
  }
  toast(resto>0?'Pago registrado. Le queda '+plata(resto)+(promEl&&promEl.value?' — vuelve el '+fmt(promEl.value):''):'Pago registrado: quedo al dia','ok');
  if(volverA==='panel')verDeudores();
  else if(volverA==='cuenta')verCuenta(cid);
  else if(volverA==='vpros'){cMod();abrirVisitaProspecto(cid);}
  else{cMod();if(volverA==='tab')renderVV();if(volverA==='vwiz')refrescarDeudaEnVisita();}
  refrescarVistaActual();
}
// Cargar deuda a mano: ver v9.16 (cargarDeudaManual) — se toma como pedido impago
// ── Cuenta corriente de un cliente ───────────────────────────────────
function verCuenta(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var movs=movimientosDe(cid);
  var sal=saldoDe(cid);
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  h+='<div style="text-align:center;padding:14px;background:var(--s1);border-radius:var(--rsm);margin:10px 0">';
  h+='<div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Saldo</div>';
  h+='<div style="font-size:26px;font-weight:900;color:'+(sal>0?'var(--red)':'var(--green)')+'">'+plata(sal)+'</div>';
  if(sal>0&&deudaDesde(cid))h+='<div style="font-size:11px;color:var(--muted)">arrastra desde el '+fmt(deudaDesde(cid))+'</div>';
  if(sal<=0)h+='<div style="font-size:11px;color:var(--green)">al dia</div>';
  h+='</div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">';
  h+='<button class="btn'+(sal>0?'':' sec')+'" onclick="registrarPago(\''+cid+'\',\'cuenta\')" style="margin:0">Registrar pago</button>';
  h+='<button class="btn sec" onclick="cargarDeudaManual(\''+cid+'\',\'cuenta\')" style="margin:0">Cargar deuda</button>';
  h+='</div>';
  if(puedeCorregirSaldo())h+='<button class="btn sec" onclick="abrirCorregirSaldo(\''+cid+'\')" style="margin:-4px 0 12px;border-color:var(--cyan);color:var(--cyan)">&#9878; Corregir saldo con la administración</button>';
  if(puedeCorregirSaldo()){
    h+='<div style="display:flex;align-items:center;gap:8px;margin:-4px 0 12px;font-size:12px"><div style="flex:1">'+ctrlSaldoHTML(c)+'</div>';
    if(estadoCtrlSaldo(c).e!=='ok')h+='<button class="sm g" onclick="marcarSaldoOK(\''+cid+'\',\'cuenta\')">&#10003; Saldo OK</button>';
    h+='</div>';
  }
  if(sal!==0)h+='<button class="btn sec" onclick="abrirAjusteSaldo(\''+cid+'\')" style="margin:-4px 0 12px">Ajuste / nota de crédito (diferencias que no se cobran)</button>';
  if(!movs.length)h+='<div class="empty">Sin movimientos</div>';
  else{
    h+='<div class="fl">MOVIMIENTOS</div>';
    movs.forEach(function(m){
      var pago=m.tipo==='pago';
      h+='<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
      h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700;color:'+(m.ajuste?'var(--purple, #a78bfa)':m.aFavor?'var(--cyan)':pago?'var(--green)':'var(--red)')+'">'+(m.ajuste?'Ajuste':m.aFavor?'A favor':pago?'Pago':'Deuda')+' · '+plata(m.monto)+(m.corr?' <span style="font-size:10px;font-weight:700;color:var(--cyan)">· corrección</span>':'')+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">'+fmt(m.fecha)+(m.vend?' · '+es(m.vend):'')+(m.concepto?' · '+es(m.concepto):'')+'</div></div>';
      h+='<button class="sm rd" onclick="borrarMovimiento(\''+m.id+'\')" style="font-size:11px;padding:3px 8px">&#215;</button>';
      h+='</div>';
    });
  }
  oMod('Cuenta de '+c.nm,h);
}
function borrarMovimiento(mid){
  if(soloLectura())return;
  var m=(D.deudas||[]).find(function(x){return x.id===mid;});if(!m)return;
  if(!confirm('Borrar este movimiento de '+plata(m.monto)+'?\n\nEl saldo se recalcula solo.'))return;
  var cid=m.cid;
  D.deudas=D.deudas.filter(function(x){return x.id!==mid;});
  fsDelDeuda(mid);
  sincronizarMarcaDeudor(cid);
  logEvento('venta',cid,m.cliente,'Movimiento de cuenta borrado ('+(m.tipo==='pago'?'pago':'deuda')+' '+plata(m.monto)+')','','');
  toast('Movimiento borrado','ok');
  verCuenta(cid);
  refrescarVistaActual();
}
// Tarjeta de un deudor. 'panel' es el modal de HOY (al cobrar vuelve al modal);
// 'tab' es la pestania Ventas (al cobrar se refresca la pestania).
function tarjetaDeudor(it,ctx){
  var c=it.c;
  var vuelta=ctx==='tab'?'tab':'panel';
  var col=it.dias===null?'var(--muted)':it.dias>30?'var(--red)':it.dias>15?'var(--orange)':'var(--yellow)';
  if(it.promVenc)col='var(--red)';
  var h='<div class="cc" style="margin-bottom:8px;border-left:4px solid '+col+'">';
  if(it.promVenc)h+='<div style="font-size:11px;font-weight:800;color:var(--red);margin-bottom:4px">&#9888; PROMETIO PAGAR EL '+fmt(it.prom)+' Y NO PAGO</div>';
  else if(it.promHoy)h+='<div style="font-size:11px;font-weight:800;color:var(--yellow);margin-bottom:4px">&#128197; HOY VIENE POR EL SALDO</div>';
  h+='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><div style="flex:1;min-width:0">';
  h+='<div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>';
  if(c.dir)h+='<div style="font-size:11px;color:var(--muted)">&#128205; '+es(c.dir)+'</div>';
  h+='<div style="font-size:11px;color:'+col+'">'+(it.dias===null?(it.saldo<Number(aj('deudaMinAtraso'))?'saldo chico: va con el próximo pedido':'sin atraso'):'atraso: '+it.dias+' días')+(it.prom&&!it.promVenc&&!it.promHoy?' · paga el '+fmt(it.prom):'')+'</div>';
  h+='</div><div style="font-size:17px;font-weight:900;color:var(--red);flex-shrink:0">'+plata(it.saldo)+'</div></div>';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap">';
  h+='<button class="sm g" onclick="registrarPago(\''+c.id+'\',\''+vuelta+'\')">Cobrar</button>';
  h+='<button class="sm" onclick="verCuenta(\''+c.id+'\')">Cuenta</button>';
  if(c.tel)h+='<button class="sm wa" onclick="envWA(\''+c.id+'\')">WhatsApp</button>';
  h+='<button class="sm" onclick="agregarAGiraRapido(\''+c.id+'\',\'deu\')">+ Gira</button>';
  if(puedeCorregirSaldo()&&estadoCtrlSaldo(c).e!=='ok')h+='<button class="sm g" onclick="marcarSaldoOK(\''+c.id+'\',\''+vuelta+'\')">&#10003; Saldo OK</button>';
  h+='</div>';
  if(puedeCorregirSaldo())h+='<div style="font-size:11px;margin-top:6px">'+ctrlSaldoHTML(c)+'</div>';
  h+='</div>';
  return h;
}
// ── Panel de deudores, agrupado por barrio para salir a cobrar ───────
function verDeudores(){
  var lista=deudores();
  var tot=lista.reduce(function(t,d){return t+d.saldo;},0);
  var h='';
  if(!lista.length){h='<div class="empty">Nadie debe nada. Muy bien!</div>';}
  else{
    h='<div style="text-align:center;padding:12px;background:var(--s1);border-radius:var(--rsm);margin-bottom:12px">';
    h+='<div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Total en la calle</div>';
    h+='<div style="font-size:24px;font-weight:900;color:var(--red)">'+plata(tot)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+lista.length+' cliente'+(lista.length!==1?'s':'')+'</div></div>';
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:6px">Agrupados por barrio, para salir a cobrar por zona.</div>';
    agruparPorBarrio(lista).forEach(function(g){
      var totB=g.items.reduce(function(t,d){return t+d.saldo;},0);
      h+=sepHTML('deuM:'+g.barrio,{t:'&#128205; '+es(g.barrio),n:g.items.length,x:'<span style="font-size:12px;color:var(--red);font-weight:800">'+plata(totB)+'</span>'});
      g.items.forEach(function(it){h+=tarjetaDeudor(it,'panel');});
    });
  }
  oMod('Deudores ('+lista.length+')',h);
}
// ── GESTION DE PEDIDOS YA CARGADOS ────────────────────────────────────
// Sirve para corregir un pedido mal cargado, descontar lo que no se entrego
// (entrega parcial) o anularlo. Asi el cliente no queda con productos que
// nunca le llegaron y los numeros sirven para sacar conclusiones.
// Deja el cargo de deuda de un pedido igual a lo que quedo sin cobrar. Si ya
// no debe nada, el cargo se borra. Los pagos del cliente no se tocan nunca.
function ajustarDeudaDePedido(ped,debe){
  debe=Math.round(Number(debe)||0);
  var cargos=(D.deudas||[]).filter(function(m){return m.pid===ped.id&&m.tipo!=='pago';});
  var favor=(D.deudas||[]).filter(function(m){return m.pid===ped.id&&m.tipo==='pago'&&m.aFavor;});
  // El movimiento lleva la fecha de la entrega, no la del dia en que se corrige
  var fechaMov=ped.fechaEntrega||ped.fecha||today();
  function borrar(lista){lista.forEach(function(x){D.deudas=D.deudas.filter(function(y){return y.id!==x.id;});fsDelDeuda(x.id);});}
  function dejarUno(lista,monto,tipo,concepto){
    if(lista.length){
      var m=lista[0];
      if(Number(m.monto||0)!==monto||m.concepto!==concepto){
        m.monto=monto;m.concepto=concepto;
        m._modBy=D.user?D.user.n:'?';m._modAt=new Date().toISOString();
        fsSetDeuda(m);
      }
      borrar(lista.slice(1));   // repetidos
    } else nuevoMovimiento(ped.cid,tipo,monto,concepto,ped.id,{fecha:fechaMov,aFavor:tipo==='pago'});
  }
  if(debe>0){dejarUno(cargos,debe,'cargo','Pedido del '+fmt(ped.fecha));borrar(favor);}
  else if(debe<0){dejarUno(favor,-debe,'pago','A favor: pedido del '+fmt(ped.fecha)+' (se cobró de más)');borrar(cargos);}
  else{borrar(cargos);borrar(favor);}
  sincronizarMarcaDeudor(ped.cid);
}
function recalcularUltimaCompra(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var ps=pedidosDe(cid);
  var vs=D.vis.filter(function(v){return v.cid===cid&&visitaConVenta(v)&&v.fecha;});
  var fechas=ps.map(function(p){return p.fecha;}).concat(vs.map(function(v){return v.fecha;})).filter(Boolean).sort();
  c.uv=fechas.length?fechas[fechas.length-1]:'';
  fsSetContacto(c);
}
function verPedido(pid){
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  var h='<div style="font-size:15px;font-weight:800">'+es(p.cliente||'')+'</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:12px">'+fmt(p.fecha)+(p.vend?' · '+es(p.vend):'')+'</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Corregí las cantidades si algo no se entregó. Poné 0 en lo que no llegó.</div>';
  (p.items||[]).forEach(function(it,i){
    h+='<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(it.n)+(it.s?' · '+es(it.s):'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(it.u||'')+' · '+plata(it.p)+' c/u</div></div>';
    h+='<input type="number" min="0" class="pedEdQ" data-i="'+i+'" value="'+Number(it.q||0)+'" style="width:62px;background:var(--s2);border:1px solid var(--border);border-radius:6px;color:var(--text);padding:5px;text-align:center;font-size:14px">';
    h+='</div>';
  });
  if(p.mats&&p.mats.length)h+='<div style="font-size:11px;color:var(--muted);margin-top:8px">Comodato: '+es(p.mats.join(', '))+'</div>';
  h+='<div style="text-align:right;margin:12px 0;font-size:18px;font-weight:900;color:var(--green)">'+plata(p.total)+'</div>';
  // v9.26: enviar o copiar el pedido sin entrar a editarlo
  h+='<button class="btn" onclick="enviarPedidoGuardadoWA(\''+pid+'\',false)" style="margin:0 0 8px;background:#25D366;color:#0b1220">Enviar por WhatsApp (elegir chat)</button>';
  if(aj('waPedidos'))h+='<button class="btn sec" onclick="enviarPedidoGuardadoWA(\''+pid+'\',true)" style="margin:0 0 8px;border-color:#25D366;color:#25D366">Enviar al chat fijo (+'+es(aj('waPedidos'))+')</button>';
  h+='<button class="btn sec" onclick="copiarPedidoGuardado(\''+pid+'\')" style="margin:0 0 12px">Copiar el texto del pedido</button>';
  if(p.corr)h+='<div style="font-size:11px;color:var(--muted);margin:-6px 0 10px;text-align:right">Corregido el '+fmt(p.corr)+(p.corrPor?' por '+es(p.corrPor):'')+'</div>';
  if(pedidoEntregado(p)){
    var _cob=p.cobrado!==undefined?Number(p.cobrado||0):Number(p.total||0);
    h+='<div class="card" style="margin-bottom:10px"><div class="ct">COBRADO EN LA ENTREGA</div>';
    h+='<div style="font-size:11px;color:var(--muted);margin-bottom:6px">Entregado el '+fmt(p.fechaEntrega||p.fecha)+'. Lo que de verdad te dio: si pagó solo lo que recibió, poné ese monto.</div>';
    h+='<input class="fi" type="number" min="0" id="pedEdCob" value="'+Math.round(_cob)+'" style="font-size:16px;font-weight:700;margin:0"></div>';
  } else if(estadoPedido(p)==='tomado'){
    h+='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">Todavía no se entregó: no genera deuda.'+(p.entrega?' Entrega: '+es(fechaLarga(p.entrega))+'.':'')+'</div>';
  } else if(estadoPedido(p)==='anulado'){
    h+='<div class="card" style="margin-bottom:10px;border:1px solid var(--red)"><div class="ct" style="color:var(--red)">NO SE ENTREGÓ</div>';
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Si lo quiere igual, vuelve a quedar pendiente de entrega. Si cambia algo, editalo: al guardar también vuelve a quedar pendiente.</div>';
    h+='<button class="btn" onclick="abrirCambiarDiaEntrega(\''+p.id+'\')" style="margin:0">Volver a entregar</button></div>';
  }
  h+='<button class="btn" onclick="guardarCambiosPedido(\''+pid+'\')" style="margin:0 0 8px">Guardar correcciones</button>';
  h+='<button class="btn sec" onclick="editarPedidoCompleto(\''+pid+'\')" style="margin:0 0 8px">Editar el pedido completo (agregar productos)</button>';
  h+='<button class="btn red" onclick="eliminarPedido(\''+pid+'\')" style="margin:0">Eliminar este pedido</button>';
  oMod('Pedido del '+fmt(p.fecha),h);
}
function guardarCambiosPedido(pid){
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  var ins=document.querySelectorAll('.pedEdQ');
  for(var k=0;k<ins.length;k++){
    var i=Number(ins[k].getAttribute('data-i'));
    if(p.items[i])p.items[i].q=Math.max(0,Number(ins[k].value)||0);
  }
  p.items=p.items.filter(function(it){return it.q>0;});
  if(!p.items.length){
    if(confirm('Quedó sin productos. ¿Eliminamos el pedido?')){eliminarPedido(pid);return;}
  }
  var totAnterior=Number(p.total||0);
  p.total=p.items.reduce(function(t,it){return t+(it.q*Number(it.p||0));},0);
  // La fecha del pedido no cambia: queda anotado cuando se corrigio
  p.corr=today();p.corrPor=D.user?D.user.n:'?';
  p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
  var _reactivado=false;
  if(estadoPedido(p)==='anulado'){reactivarPedido(p,(p.entrega&&p.entrega>=today())?p.entrega:proximaEntrega());_reactivado=true;}
  var debe=0;
  if(pedidoEntregado(p)){
    // Entregado: la deuda es lo entregado menos lo que DE VERDAD se cobro
    var ce=document.getElementById('pedEdCob');
    var cob=ce?Math.max(0,Math.round(Number(ce.value)||0)):(p.cobrado!==undefined?Number(p.cobrado||0):totAnterior);
    p.cobrado=cob;debe=p.total-cob;
  }
  fsSetPedido(p);
  // Un pedido que todavia no se entrego no genera deuda (antes si la generaba al corregirlo)
  if(pedidoEntregado(p))ajustarDeudaDePedido(p,debe);
  logEvento('venta',p.cid,p.cliente,'Pedido corregido: '+plata(totAnterior)+' -> '+plata(p.total)+(pedidoEntregado(p)?' · cobrado '+plata(p.cobrado):''),'','');
  toast(_reactivado?'Pedido actualizado: vuelve a estar para entregar el '+fmt(p.entrega):'Pedido actualizado: '+plata(p.total)+(debe>0?' · debe '+plata(debe):debe<0?' · a favor '+plata(-debe):''),'ok');
  cMod();
  refrescarPedidosYDeudas();
}
function eliminarPedido(pid){
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  if(!confirm('Eliminar el pedido del '+fmt(p.fecha)+' por '+plata(p.total)+'?\n\nNo se puede deshacer.'))return;
  var cid=p.cid;
  D.ped=D.ped.filter(function(x){return x.id!==pid;});
  fsDelPedido(pid);
  // La deuda que habia generado este pedido se va con el
  (D.deudas||[]).filter(function(m){return m.pid===pid&&m.tipo!=='pago';}).forEach(function(m){
    D.deudas=D.deudas.filter(function(y){return y.id!==m.id;});
    fsDelDeuda(m.id);
  });
  sincronizarMarcaDeudor(cid);
  recalcularUltimaCompra(cid);
  logEvento('venta',cid,p.cliente,'Pedido eliminado ('+plata(p.total)+')','','');
  toast('Pedido eliminado','ok');
  cMod();
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGC();else renderVC();
}
// Lista general de pedidos, para revisar y corregir sin entrar cliente por cliente
function verTodosLosPedidos(){
  var ps=D.ped.slice().sort(function(a,b){return(b.fecha||'').localeCompare(a.fecha||'');});
  var h='';
  if(!ps.length){h='<div class="empty">Todavia no hay pedidos cargados.</div>';}
  else{
    var tot=ps.reduce(function(t,p){return t+Number(p.total||0);},0);
    h='<div style="font-size:13px;margin-bottom:10px">'+ps.length+' pedidos · <b style="color:var(--green)">'+plata(tot)+'</b></div>';
    ps.slice(0,80).forEach(function(p){
      h+='<div onclick="verPedido(\''+p.id+'\')" style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
      h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(p.cliente||'')+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">'+fmt(p.fecha)+' · '+(p.items?p.items.length:0)+' renglones'+(p.vend?' · '+es(p.vend):'')+'</div></div>';
      h+='<div style="font-size:13px;font-weight:700;color:var(--green)">'+plata(p.total)+'</div>';
      h+='<span style="color:var(--muted)">&rsaquo;</span></div>';
    });
  }
  oMod('Pedidos cargados',h);
}
// ── EDITOR DEL CATALOGO ───────────────────────────────────────────────
// Todo editable sin tocar codigo: precios, productos, sabores y abreviaciones.
function guardarCatalogo(){
  D.cfg.productos=productos();
  fsSetConfig({productos:D.cfg.productos});
}
function abrirCatalogo(){
  var ps=productos();
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">'+ps.length+' productos. Tocá uno para editar precio, sabores y abreviaciones.</div>';
  h+='<button class="btn sec" onclick="nuevoProducto()" style="margin:0 0 12px">+ Producto nuevo</button>';
  ['Impulsivos','Postres','Granel'].forEach(function(l){
    var dl=ps.filter(function(p){return p.linea===l;});
    if(!dl.length)return;
    h+='<div style="font-size:11px;font-weight:700;color:var(--cyan);text-transform:uppercase;margin:12px 0 6px">'+l+' ('+dl.length+')</div>';
    dl.forEach(function(p){
      h+='<div onclick="editarProducto(\''+p.id+'\')" style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
      h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(p.n)+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">'+es(p.u)+' · '+(p.sab||[]).length+' sabor'+((p.sab||[]).length!==1?'es':'')+(Number(p.fr)>1?' · suelto x '+es(p.fu||'unidad'):'')+(p.baja?' · <span style="color:var(--orange)">DISCONTINUADO</span>':'')+'</div></div>';
      h+='<div style="font-size:13px;font-weight:700;color:var(--green)">'+plata(p.p)+'</div>';
      h+='<span style="color:var(--muted)">&rsaquo;</span></div>';
      if(fvDe(p)||p.oculto)h+='<div onclick="editarProducto(\''+p.id+'\')" style="font-size:11px;color:var(--yellow,#fbbf24);padding:0 0 7px;margin-top:-4px;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">'+(fvDe(p)?'&#9888; Forma de venta: '+es(fvTexto(p)):'')+(p.oculto?(fvDe(p)?'<br>':'')+'<span style="color:var(--red)">No se carga suelto: va en la caja surtida (queda para pedidos viejos)</span>':'')+'</div>';
    });
  });
  oMod('Catalogo de productos',h);
}
function nuevoProducto(){
  var ps=productos().slice();
  ps.push({id:'x'+Date.now(),n:'Producto nuevo',u:'caja',p:0,fr:0,fu:'',linea:'Impulsivos',sab:[{s:'',a:''}]});
  D.cfg.productos=ps;guardarCatalogo();
  editarProducto(ps[ps.length-1].id);
}
function editarProducto(pid){
  var p=productos().find(function(x){return x.id===pid;});if(!p)return;
  var h='<div class="fg"><label class="fl">Nombre</label><input class="fi" id="cpN" value="'+es(p.n)+'"></div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
  h+='<div class="fg"><label class="fl">Unidad</label><input class="fi" id="cpU" value="'+es(p.u)+'" placeholder="caja x24"></div>';
  h+='<div class="fg"><label class="fl">Precio</label><input class="fi" id="cpP" type="number" min="0" value="'+Number(p.p||0)+'"></div>';
  h+='</div>';
  h+='<div class="sr"><span style="font-weight:700;color:var(--orange)">Discontinuado <span style="font-size:11px;color:var(--muted);font-weight:400">(no aparece al tomar pedidos)</span></span><label class="sw"><input type="checkbox" id="cpBaja"'+(p.baja?' checked':'')+'><span class="sl3"></span></label></div>';
  h+='<div class="fg"><label class="fl">Se puede vender fraccionado <span style="font-size:10px;color:var(--muted)">(dejar en 0 si solo se vende la caja cerrada)</span></label></div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
  h+='<div class="fg"><label class="fl">Cuantos entran en la caja</label><input class="fi" id="cpFr" type="number" min="0" value="'+(Number(p.fr)||0)+'" placeholder="6"></div>';
  h+='<div class="fg"><label class="fl">Como se llama cada uno</label><input class="fi" id="cpFu" value="'+es(p.fu||'')+'" placeholder="caja x8 / unidad"></div>';
  h+='</div>';
  if(Number(p.fr)>1)h+='<div style="font-size:11px;color:var(--cyan);margin:-4px 0 10px">Suelto queda a '+plata(Math.round(Number(p.p||0)/Number(p.fr)))+' cada '+es(p.fu||'unidad')+'.</div>';
  h+=formaVentaEditorHTML(p);
  h+='<div class="fg"><label class="fl">Linea</label><select class="fi" id="cpL">'+['Impulsivos','Postres','Granel'].map(function(l){return '<option'+(p.linea===l?' selected':'')+'>'+l+'</option>';}).join('')+'</select></div>';
  h+='<div class="div"></div><div class="fl">SABORES <span style="font-size:10px;color:var(--muted)">(cada uno con su abreviacion para el pedido)</span></div>';
  h+='<div style="font-size:11px;color:var(--muted);background:var(--s2);border-radius:var(--rsm);padding:8px 10px;margin-bottom:10px;line-height:1.45">Regla: si dos variantes <b>valen lo mismo</b>, van como sabores de este producto. Si <b>valen distinto</b>, hay que hacer un producto aparte — cada producto tiene un solo precio.</div>';
  h+='<div id="cpSab">';
  (p.sab||[]).forEach(function(sb,i){
    h+='<div style="display:flex;gap:6px;margin-bottom:6px" data-i="'+i+'">';
    h+='<input class="fi cpS" style="flex:1;margin:0" value="'+es(sb.s||'')+'" placeholder="Sabor">';
    h+='<input class="fi cpA" style="flex:1;margin:0" value="'+es(sb.a||'')+'" placeholder="Abreviacion">';
    h+='<button class="sm rd" onclick="quitarSabor(\''+pid+'\','+i+')" style="font-size:11px;padding:3px 8px">&#215;</button>';
    h+='</div>';
  });
  h+='</div>';
  h+='<button class="sm g" onclick="agregarSabor(\''+pid+'\')" style="font-size:11px;margin-bottom:12px">+ Sabor</button>';
  h+='<button class="btn" onclick="guardarProducto(\''+pid+'\')" style="margin:0 0 8px">Guardar</button>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
  h+='<button class="btn sec" onclick="abrirCatalogo()" style="margin:0">Volver</button>';
  h+='<button class="btn red" onclick="borrarProducto(\''+pid+'\')" style="margin:0">Eliminar</button>';
  h+='</div>';
  oMod('Editar producto',h);
}
function leerSaboresForm(){
  var ss=document.querySelectorAll('#cpSab .cpS'), aa=document.querySelectorAll('#cpSab .cpA');
  var out=[];
  for(var i=0;i<ss.length;i++)out.push({s:ss[i].value.trim(),a:aa[i].value.trim()});
  return out;
}
function agregarSabor(pid){
  var p=productos().find(function(x){return x.id===pid;});if(!p)return;
  p.sab=leerSaboresForm();p.sab.push({s:'',a:''});
  D.cfg.productos=productos();guardarCatalogo();editarProducto(pid);
}
function quitarSabor(pid,i){
  var p=productos().find(function(x){return x.id===pid;});if(!p)return;
  p.sab=leerSaboresForm();p.sab.splice(i,1);
  if(!p.sab.length)p.sab=[{s:'',a:''}];
  D.cfg.productos=productos();guardarCatalogo();editarProducto(pid);
}
function guardarProducto(pid){
  var ps=productos();
  var p=ps.find(function(x){return x.id===pid;});if(!p)return;
  p.n=document.getElementById('cpN').value.trim()||p.n;
  p.u=document.getElementById('cpU').value.trim();
  p.p=Number(document.getElementById('cpP').value)||0;
  p.linea=document.getElementById('cpL').value;
  var _bj=document.getElementById('cpBaja');
  if(_bj&&_bj.checked)p.baja=true;else delete p.baja;
  var fr=Number(document.getElementById('cpFr').value)||0;
  if(fr>1){p.fr=fr;p.fu=document.getElementById('cpFu').value.trim()||'unidad';}
  else{delete p.fr;delete p.fu;}
  p.sab=leerSaboresForm().filter(function(x){return x.s||x.a;});
  if(!p.sab.length)p.sab=[{s:'',a:p.n}];
  leerFormaVentaForm(p);
  D.cfg.productos=ps;guardarCatalogo();
  toast('Producto guardado','ok');
  abrirCatalogo();
}
function borrarProducto(pid){
  var p=productos().find(function(x){return x.id===pid;});if(!p)return;
  if(!confirm('Eliminar "'+p.n+'" del catalogo?'))return;
  D.cfg.productos=productos().filter(function(x){return x.id!==pid;});
  guardarCatalogo();toast('Producto eliminado','ok');abrirCatalogo();
}
function exportarFacturacion(){
  var clientes=D.cli.filter(function(c){return !c.esP&&!c.eliminado;}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  if(!clientes.length){toast('No hay clientes para exportar','err');return;}
  var filas=[['Nombre del negocio','Direccion','Localidad','Provincia','Telefono','Horarios','Datos del cliente (nombre y apellido)','CUIT','Condicion impositiva']];
  clientes.forEach(function(c){
    filas.push([c.nm||'',c.dir||'',c.ciu||'',c.prov||'',c.tel||'',c.horarios||'',c.fan||'',c.cuit||'',c.condImp||'']);
  });
  descargarXLSX(filas,'clientes-facturacion-'+today()+'.xlsx');
  toast('Exportados '+clientes.length+' clientes','ok');
}

// ── AUDITORIA DE CONTACTOS ────────────────────────────────────────────
// Herramienta generica: elegis un campo y te muestra los contactos que no
// tienen ningun valor cargado ahi, y (para los campos con lista maestra
// editable) los que quedaron con un valor que ya se borro de esa lista.
var AUDIT_CAMPOS=[
  {key:'tipo',lbl:'Tipo de negocio',lista:'tipos'},
  {key:'prods',lbl:'Productos que le queremos vender',lista:'tiposProducto',arr:true},
  {key:'fuente',lbl:'Fuente (como llego el contacto)',lista:'fuentes'},
  {key:'ciu',lbl:'Ciudad / Localidad'},
  // El barrio solo se carga para contactos de Cordoba Capital (asi funciona el formulario);
  // para el resto NO es un dato faltante, es esperable que este vacio. Por eso se audita aparte.
  {key:'bar',lbl:'Barrio (solo Cordoba Capital)',soloSi:function(c){return c.ciu==='Córdoba Capital';}},
  {key:'comp',lbl:'Competencia'},
  {key:'cFr',lbl:'Freezer'},
  {key:'calU',lbl:'Calificacion de ubicacion'},
  {key:'trans',lbl:'Transito'}
];
function auditoriaHTML(){
  var opts=AUDIT_CAMPOS.map(function(f){return '<option value="'+f.key+'">'+es(f.lbl)+'</option>';}).join('');
  var h='<div class="card"><div class="ct">AUDITORIA DE CONTACTOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Elegi un filtro: te muestro los contactos sin ningun valor cargado ahi, y (si ese campo tiene una lista editable) los que tienen un valor que ya no existe en la lista actual.</div>';
  h+='<select class="fi" id="audCampo" style="margin-bottom:8px">'+opts+'</select>';
  h+='<button class="btn sec" onclick="correrAuditoria()" style="margin:0">Revisar</button>';
  h+='<div id="audRes" style="margin-top:12px"></div>';
  h+='</div>';
  return h;
}
function correrAuditoria(){
  var key=document.getElementById('audCampo').value;
  var f=AUDIT_CAMPOS.find(function(x){return x.key===key;});if(!f)return;
  var base=D.cli.filter(function(c){return !c.eliminado;});
  if(f.soloSi)base=base.filter(f.soloSi);
  var listaValida=f.lista?(D.cfg[f.lista]||CFG[f.lista]||[]):null;
  var vacios=[],invalidos=[];
  base.forEach(function(c){
    if(f.arr){
      var arr=c[key]||[];
      if(!arr.length){vacios.push(c);return;}
      if(listaValida){var malos=arr.filter(function(v){return listaValida.indexOf(v)<0;});if(malos.length)invalidos.push({c:c,val:malos.join(', ')});}
    } else {
      var v=c[key];
      if(!v||!String(v).trim()){vacios.push(c);return;}
      if(listaValida&&listaValida.indexOf(v)<0)invalidos.push({c:c,val:v});
    }
  });
  function fila(c,extra){
    return '<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span style="flex:1;font-size:12px">'+es(c.nm)+(c.fan?' · <span style="color:var(--cyan)">'+es(c.fan)+'</span>':'')+(extra?' <span style="color:var(--muted)">— \''+es(extra)+'\'</span>':'')+'</span><button class="sm" onclick="cMod();aFicha(\''+c.id+'\')" style="font-size:10px;padding:3px 8px">Ver</button></div>';
  }
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">'+base.length+' contactos revisados</div>';
  h+='<div style="font-size:12px;font-weight:700;color:var(--orange);margin:10px 0 6px">SIN DATO CARGADO ('+vacios.length+')</div>';
  h+=vacios.length?vacios.slice(0,300).map(function(c){return fila(c);}).join(''):'<div style="font-size:12px;color:var(--muted)">Ninguno</div>';
  if(listaValida){
    h+='<div style="font-size:12px;font-weight:700;color:var(--red);margin:14px 0 6px">VALOR QUE YA NO ESTA EN LA LISTA ('+invalidos.length+')</div>';
    h+=invalidos.length?invalidos.slice(0,300).map(function(it){return fila(it.c,it.val);}).join(''):'<div style="font-size:12px;color:var(--muted)">Ninguno</div>';
  }
  document.getElementById('audRes').innerHTML=h;
}
// Filtros avanzados del admin en modal (antes iban siempre visibles y tapaban la lista de contactos).
function abrirFiltrosAdmin(){
  var base0=cliGlobal();
  function chipGroup(campo,estadoKey,lbl){
    var s={};base0.forEach(function(c){var v=c[campo];if(campo==='comp'&&v){v.split(',').forEach(function(x){x=x.trim();if(x)s[x]=true;});}else if(v)s[v]=true;});
    var keys=Object.keys(s).sort();
    if(!keys.length)return '';
    var arr=gCFo[estadoKey];
    var o='<div class="fg"><div class="fl">'+lbl+'</div><div class="chips">';
    keys.forEach(function(k){
      var on=arr.indexOf(k)>=0;
      o+='<span class="ch'+(on?' on':'')+'" data-gfk="'+estadoKey+'" data-gfv="'+es(k)+'" onclick="toggleGCFo(this.getAttribute(\'data-gfk\'),this.getAttribute(\'data-gfv\'))" style="font-size:12px;padding:6px 11px">'+es(k)+'</span>';
    });
    o+='</div></div>';
    return o;
  }
  var h='';
  h+=chipGroup('bar','bar','Barrio / Ciudad');
  h+=chipGroup('tipo','tipNeg','Tipo de negocio');
  h+=chipGroup('comp','comp','Competencia');
  h+=chipGroup('cFr','frez','Freezer');
  h+=chipGroup('etapaEmbudo','eta','Etapa');
  h+=chipGroup('calU','calU','Ubicacion');
  h+=chipGroup('fuente','fuente','Fuente');
  if(!h)h='<div class="empty">Todavia no hay datos suficientes para filtrar.</div>';
  h+='<div style="display:flex;gap:8px;margin-top:4px">';
  h+='<button class="btn sec" style="flex:1;margin:0" onclick="limpiarGCFo();cMod()">Limpiar</button>';
  h+='<button class="btn" style="flex:1;margin:0" onclick="renderGC();cMod()">OK</button>';
  h+='</div>';
  oMod('Filtrar contactos',h);
}
function aFicha(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var vs=D.vis.filter(function(v){return v.cid===id;}).slice().reverse();
  var h='<div style="margin-bottom:14px"><div style="font-size:18px;font-weight:900">'+es(c.nm)+'</div>';
  h+=(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase()?'<div style="font-size:15px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>':'');
  h+='<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px">';
  h+=(c.esP?'<span class="tg o">'+es(c.etapaEmbudo||'PROSPECTO')+'</span>':'<span class="tg g">CLIENTE</span>');
  var _sal=saldoDe(c.id);
  if(_sal>0)h+='<span onclick="verCuenta(\''+c.id+'\')" style="background:var(--red);color:#fff;padding:3px 8px;border-radius:6px;font-size:10px;font-weight:900;cursor:pointer">⚠ DEBE '+plata(_sal)+'</span>';
  if(c.vend)h+='<span class="tg m">'+es(c.vend)+'</span>';
  if(c.fuente&&c.esP)h+='<span class="tg" style="background:rgba(139,92,246,.18);color:#a78bfa">'+iconoFuente(c.fuente)+' '+es(c.fuente)+'</span>';
  h+='</div>';
  h+='<div style="margin-top:10px">'+selectorEtapaHTML(c,'width:100%')+'</div>';
  h+='</div>';
  h+='<div class="div"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0">';
  if(c.tel)h+='<div><div class="fl">Telefono</div><div style="font-size:14px;font-weight:700">'+es(c.tel)+'</div></div>';
  if(c.dir)h+='<div><div class="fl">Direccion</div><div style="font-size:14px;font-weight:700">'+es(c.dir)+'</div></div>';
  if(c.prov)h+='<div><div class="fl">Provincia</div><div style="font-size:14px;font-weight:700">'+es(c.prov)+'</div></div>';
  if(c.ciu)h+='<div><div class="fl">Ciudad</div><div style="font-size:14px;font-weight:700">'+es(c.ciu)+'</div></div>';
  if(c.bar)h+='<div><div class="fl">Barrio</div><div style="font-size:14px;font-weight:700">'+es(c.bar)+'</div></div>';
  if(c.tipo)h+='<div><div class="fl">Tipo</div><div style="font-size:14px;font-weight:700">'+es(c.tipo)+'</div></div>';
  if(c.cFr)h+='<div><div class="fl">Freezer</div><div style="font-size:14px;font-weight:700">'+es(c.cFr)+'</div></div>';
  if(c.calU)h+='<div><div class="fl">Ubicacion</div><div style="font-size:14px;font-weight:700">'+es(c.calU)+'</div></div>';
  if(c.trans)h+='<div><div class="fl">Transito</div><div style="font-size:14px;font-weight:700">'+es(c.trans)+'</div></div>';
  if(c.ul)h+='<div><div class="fl">Ultima visita</div><div style="font-size:14px;font-weight:700">'+fmt(c.ul)+'</div></div>';
  if(c.uv)h+='<div><div class="fl">Ultima venta</div><div style="font-size:14px;font-weight:700;color:var(--green)">'+fmt(c.uv)+'</div></div>';
  var _fact=facturadoDe(id);
  if(_fact)h+='<div><div class="fl">Facturado (con monto cargado)</div><div style="font-size:14px;font-weight:700;color:var(--green)">'+plata(_fact)+'</div></div>';
  h+='</div>';
  if(c.prods&&c.prods.length)h+='<div class="fl">Vende</div><div style="font-size:13px;margin-bottom:10px">'+es(c.prods.join(' · '))+'</div>';
  h+=sucursalesInfoHTML(c,'aFicha');
  var _peds=pedidosDe(id);
  if(_peds.length){
    var _tp=_peds.reduce(function(t,p){return t+Number(p.total||0);},0);
    h+='<div class="fl" style="margin-top:10px">Pedidos ('+_peds.length+') &middot; total '+plata(_tp)+'</div>';
    _peds.slice(0,5).forEach(function(p){
      h+='<div onclick="cMod();verPedido(\''+p.id+'\')" style="font-size:12px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer">'+fmt(p.fecha)+' &middot; <span style="color:var(--green);font-weight:700">'+plata(p.total)+'</span> &middot; <span style="color:var(--muted)">'+(p.items?p.items.length:0)+' renglones</span> <span style="color:var(--cyan);float:right">corregir &rsaquo;</span></div>';
    });
  }
  if(c.comp){h+='<div class="fl">Competencia</div><div style="font-size:13px;margin-bottom:10px">'+es(c.comp)+'</div>';}
  if(c.obs){h+='<div class="fl">Observaciones</div><div style="font-size:13px;color:var(--muted);margin-bottom:10px">'+es(c.obs)+'</div>';}
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 8px">';
  h+='<button class="btn" onclick="cMod();editarContacto(\''+id+'\')" style="margin:0">Editar</button>';
  h+='<button class="btn sec" onclick="cMod();abrirVisita(\''+id+'\')" style="margin:0">Registrar visita</button>';
  h+='<button class="btn sec" onclick="verEnMapaMini(\''+id+'\')" style="margin:0">&#128506; Ver en el mapa</button>';
  h+='<button class="btn" onclick="cMod();abrirPedido(\''+id+'\')" style="margin:0;background:var(--green);color:#000">&#128230; Tomar pedido</button>';
  if(c.tel){
    h+='<button class="btn sec" onclick="envWA(\''+id+'\')" style="margin:0">Enviar WhatsApp</button>';
    h+='<button class="btn sec" onclick="exportarVCard(\''+id+'\')" style="margin:0">📋 Agregar a agenda</button>';
  }
  h+='</div>';
  h+=giraFichaHTML(id,'a');
  h+='<button class="btn sec" onclick="verCuenta(\''+id+'\')" style="margin:0 0 8px">Cuenta corriente'+(saldoDe(id)>0?' — debe '+plata(saldoDe(id)):'')+'</button>';
  if(c.etapaEmbudo==='Negociacion'&&!D.com.some(function(co){return co.cid===id&&comVigente(co);})){
    h+='<button class="btn" onclick="acordoFreezer(\''+id+'\')" style="margin:0 0 8px;background:linear-gradient(90deg,#fbbf24,#22d3ee);color:#0b1220;font-weight:800">❄ Acordó freezer</button>';
  }
  // Ubicacion: confirmada = solo un boton chico. Sin confirmar = las dos formas de ubicarla.
  if(tieneUbicacion(c)){
    h+='<div style="text-align:center;margin-bottom:14px"><button class="sm" onclick="borrarUbicacion(\''+id+'\')" style="font-size:10px;color:var(--muted);padding:3px 8px">&#9851; Quitar del mapa</button></div>';
  } else {
    h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 6px">';
    h+='<button class="btn sec" onclick="marcarUbicacion(\''+id+'\')" style="margin:0;flex:1;min-width:130px;font-size:12px">&#128205; GPS (en el local)</button>';
    if((c.dir||'').trim())h+='<button class="btn sec" onclick="ubicarPorDireccion(\''+id+'\')" style="margin:0;flex:1;min-width:130px;font-size:12px">&#128506; Ubicar por direccion</button>';
    h+='</div>';
    h+='<div style="font-size:11px;color:var(--orange);text-align:center;margin-bottom:14px">Ubicacion sin confirmar (no aparece en el mapa)</div>';
  }
  h+='<div class="div"></div><div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin:12px 0 8px">HISTORIAL DE VISITAS ('+vs.length+')</div>';
  if(!vs.length){h+='<div style="color:var(--muted);font-size:13px">Sin visitas registradas</div>';}
  vs.forEach(function(v){
    h+='<div class="vh"><div class="vhd">'+fmt(v.fecha)+(v.vend?' · '+es(v.vend):'')+'</div>';
    if(v.tipo==='cliente'){
      h+='<div class="vhr">'+(visitaConVenta(v)?('Venta realizada'+(v.monto?' &middot; <span style="color:var(--green)">'+plata(v.monto)+'</span>':'')):v.vendio===false?'Sin venta':'Sin dato de venta')+'</div>';
      if(v.vendio===false&&v.razones)h+='<div class="vhx">'+es(Array.isArray(v.razones)?v.razones.join(', '):v.razones)+'</div>';
      if(v.iE)h+='<div class="vhx">Local ext: '+es(v.iE)+(v.iI?' · int: '+es(v.iI):'')+'</div>';
      if(v.frfX&&v.frfX!=='OK')h+='<div class="vhx" style="color:var(--orange)">Freezer ext: '+es(v.frfX)+'</div>';
      if(v.frfN&&v.frfN!=='OK')h+='<div class="vhx" style="color:var(--orange)">Freezer int: '+es(v.frfN)+'</div>';
      if(v.fF)h+='<div class="vhx" style="color:var(--cyan);cursor:pointer" onclick="verFotoVisita(\''+v.id+'\')">📷 Ver foto del freezer</div>';
    } else {
      h+='<div class="vhr">Visita a prospecto</div>';
      if(v.eta)h+='<div class="vhx">Etapa: '+es(v.eta)+'</div>';
    }
    if(v.nt)h+='<div class="vhx" style="margin-top:3px;font-style:italic">'+es(v.nt)+'</div>';
    h+='</div>';
  });
  h+='<div class="div"></div><button class="btn red" style="margin-top:12px" onclick="elimC(\''+id+'\')">🗑 Enviar a la papelera</button>';
  // Reasignar vendedor
  var vendsH2=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;}).map(function(u){return '<option value="'+es(u.n)+'"'+(c.vend===u.n?' selected':'')+'>'+es(u.n)+'</option>';}).join('');
  h+='<div class="div"></div><div class="fg"><label class="fl">Vendedor asignado</label><select class="fi" onchange="reasignarContacto(\''+id+'\',this.value)"><option value="">Sin asignar</option>'+vendsH2+'</select></div>';
  // Historial de trazabilidad
  var lh=htmlLog(id,30);
  if(lh){h+='<div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin:12px 0 8px">HISTORIAL DE CAMBIOS</div>'+lh;}
  oMod(c.nm,h);
}
// Muestra la lista de contactos del vendedor elegido, con checkbox y buscador,
// para tildar SOLO los que se quieren pasar a otro vendedor.
function renderListaReasignar(){
  var de=document.getElementById('reasDe').value;
  var cont=document.getElementById('reasLista');if(!cont)return;
  if(!de){cont.innerHTML='';return;}
  var q=(document.getElementById('reasQ')&&document.getElementById('reasQ').value||'').toLowerCase();
  var lista=D.cli.filter(function(c){return c.vend===de&&!c.eliminado&&(!q||(c.nm||'').toLowerCase().includes(q)||(c.fan||'').toLowerCase().includes(q)||(c.bar||'').toLowerCase().includes(q));}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var otros='<option value="">Pasar a...</option>';
  D.usrs.filter(function(u){return u.r==='vendedor'&&u.n!==de;}).forEach(function(u){otros+='<option value="'+es(u.n)+'">'+es(u.n)+'</option>';});
  var h='<div class="srch" style="margin:10px 0"><input type="text" id="reasQ" placeholder="Buscar en la lista..." oninput="renderListaReasignar()" value="'+es(q)+'" style="background:none;border:none;outline:none;color:var(--text);font-size:14px;width:100%;font-family:inherit"></div>';
  h+='<div style="max-height:300px;overflow-y:auto;border:1px solid var(--border);border-radius:var(--rsm);padding:6px">';
  if(!lista.length)h+='<div class="empty" style="padding:14px">Sin contactos</div>';
  lista.forEach(function(c){
    h+='<label style="display:flex;align-items:center;gap:9px;padding:8px 4px;border-bottom:1px solid var(--border);cursor:pointer">';
    h+='<input type="checkbox" class="reasChk" value="'+es(c.id)+'" style="width:18px;height:18px;flex-shrink:0">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    if(c.fan)h+='<div style="font-size:12px;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">'+es(c.bar||c.ciu||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div></label>';
  });
  h+='</div>';
  h+='<div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">';
  h+='<label style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" onchange="document.querySelectorAll(\'.reasChk\').forEach(function(x){x.checked=this.checked}.bind(this))" style="width:16px;height:16px">Todos</label>';
  h+='<select class="fi" id="reasA" style="margin:0;flex:1;min-width:120px">'+otros+'</select>';
  h+='<button class="btn sec" onclick="ejecutarReasignar(\''+es(de)+'\')" style="margin:0">Pasar seleccionados</button>';
  h+='</div>';
  cont.innerHTML=h;
}
function ejecutarReasignar(de){
  if(soloLectura())return;
  var a=document.getElementById('reasA').value;
  if(!a){toast('Elegi a que vendedor pasarlos','err');return;}
  var ids=Array.prototype.map.call(document.querySelectorAll('.reasChk:checked'),function(x){return x.value;});
  if(!ids.length){toast('No seleccionaste ningun contacto','err');return;}
  if(!confirm('Pasar '+ids.length+' contacto'+(ids.length!==1?'s':'')+' de '+de+' a '+a+'?'))return;
  ids.forEach(function(id){
    var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
    c.vend=a;c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    logEvento('reasignacion',c.id,c.nm,'Reasignado: '+de+' -> '+a,de,a);
  });
  toast(ids.length+' contacto'+(ids.length!==1?'s':'')+' pasado'+(ids.length!==1?'s':'')+' a '+a,'ok');
  renderVendBtns();renderGCfg();
}
function reasignarContacto(id,nuevoVend){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var ant=c.vend||'Sin asignar';
  c.vend=nuevoVend;
  c._modBy=D.user?D.user.n:'?';
  c._modAt=new Date().toISOString();
  logEvento('reasignacion',id,c.nm,'Reasignado: '+ant+' -> '+(nuevoVend||'Sin asignar'),ant,nuevoVend);
  fsSetContacto(c);
  toast('Reasignado a '+( nuevoVend||'ninguno'),'ok');
}
function elimC(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  // Papelera (borrado suave): el vendedor puede mandar a la papelera los suyos,
  // pero la restauracion la controla solo el admin. Nada se borra de verdad todavia.
  var esAdmin=D.user&&D.user.r==='admin';
  if(!esAdmin&&D.user&&D.user.r==='vendedor'&&c.vend!==D.user.n){toast('Solo podes eliminar tus propios contactos','err');return;}
  if(!confirm('Enviar "'+es(c.nm)+'" a la papelera? Se puede recuperar desde Configuracion (lo hace el administrador) durante 30 dias.'))return;
  c.eliminado=true;
  c.elimF=today();
  c.elimPor=D.user?D.user.n:'?';
  fsSetContacto(c);
  logEvento('edicion',c.id,c.nm,'Enviado a la papelera','','');
  cMod();
  if(D.user&&D.user.r==='vendedor'){renderVC();} else {renderGC();}
  toast('Enviado a la papelera','ok');
}
// Restaurar desde la papelera (solo admin)
function restaurarContacto(id){
  if(D.user&&D.user.r!=='admin'){toast('Solo el administrador puede restaurar','err');return;}
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  delete c.eliminado;delete c.elimF;delete c.elimPor;
  fsSetContacto(c);
  logEvento('edicion',c.id,c.nm,'Restaurado de la papelera','','');
  toast('"'+es(c.nm)+'" restaurado','ok');
  renderGCfg();
}
// Purga definitiva de UN contacto (solo admin) - esto si borra de verdad
function purgarContacto(id){
  if(D.user&&D.user.r!=='admin'){toast('Solo el administrador puede eliminar definitivamente','err');return;}
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  if(!confirm('Eliminar DEFINITIVAMENTE "'+es(c.nm)+'" y todas sus visitas? Esta accion NO se puede deshacer.'))return;
  var visDel=D.vis.filter(function(v){return v.cid===id;});
  D.cli=D.cli.filter(function(x){return x.id!==id;});
  D.vis=D.vis.filter(function(v){return v.cid!==id;});
  if(fsDB){
    var batch=fsDB.batch();
    batch.delete(fsDB.collection('contactos').doc(id));
    visDel.forEach(function(v){batch.delete(fsDB.collection('visitas').doc(v.id));});
    batch.commit().catch(function(e){toast('Error al eliminar en el servidor','err');});
  } else {fsGuardaLocal();}
  logEvento('edicion',id,c.nm,'Eliminado definitivamente','','');
  toast('Eliminado definitivamente','ok');
  renderGCfg();
}
// Auto-purga: elimina definitivamente lo que lleva mas de 30 dias en la papelera
function purgarPapeleraVieja(){
  if(!D.user||D.user.r!=='admin')return; // solo el admin dispara la limpieza
  var viejos=D.cli.filter(function(c){return c.eliminado&&c.elimF&&dias(c.elimF)>30;});
  if(!viejos.length)return;
  viejos.forEach(function(c){
    var visDel=D.vis.filter(function(v){return v.cid===c.id;});
    D.vis=D.vis.filter(function(v){return v.cid!==c.id;});
    if(fsDB){
      var batch=fsDB.batch();
      batch.delete(fsDB.collection('contactos').doc(c.id));
      visDel.forEach(function(v){batch.delete(fsDB.collection('visitas').doc(v.id));});
      batch.commit().catch(function(){});
    }
  });
  var ids={};viejos.forEach(function(c){ids[c.id]=true;});
  D.cli=D.cli.filter(function(c){return !ids[c.id];});
}
// GERENTE EMBUDO
var gEF2='Todos';
function renderGE(){
  var all=['Todos'].concat(ET,SA);
  document.getElementById('gEF').innerHTML=all.map(function(e){return '<span class="fb'+(gEF2===e?' on':'')+'" onclick="sGEF(\''+es(e)+'\')">'+es(e)+'</span>';}).join('')+'<span style="margin-left:auto">'+botonesVistaHTML()+'</span>';
  var base=cliGlobal();
  var cs=gEF2==='Todos'?base.slice():base.filter(function(c){return c.etapaEmbudo===gEF2;});
  var _q=normTxt((document.getElementById('gEQ')||{}).value||'');
  if(_q)cs=cs.filter(function(c){return [c.nm,c.fan,c.bar,c.ciu,c.dir,c.tipo,c.vend,c.tel,c.etapaEmbudo].some(function(x){return normTxt(x).indexOf(_q)>=0;});});
  var h='<div style="padding:8px 14px;font-size:11px;color:var(--muted);font-weight:700">'+cs.length+' REGISTROS'+(_q?' · búsqueda':'')+'</div>';
  if(gEF2===SIN_RESP)h+='<div style="padding:0 14px">'+botonRondaSinRespHTML()+'</div>';
  if(!cs.length){h+='<div class="empty">Sin contactos</div>';document.getElementById('gEB').innerHTML=h;return;}
  var _totGE=cs.length, _topeGE=tope('ge');
  cs=cs.slice(0,_topeGE);
  if(vistaModo==='lista'){
    cs.forEach(function(c){
      var col=EC[c.etapaEmbudo]||'var(--muted)';
      h+='<div class="lrow" onclick="aFicha(\''+c.id+'\')">';
      h+='<span class="ldot" style="background:'+col+'"></span>';
      h+='<div class="ln"><div class="lnm">'+es(c.nm)+(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase()?' <span class="lfan">· '+es(c.fan)+'</span>':'')+'</div>';
      h+='<div class="lsub" style="color:'+col+'">'+es(c.etapaEmbudo||'')+'<span style="color:var(--muted)"> · '+es(c.bar||c.tipo||'')+(c.vend?' · '+es(c.vend):'')+'</span></div></div>';
      h+=flechasEtapaHTML(c)+selectorEtapaHTML(c,'max-width:110px;font-size:11px');
      h+='</div>';
    });
    h+=masHTML('ge',cs.length,_totGE);
    document.getElementById('gEB').innerHTML=h;return;
  }
  cs.forEach(function(c){
    var col=EC[c.etapaEmbudo]||'var(--muted)';var nv=D.vis.filter(function(v){return v.cid===c.id;}).length;
    h+='<div class="cc" onclick="aFicha(\''+c.id+'\')" style="cursor:pointer"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700">'+es(c.nm)+'</div>'+(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase()?'<div style="font-size:13px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>':'')+'<div style="font-size:12px;color:var(--muted)">'+es(c.bar||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div><div style="text-align:right"><span style="background:rgba('+h2r(col)+',.15);color:'+col+';padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700">'+es(c.etapaEmbudo||'')+'</span><div style="font-size:10px;color:var(--muted);margin-top:3px">'+nv+' visita'+(nv!==1?'s':'')+'</div></div></div><div style="margin-top:8px;display:flex;align-items:center;gap:6px">'+flechasEtapaHTML(c)+selectorEtapaHTML(c,'max-width:170px')+'</div></div>';
  });
  h+=masHTML('ge',cs.length,_totGE);
  document.getElementById('gEB').innerHTML=h;
}
function sGEF(f){gEF2=f;resetPagina('ge');renderGE();}
// GERENTE VISITAS
// ── VISITAS CON FILTROS COMPLETOS ─────────────────────────────────────
var gVF={per:'30d',vend:'',res:'',tipNeg:'',prov:'',eta:'',bar:'',comp:'',q:'',desde:'',hasta:''};
// ── PANEL DE CONTROL DE VENDEDORES (pestaña Visitas del admin) ────────
// KPIs, grilla dia-por-dia y comparativa semanal para controlar el trabajo de cada vendedor.
function kpisVendedor(vend,desde,hasta){
  var vs=D.vis.filter(function(v){return v.vend===vend&&v.fecha>=desde&&v.fecha<=hasta;});
  var ventas=pedidosTomadosEn(pedidosDeVendedor(vend),desde,hasta).length;
  var conVenta=vs.filter(visitaConVenta).length;
  var diasTrab={};vs.forEach(function(v){diasTrab[v.fecha]=true;});
  var nDias=Object.keys(diasTrab).length;
  // Dias habiles del periodo sin ninguna actividad
  var sinAct=0;var d=new Date(desde+'T12:00:00');var fin=new Date(hasta+'T12:00:00');var hoyS=today();
  while(d<=fin){
    var ds=fechaLocal(d);
    if(d.getDay()>=1&&d.getDay()<=5&&ds<=hoyS&&!diasTrab[ds])sinAct++;
    d.setDate(d.getDate()+1);
  }
  return{visitas:vs.length,ventas:ventas,conVenta:conVenta,efect:vs.length?Math.round(conVenta/vs.length*100):0,prom:nDias?(vs.length/nDias).toFixed(1):'0',diasTrab:nDias,sinAct:sinAct};
}
function panelControlHTML(vend,desde,hasta){
  var k=kpisVendedor(vend,desde,hasta);
  var h='<div class="card" style="margin:10px 14px">';
  h+='<div class="ct">CONTROL: '+es(vend).toUpperCase()+'</div>';
  // KPIs
  h+='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">';
  h+='<div class="sb"><div class="sn">'+k.visitas+'</div><div class="sl2">Visitas</div></div>';
  h+='<div class="sb"><div class="sn" style="color:'+(k.efect>=30?'var(--green)':k.efect>=15?'var(--orange)':'var(--red)')+'">'+k.efect+'%</div><div class="sl2">Efectividad</div></div>';
  h+='<div class="sb"><div class="sn">'+k.prom+'</div><div class="sl2">Visitas/dia trab.</div></div>';
  h+='<div class="sb"><div class="sn" style="color:'+(k.sinAct===0?'var(--green)':k.sinAct<=2?'var(--orange)':'var(--red)')+'">'+k.sinAct+'</div><div class="sl2">Dias habiles sin actividad</div></div>';
  h+='</div>';
  // Comparativa semana actual vs anterior
  var lun=new Date();var dow=lun.getDay()===0?6:lun.getDay()-1;lun.setDate(lun.getDate()-dow);
  var lunS=fechaLocal(lun);
  var lunAnt=new Date(lun);lunAnt.setDate(lunAnt.getDate()-7);var lunAntS=fechaLocal(lunAnt);
  var domAnt=new Date(lun);domAnt.setDate(domAnt.getDate()-1);var domAntS=fechaLocal(domAnt);
  var kAct=kpisVendedor(vend,lunS,today());
  var kAnt=kpisVendedor(vend,lunAntS,domAntS);
  function flecha(a,b){if(a>b)return '<span style="color:var(--green)">&#9650; +'+(a-b)+'</span>';if(a<b)return '<span style="color:var(--red)">&#9660; '+(a-b)+'</span>';return '<span style="color:var(--muted)">=</span>';}
  h+='<div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:6px">ESTA SEMANA VS. LA ANTERIOR</div>';
  h+='<div style="display:flex;gap:16px;flex-wrap:wrap;font-size:13px;margin-bottom:14px">';
  h+='<div>Visitas: <b>'+kAct.visitas+'</b> '+flecha(kAct.visitas,kAnt.visitas)+' <span style="color:var(--muted);font-size:11px">(ant: '+kAnt.visitas+')</span></div>';
  h+='<div>Pedidos: <b>'+kAct.ventas+'</b> '+flecha(kAct.ventas,kAnt.ventas)+' <span style="color:var(--muted);font-size:11px">(ant: '+kAnt.ventas+')</span></div>';
  h+='<div>Efectividad: <b>'+kAct.efect+'%</b> '+flecha(kAct.efect,kAnt.efect)+' <span style="color:var(--muted);font-size:11px">(ant: '+kAnt.efect+'%)</span></div>';
  h+='</div>';
  // Grilla dia por dia del periodo (ultimos 14 dias habiles como maximo visual)
  h+='<div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:6px">DIA POR DIA</div>';
  h+='<div style="display:flex;gap:4px;flex-wrap:wrap">';
  var dd=new Date(hasta+'T12:00:00');var celdas=[];var hoyS2=today();
  while(celdas.length<14&&fechaLocal(dd)>=desde){
    var ds2=fechaLocal(dd);
    if(dd.getDay()>=1&&dd.getDay()<=5&&ds2<=hoyS2){
      var vsD=D.vis.filter(function(v){return v.vend===vend&&v.fecha===ds2;});
      var venD=vsD.filter(visitaConVenta).length+pedidosTomadosEn(pedidosDeVendedor(vend),ds2,ds2).length;
      var col=(vsD.length===0&&!venD)?'var(--red)':venD>0?'var(--green)':'var(--orange)';
      var nom=dd.toLocaleDateString('es-AR',{weekday:'short',day:'numeric'});
      celdas.push('<div onclick="verDiaVendedor(\''+es(vend)+'\',\''+ds2+'\')" style="cursor:pointer;background:var(--s2);border:1px solid '+col+';border-radius:8px;padding:6px 8px;text-align:center;min-width:52px"><div style="font-size:9px;color:var(--muted)">'+nom+'</div><div style="font-size:13px;font-weight:800;color:'+col+'">'+vsD.length+'</div><div style="font-size:9px;color:var(--muted)">'+venD+' vta'+(venD!==1?'s':'')+'</div></div>');
    }
    dd.setDate(dd.getDate()-1);
  }
  h+=celdas.reverse().join('');
  h+='</div>';
  h+='<div style="font-size:10px;color:var(--muted);margin-top:6px">Verde: con pedido &middot; Naranja: visitas sin pedido &middot; Rojo: sin actividad &middot; Toca un dia para ver el detalle</div>';
  h+='</div>';
  return h;
}
function verDiaVendedor(vend,fecha){
  var vs=D.vis.filter(function(v){return v.vend===vend&&v.fecha===fecha;});
  var nom=new Date(fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  var h='';
  if(!vs.length)h='<div class="empty">Sin visitas registradas ese dia</div>';
  vs.forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    h+='<div class="vh" style="border-left:3px solid '+(visitaConVenta(v)?'var(--green)':'var(--border)')+'">';
    h+='<div class="vhd">'+es(c?c.nm:'?')+'</div>';
    h+='<div class="vhr">'+(visitaConVenta(v)?'Venta realizada'+(v.tipo==='prospecto'?' (prospecto)':''):v.tipo==='prospecto'?'Visita a prospecto':'Sin venta')+'</div>';
    if(v.nt)h+='<div class="vhx" style="font-style:italic">'+es(v.nt)+'</div>';
    h+='</div>';
  });
  oMod(es(vend)+' - '+nom.charAt(0).toUpperCase()+nom.slice(1),h);
}
function renderGV(){
  var vendedores=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var hoy=today();
  // Barra de filtros
  var h='<div style="padding:10px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  // Fila 1: período + vendedor
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
  [{k:'h',l:'Hoy'},{k:'7d',l:'7 dias'},{k:'30d',l:'30 dias'},{k:'mes',l:'Este mes'},{k:'all',l:'Todas'},{k:'rng',l:'Rango'}].forEach(function(p){
    h+='<span class="fb'+(gVF.per===p.k?' on':'')+'" onclick="gVF.per=\''+p.k+'\';renderGV()" style="font-size:11px">'+p.l+'</span>';
  });
  h+='</div>';
  // Rango personalizado
  if(gVF.per==='rng'){
    h+='<div style="display:flex;gap:8px;margin-bottom:8px;align-items:center">';
    h+='<input type="date" class="fi" id="vDesde" value="'+es(gVF.desde)+'" oninput="gVF.desde=this.value;renderGV()" style="flex:1;margin:0;padding:7px 10px;font-size:12px">';
    h+='<span style="color:var(--muted);font-size:12px">a</span>';
    h+='<input type="date" class="fi" id="vHasta" value="'+es(gVF.hasta||hoy)+'" oninput="gVF.hasta=this.value;renderGV()" style="flex:1;margin:0;padding:7px 10px;font-size:12px">';
    h+='</div>';
  }
  // Fila 2: vendedor + resultado
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
  h+='<select onchange="gVF.vend=this.value;renderGV()" style="background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer"><option value="">Todos los vendedores</option>';
  vendedores.forEach(function(u){h+='<option value="'+es(u.n)+'"'+(gVF.vend===u.n?' selected':'')+'>'+es(u.n)+'</option>';});
  h+='</select>';
  h+='<select onchange="gVF.res=this.value;renderGV()" style="background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer"><option value="">Todo resultado</option><option value="venta"'+(gVF.res==='venta'?' selected':'')+'>Con venta</option><option value="sinventa"'+(gVF.res==='sinventa'?' selected':'')+'>Sin venta</option><option value="prospecto"'+(gVF.res==='prospecto'?' selected':'')+'>Visita prospecto</option></select>';
  h+='<select onchange="gVF.tipNeg=this.value;renderGV()" style="background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer"><option value="">Tipo de negocio</option>';
  (D.cfg.tipos||[]).forEach(function(t){h+='<option value="'+es(t)+'"'+(gVF.tipNeg===t?' selected':'')+'>'+es(t)+'</option>';});
  h+='</select>';
  h+='<select onchange="gVF.eta=this.value;renderGV()" style="background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer"><option value="">Etapa embudo</option>';
  ET.concat(SA).forEach(function(e){h+='<option value="'+es(e)+'"'+(gVF.eta===e?' selected':'')+'>'+es(e)+'</option>';});
  h+='</select>';
  h+='</div>';
  // Búsqueda texto + exportar
  h+='<div style="display:flex;gap:6px;align-items:center">';
  h+='<div class="srch" style="flex:1;margin:0"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="text" placeholder="Buscar cliente..." value="'+es(gVF.q)+'" oninput="gVF.q=this.value;renderGV()" style="background:none;border:none;outline:none;color:var(--text);font-size:13px;font-family:inherit;width:100%"></div>';
  h+='<button class="sm" onclick="gVF={per:\'30d\',vend:\'\',res:\'\',tipNeg:\'\',prov:\'\',eta:\'\',q:\'\',desde:\'\',hasta:\'\'};renderGV()" style="font-size:11px">Limpiar</button>';
  h+='<button class="sm g" onclick="expCSV()">Excel</button>';
  if(gVF.vend){h+='<button class="sm" onclick="abrirInformeVendedor(\''+es(gVF.vend)+'\')" style="color:var(--cyan)">Informe completo</button>';}
  h+='</div></div>';
  // Panel de control: del vendedor elegido (global o local), o comparativa de todos
  var perCtl=(function(){var hoy2=today();var d30=new Date();d30.setDate(d30.getDate()-30);
    if(gVF.per==='h')return{desde:hoy2,hasta:hoy2};
    if(gVF.per==='7d'){var d7=new Date();d7.setDate(d7.getDate()-7);return{desde:fechaLocal(d7),hasta:hoy2};}
    if(gVF.per==='mes')return{desde:hoy2.slice(0,7)+'-01',hasta:hoy2};
    if(gVF.per==='rng'&&gVF.desde)return{desde:gVF.desde,hasta:gVF.hasta||hoy2};
    return{desde:fechaLocal(d30),hasta:hoy2};})();
  var vendCtl=gVendSel||gVF.vend;
  if(vendCtl){
    h+=panelControlHTML(vendCtl,perCtl.desde,perCtl.hasta);
  } else {
    // Comparativa rapida de todos los vendedores (clickeable para ver el panel completo)
    h+='<div class="card" style="margin:10px 14px"><div class="ct">CONTROL RAPIDO (toca un vendedor)</div>';
    vendedores.forEach(function(u){
      var k=kpisVendedor(u.n,perCtl.desde,perCtl.hasta);
      h+='<div class="sr" style="cursor:pointer" onclick="setVendGlobal(\''+es(u.n)+'\')">';
      h+='<div style="flex:1;font-size:13px;font-weight:700">'+es(u.n)+'</div>';
      h+='<div style="display:flex;gap:14px;font-size:12px">';
      h+='<span>'+k.visitas+' vis.</span><span style="color:var(--green)">'+k.ventas+' vtas.</span>';
      h+='<span style="color:'+(k.efect>=30?'var(--green)':k.efect>=15?'var(--orange)':'var(--red)')+'">'+k.efect+'%</span>';
      h+='<span style="color:'+(k.sinAct===0?'var(--green)':'var(--red)')+'">'+k.sinAct+' sin act.</span>';
      h+='</div></div>';
    });
    h+='</div>';
  }
  // Aplicar filtros (el filtro global de vendedor prevalece sobre todo)
  var vs=visGlobal().slice().reverse();
  var desde,hasta=hoy;
  if(gVF.per==='h'){desde=hoy;}
  else if(gVF.per==='7d'){var d7=new Date();d7.setDate(d7.getDate()-7);desde=fechaLocal(d7);}
  else if(gVF.per==='30d'){var d30=new Date();d30.setDate(d30.getDate()-30);desde=fechaLocal(d30);}
  else if(gVF.per==='mes'){desde=hoy.slice(0,7)+'-01';}
  else if(gVF.per==='rng'){desde=gVF.desde;hasta=gVF.hasta||hoy;}
  if(desde)vs=vs.filter(function(v){return v.fecha>=desde&&v.fecha<=hasta;});
  if(gVF.vend)vs=vs.filter(function(v){return v.vend===gVF.vend;});
  if(gVF.res==='venta')vs=vs.filter(function(v){return visitaConVenta(v);});
  else if(gVF.res==='sinventa')vs=vs.filter(visitaSinVenta);
  else if(gVF.res==='prospecto')vs=vs.filter(function(v){return v.tipo==='prospecto';});
  if(gVF.tipNeg||gVF.prov||gVF.eta||gVF.bar||gVF.comp){
    vs=vs.filter(function(v){
      var c=D.cli.find(function(x){return x.id===v.cid;});
      if(!c)return false;
      if(gVF.tipNeg&&c.tipo!==gVF.tipNeg)return false;
      if(gVF.prov&&c.prov!==gVF.prov)return false;
      if(gVF.eta&&c.etapaEmbudo!==gVF.eta)return false;
      if(gVF.bar&&c.bar!==gVF.bar)return false;
      if(gVF.comp&&!(c.comp&&c.comp.includes(gVF.comp)))return false;
      return true;
    });
  }
  if(gVF.q){var q=gVF.q.toLowerCase();vs=vs.filter(function(v){var c=D.cli.find(function(x){return x.id===v.cid;});return c&&((c.nm||'').toLowerCase().includes(q)||(c.fan||'').toLowerCase().includes(q));});}
  // Resultado
  var ventas=vs.filter(function(v){return visitaConVenta(v);}).length;
  var sinventa=vs.filter(visitaSinVenta).length;
  h+='<div style="display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid var(--border);flex-wrap:wrap">';
  h+='<span style="font-size:11px;font-weight:700;color:var(--muted)">'+vs.length+' VISITAS</span>';
  h+='<span style="font-size:11px;color:var(--green)">'+ventas+' con venta</span>';
  h+='<span style="font-size:11px;color:var(--red)">'+sinventa+' sin venta</span>';
  if(vs.length>0)h+='<span style="font-size:11px;color:var(--cyan);margin-left:auto">'+Math.round(ventas/vs.length*100)+'% conversion</span>';
  h+='</div>';
  if(!vs.length){h+='<div class="empty">Sin visitas con los filtros actuales</div>';document.getElementById('gVB').innerHTML=h;return;}
  vs.forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    var res=visitaConVenta(v)?'VENTA':v.tipo==='prospecto'?'Prospecto':'Sin venta';
    var col=visitaConVenta(v)?'var(--green)':v.tipo==='prospecto'?'var(--orange)':'var(--red)';
    h+='<div class="vh" style="cursor:pointer" onclick="'+(c?'aFicha(\''+c.id+'\')':'')+'">';
    h+='<div style="display:flex;justify-content:space-between;align-items:center">';
    h+='<div class="vhd">'+fmt(v.fecha)+(v.vend?' · <span style="color:var(--cyan)">'+es(v.vend)+'</span>':'')+'</div>';
    h+='<span style="font-size:10px;font-weight:700;color:'+col+'">'+res+'</span></div>';
    h+='<div class="vhr">'+es(c?c.nm:'?')+(c&&c.fan&&c.fan.trim().toLowerCase()!==(c.nm||'').trim().toLowerCase()?' · <span style="color:var(--cyan);font-weight:700">'+es(c.fan)+'</span>':'')+(c&&c.tipo?' · '+es(c.tipo):'')+'</div>';
    if(c&&c.ciu)h+='<div class="vhx">'+es(c.ciu)+(c.bar?' · '+es(c.bar):'')+'</div>';
    if(v.vendio===false&&v.razones)h+='<div class="vhx" style="color:var(--red)">Motivo: '+es(Array.isArray(v.razones)?v.razones.join(', '):v.razones)+'</div>';
    if(v.nt)h+='<div class="vhx" style="font-style:italic">'+es(v.nt)+'</div>';
    h+='</div>';
  });
  document.getElementById('gVB').innerHTML=h;
}
function sGVF(f){gVF.per=f;renderGV();}
function expCSV(){
  var vs=D.vis.slice().reverse();
  var filas=[['Fecha','Vendedor','Cliente','Tipo negocio','Ciudad','Barrio','Tipo visita','Venta','Motivo','Etapa embudo','Notas']];
  vs.forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    var m=v.razones?(Array.isArray(v.razones)?v.razones.join('; '):v.razones):'';
    filas.push([v.fecha,v.vend||'',(c?c.nm:'?'),(c?c.tipo||'':''),(c?c.ciu||'':''),(c?c.bar||'':''),v.tipo||'',visitaConVenta(v)?'SI':v.vendio===false?'NO':'',m,v.eta||c&&c.etapaEmbudo||'',v.nt||'']);
  });
  descargarXLSX(filas,'visitas_'+today()+'.xlsx');
  toast('Excel exportado ('+vs.length+' visitas)','ok');
}

// ── INFORME INDIVIDUAL POR VENDEDOR ───────────────────────────────────
var infVendPer='mes'; // periodo por defecto del informe individual
function abrirInformeVendedor(vend){
  infVendPer=infVendPer||'mes';
  _renderInformeVendedor(vend);
}
function _renderInformeVendedor(vend){
  var hoy=today();var hoyD=new Date();
  // Calcular rango segun periodo
  var desde;
  if(infVendPer==='sem'){var dl=new Date();dl.setDate(dl.getDate()-(dl.getDay()===0?6:dl.getDay()-1));desde=fechaLocal(dl);}
  else if(infVendPer==='mes'){desde=hoy.slice(0,7)+'-01';}
  else if(infVendPer==='ano'){desde=hoy.slice(0,4)+'-01-01';}
  else{desde='2000-01-01';}
  // Datos del vendedor
  var misCli=D.cli.filter(function(c){return c.vend===vend&&!c.eliminado;});
  var misVis=D.vis.filter(function(v){return v.vend===vend;});
  var misVisP=misVis.filter(function(v){return v.fecha>=desde;});
  var misCom=D.com.filter(function(co){
    var c=D.cli.find(function(x){return x.id===co.cid;});
    return c&&c.vend===vend;
  });
  var prosT=misCli.filter(function(c){return c.esP;});
  var cliT=misCli.filter(function(c){return !c.esP;});
  var prosNuevos=contactosNuevosEn(misCli,desde,today());
  var conv=convertidosEn(cliT,desde,today());
  var ventasP=pedidosTomadosEn(pedidosDeVendedor(vend),desde,today());
  var cliVisP=cliT.filter(function(c){return misVisP.some(function(v){return v.cid===c.id;});});
  var cliNoVis=cliT.filter(function(c){return !c.ul||dias(c.ul)>30;});
  var comP=misCom.filter(function(co){return co.fe>=desde;});
  var comAct=misCom.filter(comVigente);
  var tasaConv=prosT.length>0?Math.round(conv.length/prosT.length*100):0;
  // Causas de pérdida
  var noVentaVis=misVisP.filter(function(v){return v.vendio===false&&v.razones;});
  var causas={};
  noVentaVis.forEach(function(v){var rs=Array.isArray(v.razones)?v.razones:[v.razones];rs.forEach(function(r){if(r)causas[r]=(causas[r]||0)+1;});});
  var causasArr=Object.keys(causas).map(function(k){return{k:k,n:causas[k]};}).sort(function(a,b){return b.n-a.n;});
  // Construir modal
  var h='';
  // Selector de período
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">';
  [{k:'sem',l:'Esta semana'},{k:'mes',l:'Este mes'},{k:'ano',l:'Este año'},{k:'todo',l:'Todo'}].forEach(function(p){
    h+='<span class="fb'+(infVendPer===p.k?' on':'')+'" onclick="infVendPer=\''+p.k+'\';_renderInformeVendedor(\''+es(vend)+'\')" style="font-size:11px">'+p.l+'</span>';
  });
  h+='<button class="sm g" onclick="expCSVVendedor(\''+es(vend)+'\')" style="margin-left:auto;font-size:11px">Exportar Excel</button>';
  h+='</div>';
  // KPIs principales
  h+='<div class="ct" style="margin-bottom:8px">RESUMEN DEL PERÍODO</div>';
  h+='<div class="sg" style="margin-bottom:14px">';
  [{n:misVisP.length,l:'Visitas',c:'var(--cyan)'},{n:ventasP.length,l:'Pedidos',c:'var(--green)'},{n:prosNuevos.length,l:'Prospectos nuevos',c:'var(--orange)'},{n:conv.length,l:'Conversiones',c:'var(--purple)'},{n:comP.length,l:'Comodatos firmados',c:'var(--yellow)'}].forEach(function(k){
    h+='<div class="sb"><div class="sn" style="color:'+k.c+'">'+k.n+'</div><div class="sl2">'+k.l+'</div></div>';
  });
  h+='</div>';
  // KPIs de cartera total
  h+='<div class="ct" style="margin-bottom:8px">CARTERA TOTAL</div>';
  h+='<div class="sg" style="margin-bottom:14px">';
  [{n:cliT.length,l:'Clientes activos',c:'var(--green)'},{n:prosT.length,l:'Prospectos',c:'var(--orange)'},{n:cliVisP.length,l:'Clientes visitados',c:'var(--cyan)'},{n:cliNoVis.length,l:'Sin visita +30d',c:'var(--red)'},{n:comAct.length,l:'Comodatos activos',c:'var(--yellow)'},{n:tasaConv,l:'% Conversión',c:'var(--purple)'}].forEach(function(k){
    h+='<div class="sb"><div class="sn" style="color:'+k.c+'">'+k.n+(k.l.includes('%')?'%':'')+'</div><div class="sl2">'+k.l+'</div></div>';
  });
  h+='</div>';
  // Embudo
  h+='<div class="ct" style="margin-bottom:8px">EMBUDO</div>';
  var totalEmb=misCli.length||1;
  ET.concat(SA).forEach(function(et){
    var n=misCli.filter(function(c){return c.etapaEmbudo===et;}).length;if(!n)return;
    var col=EC[et]||'var(--muted)';
    h+='<div class="br" style="margin-bottom:4px"><div class="bl">'+es(et)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(n/totalEmb*100)+'%;background:'+col+'"></div></div><div class="bv">'+n+'</div></div>';
  });
  // Causas de no venta
  if(causasArr.length){
    h+='<div class="ct" style="margin:12px 0 8px">CAUSAS DE NO VENTA</div>';
    var mxc=causasArr[0].n;
    causasArr.slice(0,5).forEach(function(x){h+='<div class="br"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxc*100)+'%;background:var(--red)"></div></div><div class="bv">'+x.n+'</div></div>';});
  }
  // Clientes sin visitar
  if(cliNoVis.length){
    h+='<div class="ct" style="margin:12px 0 8px">CLIENTES SIN VISITA +30 DIAS</div>';
    cliNoVis.slice(0,5).forEach(function(c){
      h+='<div class="vh"><div class="vhd">'+es(c.nm)+'</div><div class="vhx">Ultima visita: '+fmt(c.ul)+'</div></div>';
    });
    if(cliNoVis.length>5)h+='<div style="font-size:12px;color:var(--muted);padding:6px 0">... y '+(cliNoVis.length-5)+' mas</div>';
  }
  // Actividad semanal (últimas 4 semanas)
  h+='<div class="ct" style="margin:12px 0 8px">ACTIVIDAD SEMANAL (ultimas 4 semanas)</div>';
  for(var w=3;w>=0;w--){
    var wStart=new Date();wStart.setDate(wStart.getDate()-((wStart.getDay()===0?6:wStart.getDay()-1)+w*7));
    var wEnd=new Date(wStart);wEnd.setDate(wStart.getDate()+6);
    var ws=fechaLocal(wStart);var we=fechaLocal(wEnd);
    var visW=misVis.filter(function(v){return v.fecha>=ws&&v.fecha<=we;});
    var ventW=pedidosTomadosEn(pedidosDeVendedor(vend),ws,we);
    h+='<div class="br"><div class="bl" style="font-size:11px">'+wStart.toLocaleDateString('es-AR',{day:'numeric',month:'short'})+'</div><div class="bt"><div class="bf" style="width:'+(visW.length?Math.min(Math.round(visW.length/10*100),100):0)+'%;background:var(--cyan)"></div></div><div class="bv">'+visW.length+'</div><div style="font-size:10px;color:var(--green);width:40px;text-align:right">'+ventW.length+' vta</div></div>';
  }
  document.getElementById('mB').innerHTML=h;
}
function expCSVVendedor(vend){
  var misVis=D.vis.filter(function(v){return v.vend===vend;});
  var filas=[['Fecha','Cliente','Tipo negocio','Ciudad','Tipo visita','Venta','Motivo','Etapa embudo','Notas']];
  misVis.forEach(function(v){
    var c=D.cli.find(function(x){return x.id===v.cid;});
    var m=v.razones?(Array.isArray(v.razones)?v.razones.join('; '):v.razones):'';
    filas.push([v.fecha,(c?c.nm:'?'),(c?c.tipo||'':''),(c?c.ciu||'':''),v.tipo||'',visitaConVenta(v)?'SI':v.vendio===false?'NO':'',m,v.eta||c&&c.etapaEmbudo||'',v.nt||'']);
  });
  descargarXLSX(filas,'informe_'+vend+'_'+today()+'.xlsx');
  toast('Excel de '+vend+' exportado','ok');
}

// GERENTE COMODATOS
var gCoF2='act';
function renderGCo(){
  document.getElementById('gCoF').innerHTML=['pend','act','ret','cae','all'].map(function(f){return '<span class="fb'+(gCoF2===f?' on':'')+'" onclick="sGCoF(\''+f+'\')">'+(f==='pend'?'Pendientes':f==='act'?'Activos':f==='ret'?'Retirados':f==='cae'?'Caidos':'Todos')+'</span>';}).join('');
  var cs=D.com.slice();
  if(gVendSel){var idsV={};cliGlobal().forEach(function(c){idsV[c.id]=true;});cs=cs.filter(function(co){return idsV[co.cid];});}

  // Contador hacia la meta: activos + en camino
  var nAct=cs.filter(function(co){return estadoComodato(co)==='activo';}).length;
  var nFirm=cs.filter(function(co){return estadoComodato(co)==='por_firmar';}).length;
  var nEntr=cs.filter(function(co){return estadoComodato(co)==='por_entregar';}).length;
  var meta=(D.cfg&&D.cfg.metaFreezers)||80;
  var enCamino=nAct+nFirm+nEntr;
  var h='';
  h+='<div style="padding:12px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  h+='<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">';
  h+='<div><div style="font-size:24px;font-weight:800;color:var(--green)">'+nAct+'</div><div style="font-size:10px;color:var(--muted)">ACTIVOS</div></div>';
  h+='<div style="font-size:20px;color:var(--muted)">+</div>';
  h+='<div><div style="font-size:24px;font-weight:800;color:#22d3ee">'+nEntr+'</div><div style="font-size:10px;color:var(--muted)">POR ENTREGAR</div></div>';
  h+='<div style="font-size:20px;color:var(--muted)">+</div>';
  h+='<div><div style="font-size:24px;font-weight:800;color:#fbbf24">'+nFirm+'</div><div style="font-size:10px;color:var(--muted)">POR FIRMAR</div></div>';
  h+='<div style="margin-left:auto;text-align:right"><div style="font-size:24px;font-weight:800">'+enCamino+' / '+meta+'</div><div style="font-size:10px;color:var(--muted)">EN CAMINO A LA META</div></div>';
  h+='</div>';
  var pct=Math.min(Math.round(enCamino/meta*100),100);
  h+='<div style="height:8px;background:var(--s2);border-radius:4px;overflow:hidden;margin-top:10px"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,#fbbf24,#22d3ee,#4ade80);border-radius:4px"></div></div>';
  h+='</div>';

  // Filtrado segun la solapa
  var lista=cs;
  if(gCoF2==='pend')lista=cs.filter(function(co){var e=estadoComodato(co);return e==='por_firmar'||e==='por_entregar';});
  else if(gCoF2==='act')lista=cs.filter(function(co){return estadoComodato(co)==='activo';});
  else if(gCoF2==='ret')lista=cs.filter(function(co){return estadoComodato(co)==='ret';});
  else if(gCoF2==='cae')lista=cs.filter(function(co){return estadoComodato(co)==='cancel';});

  // Orden: primero por firmar, luego por entregar, luego activos, luego retirados; dentro por fecha
  var ordenEst={por_firmar:0,por_entregar:1,activo:2,ret:3,cancel:4};
  lista.sort(function(a,b){
    var ea=ordenEst[estadoComodato(a)],eb=ordenEst[estadoComodato(b)];
    if(ea!==eb)return ea-eb;
    return (a.fe||'').localeCompare(b.fe||'');
  });

  if(!lista.length){h+='<div class="empty">Sin comodatos en esta vista</div>';document.getElementById('gCoB').innerHTML=h;return;}

  var hoyS=today();
  var estadoAnterior=null;
  lista.forEach(function(co){
    var e=estadoComodato(co);
    // Encabezado de seccion cuando cambia el estado
    if(e!==estadoAnterior){
      var titulos={por_firmar:'⏳ POR FIRMAR',por_entregar:'📦 POR ENTREGAR',activo:'✅ ACTIVOS',ret:'❌ RETIRADOS',cancel:'⛔ ACUERDOS CAIDOS'};
      h+='<div style="padding:12px 14px 6px;font-size:12px;font-weight:800;color:'+colorEstadoCom(e)+'">'+titulos[e]+'</div>';
      estadoAnterior=e;
    }
    var vencido=(e==='por_firmar'||e==='por_entregar')&&co.fe&&co.fe<hoyS;
    h+='<div class="cc"'+(vencido?' style="border-left:3px solid var(--red)"':'')+'><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700">'+es(co.cnm||'?')+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">'+(co.nro?'Freezer #'+es(co.nro):'Sin N° asignado')+(co.marca?' · '+es(co.marca):'')+'</div>';
    // Fecha segun estado
    if(e==='por_firmar')h+='<div style="font-size:11px;color:'+(vencido?'var(--red)':'var(--muted)')+';margin-top:2px">'+(vencido?'⚠ Vencido - volver a buscar firma: ':'Volver a buscar firma: ')+fmt(co.fe)+'</div>';
    else if(e==='por_entregar')h+='<div style="font-size:11px;color:'+(vencido?'var(--red)':'var(--muted)')+';margin-top:2px">'+(vencido?'⚠ Entrega vencida: ':'Entrega pactada: ')+fmt(co.fe)+'</div>';
    else if(e==='activo')h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Entregado: '+fmt(co.fe)+'</div>';
    else if(e==='cancel')h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Se cayo el '+fmt(co.fcancel)+(co.motivoCancel?' · '+es(co.motivoCancel):'')+'</div>';
    else h+='<div style="font-size:11px;color:var(--muted);margin-top:2px">Entrega: '+fmt(co.fe)+(co.fr?' · Retiro: '+fmt(co.fr):'')+'</div>';
    h+='</div><span class="tg" style="background:rgba('+h2r(colorEstadoCom(e))+',.15);color:'+colorEstadoCom(e)+'">'+labelEstadoCom(e)+'</span></div>';
    // Botones segun estado
    h+='<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
    if(e==='por_firmar')h+='<button class="sm g" onclick="avanzarComodato(\''+co.id+'\',\'por_entregar\')">✍ Marcar firmado</button>';
    if(e==='por_entregar')h+='<button class="sm g" onclick="avanzarComodato(\''+co.id+'\',\'activo\')">📦 Marcar entregado</button>';
    if(e==='activo')h+='<button class="sm" onclick="retCo(\''+co.id+'\')" style="color:var(--orange)">Registrar retiro</button>';
    if(e==='por_firmar'||e==='por_entregar')h+='<button class="sm" onclick="caerComodato(\''+co.id+'\')" style="color:var(--muted)">Se cayo el acuerdo</button>';
    if(e==='cancel')h+='<button class="sm g" onclick="revivirComodato(\''+co.id+'\')">Volver a ponerlo en juego</button>';
    if(e!=='ret'&&e!=='cancel')h+='<button class="sm" onclick="editarPendiente(\''+co.id+'\')" style="color:var(--cyan)">Editar</button>';
    h+='<button class="sm rd" onclick="delCo(\''+co.id+'\')">Eliminar</button>';
    h+='</div>';
    h+='</div>';
  });
  document.getElementById('gCoB').innerHTML=h;
}
// Refresca la vista de comodatos que este activa (admin o vendedor)
function refrescarComodatos(){
  if(document.getElementById('sGCo')&&document.getElementById('sGCo').classList.contains('on')){renderGCo();}
  if(document.getElementById('sVCo')&&document.getElementById('sVCo').classList.contains('on')){renderVCo();}
}
function sGCoF(f){gCoF2=f;renderGCo();}
// Avanza un comodato al siguiente estado. Al entregar, el cliente pasa a Cliente Activo.
function avanzarComodato(id,nuevoEstado){
  if(soloLectura())return;
  var co=D.com.find(function(x){return x.id===id;});if(!co)return;
  if(nuevoEstado==='por_entregar'){
    // Al firmar, pedir N° de freezer si no lo tiene y fecha de entrega
    var nro=co.nro||'';
    var f=prompt('Fecha de entrega pactada (dejar vacio = a coordinar).\\nFormato: AAAA-MM-DD',fechaLocal());
    if(f===null)return; // cancelo
    co.estado='por_entregar';
    co.ff=fechaLocal();   // fecha de firma
    if(f)co.fe=f;
    logEvento('comodato',co.cid,co.cnm||'?','Comodato firmado, pendiente de entrega','por_firmar','por_entregar');
    toast('Marcado como firmado','ok');
    // Se firma y se toma el pedido: la carga inicial baja junto con el freezer
    if(D.cli.some(function(x){return x.id===co.cid;})&&!D.ped.some(function(x){return x.cid===co.cid&&estadoPedido(x)==='tomado';})&&
       confirm('Comodato firmado.\n\n¿Le tomás la carga inicial ahora?\nQueda como pedido tomado y baja junto con el freezer.')){
      fsSetComodato(co);
      refrescarComodatos();
      abrirPedido(co.cid);
      return;
    }
  } else if(nuevoEstado==='activo'){
    if(!co.nro){
      var n=prompt('N° del freezer que se entrega:');
      if(n===null)return;
      if(!n.trim()){toast('Necesitas el N° de freezer para entregar','err');return;}
      co.nro=n.trim();
    }
    co.estado='activo';
    co.fe=fechaLocal(); // fecha real de entrega
    // El cliente pasa a Cliente Activo (ahora si tiene freezer funcionando).
    // La carga inicial NO se da por hecha aca: es un pedido como cualquier
    // otro, que se toma en su dia y se entrega el miercoles.
    var c=D.cli.find(function(x){return x.id===co.cid;});
    var _conv=false;
    if(c){
      if(c.esP){_conv=true;c.fAlta=co.fe;}
      c.esP=false;c.etapaEmbudo='Cliente Activo';
      fsSetContacto(c);
      registrarGestionAuto(c,co.fe,'entrega_freezer',{det:co.nro?'#'+co.nro:''});   // v9.23: la entrega del freezer cuenta como visita
    }
    var _pendCom=D.ped.some(function(x){return x.cid===co.cid&&estadoPedido(x)==='tomado';});
    // Si tambien se entrega el pedido, los datos de alta se piden despues de la entrega
    if(_conv){if(_pendCom)_altaDespuesDeEntrega=co.cid;else pedirDatosAlta(co.cid);}
    logEvento('comodato',co.cid,co.cnm||'?','Freezer entregado · #'+co.nro+' · la carga inicial cuenta como primer pedido','por_entregar','activo');
    toast('Freezer entregado. Cliente activado','ok');
    // Freezer y pedido bajan juntos: si tiene la carga inicial tomada, se entrega tambien
    var _pend=D.ped.filter(function(x){return x.cid===co.cid&&estadoPedido(x)==='tomado';});
    if(_pend.length){
      fsSetComodato(co);
      refrescarComodatos();
      if(confirm('¿Se entregó también el pedido de '+plata(_pend[0].total)+'?')){abrirEntrega(_pend[0].id);}
      else if(_altaDespuesDeEntrega===co.cid){_altaDespuesDeEntrega='';pedirDatosAlta(co.cid);}
      return;
    }
    if(c&&confirm('No tiene la carga inicial tomada.\n\n¿Se la tomás ahora?')){
      fsSetComodato(co);
      refrescarComodatos();
      abrirPedido(co.cid);
      return;
    }
  }
  fsSetComodato(co);
  refrescarComodatos();
}
function editarPendiente(id){
  var co=D.com.find(function(x){return x.id===id;});if(!co)return;
  var e=estadoComodato(co);
  var mH=(D.cfg.marcas||[]).map(function(m){return '<option'+(co.marca===m?' selected':'')+'>'+es(m)+'</option>';}).join('');
  var lblFecha=e==='por_firmar'?'Fecha para volver a buscar firma':(e==='activo'?'Fecha de entrega':'Fecha de entrega pactada');
  var lblNro=e==='activo'?'(el que esta puesto en el local)':'(opcional hasta entregar)';
  var titulo=e==='activo'?'Editar freezer entregado':'Editar pendiente';
  oMod(titulo,'<div class="fg"><label class="fl">N° de freezer <span style="font-size:10px;color:var(--muted)">'+lblNro+'</span></label><input class="fi" id="epN" value="'+es(co.nro||'')+'" placeholder="Ej: 042"></div><div class="fg"><label class="fl">Marca</label><select class="fi" id="epM"><option value="">Seleccionar...</option>'+mH+'</select></div><div class="fg"><label class="fl">'+lblFecha+'</label><input class="fi" type="date" id="epF" value="'+es(co.fe||'')+'"></div><div class="fg"><label class="fl">Observaciones</label><textarea class="fi fta" id="epO">'+es(co.obs||'')+'</textarea></div><button class="btn" onclick="saveEditarPendiente(\''+id+'\')">Guardar</button>');
}
function saveEditarPendiente(id){
  if(soloLectura())return;
  var co=D.com.find(function(x){return x.id===id;});if(!co)return;
  var nro=document.getElementById('epN').value.trim();
  // Un freezer ya entregado no puede quedarse sin numero: es el que identifica
  // la unidad que esta fisicamente en el local.
  if(estadoComodato(co)==='activo'&&!nro){toast('Un freezer entregado necesita su N°','err');return;}
  co.nro=nro;
  co.marca=document.getElementById('epM').value;
  co.fe=document.getElementById('epF').value;
  co.obs=document.getElementById('epO').value;
  fsSetComodato(co);
  cMod();refrescarComodatos();toast('Guardado','ok');
}
// Desde la ficha en Negociacion: el cliente acordo el freezer. Segun si firmo o no,
// crea el comodato en "Por firmar" o "Por entregar" y lo suma a la lista de pendientes.
function acordoFreezer(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var mH=(D.cfg.marcas||[]).map(function(m){return '<option>'+es(m)+'</option>';}).join('');
  var h='<div style="font-size:14px;margin-bottom:14px"><b>'+es(c.nm)+'</b> acordo el freezer. Ya te lo firmo?</div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">';
  h+='<div onclick="setAcordoFirma(false)" id="afNo" style="padding:14px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-weight:800;cursor:pointer;background:var(--s2)">Todavia no<br><span style="font-size:11px;font-weight:400;color:var(--muted)">Por firmar</span></div>';
  h+='<div onclick="setAcordoFirma(true)" id="afSi" style="padding:14px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-weight:800;cursor:pointer;background:var(--s2)">Si, firmo<br><span style="font-size:11px;font-weight:400;color:var(--muted)">Por entregar</span></div>';
  h+='</div>';
  h+='<div class="fg"><label class="fl">Marca <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><select class="fi" id="afM"><option value="">Seleccionar...</option>'+mH+'</select></div>';
  h+='<div class="fg"><label class="fl" id="afFlbl">Fecha para volver a buscar firma</label><input class="fi" type="date" id="afF" value="'+fechaLocal()+'"></div>';
  h+='<div class="fg"><label class="fl">Nota <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="afO" placeholder="Ej: quiere el chico, entra la semana que viene"></div>';
  h+='<button class="btn" onclick="confirmarAcordoFreezer(\''+id+'\')">Agregar a pendientes</button>';
  oMod('Acordo freezer',h);
  setAcordoFirma(false);
}
var _acordoFirmo=false;
function setAcordoFirma(firmo){
  _acordoFirmo=firmo;
  var no=document.getElementById('afNo'),si=document.getElementById('afSi');
  if(no)no.style.borderColor=firmo?'var(--border)':'var(--cyan)';
  if(si)si.style.borderColor=firmo?'var(--cyan)':'var(--border)';
  var lbl=document.getElementById('afFlbl');
  if(lbl)lbl.textContent=firmo?'Fecha de entrega pactada':'Fecha para volver a buscar firma';
}
function confirmarAcordoFreezer(id){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var estado=_acordoFirmo?'por_entregar':'por_firmar';
  var nCom={id:uid(),cid:id,cnm:c.nm,nro:'',marca:document.getElementById('afM').value,fe:document.getElementById('afF').value,obs:document.getElementById('afO').value,ret:false,fr:'',estado:estado};
  D.com.push(nCom);
  fsSetComodato(nCom);
  logEvento('comodato',id,c.nm,'Acordo freezer · '+(estado==='por_entregar'?'firmado, por entregar':'por firmar'),'',estado);
  // Cuenta como gestion realizada hoy (visita), aunque no se haya cargado la visita aparte
  try{registrarGestionAcuerdo(c,estado);}catch(e){debugLog('error','gestion acuerdo: '+e.message);}
  cMod();
  toast('Agregado a pendientes de freezer','ok');
  // Llevar al vendedor a la pestaña Freezers para que vea el resultado sin buscarlo.
  if(D.user&&D.user.r==='vendedor'){
    vCoF2='pend';
    vGo('Co');
  } else {
    if(document.getElementById('sGCo')&&document.getElementById('sGCo').classList.contains('on'))renderGCo();
    else renderGC();
  }
}
function nuevoComodato(){
  var cH=D.cli.filter(function(c){return !c.eliminado;}).sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');}).map(function(c){return '<option value="'+c.id+'">'+es(c.nm)+(c.esP?' (prospecto)':'')+'</option>';}).join('');
  var mH=(D.cfg.marcas||[]).map(function(m){return '<option>'+es(m)+'</option>';}).join('');
  oMod('Nuevo comodato',
    '<div class="fg"><label class="fl">Cliente</label><select class="fi" id="coC"><option value="">Seleccionar...</option>'+cH+'</select></div>'+
    '<div class="fg"><label class="fl">Estado</label><select class="fi" id="coEstado" onchange="ajustarNuevoComodato()"><option value="por_firmar">Por firmar (acordó, falta firma)</option><option value="por_entregar">Por entregar (firmado, falta entrega)</option><option value="activo">Firmado y entregado</option></select></div>'+
    '<div class="fg"><label class="fl">N° de freezer <span id="coNlbl" style="font-size:10px;color:var(--muted)">(opcional hasta entregar)</span></label><input class="fi" id="coN" placeholder="Ej: 042"></div>'+
    '<div class="fg"><label class="fl">Marca</label><select class="fi" id="coM"><option value="">Seleccionar...</option>'+mH+'</select></div>'+
    '<div class="fg"><label class="fl" id="coFlbl">Fecha</label><input class="fi" type="date" id="coF" value="'+fechaLocal()+'"></div>'+
    '<div class="fg"><label class="fl">Observaciones</label><textarea class="fi fta" id="coO" placeholder="Notas..."></textarea></div>'+
    '<button class="btn" onclick="saveCo()">Guardar</button>');
  ajustarNuevoComodato();
}
// Ajusta las etiquetas del formulario segun el estado elegido
function ajustarNuevoComodato(){
  var e=document.getElementById('coEstado').value;
  var lbl=document.getElementById('coFlbl');
  var nlbl=document.getElementById('coNlbl');
  if(e==='por_firmar'){lbl.textContent='Fecha para volver a buscar firma';nlbl.textContent='(opcional hasta entregar)';}
  else if(e==='por_entregar'){lbl.textContent='Fecha de entrega pactada';nlbl.textContent='(opcional hasta entregar)';}
  else{lbl.textContent='Fecha de entrega';nlbl.textContent='(obligatorio)';}
}
function saveCo(){
  var cid=document.getElementById('coC').value;
  var nro=document.getElementById('coN').value.trim();
  var estado=document.getElementById('coEstado').value;
  if(!cid){toast('Selecciona el cliente','err');return;}
  if(estado==='activo'&&!nro){toast('Para un freezer entregado necesitas el N°','err');return;}
  var c=D.cli.find(function(x){return x.id===cid;});
  var nCom={id:uid(),cid:cid,cnm:c?c.nm:'?',nro:nro,marca:document.getElementById('coM').value,fe:document.getElementById('coF').value,obs:document.getElementById('coO').value,ret:false,fr:'',estado:estado};
  if(estado!=='por_firmar')nCom.ff=fechaLocal();
  D.com.push(nCom);
  // Si se entrega de una, el cliente pasa a activo y la carga inicial cuenta
  // como su primer pedido (baja junto con el equipo).
  if(estado==='activo'&&c){
    c.esP=false;c.etapaEmbudo='Cliente Activo';
    fsSetContacto(c);
  }
  var msgEstado={por_firmar:'acordado, pendiente de firma',por_entregar:'firmado, pendiente de entrega',activo:'firmado y entregado'}[estado];
  logEvento('comodato',cid,c?c.nm:'?','Comodato '+msgEstado+(nro?' · Freezer #'+nro:''),'',estado);
  fsSetComodato(nCom);
  cMod();renderGCo();toast('Comodato registrado ('+labelEstadoCom(estado).toLowerCase()+')','ok');
}
function retCo(id){
  if(soloLectura())return;
  var co=D.com.find(function(c){return c.id===id;});if(!co)return;
  if(!confirm('Registrar el retiro del freezer de "'+es(co.cnm||'')+'"?'))return;
  co.ret=true;co.fr=fechaLocal();
  logEvento('comodato',co.cid,co.cnm||'?','Comodato retirado · Freezer #'+(co.nro||''),'activo','retirado');
  fsSetComodato(co);
  if(document.getElementById('sGCo')&&document.getElementById('sGCo').classList.contains('on'))renderGCo();
  toast('Retiro registrado','ok');
}
function delCo(id){
  if(!confirm('Eliminar?'))return;
  D.com=D.com.filter(function(c){return c.id!==id;});
  fsDelComodato(id);
  renderGCo();toast('Eliminado','ok');
}
// ── MODULO INFORMES (INDEPENDIENTE DEL DASHBOARD) ──────────────────────
var infPer='mes';
var infMesEsp='';
function getPerInf(){
  var hoy=today();var d=new Date();var desde,hasta=hoy;
  if(infPer==='hoy')desde=hoy;
  else if(infPer==='sem'){d.setDate(d.getDate()-(d.getDay()===0?6:d.getDay()-1));desde=fechaLocal(d);}
  else if(infPer==='mes'){desde=hoy.slice(0,7)+'-01';}
  else if(infPer==='ano'){desde=hoy.slice(0,4)+'-01-01';}
  else if(infPer==='mesEsp'){
    var m=infMesEsp||hoy.slice(0,7);
    desde=m+'-01';
    var ult=new Date(Number(m.slice(0,4)),Number(m.slice(5,7)),0).getDate();
    hasta=m+'-'+String(ult).padStart(2,'0');
  }
  else{desde='2000-01-01';}
  return{desde:desde,hasta:hasta};
}
function renderGI(){
  var per=getPerInf();
  var visP=visGlobal().filter(function(v){return v.fecha>=per.desde&&v.fecha<=per.hasta;});
  var clientes=cliGlobal().filter(function(c){return !c.esP;});
  var prospectos=cliGlobal().filter(function(c){return c.esP;});
  var vendedores=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var h='';
  h+='<div class="tb"><div class="tb-t">Informes</div></div>';
  h+='<div style="padding:10px 14px 0"><button class="btn" onclick="abrirInformeVendedor()" style="margin:0">&#128196; Informe del vendedor para la junta (PDF)</button></div>';
  h+='<div style="padding:0 14px">';
  h+='<div style="display:flex;gap:6px;margin:14px 0 6px;flex-wrap:wrap">';
  [{k:'hoy',l:'Hoy'},{k:'sem',l:'Esta semana'},{k:'mes',l:'Este mes'},{k:'ano',l:'Este ano'},{k:'mesEsp',l:'Elegir mes'},{k:'todo',l:'Todo'}].forEach(function(p){
    h+='<span class="fb'+(infPer===p.k?' on':'')+'" onclick="infPer=\''+p.k+'\';renderGI()">'+p.l+'</span>';
  });
  h+='</div>';
  if(infPer==='mesEsp'){
    var mSelI=infMesEsp||today().slice(0,7);
    h+='<div style="margin-bottom:10px"><select onchange="infMesEsp=this.value;renderGI()" style="background:var(--s2);border:1px solid var(--border);color:var(--text);border-radius:20px;padding:7px 12px;font-size:12px;font-weight:600">';
    mesesConDatos().forEach(function(m){h+='<option value="'+m+'"'+(m===mSelI?' selected':'')+'>'+nombreMes(m)+'</option>';});
    h+='</select></div>';
  }

  h+=ventasMesHTML();
  h+=tomadosVsEntregadosHTML(per);
  h+=barriosHTML(per);
  h+=clasificacionHTML();
  h+=rankingFreezersHTML();
  // ── PROSPECTOS ──
  h+='<div class="card"><div class="ct">PROSPECTOS</div>';
  var prosNuevos=contactosNuevosEn(cliGlobal(),per.desde,per.hasta);
  var prosConv=convertidosEn(clientes,per.desde,per.hasta);
  var prosPerdidos=prospectos.filter(function(c){return c.etapaEmbudo==='Perdido';});
  var prosNoInteresa=prospectos.filter(function(c){return c.etapaEmbudo==='No Le Interesa';});
  var prosSinSeg=prospectos.filter(fueraDePlazo);
  var tasaConv=prospectos.length?Math.round(prosConv.length/Math.max(prospectos.length+clientes.length,1)*100):0;
  h+='<div class="sg">';
  h+='<div class="sb" onclick="abrirListaDash('+JSON.stringify(prosNuevos.map(function(c){return c.id;})).replace(/"/g,"'")+')" style="cursor:pointer"><div class="sn" style="color:var(--orange)">'+prosNuevos.length+'</div><div class="sl2">Nuevos (periodo)</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--green)">'+prosConv.length+'</div><div class="sl2">Convertidos</div></div>';
  h+='<div class="sb" onclick="abrirListaDash('+JSON.stringify(prosSinSeg.map(function(c){return c.id;})).replace(/"/g,"'")+')" style="cursor:pointer"><div class="sn" style="color:var(--red)">'+prosSinSeg.length+'</div><div class="sl2">Sin seguimiento (fuera de plazo)</div></div>';
  h+='<div class="sb"><div class="sn">'+tasaConv+'%</div><div class="sl2">Tasa conversion</div></div>';
  h+='</div>';
  h+='<div style="margin-top:10px"><div class="br"><div class="bl">Prospectos por ciudad</div></div>';
  var porCiu={};prospectos.forEach(function(c){if(c.ciu)porCiu[c.ciu]=(porCiu[c.ciu]||0)+1;});
  var ciuArr=Object.keys(porCiu).map(function(k){return{k:k,n:porCiu[k]};}).sort(function(a,b){return b.n-a.n;});
  if(ciuArr.length){var mxc=ciuArr[0].n;ciuArr.slice(0,8).forEach(function(x){h+='<div class="br"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxc*100)+'%;background:var(--orange)"></div></div><div class="bv">'+x.n+'</div></div>';});}
  h+='</div></div>';

  // ── CLIENTES ──
  h+='<div class="card"><div class="ct">CLIENTES</div>';
  var cliNuevos=clientes.filter(function(c){return c.ing>=per.desde&&c.ing<=per.hasta;});
  var cliSinVisitar=clientes.filter(function(c){return !c.ul;});
  var cliVencidos=clientes.filter(function(c){return c.ul&&dias(c.ul)>30;});
  var cliConCom=D.com.filter(comVigente).map(function(co){return co.cid;}).filter(function(id,i,a){return a.indexOf(id)===i;});
  h+='<div class="sg">';
  h+='<div class="sb"><div class="sn">'+clientes.length+'</div><div class="sl2">Total clientes</div></div>';
  h+='<div class="sb" onclick="abrirListaDash('+JSON.stringify(cliSinVisitar.map(function(c){return c.id;})).replace(/"/g,"'")+')" style="cursor:pointer"><div class="sn" style="color:var(--red)">'+cliSinVisitar.length+'</div><div class="sl2">Sin visitar nunca</div></div>';
  h+='<div class="sb" onclick="abrirListaDash('+JSON.stringify(cliVencidos.map(function(c){return c.id;})).replace(/"/g,"'")+')" style="cursor:pointer"><div class="sn" style="color:var(--orange)">'+cliVencidos.length+'</div><div class="sl2">Visita vencida +30d</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--cyan)">'+cliConCom.length+'</div><div class="sl2">Con comodato activo</div></div>';
  h+='</div></div>';

  // ── VISITAS ──
  h+='<div class="card"><div class="ct">VISITAS (PERIODO)</div>';
  var ventasP=visP.filter(function(v){return visitaConVenta(v);});
  h+='<div class="sg">';
  h+='<div class="sb"><div class="sn">'+visP.length+'</div><div class="sl2">Total visitas</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--green)">'+ventasP.length+'</div><div class="sl2">Con venta</div></div>';
  h+='</div>';
  h+='<div style="margin-top:10px">';
  vendedores.forEach(function(u){
    var vv=visP.filter(function(v){return v.vend===u.n;});
    var vt=vv.filter(function(v){return visitaConVenta(v);});
    h+='<div class="br" style="cursor:pointer" onclick="oMod(\'Informe: '+es(u.n)+'\',\'\');_renderInformeVendedor(\''+es(u.n)+'\')"><div class="bl" style="color:var(--cyan);text-decoration:underline">'+es(u.n)+'</div><div class="bt"><div class="bf" style="width:'+(visP.length?Math.round(vv.length/Math.max(visP.length,1)*100):0)+'%;background:var(--cyan)"></div></div><div class="bv">'+vv.length+'</div><div style="font-size:10px;color:var(--green);width:50px;text-align:right">'+vt.length+' vtas</div></div>';
  });
  h+='</div></div>';

  // ── EMBUDO ──
  h+='<div class="card"><div class="ct">EMBUDO COMERCIAL</div>';
  ET.forEach(function(et){
    var n=cliGlobal().filter(function(c){return c.etapaEmbudo===et;}).length;if(!n)return;
    var col=EC[et]||'var(--muted)';
    h+='<div class="br" style="cursor:pointer" onclick="abrirListaEtapa(\''+es(et)+'\')"><div class="bl">'+es(et)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(n/Math.max(D.cli.length,1)*100)+'%;background:'+col+'"></div></div><div class="bv">'+n+'</div></div>';
  });
  h+='</div>';

  // ── TIPO DE NEGOCIO ──
  h+='<div class="card"><div class="ct">RELEVAMIENTO POR TIPO DE NEGOCIO</div>';
  var porTipo={};cliGlobal().forEach(function(c){if(c.tipo)porTipo[c.tipo]=(porTipo[c.tipo]||0)+1;});
  var tipoArr=Object.keys(porTipo).map(function(k){return{k:k,n:porTipo[k]};}).sort(function(a,b){return b.n-a.n;});
  if(tipoArr.length){var mxt=tipoArr[0].n;tipoArr.forEach(function(x){h+='<div class="br" style="cursor:pointer" onclick="abrirListaTipo(\''+es(x.k)+'\')"><div class="bl">'+es(x.k)+'</div><div class="bt"><div class="bf" style="width:'+Math.round(x.n/mxt*100)+'%;background:var(--purple)"></div></div><div class="bv">'+x.n+'</div></div>';});}
  h+='</div>';

  // ── COMODATOS ──
  h+='<div class="card"><div class="ct">COMODATOS</div>';
  var comAct=D.com.filter(comVigente);
  var comRet=D.com.filter(function(co){return estadoComodato(co)==='ret';});
  var comCae=D.com.filter(function(co){return estadoComodato(co)==='cancel';});
  var comPer=D.com.filter(function(co){return co.fe>=per.desde&&co.fe<=per.hasta;});
  h+='<div class="sg">';
  h+='<div class="sb"><div class="sn" style="color:var(--green)">'+comAct.length+'</div><div class="sl2">Activos</div></div>';
  h+='<div class="sb"><div class="sn" style="color:#94a3b8">'+comCae.length+'</div><div class="sl2">Acuerdos caidos</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--red)">'+comRet.length+'</div><div class="sl2">Retirados</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--orange)">'+comPer.length+'</div><div class="sl2">Firmados (periodo)</div></div>';
  h+='</div></div>';

  // ── CLIENTES SIN VISITAR POR SEMANA/MES ──
  h+='<div class="card"><div class="ct">COBERTURA - CLIENTES SIN VISITAR</div>';
  var sv7=clientes.filter(function(c){return !c.ul||dias(c.ul)>7;}).length;
  var sv30=clientes.filter(function(c){return !c.ul||dias(c.ul)>30;}).length;
  h+='<div class="br"><div class="bl">Sin visitar hace +7 dias</div><div class="bt"><div class="bf" style="width:'+(clientes.length?Math.round(sv7/clientes.length*100):0)+'%;background:var(--orange)"></div></div><div class="bv">'+sv7+'</div></div>';
  h+='<div class="br"><div class="bl">Sin visitar hace +30 dias</div><div class="bt"><div class="bf" style="width:'+(clientes.length?Math.round(sv30/clientes.length*100):0)+'%;background:var(--red)"></div></div><div class="bv">'+sv30+'</div></div>';
  h+='</div>';

  h+='<button class="btn sec" onclick="expCSVAll()" style="margin:10px 0 24px">Exportar todos los datos a Excel</button>';
  h+='</div>';

  // ── EVOLUCION GRAFICA ──────────────────────────────────────────────
  // Barras verticales simples: visitas (cyan) y ventas (verde) por periodo
  function barrasDobles(datos,titulo){
    if(!datos.length)return '';
    var mx=Math.max.apply(null,datos.map(function(d){return d.v;}).concat([1]));
    var g='<div class="card"><div class="ct">'+titulo+'</div>';
    g+='<div style="display:flex;align-items:flex-end;gap:8px;height:130px;padding:0 4px;overflow-x:auto">';
    datos.forEach(function(d){
      g+='<div style="flex:1;min-width:44px;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end">';
      g+='<div style="font-size:10px;font-weight:700">'+d.v+'</div>';
      g+='<div style="display:flex;gap:2px;align-items:flex-end;width:100%;height:'+Math.max(Math.round(d.v/mx*80),2)+'%">';
      g+='<div style="flex:1;background:var(--cyan);border-radius:3px 3px 0 0;height:100%"></div>';
      g+='<div style="flex:1;background:var(--green);border-radius:3px 3px 0 0;height:'+(d.v?Math.round(d.s/d.v*100):0)+'%"></div>';
      g+='</div>';
      g+='<div style="font-size:9px;color:var(--muted);white-space:nowrap">'+d.l+'</div>';
      g+='<div style="font-size:9px;color:var(--green)">'+d.s+' vta'+(d.s!==1?'s':'')+'</div>';
      g+='</div>';
    });
    g+='</div><div style="font-size:10px;color:var(--muted);margin-top:8px">Barra cyan: visitas &middot; Barra verde: pedidos tomados</div></div>';
    return g;
  }
  var visBase=visGlobal();
  // Evolucion mensual (todos los meses con datos, hasta 12)
  var mm=mesesConDatos().slice(0,12).reverse();
  h+=barrasDobles(mm.map(function(m){
    var vsM=visBase.filter(function(v){return v.fecha&&v.fecha.slice(0,7)===m;});
    return{l:nombreMes(m).slice(0,3)+' '+m.slice(2,4),v:vsM.length,s:pedidosTomadosEn(pedidosAlcanceAdmin(),m+'-01',m+'-31').length};
  }),'EVOLUCION MENSUAL'+(gVendSel?' - '+es(gVendSel).toUpperCase():''));
  // Evolucion semanal (ultimas 8 semanas)
  var sems=[];
  for(var si=7;si>=0;si--){
    var lunW=new Date();var dowW=lunW.getDay()===0?6:lunW.getDay()-1;lunW.setDate(lunW.getDate()-dowW-si*7);
    var finW=new Date(lunW);finW.setDate(finW.getDate()+6);
    var dW=fechaLocal(lunW),hW=fechaLocal(finW);
    var vsW=visBase.filter(function(v){return v.fecha>=dW&&v.fecha<=hW;});
    sems.push({l:lunW.getDate()+'/'+(lunW.getMonth()+1),v:vsW.length,s:pedidosTomadosEn(pedidosAlcanceAdmin(),dW,hW).length});
  }
  h+=barrasDobles(sems,'EVOLUCION SEMANAL (ULTIMAS 8 SEMANAS)'+(gVendSel?' - '+es(gVendSel).toUpperCase():''));
  // Comparativa entre vendedores en el periodo elegido (solo si se ven todos)
  if(!gVendSel){
    h+=barrasDobles(vendedores.map(function(u){
      var vsU=D.vis.filter(function(v){return v.vend===u.n&&v.fecha>=per.desde&&v.fecha<=per.hasta;});
      return{l:u.n,v:vsU.length,s:pedidosTomadosEn(pedidosDeVendedor(u.n),per.desde,per.hasta).length};
    }),'COMPARATIVA DE VENDEDORES EN EL PERIODO');
  }
  document.getElementById('gIB').innerHTML=h;
}

// ── ADMIN: CREAR NUEVO PROSPECTO/CLIENTE ────────────────────────────────
function nuevoProsAdmin(){
  var vendOpts=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;}).map(function(u){return '<option value="'+es(u.n)+'">'+es(u.n)+'</option>';}).join('');
  oMod('Nuevo contacto','<div class="fg"><label class="fl">Asignar a vendedor</label><select class="fi" id="npaVend"><option value="">Sin asignar</option>'+vendOpts+'</select></div><button class="btn" onclick="confirmarNuevoProsAdmin()">Continuar</button>');
}
function confirmarNuevoProsAdmin(){
  var vend=document.getElementById('npaVend').value;
  var tid=uid();
  var nuevo={id:tid,nm:'',fan:'',tel:'',dir:'',bar:'',tipo:'',prov:'',ciu:'',esP:true,etapaEmbudo:'Nuevo Prospecto',calU:'',trans:'',comp:'',cFr:'',cEx:'',obs:'',uv:'',ul:'',prox:'',ing:today(),ex:{},deu:false,vend:vend,prods:[],fuente:fuenteVigente()};
  D.cli.push(nuevo);
  fsSetContacto(nuevo);
  cMod();
  aVisPros(tid,true);
}

// GERENTE CONFIG
function renderGCfg(){
  var h='';
  // ── USUARIOS ──────────────────────────────────────────────────────
  // ── PAPELERA (solo admin restaura o elimina definitivo) ──
  var enPapelera=D.cli.filter(function(c){return c.eliminado;}).sort(function(a,b){return(b.elimF||'').localeCompare(a.elimF||'');});
  h+='<div class="card"><div class="ct">PAPELERA ('+enPapelera.length+')</div>';
  if(!enPapelera.length){
    h+='<div style="font-size:13px;color:var(--muted)">No hay contactos en la papelera. Los contactos eliminados aparecen aca y se pueden recuperar durante 30 dias; despues se borran definitivamente solos.</div>';
  } else {
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Se eliminan definitivamente a los 30 dias. El numero indica cuantos dias llevan en la papelera.</div>';
    h+='<div style="max-height:300px;overflow-y:auto">';
    enPapelera.forEach(function(c){
      var d=c.elimF?dias(c.elimF):0;
      var quedan=Math.max(0,30-d);
      h+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--border)">';
      h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
      if(c.fan&&c.fan.trim().toLowerCase()!==c.nm.trim().toLowerCase())h+='<div style="font-size:12px;color:var(--cyan)">'+es(c.fan)+'</div>';
      h+='<div style="font-size:11px;color:'+(quedan<=5?'var(--red)':'var(--muted)')+'">Eliminado por '+es(c.elimPor||'?')+' · quedan '+quedan+' dias</div></div>';
      h+='<button class="sm g" onclick="restaurarContacto(\''+c.id+'\')" style="font-size:11px">Restaurar</button>';
      h+='<button class="sm" onclick="purgarContacto(\''+c.id+'\')" style="font-size:11px;color:var(--red)">Borrar ya</button>';
      h+='</div>';
    });
    h+='</div>';
  }
  h+='</div>';
  h+='<div class="card"><div class="ct">REASIGNAR CONTACTOS ENTRE VENDEDORES</div>';
  h+='<div style="font-size:13px;color:var(--muted);margin-bottom:10px">Elegi un vendedor para ver su lista de contactos y tildar cuales pasar a otro.</div>';
  var vOptsR='<option value="">Ver contactos de...</option>';
  D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;}).forEach(function(u){vOptsR+='<option value="'+es(u.n)+'">'+es(u.n)+' ('+D.cli.filter(function(c){return c.vend===u.n&&!c.eliminado;}).length+')</option>';});
  h+='<select class="fi" id="reasDe" onchange="renderListaReasignar()" style="margin:0">'+vOptsR+'</select>';
  h+='<div id="reasLista"></div>';
  h+='</div>';
  h+='<div class="card"><div class="ct">MAPA Y UBICACIONES</div>';
  var _vivos=D.cli.filter(function(c){return !c.eliminado;});
  var _conf=_vivos.filter(function(c){return tieneUbicacion(c);}).length;
  var _sinConf=_vivos.length-_conf;
  h+='<div style="font-size:13px;color:var(--muted);margin-bottom:6px">En el mapa solo aparecen los contactos con ubicacion <b style="color:var(--green)">confirmada por GPS</b>, para que sea 100% confiable.</div>';
  h+='<div style="display:flex;gap:16px;margin-bottom:4px"><div><div style="font-size:22px;font-weight:800;color:var(--green)">'+_conf+'</div><div style="font-size:11px;color:var(--muted)">confirmados</div></div>';
  h+='<div><div style="font-size:22px;font-weight:800;color:var(--orange)">'+_sinConf+'</div><div style="font-size:11px;color:var(--muted)">por confirmar</div></div></div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-top:6px">La confirmacion se hace a mano: al crear un prospecto o en la primera visita, el vendedor marca el GPS parado en el local.</div>';
  // Herramienta para revisar y quitar del mapa ubicaciones mal marcadas (ej: cargadas desde casa)
  if(_conf){
    h+='<div style="border-top:1px solid var(--border);margin-top:12px;padding-top:12px">';
    h+='<div style="font-size:12px;font-weight:700;color:var(--cyan);margin-bottom:6px">REVISAR UBICACIONES CONFIRMADAS</div>';
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Si alguna quedo mal marcada (por ej. cargada desde tu casa), podes quitarla del mapa aca.</div>';
    var vSelMapa='<option value="">Ver confirmados de...</option><option value="__todos">Todos</option>';
    D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;}).forEach(function(u){
      var nU=_vivos.filter(function(c){return tieneUbicacion(c)&&c.vend===u.n;}).length;
      if(nU)vSelMapa+='<option value="'+es(u.n)+'">'+es(u.n)+' ('+nU+')</option>';
    });
    h+='<select class="fi" id="mapaRevVend" onchange="renderRevisarUbic()" style="margin:0">'+vSelMapa+'</select>';
    h+='<div id="mapaRevLista"></div>';
    h+='</div>';
  }
  h+='</div>';
  h+='<div class="card"><div class="ct">USUARIOS DEL SISTEMA</div>';
  D.usrs.forEach(function(u){
    h+='<div class="sr"><div style="flex:1">';
    h+='<div style="font-size:13px;font-weight:700">'+es(u.n)+(u.activo===false?' <span class="tg r">INACTIVO</span>':'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">@'+es(u.u)+' · '+es(u.r)+'</div>';
    h+=estadoUsuarioHTML(u);
    h+='<div style="font-size:10px;color:var(--muted)">Ultimo acceso: '+(u.ua?fmtTs(u.ua):'Nunca')+'</div></div>';
    h+='<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">';
    h+='<button class="sm" onclick="editarEmailUsuario('+u.id+')" style="font-size:11px">Email</button>';
    h+='<button class="sm" onclick="togActivo('+u.id+')" style="font-size:11px;color:'+(u.activo===false?'var(--green)':'var(--muted)')+'">'+(u.activo===false?'Activar':'Desact.')+'</button>';
    h+='<button class="sm" onclick="cambPass('+u.id+')" style="font-size:11px">Pass</button></div></div>';
  });
  h+='<div style="border-top:1px solid var(--border);margin-top:12px;padding-top:12px">';
  h+='<div style="font-size:12px;font-weight:700;color:var(--cyan);margin-bottom:8px">CREAR NUEVO USUARIO</div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">';
  h+='<input class="fi" id="nuNom" placeholder="Nombre (ej: Martin)" style="margin:0">';
  h+='<input class="fi" id="nuUsr" placeholder="Usuario (ej: martin)" autocapitalize="none" style="margin:0">';
  h+='<input class="fi" id="nuMail" type="email" placeholder="Email (para su cuenta)" autocapitalize="none" style="margin:0">';
  h+='<input class="fi" id="nuPass" type="text" placeholder="Contraseña inicial (6 o más)" autocapitalize="none" autocomplete="off" style="margin:0">';
  h+='<select class="fi" id="nuRol" style="margin:0"><option value="vendedor">Vendedor</option><option value="gerente">Gerente (solo lectura)</option><option value="admin">Administrador</option></select>';
  h+='</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Se crea todo desde acá, también la cuenta para entrar. Después le pasás el usuario y la contraseña.</div>';
  h+='<button class="btn sec" id="nuBtn" onclick="crearUsuario()" style="margin:0">+ Crear usuario</button>';
  h+='</div>';
  h+='</div>';

  // ── UMBRALES DE INACCION ──────────────────────────────────────────
  h+='<div class="card"><div class="ct">META DE FREEZERS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">El objetivo de la temporada. Se usa en la barra de progreso de la pestaña Comodatos.</div>';
  h+='<div style="display:flex;gap:8px;align-items:center"><input class="fi" type="number" min="1" max="1000" id="cfgMeta" value="'+((D.cfg&&D.cfg.metaFreezers)||80)+'" style="width:100px;margin:0;text-align:center;font-size:16px;font-weight:700"><button class="btn sec" onclick="guardarMeta()" style="margin:0">Guardar</button></div>';
  h+='</div>';

  h+=entregasEspHTML();
  h+=ajustesHTML();
  h+='<div class="card"><div class="ct">CLIENTE INACTIVO</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Un cliente que pasa esta cantidad de días sin un pedido queda <b>inactivo</b> (gris en el mapa). Sigue siendo cliente, tenga o no freezer: no vuelve a prospecto. Con el próximo pedido vuelve a estar activo.</div>';
  h+='<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input class="fi" type="number" min="7" max="365" id="cfgRecaida" value="'+diasRecaida()+'" style="width:90px;margin:0;text-align:center;font-size:16px;font-weight:700"><span style="font-size:12px;color:var(--muted)">dias</span><button class="btn sec" onclick="guardarRecaida()" style="margin:0">Guardar</button></div>';
  var enRec=clientesEnRecaida();
  if(enRec.length){
    h+='<div style="font-size:11px;color:var(--yellow);margin-top:10px;line-height:1.5"><b>'+enRec.length+' cliente'+(enRec.length===1?' está inactivo':'s están inactivos')+' con este plazo:</b><br>'+enRec.map(function(c){var fz=fechaFreezerPuesto(c.id);return es(c.nm)+' ('+(c.uv?'ultimo pedido '+fmt(c.uv):(fz?'sin pedidos, freezer puesto el '+fmt(fz):'sin pedidos, ingreso '+fmt(c.ing)))+')';}).join('<br>')+'</div>';
  } else {
    h+='<div style="font-size:11px;color:var(--muted);margin-top:10px">Ningún cliente inactivo con este plazo.</div>';
  }
  h+='</div>';

  h+='<div class="card"><div class="ct">ALERTAS DE INACCION POR ETAPA</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:14px">Dias sin gestion antes de que un contacto se marque como "sin gestionar" (alerta en HOY y badge en el Embudo). Y cada cuantos dias se sugiere la proxima visita automatica.</div>';
  h+='<div style="display:grid;grid-template-columns:1fr auto auto;gap:8px 10px;align-items:center">';
  h+='<div></div><div style="font-size:10px;font-weight:700;color:var(--muted);text-align:center">ALERTA<br>(dias)</div><div style="font-size:10px;font-weight:700;color:var(--muted);text-align:center">PROX. VISITA<br>(dias)</div>';
  ET.forEach(function(et){
    var col=EC[et]||'var(--muted)';
    h+='<div style="font-size:13px;font-weight:700;color:'+col+'">'+es(et)+'</div>';
    h+='<input class="fi" type="number" min="1" max="120" id="umb_'+es(et).replace(/\s/g,'_')+'" value="'+umbralEtapa(et)+'" style="width:64px;margin:0;padding:6px 8px;text-align:center">';
    h+='<input class="fi" type="number" min="1" max="120" id="prox_'+es(et).replace(/\s/g,'_')+'" value="'+proximaDias(et)+'" style="width:64px;margin:0;padding:6px 8px;text-align:center">';
  });
  h+='</div>';
  h+='<button class="btn sec" onclick="guardarUmbrales()" style="margin:14px 0 0">Guardar umbrales</button>';
  h+='</div>';

  // ── CATÁLOGO MANAGER ─────────────────────────────────────────────
  h+='<div class="card"><div class="ct">ADMINISTRADOR DE CATALOGOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:14px">Todas las listas del sistema. Los cambios se aplican inmediatamente en toda la app.</div>';

  var catalogos=[
    {key:'tipos',label:'Tipos de negocio'},
    {key:'tiposProducto',label:'Tipos de productos'},
    {key:'marcas',label:'Marcas competidoras'},
    {key:'razones',label:'Motivos de no venta'},
    {key:'fuentes',label:'Formas de prospeccion (como llego el contacto)'},
    {key:'materiales',label:'Publicidad / comodato del pedido (freezer, totem, cartel...)',def:MATERIALES_DEF}
  ];
  catalogos.forEach(function(cat){
    var items=(D.cfg[cat.key]&&D.cfg[cat.key].length)?D.cfg[cat.key]:(cat.def||[]);
    h+='<div style="border:1px solid var(--border);border-radius:var(--rsm);padding:12px;margin-bottom:12px">';
    h+='<div style="font-size:12px;font-weight:700;color:var(--cyan);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px">'+es(cat.label)+' ('+items.length+')</div>';
    items.forEach(function(item,i){
      h+='<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)">';
      h+='<span style="flex:1;font-size:13px">'+es(item)+'</span>';
      h+='<button class="sm" onclick="renombrarItemCat(\''+cat.key+'\','+i+')" title="Cambiar el nombre" style="font-size:11px;padding:3px 8px">&#9998;</button>';
      h+='<button class="sm rd" onclick="elimItemCat(\''+cat.key+'\','+i+')" style="font-size:11px;padding:3px 8px">&#215;</button></div>';
    });
    h+='<div style="display:flex;gap:6px;margin-top:8px">';
    h+='<input class="fi" id="niCat_'+es(cat.key)+'" placeholder="Agregar nuevo..." style="flex:1;margin:0;padding:8px 10px;font-size:13px">';
    h+='<button class="sm g" onclick="addItemCat(\''+cat.key+'\')" >+ Agregar</button></div></div>';
  });
  h+='</div>';

  h+='<div class="card"><div class="ct">EXPORTAR CLIENTES PARA FACTURACION</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Baja un Excel con los datos de todos los clientes activos (no prospectos) para darlos de alta en el sistema de facturacion: negocio, direccion, localidad, provincia, telefono, horarios, nombre y apellido del cliente, CUIT y condicion impositiva. Esos ultimos 3 se cargan editando cada contacto.</div>';
  h+='<button class="btn sec" onclick="exportarFacturacion()" style="margin:0">Exportar clientes (.xlsx)</button>';
  h+='</div>';

  h+='<div class="card"><div class="ct">PEDIDOS CARGADOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Revisar, corregir cantidades (si no se entrego todo) o eliminar pedidos mal cargados. Al corregir, el total y la ultima compra del cliente se recalculan solos.</div>';
  h+='<button class="btn sec" onclick="verTodosLosPedidos()" style="margin:0">Ver pedidos</button>';
  h+='</div>';

  h+='<div class="card"><div class="ct">CATALOGO DE PRODUCTOS Y PRECIOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Precios, productos, sabores y las abreviaciones que se usan en el pedido a fabrica. Todo editable.</div>';
  h+='<button class="btn sec" onclick="abrirCatalogo()" style="margin:0">Abrir catalogo</button>';
  h+='</div>';

  h+='<div class="card"><div class="ct">RECLASIFICAR CLIENTES</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Pasar contactos de Cliente Activo a prospecto. Filtra por vendedor y elegis si incluis a los que ya compraron. Siempre muestra la lista antes de aplicar.</div>';
  h+='<button class="btn sec" onclick="revisarClientesSinCompra()" style="margin:0">Revisar</button>';
  h+='</div>';

  h+=auditoriaHTML();

  // ── MENSAJES WHATSAPP POR ETAPA ───────────────────────────────────
  h+='<div class="card"><div class="ct">MENSAJES DE WHATSAPP POR ETAPA</div>';
  h+='<div style="background:rgba(34,211,238,.08);border:1px solid rgba(34,211,238,.2);border-radius:var(--rsm);padding:10px 12px;margin-bottom:14px">';
  h+='<div style="font-size:11px;font-weight:700;color:var(--cyan);margin-bottom:6px">VARIABLES DISPONIBLES</div>';
  h+='<div style="font-size:12px;color:var(--muted);line-height:1.7">';
  h+='<code style="color:var(--cyan)">{nombre}</code> — Nombre del dueño o encargado<br>';
  h+='<code style="color:var(--cyan)">{negocio}</code> — Nombre del local<br>';
  h+='<code style="color:var(--cyan)">{ciudad}</code> — Ciudad o barrio<br>';
  h+='<code style="color:var(--cyan)">{etapa}</code> — Etapa actual del embudo<br>';
  h+='<code style="color:var(--cyan)">{vendedor}</code> — Nombre del vendedor asignado<br>';
  h+='<span style="font-style:italic">Ejemplo: "Hola <code style=\\"color:var(--cyan)\\">{nombre}</code>, soy Jorge de Sei Tu. Quería seguir en contacto con {negocio}..."</span></div></div>';
  if(!D.cfg.msgs)D.cfg.msgs={};
  ET.concat(SA).forEach(function(et,i){
    var msg=(D.cfg.msgs&&D.cfg.msgs[et])||MD[et]||'';
    h+='<div style="margin-bottom:12px"><div style="font-size:12px;font-weight:700;color:'+(EC[et]||'var(--muted)')+';margin-bottom:4px">'+es(et)+'</div>';
    h+='<textarea class="fi fta" id="msg'+i+'" data-et="'+es(et)+'" rows="2" style="font-size:13px">'+es(msg)+'</textarea></div>';
  });
  h+='<button class="btn sec" onclick="savMsgs()" style="margin-bottom:8px">Guardar mensajes</button></div>';
  // Mensaje de pedido
  h+='<div class="card"><div class="ct">MENSAJE DE PEDIDO (boton en Gira)</div>';
  h+='<textarea class="fi fta" id="msgPedidoCfg" rows="3" style="font-size:13px">'+es(D.cfg.msgPedido||'')+'</textarea>';
  h+='<div class="div"></div>';
  h+='<div class="fl">MENSAJE DE LA RONDA DE PEDIDOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">El que sale desde VENTAS &rarr; Ronda. Ademas de las variables de siempre acepta <code style="color:var(--cyan)">{entrega}</code> (el dia de entrega) y <code style="color:var(--cyan)">{ultimo}</code> (lo que se llevo la ultima vez). Si el cliente nunca compro, ese renglon desaparece solo.</div>';
  h+='<textarea class="fi fta" id="msgRondaCfg" rows="7" style="font-size:13px">'+es(D.cfg.msgRonda||MSG_RONDA_DEF)+'</textarea>';
  h+='<button class="btn sec" onclick="savMsgPedido()" style="margin-top:8px">Guardar mensaje de pedido</button></div>';
  h+='<div class="card"><div class="ct">MENSAJE PARA FRANQUICIADOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Se usa automaticamente al tocar "Enviar WhatsApp" en un contacto con fuente "Franquicia" que esta en la etapa Contactado (en vez del mensaje normal de esa etapa). Usa las mismas variables de arriba.</div>';
  h+='<textarea class="fi fta" id="msgFranquiciaCfg" rows="3" style="font-size:13px">'+es(D.cfg.msgFranquicia||'Hola {nombre}! Gracias por tu interes en sumarte como franquicia de Sei Tu Helados. Te cuento como sigue el proceso...')+'</textarea>';
  h+='<button class="btn sec" onclick="savMsgFranquicia()" style="margin-top:8px">Guardar mensaje de franquiciados</button></div>';
  // Links de catálogo
  h+='<div class="card"><div class="ct">LINKS DE CATÁLOGO / LISTA DE PRECIOS</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Pegá el link de Google Drive o Dropbox. Se agrega automáticamente al final de cada mensaje de WhatsApp.</div>';
  h+='<div class="fg"><label class="fl">Link para todos los mensajes</label><input class="fi" id="linkTodos" value="'+es((D.cfg.msgLinks&&D.cfg.msgLinks.todos)||'')+'" placeholder="https://drive.google.com/..."></div>';
  ET.concat(SA).forEach(function(et,j){
    h+='<div class="fg"><label class="fl" style="color:'+es(EC[et]||'var(--muted)')+'">'+es(et)+'</label><input class="fi" id="lnk'+j+'" data-et="'+es(et)+'" value="'+es((D.cfg.msgLinks&&D.cfg.msgLinks[et])||'')+'" placeholder="Link especifico para esta etapa (opcional)"></div>';
  });
  h+='<button class="btn sec" onclick="savLinks()">Guardar links</button></div>';

  // ── ESTADO DE CONEXION ───────────────────────────────────────────
  h+='<div class="card"><div class="ct">SINCRONIZACION</div>';
  h+='<div style="font-size:13px;color:var(--muted)">Los datos se sincronizan automaticamente y en tiempo real entre todos los dispositivos a traves de Firebase. No requiere configuracion manual.</div></div>';

  // ── REPARAR ASIGNACION DE CONTACTOS ────────────────────────────────
  var sinVend=D.cli.filter(function(c){return !c.vend&&!c.eliminado;});
  if(sinVend.length){
    h+='<div class="card" style="border:1px solid var(--orange)">';
    h+='<div class="ct" style="color:var(--orange)">&#9888; CONTACTOS SIN VENDEDOR ASIGNADO ('+sinVend.length+')</div>';
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Estos contactos no son visibles para ningun vendedor hasta que los asignes.</div>';
    sinVend.forEach(function(c){
      var vendsOpt=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;}).map(function(u){return '<option value="'+es(u.n)+'">'+es(u.n)+'</option>';}).join('');
      h+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border)">';
      h+='<div style="flex:1;font-size:13px;font-weight:600">'+es(c.nm)+'</div>';
      h+='<select class="sm" onchange="reasignarContacto(\''+c.id+'\',this.value)"><option value="">Asignar a...</option>'+vendsOpt+'</select></div>';
    });
    h+='</div>';
  }
  // ── BACKUP JSON ───────────────────────────────────────────────────
  h+='<div class="card"><div class="ct">BACKUP Y RESTAURACION</div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
  h+='<button class="btn sec" onclick="expJSON()">Exportar backup</button>';
  h+='<label class="btn sec" style="text-align:center;cursor:pointer">Importar backup<input type="file" accept=".json" onchange="impJSON(this)" style="display:none"></label></div></div>';

  // ── MODO DEBUG ────────────────────────────────────────────────────
  h+='<div class="card"><div class="ct">SOPORTE TECNICO</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Informacion tecnica del sistema para diagnosticar problemas</div>';
  h+='<button class="btn sec" onclick="abrirDebug()">Abrir Modo Debug</button></div>';

  document.getElementById('gCfgB').innerHTML=h;
}
function abrirDebug(){
  var h='';
  h+='<div class="fg"><div class="fl">Version de la app</div><div style="font-size:14px;font-weight:700;color:var(--cyan)">'+es(VERSION)+'</div></div>';
  h+='<div class="fg"><div class="fl">Usuario logueado</div><div style="font-size:14px;font-weight:700">'+es(D.user?D.user.n:'-')+' (@'+es(D.user?D.user.u:'-')+')</div></div>';
  h+='<div class="fg"><div class="fl">Rol</div><div style="font-size:14px;font-weight:700">'+es(D.user?D.user.r:'-')+'</div></div>';
  h+='<div class="fg"><div class="fl">Estado de sincronizacion</div><div style="font-size:14px;font-weight:700;color:'+(syncEstado==='ok'?'var(--green)':syncEstado==='pending'?'var(--yellow)':'var(--red)')+'">'+es(syncEstado||'ok')+'</div></div>';
  h+='<div class="fg"><div class="fl">Conexion a internet</div><div style="font-size:14px;font-weight:700">'+(navigator.onLine?'Online':'Offline')+'</div></div>';
  h+='<div class="div"></div>';
  h+='<div class="fl" style="margin-bottom:8px">REGISTROS CARGADOS</div>';
  h+='<div class="sg" style="margin-bottom:14px">';
  h+='<div class="sb"><div class="sn">'+D.cli.filter(function(c){return !c.eliminado;}).length+'</div><div class="sl2">Contactos</div></div>';
  h+='<div class="sb"><div class="sn">'+D.vis.length+'</div><div class="sl2">Visitas</div></div>';
  h+='<div class="sb"><div class="sn">'+D.com.length+'</div><div class="sl2">Comodatos</div></div>';
  h+='<div class="sb"><div class="sn">'+D.usrs.length+'</div><div class="sl2">Usuarios</div></div>';
  h+='</div>';
  h+='<div class="fl" style="margin-bottom:8px">ULTIMA SINCRONIZACION POR COLECCION</div>';
  Object.keys(DEBUG_LASTSYNC).forEach(function(k){
    h+='<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px"><span style="color:var(--muted)">'+k+'</span><span>'+(DEBUG_LASTSYNC[k]?fmtTs(DEBUG_LASTSYNC[k]):'Sin datos aun')+'</span></div>';
  });
  h+='<div class="div"></div>';
  h+='<div class="fl" style="margin-bottom:8px">ULTIMOS EVENTOS TECNICOS ('+DEBUG_LOG.length+')</div>';
  if(!DEBUG_LOG.length){h+='<div style="color:var(--green);font-size:13px">Sin errores registrados</div>';}
  DEBUG_LOG.forEach(function(e){
    var col=e.tipo==='error'?'var(--red)':'var(--muted)';
    h+='<div style="padding:7px 0;border-bottom:1px solid var(--border)"><div style="font-size:11px;color:var(--muted)">'+fmtTs(e.ts)+'</div><div style="font-size:12px;color:'+col+';font-family:monospace">'+es(e.msg)+'</div></div>';
  });
  h+=arranquesHTML();
  h+='<button class="btn sec" onclick="DEBUG_LOG=[];abrirDebug()" style="margin-top:14px">Limpiar log</button>';
  oMod('Modo Debug',h);
}
function expJSON(){
  // El historial ya no se descarga al abrir la app, asi que hay que traerlo
  // ahora para que el backup salga completo y no a medias.
  if(!LOG_CARGADO){
    toast('Preparando backup completo...','ok');
    cargarLogCompleto(function(){expJSON();});
    return;
  }
  var backup={cli:D.cli,vis:D.vis,com:D.com,gira:D.gira,ped:D.ped,deudas:D.deudas,log:D.log,cfg:D.cfg,usrs:D.usrs,fecha:new Date().toISOString()};
  var blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
  var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download='CRM-backup-'+today()+'.json';
  document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  // Queda registrada la fecha para poder avisar cuando pase demasiado tiempo.
  // Se guarda tambien en el equipo por si la escritura a la base no sale.
  D.cfg.ultimoBackup=today();
  ls('jbk',today());
  fsSetConfig({ultimoBackup:today()});
  toast('Backup exportado','ok');
}
// ── AVISO DE BACKUP ───────────────────────────────────────────────────
// El plan gratuito de Firebase NO hace copias de seguridad automaticas: el
// backup que exporta el admin es la unica copia que existe. Por eso, si pasa
// mas de una semana, la app avisa al entrar en vez de depender de la memoria.
var DIAS_AVISO_BACKUP=7;
function diasDesdeBackup(){
  var ref=D.cfg.ultimoBackup||lg('jbk',null);
  if(!ref)return null; // nunca se hizo
  return dias(ref);
}
function chequearAvisoBackup(){
  if(!D.user||D.user.r!=='admin')return;
  var d=diasDesdeBackup();
  if(d!==null&&d<DIAS_AVISO_BACKUP)return;
  var txt=d===null
    ? 'Todavia no hay ningun backup guardado de este sistema.'
    : 'El ultimo backup se hizo hace '+d+' dias.';
  var h='<div style="font-size:14px;margin-bottom:10px">'+txt+'</div>';
  h+='<div style="font-size:13px;color:var(--muted);margin-bottom:14px">El plan gratuito de Firebase no guarda copias de seguridad automaticas: este archivo es la unica copia que existe. Guardalo en tu Drive, no solo en la computadora.</div>';
  h+='<button class="btn" onclick="cMod();expJSON()" style="margin:0 0 8px">Exportar backup ahora</button>';
  h+='<button class="btn sec" onclick="cMod()" style="margin:0">Despues</button>';
  oMod('Copia de seguridad',h);
}
function impJSON(inp){
  if(!inp.files||!inp.files[0])return;
  var reader=new FileReader();
  reader.onload=function(e){
    try{
      var data=JSON.parse(e.target.result);
      if(!confirm('Esto reemplazara TODOS los datos actuales en Firebase por los del backup. Confirmar?'))return;
      var batch=fsDB.batch();
      var nb=0;
      (data.cli||[]).forEach(function(c){batch.set(fsDB.collection('contactos').doc(c.id),c);nb++;});
      (data.vis||[]).forEach(function(v){batch.set(fsDB.collection('visitas').doc(v.id),v);nb++;});
      (data.com||[]).forEach(function(co){batch.set(fsDB.collection('comodatos').doc(co.id),co);nb++;});
      (data.gira||[]).forEach(function(g){var gid=g.cid+'_'+g.fecha;batch.set(fsDB.collection('gira').doc(gid),g);nb++;});
      if(data.cfg){batch.set(fsDB.collection('config').doc('main'),data.cfg,{merge:true});}
      (data.usrs||[]).forEach(function(u){batch.set(fsDB.collection('usuarios').doc(String(u.id)),u);});
      batch.commit().then(function(){
        toast('Backup restaurado correctamente ('+nb+' registros)','ok');
        renderGCfg();renderGD();
      }).catch(function(err){toast('Error al restaurar: '+err.message,'err');});
    }catch(err){toast('Archivo invalido o corrupto','err');}
  };
  reader.readAsText(inp.files[0]);
}
function guardarMeta(){
  if(soloLectura())return;
  var m=parseInt(document.getElementById('cfgMeta').value,10);
  if(isNaN(m)||m<1||m>1000){toast('Ingresa un numero entre 1 y 1000','err');return;}
  D.cfg.metaFreezers=m;
  fsSetConfig(D.cfg);
  toast('Meta actualizada a '+m+' freezers','ok');
  renderGCfg();
}
function guardarRecaida(){
  if(soloLectura())return;
  var el=document.getElementById('cfgRecaida');
  var n=parseInt(el&&el.value,10);
  if(isNaN(n)||n<7||n>365){toast('Poné un numero entre 7 y 365 dias','err');return;}
  D.cfg.diasRecaida=n;
  fsSetConfig({diasRecaida:n});   // delta: nunca se pisa el resto de la config
  logEvento('edicion','','','Plazo para cliente inactivo: '+n+' dias','','');
  toast('Guardado: '+n+' dias','ok');
  try{revisarClientesInactivos();}catch(e){debugLog('error','regla de clientes inactivos: '+e.message);}   // se aplica en el momento
  renderGCfg();
}
function guardarUmbrales(){
  if(soloLectura())return;
  if(!D.cfg.umbrales)D.cfg.umbrales={};
  if(!D.cfg.proxDias)D.cfg.proxDias={};
  var err=false;
  ET.forEach(function(et){
    var uEl=document.getElementById('umb_'+es(et).replace(/\s/g,'_'));
    var pEl=document.getElementById('prox_'+es(et).replace(/\s/g,'_'));
    var u=parseInt(uEl&&uEl.value,10),p=parseInt(pEl&&pEl.value,10);
    if(isNaN(u)||u<1||u>120||isNaN(p)||p<1||p>120){err=true;return;}
    D.cfg.umbrales[et]=u;
    D.cfg.proxDias[et]=p;
  });
  if(err){toast('Revisa los valores: deben ser numeros entre 1 y 120','err');return;}
  fsSetConfig(D.cfg);
  logEvento('edicion','','','Umbrales de inaccion actualizados','','');
  toast('Umbrales guardados','ok');
  renderGCfg();
}
// Las listas con valores por defecto (materiales) se copian a la config la primera vez que se tocan
function listaCatEditable(cat){
  if(!D.cfg[cat]||!D.cfg[cat].length){
    if(cat==='materiales')D.cfg[cat]=MATERIALES_DEF.slice();
    else if(!D.cfg[cat])D.cfg[cat]=[];
  }
  return D.cfg[cat];
}
function renombrarItemCat(cat,idx){
  if(soloLectura())return;
  var l=listaCatEditable(cat);var ant=l[idx];if(ant===undefined)return;
  var nv=prompt('Nuevo nombre para "'+ant+'":',ant);
  if(nv===null)return;nv=nv.trim();
  if(!nv||nv===ant)return;
  if(l.indexOf(nv)>=0){toast('Ya existe en la lista','err');return;}
  l[idx]=nv;
  var o={};o[cat]=l;fsSetConfig(o);
  renderGCfg();toast('Cambiado: '+nv,'ok');
}
function addItemCat(cat){
  var inp=document.getElementById('niCat_'+cat);if(!inp)return;
  var val=inp.value.trim();if(!val)return;
  listaCatEditable(cat);
  if(D.cfg[cat].indexOf(val)<0){
    D.cfg[cat].push(val);
    fsSetConfig(D.cfg);
    renderGCfg();toast('Agregado: '+val,'ok');
  } else {
    toast('Ya existe en la lista','err');
  }
}
function elimItemCat(cat,idx){
  listaCatEditable(cat);
  if(!D.cfg[cat])return;
  var item=D.cfg[cat][idx];
  if(!confirm('Eliminar "'+item+'" de la lista?'))return;
  D.cfg[cat].splice(idx,1);
  fsSetConfig(D.cfg);
  renderGCfg();toast('Eliminado','ok');
}

// Cada guardado escribe SOLO su propio campo (no vuelca la configuracion entera).
// Asi, aunque algo raro pase con el resto, no se arrastran datos viejos encima.
function savMsgs(){
  if(!D.cfg.msgs)D.cfg.msgs={};
  ET.concat(SA).forEach(function(et,i){var el=document.getElementById('msg'+i);if(el)D.cfg.msgs[et]=el.value;});
  fsSetConfig({msgs:D.cfg.msgs});
  toast('Mensajes guardados','ok');
}
function savMsgPedido(){
  var el=document.getElementById('msgPedidoCfg');
  if(el)D.cfg.msgPedido=el.value;
  var elR=document.getElementById('msgRondaCfg');
  if(elR)D.cfg.msgRonda=elR.value;
  fsSetConfig({msgPedido:D.cfg.msgPedido,msgRonda:D.cfg.msgRonda});toast('Mensajes guardados','ok');
}
function savMsgFranquicia(){
  var el=document.getElementById('msgFranquiciaCfg');
  if(el)D.cfg.msgFranquicia=el.value;
  fsSetConfig({msgFranquicia:D.cfg.msgFranquicia});toast('Mensaje de franquiciados guardado','ok');
}
function savLinks(){
  if(!D.cfg.msgLinks)D.cfg.msgLinks={};
  var lt=document.getElementById('linkTodos');if(lt)D.cfg.msgLinks.todos=lt.value.trim();
  ET.concat(SA).forEach(function(et,j){var el=document.getElementById('lnk'+j);if(el&&el.value!==undefined)D.cfg.msgLinks[et]=el.value.trim();});
  fsSetConfig({msgLinks:D.cfg.msgLinks});toast('Links guardados','ok');
}
function togActivo(uid2){
  var u=D.usrs.find(function(x){return x.id==uid2;});if(!u)return;
  u.activo=u.activo===false?true:false;
  fsSetUsuario(u);
  renderGCfg();toast(u.n+(u.activo?' activado':' desactivado'),'ok');
}
// crearUsuario: ver v9.18 (crea tambien la cuenta de acceso)
// Con autenticacion real, la contrasena de otro usuario no se puede fijar desde aca:
// se le envia un email para que la restablezca el mismo (es lo seguro y lo estandar).
function cambPass(uid2){
  var u=D.usrs.find(function(x){return x.id==uid2;});if(!u)return;
  var mail=u.email||EMAILS_USUARIOS[u.u]||'';
  if(!mail){toast('Este usuario no tiene email cargado','err');return;}
  oMod('Restablecer contrasena','<div style="font-size:14px;margin-bottom:10px">Se le va a enviar un email a <b style="color:var(--cyan)">'+es(mail)+'</b> con un link para que <b>'+es(u.n)+'</b> elija una contrasena nueva.</div><div style="font-size:12px;color:var(--muted);margin-bottom:14px">Por seguridad, nadie (ni vos) puede ver ni fijar la contrasena de otro usuario.</div><button class="btn" onclick="confPass(\''+uid2+'\')">Enviar email de restablecimiento</button>');
}
function confPass(uid2){
  var u=D.usrs.find(function(x){return x.id==uid2;});if(!u)return;
  var mail=u.email||EMAILS_USUARIOS[u.u]||'';
  if(!mail){toast('Este usuario no tiene email cargado','err');return;}
  if(typeof firebase==='undefined'||!firebase.auth){toast('Se necesita conexion a internet','err');return;}
  firebase.auth().sendPasswordResetEmail(mail).then(function(){
    cMod();toast('Email enviado a '+mail,'ok');
    logEvento('usuario','','','Restablecimiento de contrasena enviado a '+u.n,'','');
  }).catch(function(e){
    toast('No se pudo enviar: '+msgErrorAuth(e.code),'err');
  });
}
function exportarVCard(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  if(!c.tel){toast('Este contacto no tiene telefono cargado','err');return;}
  var tel=c.tel.replace(/\D/g,'');
  // Agregar codigo de pais Argentina si no lo tiene
  var telIntl=tel.startsWith('54')?'+'+tel:'+54'+tel;
  // Nombre = dueño, Apellido = local, Detalle = dirección
  // Así en el celular: Nombre "Juan Pérez", Apellido "Kiosco El Sol", Empresa "Kiosco El Sol"
  var vcNombre=c.fan||c.nm||'';
  var vcApellido=c.fan?c.nm:'';
  var vcFN=vcApellido?vcNombre+' '+vcApellido:vcNombre;
  var vcard=[
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:'+es(vcFN),
    vcApellido?('N:'+es(vcApellido)+';'+es(vcNombre)+';;;'):('N:;'+es(vcNombre)+';;;'),
    vcApellido?'ORG:'+es(vcApellido):'',
    'TEL;TYPE=CELL:'+telIntl,
    c.tel2?'TEL;TYPE=WORK:+54'+c.tel2.replace(/\D/g,''):'',
    (c.dir||c.ciu||c.bar)?'ADR:;;'+es(c.dir||'')+';'+es(c.ciu||c.bar||'')+';;Argentina':'',
    c.email?'EMAIL:'+es(c.email):'',
    'NOTE:CRM Jorge - '+es(c.tipo||'')+(c.etapaEmbudo?' - '+es(c.etapaEmbudo):''),
    'END:VCARD'
  ].filter(Boolean).join('\r\n');
  var blob=new Blob([vcard],{type:'text/vcard;charset=utf-8'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;
  a.download=((c.nm||'contacto').replace(/[^a-zA-Z0-9 ]/g,'').trim()||'contacto')+'.vcf';
  document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  // Marcar como agendado en la base de datos
  c.agendado=true;
  fsSetContacto(c);
  toast('Archivo .vcf descargado — abrite para agregar a la agenda','ok');
}
function envWA(id){
  var c=D.cli.find(function(x){return x.id===id;});
  if(!c){toast('Contacto no encontrado','err');return;}
  if(!c.tel){toast('Este contacto no tiene telefono','err');return;}
  // El mensaje sale SIEMPRE del que esta configurado para la etapa del contacto,
  // sea prospecto o cliente. Antes, a los clientes se les mandaba un texto fijo
  // escrito en el codigo y se ignoraba el mensaje grabado para "Cliente Activo".
  var eta=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
  var esFranquiciaContactado=c.fuente==='Franquicia'&&eta==='Contactado'&&D.cfg.msgFranquicia;
  var mBase=esFranquiciaContactado
    ? D.cfg.msgFranquicia
    : ((D.cfg.msgs&&D.cfg.msgs[eta])||MD[eta]||'Hola! Te escribo de Sei Tu Helados.');
  // Reemplazar variables personalizadas en el mensaje
  var m=mBase
    .replace(/\{nombre\}/gi, c.fan||c.nm||'')   // dueño/encargado
    .replace(/\{negocio\}/gi, c.nm||'')           // nombre del local
    .replace(/\{ciudad\}/gi, c.ciu||c.bar||'')    // ciudad o barrio
    .replace(/\{etapa\}/gi, c.etapaEmbudo||'')    // etapa del embudo
    .replace(/\{vendedor\}/gi, c.vend||'');       // vendedor asignado
  // Agregar link de catálogo si existe para esta etapa
  // Mismo criterio que el mensaje: primero el link propio de la etapa (sea
  // prospecto o cliente) y, si esa etapa no tiene uno, el link general.
  var link=(D.cfg.msgLinks&&(D.cfg.msgLinks[eta]||D.cfg.msgLinks['todos']))||'';
  if(link)m=m+'\n\n'+link;
  window.open('https://wa.me/54'+c.tel.replace(/\D/g,'')+'?text='+encodeURIComponent(m),'_blank');
}
// ── SINCRONIZACION CON ESTADO VISUAL ────────────────────────────────
var syncEstado='ok'; // ok|pending|error
function setSyncDot(estado){
  syncEstado=estado;
  var col=estado==='ok'?'var(--green)':estado==='pending'?'var(--yellow)':'var(--red)';
  ['syncDot','syncDotAdmin','syncDotAdmin2'].forEach(function(id){
    var dot=document.getElementById(id);
    if(dot)dot.style.background=col;
  });
}
function sincronizarManual(){
  setSyncDot('pending');
  // Con Firestore los datos ya estan sincronizados en tiempo real.
  // Este boton fuerza una verificacion de conexion y refresca la pantalla actual.
  if(navigator.onLine===false){setSyncDot('error');toast('Sin conexion a internet','err');return;}
  refrescarVistaActual();
  setTimeout(function(){setSyncDot('ok');toast('Datos al dia','ok');},400);
}
window.addEventListener('online',function(){setSyncDot('ok');});
window.addEventListener('offline',function(){setSyncDot('error');toast('Sin conexion - los cambios se guardaran al reconectar','err');});

// Restaurar wizard si se interrumpió por la cámara
window.addEventListener('focus',function(){
  var bk=lg('jwiz_bk',null);
  if(bk&&bk.cid&&!W.cid){
    // Wizard fue interrumpido - preguntar si restaurar
    // No mostrar popup, solo restaurar silenciosamente si el wiz está activo
  } else if(bk&&bk.cid&&W.cid===bk.cid){
    W.data=bk.data||{};
    ls('jwiz_bk',null);
    wRender();
  }
});

// ── AUTOCOMPLETE GENERICO (reemplaza datalist nativo, mas confiable en mobile) ──
function initAuto(inpId,suggId,getList){
  var inp=document.getElementById(inpId);var sugg=document.getElementById(suggId);
  if(!inp||!sugg)return;
  inp.oninput=function(){
    var q=inp.value.trim().toLowerCase();
    if(q.length<2){sugg.style.display='none';sugg.innerHTML='';return;}
    var list=getList();
    var matches=list.filter(function(x){return x.toLowerCase().indexOf(q)>=0;}).slice(0,8);
    if(!matches.length){sugg.style.display='none';sugg.innerHTML='';return;}
    sugg.innerHTML=matches.map(function(m){return '<div style="padding:11px 12px;font-size:13px;cursor:pointer;border-bottom:1px solid var(--border)" onmousedown="event.preventDefault();selAuto(\''+inpId+'\',\''+suggId+'\',this.textContent)">'+es(m)+'</div>';}).join('');
    sugg.style.display='block';
  };
  inp.onblur=function(){setTimeout(function(){sugg.style.display='none';},150);};
  inp.onfocus=function(){if(inp.value.trim().length>=2)inp.oninput();};
}
function selAuto(inpId,suggId,val){
  var inp=document.getElementById(inpId);
  inp.value=val;
  document.getElementById(suggId).style.display='none';
  inp.dispatchEvent(new Event('change'));
}

// ── PROVINCIA / CIUDAD / BARRIO ───────────────────────────────────────

function logEvento(tipo,cid,nm,desc,ant,nue){
  var entry={
    id:uid(),
    ts:new Date().toISOString(),
    u:D.user?D.user.n:'?',
    tipo:tipo,
    cid:cid||'',
    nm:nm||'',
    desc:desc||'',
    ant:ant||'',
    nue:nue||''
  };
  D.log.push(entry); // actualizacion local instantanea
  fsAddLog(entry);   // se sincroniza solo, el listener lo confirma para todos
}
function fmtTs(ts){
  if(!ts)return '--';
  try{var d=new Date(ts);return d.toLocaleDateString('es-AR',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});}catch(e){return ts.slice(0,16).replace('T',' ');}
}
// Retorna los contactos visibles para el usuario actual
function misContactos(incluirPerdidos){
  var base;
  if(!D.user||D.user.r==='admin'||D.user.r==='gerente'){
    base=D.cli.filter(function(c){return !c.eliminado;});
  } else {
    // Cada vendedor solo ve sus propios contactos. Sin excepciones.
    base=D.cli.filter(function(c){return c.vend===D.user.n&&!c.eliminado;});
  }
  if(!incluirPerdidos){
    base=base.filter(function(c){return c.etapaEmbudo!=='No Le Interesa'&&c.etapaEmbudo!=='Perdido';});
  }
  return base;
}
// Gira filtrada por vendedor: cada vendedor solo ve sus propias paradas
function misGira(){
  if(!D.user||D.user.r==='admin'||D.user.r==='gerente'){
    // Si el admin eligio un vendedor, ve solo la gira de ese vendedor
    if(!gVendSel)return D.gira;
    return D.gira.filter(function(g){
      var c=D.cli.find(function(x){return x.id===g.cid;});
      return c&&c.vend===gVendSel;
    });
  }
  return D.gira.filter(function(g){
    var c=D.cli.find(function(x){return x.id===g.cid;});
    return c&&c.vend===D.user.n;
  });
}
// ── MAPA DE LA GIRA (vendedor: hasta hoy+7 dias; admin/gerente: por vendedor y dia) ──
// Dibuja los puntos de una gira YA ORDENADA (por 'orden') con pines numerados y una
// linea punteada que conecta las paradas en ese orden — es la ruta PLANEADA, distinta
// del "recorrido" (que es el rastro GPS real que ya se camino).
function pintarGiraPuntos(mapa,capaVieja,puntos){
  if(capaVieja)mapa.removeLayer(capaVieja);
  var capa=L.layerGroup();
  if(!puntos.length){capa.addTo(mapa);return capa;}
  var latlngs=[];
  puntos.forEach(function(c,idx){
    latlngs.push([c.lat,c.lng]);
    var icon=L.divIcon({html:'<div style="background:#22d3ee;color:#0b1220;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;border:2px solid #0b1220;box-shadow:0 1px 4px rgba(0,0,0,.4)">'+(idx+1)+'</div>',className:'',iconSize:[26,26],iconAnchor:[13,13]});
    var m=L.marker([c.lat,c.lng],{icon:icon});
    var pop='<div style="font-family:inherit;min-width:150px"><div style="font-weight:800;font-size:13px">'+es(c.nm)+'</div>';
    if(c.fan)pop+='<div style="font-size:11px;font-weight:700;color:#0891b2">'+es(c.fan)+'</div>';
    if(c.dir)pop+='<div style="font-size:11px;color:#666">'+es(c.dir)+'</div>';
    pop+='</div>';
    m.bindPopup(pop);
    capa.addLayer(m);
  });
  if(latlngs.length>1)L.polyline(latlngs,{color:'#22d3ee',weight:2,opacity:.65,dashArray:'6,8'}).addTo(capa);
  capa.addTo(mapa);
  mapa.fitBounds(latlngs,{padding:[40,40],maxZoom:15});
  return capa;
}
// ── Vista vendedor: mapa de la gira del dia activo, dentro de la pestana Gira ──
var giraMapaOn=false;
var vGiraMapaObj=null,vGiraMapaCapa=null;
function toggleGiraMapaVG(){
  giraMapaOn=!giraMapaOn;
  var vgb=document.getElementById('vGB');
  var wrap=document.getElementById('vGiraMapaWrap');
  if(vgb)vgb.style.display=giraMapaOn?'none':'block';
  if(wrap)wrap.style.display=giraMapaOn?'flex':'none';
  if(giraMapaOn)renderGiraMapaVendedor();
  renderVG();
}
function renderGiraMapaVendedor(){
  var cont=document.getElementById('vGiraMapa');if(!cont)return;
  if(typeof L==='undefined'){cont.innerHTML='<div class="empty" style="padding-top:40px">El mapa necesita conexion a internet la primera vez que se abre.</div>';return;}
  if(!vGiraMapaObj){cont.innerHTML='';vGiraMapaObj=crearMapa('vGiraMapa');}
  var planActivo=misGira().filter(function(g){return g.fecha===gDiaActivo;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  var puntos=planActivo.map(function(g){return D.cli.find(function(x){return x.id===g.cid;});}).filter(function(c){return c&&c.gpsOk&&c.lat&&c.lng;});
  vGiraMapaCapa=pintarGiraPuntos(vGiraMapaObj,vGiraMapaCapa,puntos);
  setTimeout(function(){vGiraMapaObj.invalidateSize();},120);
}
// ── Vista admin/gerente: elegir vendedor + dia (hasta hoy+7) y ver su gira planeada ──
var giraVerActiva={vend:'',dia:''};
function barraGiraVerHTML(){
  var vends=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var estilo='background:var(--s2);color:var(--text);border:1px solid var(--border);border-radius:var(--rsm);padding:6px 10px;font-size:12px;cursor:pointer';
  var hoy=today();var lim=new Date();lim.setDate(lim.getDate()+7);var limStr=fechaLocal(lim);
  var h='<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">';
  h+='<span style="font-size:11px;color:var(--cyan);font-weight:700">VER GIRA PLANIFICADA</span>';
  h+='<select id="giraVerVend" onchange="setGiraVerVend(this.value)" style="'+estilo+'">';
  h+='<option value="">— vendedor —</option>';
  vends.forEach(function(u){h+='<option value="'+es(u.u)+'"'+(giraVerActiva.vend===u.u?' selected':'')+'>'+es(u.n)+'</option>';});
  h+='</select>';
  h+='<input type="date" id="giraVerDia" value="'+(giraVerActiva.dia||hoy)+'" min="'+hoy+'" max="'+limStr+'" onchange="setGiraVerDia(this.value)" style="'+estilo+'">';
  if(giraVerActiva.vend)h+='<button class="sm" onclick="salirGiraVer()" style="font-size:11px;color:var(--red)">Salir de la gira</button>';
  h+='</div>';
  return h;
}
function setGiraVerVend(v){giraVerActiva.vend=v;if(!giraVerActiva.dia)giraVerActiva.dia=today();recorridoActivo={vend:'',dia:''};renderGM();}
function setGiraVerDia(d){giraVerActiva.dia=d;renderGM();}
function salirGiraVer(){giraVerActiva={vend:'',dia:''};renderGM();}
function pintarGiraPlanVendedor(mapa,capaVieja,vendUsuario,dia){
  var vu=D.usrs.find(function(u){return u.u===vendUsuario;});
  var nombreVend=vu?vu.n:vendUsuario;
  var ordenados=D.gira.filter(function(g){
    if(g.fecha!==dia)return false;
    var c=D.cli.find(function(x){return x.id===g.cid;});
    return c&&c.vend===nombreVend;
  }).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  var puntos=ordenados.map(function(g){return D.cli.find(function(x){return x.id===g.cid;});}).filter(function(c){return c&&c.gpsOk&&c.lat&&c.lng;});
  return pintarGiraPuntos(mapa,capaVieja,puntos);
}

// Log de un contacto especifico (para mostrar en ficha)
function logDeContacto(cid){
  return D.log.filter(function(e){return e.cid===cid;}).slice().reverse();
}
// Carga el historial y vuelve a abrir la ficha para mostrarlo ya cargado.
function verHistorialContacto(cid){
  cargarLogCompleto(function(){
    if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))aFicha(cid);else abrirFichaV(cid);
  });
}
// HTML del historial de trazabilidad
function htmlLog(cid,limit){
  // Si todavia no se trajo el historial, se ofrece cargarlo en vez de bajarlo
  // siempre: es la coleccion mas pesada y la que menos se consulta.
  if(!LOG_CARGADO){
    return '<button class="sm" onclick="verHistorialContacto(\''+cid+'\')" style="font-size:11px">Ver historial de cambios</button>';
  }
  var entries=logDeContacto(cid).slice(0,limit||20);
  if(!entries.length)return '<div style="color:var(--muted);font-size:12px">Sin historial registrado</div>';
  var tipoCol={visita:'var(--cyan)',etapa:'var(--purple)',conversion:'var(--green)',prospecto:'var(--orange)',venta:'var(--green)',comodato:'var(--yellow)',reasignacion:'var(--orange)',modificacion:'var(--muted)'};
  var tipoEmoji={visita:'&#128203;',etapa:'&#8594;',conversion:'&#11088;',prospecto:'&#43;',venta:'&#128200;',comodato:'&#10052;',reasignacion:'&#8646;',modificacion:'&#9998;'};
  var h='';
  entries.forEach(function(e){
    var col=tipoCol[e.tipo]||'var(--muted)';
    var emo=tipoEmoji[e.tipo]||'&#9679;';
    h+='<div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--border)">';
    h+='<div style="width:22px;text-align:center;font-size:14px;flex-shrink:0">'+emo+'</div>';
    h+='<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:700;color:'+col+'">'+es(e.desc)+'</div>';
    h+='<div style="font-size:10px;color:var(--muted)">'+es(e.u)+' · '+fmtTs(e.ts)+'</div></div></div>';
  });
  return h;
}

// ── MODAL ─────────────────────────────────────────────────────────────
function oMod(t,h){document.getElementById('mT').textContent=t;document.getElementById('mB').innerHTML=h;document.getElementById('modal').classList.add('on');}
function cMod(){
  if(volverAlWizard){volverAlWizard=false;var _w=document.getElementById('sWiz');if(_w)_w.classList.add('on');}document.getElementById('modal').classList.remove('on');}

// ── ADMIN NAV ─────────────────────────────────────────────────────────
function toggleGSide(){
  var s=document.getElementById('gSide');var o=document.getElementById('gOverlay');
  var open=s.classList.contains('open');
  s.classList.toggle('open');
  if(o)o.style.display=open?'none':'block';
}
// ── FILTRO GLOBAL DE VENDEDOR ─────────────────────────────────────────
// Prevalece sobre todos los demas filtros, en todas las pestañas del admin.
var gVendSel='';      // '' = Todos
var gSecActual='D';   // seccion admin activa (para re-renderizar al cambiar el filtro)
function renderVendBtns(){
  var el=document.getElementById('gVendBtns');if(!el)return;
  var vendedores=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var h='<div style="font-size:10px;color:var(--muted);font-weight:700;letter-spacing:.5px;margin-bottom:6px">VIENDO DATOS DE</div>';
  h+='<div style="display:flex;flex-wrap:wrap;gap:5px">';
  h+='<span class="fb'+(gVendSel===''?' on':'')+'" onclick="setVendGlobal(\'\')" style="font-size:11px;padding:5px 11px">Todos</span>';
  vendedores.forEach(function(u){
    h+='<span class="fb'+(gVendSel===u.n?' on':'')+'" onclick="setVendGlobal(this.getAttribute(\'data-v\'))" data-v="'+es(u.n)+'" style="font-size:11px;padding:5px 11px">'+es(u.n)+'</span>';
  });
  h+='</div>';
  el.innerHTML=h;
}
function setVendGlobal(v){
  gVendSel=v||'';
  renderVendBtns();
  gGo(gSecActual); // re-renderiza la seccion activa con el filtro aplicado
}
// Contactos visibles segun el filtro global (para todas las vistas del admin)
function cliGlobal(){var b=D.cli.filter(function(c){return !c.eliminado;});return gVendSel?b.filter(function(c){return c.vend===gVendSel;}):b;}
function visGlobal(){return gVendSel?D.vis.filter(function(v){return v.vend===gVendSel;}):D.vis;}

function gGo(sec){
  if(sec==='Cfg'&&D.user&&D.user.r==='gerente'){toast('El perfil Gerente no tiene acceso a Configuracion','err');return;}
  gSecActual=sec;
  document.querySelectorAll('#gCont .sc').forEach(function(s){s.classList.remove('on');});
  document.querySelectorAll('.gb').forEach(function(b){b.classList.remove('on');});
  var ids={D:'sGD',C:'sGC',E:'sGE',V:'sGV',G:'sGG',Co:'sGCo',P:'sGP',M:'sGM',I:'sGI',Cfg:'sGCfg'};
  var bids={D:'gbD',C:'gbC',E:'gbE',V:'gbV',G:'gbG',Co:'gbCo',P:'gbP',M:'gbM',I:'gbI',Cfg:'gbCfg'};
  var rend={D:renderGD,C:renderGC,E:renderGE,V:renderGV,G:renderGG,Co:renderGCo,P:renderGP,M:renderGM,I:renderGI,Cfg:renderGCfg};
  if(ids[sec]){document.getElementById(ids[sec]).classList.add('on');}
  if(bids[sec]){document.getElementById(bids[sec]).classList.add('on');}
  if(rend[sec]){
    try{rend[sec]();}
    catch(e){
      debugLog('error','renderG'+sec+': '+e.message);
      var cont=document.getElementById(ids[sec]);
      var inner=cont&&cont.querySelector('.scr');
      if(inner)inner.innerHTML='<div style="padding:20px;color:var(--red);font-size:13px">No se pudo cargar esta pantalla. Toca Sync para reintentar.<br><small>'+es(e.message)+'</small></div>';
    }
  }
  // Cerrar menu mobile
  var side=document.getElementById('gSide');var ov=document.getElementById('gOverlay');
  if(side&&side.classList.contains('open')){side.classList.remove('open');if(ov)ov.style.display='none';}
}

// ── WIZARD ENGINE ─────────────────────────────────────────────────────
var W={steps:[],cur:0,data:{},cid:null,tipo:null,nu:false};
function wInit(t,steps,cid,tipo,nu){
  W.steps=steps;W.cur=0;W.data={};W.cid=cid;W.tipo=tipo;W.nu=!!nu;
  document.getElementById('wT').textContent=t;
  showWiz();wRender();
}
function wRender(){
  var s=W.steps[W.cur];var n=W.steps.length;
  document.getElementById('wS').textContent=s.sub||'';
  document.getElementById('wL').textContent=(W.cur+1)+'/'+n;
  document.getElementById('wP').style.width=(((W.cur+1)/n)*100)+'%';
  document.getElementById('wB').innerHTML=s.render(W.data,W.cid);
  document.getElementById('wBk').style.display=W.cur>0?'block':'none';
  var ul=W.cur===n-1;
  document.getElementById('wNx').textContent=ul?'Guardar':'Siguiente';
  document.getElementById('wNx').className=ul?'btn or':'btn';
  if(s.init)setTimeout(function(){s.init();},50);
}
function wBack(){
  if(W.cur===0){
    if(W.nu){
      var c=D.cli.find(function(x){return x.id===W.cid;});
      if(c&&!c.nm){
        D.cli=D.cli.filter(function(x){return x.id!==W.cid;});
        fsDelContacto(W.cid); // el alta ya se habia escrito en Firestore, hay que revertirla
      }
    }
    hideWiz();return;
  }
  W.cur--;wRender();
}
function wPrev(){W.cur--;wRender();}
function wNext(){
  var s=W.steps[W.cur];
  if(s.val){var e=s.val();if(e){toast(e,'err');return;}}
  if(s.sv)s.sv(W.data);
  if(W.cur===W.steps.length-1){wFin();}else{W.cur++;wRender();}
}
function wFin(){
  var v={id:uid(),cid:W.cid,fecha:today(),vend:D.user?D.user.n:'',tipo:W.tipo};
  Object.assign(v,W.data);
  if(v.vendio!==false&&!v.pid){var _pp=pedidoDelDiaSinVisita(v.cid,v.fecha);if(_pp){v.pid=_pp.id;v.vendio=true;v.monto=Number(_pp.total||0);}}
  v=fusionarConAuto(v);
  D.vis.push(v);
  var c=D.cli.find(function(x){return x.id===W.cid;});
  if(c){
    c.ul=v.fecha;
    if(visitaConVenta(v))c.uv=v.fecha;
    // El pedido ya actualizo uv y la deuda: aca solo queda el vinculo
    if(v.eta){c.etapaEmbudo=v.eta;
      // Misma regla que en la visita a prospecto, y para los dos lados:
      // "Cliente Activo" convierte, cualquier otra etapa lo devuelve al embudo.
      if(sincronizarEsP(c,v.eta)==='alta')v.conversion=true;
    }
    if(v.prox)v.prox=ajustarDiaHabil(v.prox);
    if(!v.prox&&v.vendio!==true){
      var etaRef=v.eta||c.etapaEmbudo||'Nuevo Prospecto';
      if(etaRef!=='No Le Interesa'&&etaRef!=='Perdido'){v.prox=sugerirProxima(etaRef);v._proxAuto=true;}
    }
    if(v.prox){
      c.prox=v.prox;
      // Agregar automaticamente a la Gira en la fecha de proxima visita
      var yaEnGira=D.gira.some(function(g){return g.cid===W.cid&&g.fecha===v.prox;});
      if(!yaEnGira){
        var ng={cid:W.cid,fecha:v.prox,orden:D.gira.filter(function(x){return x.fecha===v.prox;}).length};
        D.gira.push(ng);
        fsSetGira(ng);
        toast('Agregado a la Gira para '+fmt(v.prox)+(v._proxAuto?' (sugerida)':''),'ok');
      }
    }
  }
  // Alta de prospecto: la creacion cuenta como visita del dia, asi que la parada
  // queda reflejada tambien en la gira de HOY (y no se puede borrar: ya esta visitada).
  if(W.nu){
    var yaHoyG=D.gira.some(function(g){return g.cid===W.cid&&g.fecha===v.fecha;});
    if(!yaHoyG){
      var ngHoy={cid:W.cid,fecha:v.fecha,orden:D.gira.filter(function(x){return x.fecha===v.fecha;}).length};
      D.gira.push(ngHoy);
      fsSetGira(ngHoy);
    }
  }
  // Trazabilidad
  if(W.tipo==='cliente'){logEvento('visita',W.cid,c?c.nm:'?',visitaConVenta(v)?'Visita con venta':'Visita sin venta','','');}
  else if(W.nu){logEvento('prospecto',W.cid,c?c.nm:'?','Nuevo prospecto registrado','','');}
  else{logEvento('visita',W.cid,c?c.nm:'?','Visita a prospecto','','');}
  fsSetVisita(v);
  if(c)fsSetContacto(c);
  hideWiz();toast('Guardado!','ok');
  // Confirmar ubicacion: si el contacto todavia no tiene GPS confirmado, ofrecerlo ahora
  // (parado en el local). Solo para el vendedor, una unica vez por contacto.
  // Si el contacto viene de Redes Sociales o WhatsApp, quien carga el prospecto esta
  // en la computadora, no en el local: no tiene sentido pedir "Estoy en el local".
  var saltarGps=c&&(c.fuente==='Redes Sociales'||c.fuente==='WhatsApp');
  if(c&&!tieneUbicacion(c)&&!W.origenAdmin&&!saltarGps){
    setTimeout(function(){confirmarUbicacion(c.id);},400);
    return;
  }
  if(W.origenAdmin){
    gGo('C');
  } else if(W.nu&&W.tipo==='prospecto'){
    vGo('C');
  } else {
    renderVH();if(gTab==='ejec')renderVG();
  }
}
// Modal de confirmacion de ubicacion: mini-mapa + boton "Estoy en el local" (GPS).
// Aparece la primera vez que se visita un contacto sin ubicacion confirmada.
var confMapaObj=null;
function confirmarUbicacion(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var h='<div style="font-size:13px;color:var(--muted);margin-bottom:10px">Confirma donde esta ubicado <b style="color:var(--text)">'+es(c.nm)+'</b> para que aparezca en el mapa. Estando parado en el local, toca el boton para marcar el punto exacto.</div>';
  h+='<div id="confMapa" style="width:100%;height:230px;border-radius:var(--rsm);overflow:hidden;background:var(--s2);margin-bottom:10px"></div>';
  h+='<div id="confEstado" style="font-size:12px;color:var(--muted);margin-bottom:10px;text-align:center"></div>';
  h+='<button class="btn" onclick="confMarcarGPS(\''+id+'\')" style="margin:0 0 8px">&#128205; Estoy en el local (marcar GPS)</button>';
  h+='<button class="btn sec" onclick="cMod();'+(!W.origenAdmin?'vGo(\'C\')':'')+'" style="margin:0">Ahora no, confirmar despues</button>';
  oMod('Confirmar ubicacion en el mapa',h);
  // Dibujar el mini-mapa
  setTimeout(function(){
    if(typeof L==='undefined'){var cm=document.getElementById('confMapa');if(cm)cm.innerHTML='<div style="padding:20px;text-align:center;color:var(--muted);font-size:12px">El mapa necesita internet</div>';return;}
    var centro=(c.lat&&c.lng)?[c.lat,c.lng]:[-31.4201,-64.1888];
    confMapaObj=L.map('confMapa',{zoomControl:true,attributionControl:false}).setView(centro,c.lat?15:12);
    capaBase(estiloMapa()).addTo(confMapaObj);
    if(c.lat&&c.lng){
      confMarcador=L.circleMarker([c.lat,c.lng],{radius:10,fillColor:'#fb923c',color:'#0b1220',weight:2,fillOpacity:.9}).addTo(confMapaObj);
      var est=document.getElementById('confEstado');if(est)est.textContent='Ubicacion tentativa por direccion. Marca el GPS para confirmarla.';
    } else {
      var est2=document.getElementById('confEstado');if(est2)est2.textContent='Sin ubicacion todavia. Marca el GPS parado en el local.';
    }
    confMapaObj.invalidateSize();
  },250);
}
var confMarcador=null;
function confMarcarGPS(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var est=document.getElementById('confEstado');if(est)est.textContent='Obteniendo ubicacion...';
  capturarGPS(function(g){
    if(!g||!isFinite(g.lat)||!isFinite(g.lng)){if(est)est.innerHTML='<span style="color:var(--red)">No se pudo obtener el GPS. Verifica que este activado.</span>';return;}
    c=D.cli.find(function(x){return x.id===id;})||c;
    c.lat=g.lat;c.lng=g.lng;c.gpsAcc=g.acc;c.gpsF=g.f;c.gpsOk=true;delete c.gpsAprox;
    fsSetContacto(c);
    logEvento('edicion',c.id,c.nm,'Ubicacion GPS confirmada en visita','','');
    if(confMapaObj){
      confMapaObj.setView([g.lat,g.lng],16);
      if(confMarcador)confMapaObj.removeLayer(confMarcador);
      confMarcador=L.circleMarker([g.lat,g.lng],{radius:11,fillColor:'#4ade80',color:'#0b1220',weight:2,fillOpacity:.95}).addTo(confMapaObj);
    }
    if(est)est.innerHTML='<span style="color:var(--green)">Ubicacion confirmada'+(g.acc?' (precision '+g.acc+'m)':'')+'. Ya aparece en el mapa.</span>';
    toast('Ubicacion confirmada','ok');
    setTimeout(function(){cMod();if(!W.origenAdmin)vGo('C');},1400);
  });
}
function wf(inp,fk,lk,pk){
  if(!inp.files||!inp.files[0])return;
  // Guardar estado del wizard antes de procesar la foto (por si la app se suspende)
  if(W.cid)ls('jwiz_bk',{cid:W.cid,cur:W.cur,tipo:W.tipo,nu:W.nu,data:W.data});
  cFoto(inp.files[0],function(b){
    W.data[fk]=b;
    var l=document.getElementById(lk);if(l)l.textContent='Foto guardada OK';
    var p=document.getElementById(pk);if(p){p.src=b;p.style.display='block';}
    // Limpiar backup ya que se procesó exitosamente
    ls('jwiz_bk',null);
  });
}

// ══════════════════════════════════════════════════════════════════════
// v9.19 — ZONA FIJA AL PROSPECTAR A PIE
// Al cargar un prospecto a mano, provincia, ciudad y barrio quedan fijos 30
// minutos para el proximo. Cada carga vuelve a contar los 30 minutos. Se guarda
// solo en este celular (cada vendedor prospecta en su zona).
// ══════════════════════════════════════════════════════════════════════
var ZONA_FIJA_MIN=30;
function zonaFija(){
  var z=lg('jzonaPros',null);
  if(!z||!z.ts||!z.prov)return null;
  if(Date.now()-z.ts>ZONA_FIJA_MIN*60000)return null;
  if(D.user&&z.u&&z.u!==D.user.u)return null;
  return z;
}
function guardarZonaFija(prov,ciu,bar){
  if(!prov||!ciu)return;
  ls('jzonaPros',{prov:prov,ciu:ciu,bar:bar||'',ts:Date.now(),u:D.user?D.user.u:''});
}
function soltarZonaFija(){
  ls('jzonaPros',null);
  ['pProv','pCiudad','pBarrio'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});
  var bf=document.getElementById('pBarrioFg');if(bf)bf.style.display='none';
  var n=document.getElementById('pZonaNota');if(n)n.style.display='none';
  var p=document.getElementById('pProv');if(p)p.focus();
}
function notaZonaFijaHTML(z){
  var hasta=new Date(z.ts+ZONA_FIJA_MIN*60000);
  var hh=('0'+hasta.getHours()).slice(-2)+':'+('0'+hasta.getMinutes()).slice(-2);
  return '<div id="pZonaNota" style="margin:-6px 0 12px;padding:8px 10px;border-radius:8px;border:1px solid var(--cyan);font-size:12px;display:flex;align-items:center;gap:8px"><div style="flex:1">&#128205; Zona fija hasta las <b>'+hh+'</b>: '+es(z.ciu)+(z.bar?' · '+es(z.bar):'')+'</div><button class="sm" onclick="soltarZonaFija()" style="font-size:11px;padding:3px 8px">Cambiar</button></div>';
}
// ── NUEVO PROSPECTO: wizard 4 pasos ───────────────────────────────────
function aVisPros(id,nu){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  // Zona fija: solo en un alta nueva y si todavia no tiene ubicacion cargada
  var _zf=(nu&&!c.prov&&!c.ciu)?zonaFija():null;
  var _zp={prov:c.prov||(_zf?_zf.prov:''),ciu:c.ciu||(_zf?_zf.ciu:''),bar:c.bar||(_zf?_zf.bar:'')};
  var steps=[
    {sub:'1/4 · Datos del local',
     render:function(){
       var tH=(D.cfg.tipos||[]).map(function(t){return ch(t,t,'tip',false,'');}).join('');
       var prodH=(D.cfg.tiposProducto||[]).map(function(p){return ch(p,p,'prods',true,'');}).join('');
       var fuenteActual=c.fuente||fuenteVigente();
       var fuentes=(D.cfg.fuentes||CFG.fuentes);
       var fuenteH=fuentes.map(function(f){
         return '<span class="fb'+(fuenteActual===f?' on':'')+'" data-fuente="'+es(f)+'" onclick="setFuenteWizard(this)" style="font-size:12px;padding:7px 12px">'+es(f)+'</span>';
       }).join('');
       return '<div style="font-size:20px;font-weight:800;margin-bottom:14px">Datos del local</div>'+
         '<div class="fg"><label class="fl">Como llego este contacto?</label><div class="chips" style="margin-top:6px" id="pFuenteChips">'+fuenteH+'</div></div>'+
         '<div class="fg"><label class="fl">Nombre del local *</label><input class="fi" id="pNm" placeholder="Ej: Kiosco El Sol" value="'+es(c.nm||'')+'"></div>'+
         '<div class="fg"><label class="fl">Dueno o encargado</label><input class="fi" id="pFan" placeholder="Ej: Juan Perez" value="'+es(c.fan||'')+'"></div>'+
         '<div class="fg"><label class="fl">Telefono *</label><input class="fi" id="pTel" type="tel" inputmode="numeric" placeholder="Ej: 3511234567" value="'+es(c.tel||'')+'"></div>'+
         '<div class="fg"><label class="fl">Telefono adicional <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="pTel2" type="tel" inputmode="numeric" placeholder="Otro numero" value="'+es(c.tel2||'')+'"></div>'+
         '<div class="fg"><label class="fl">Email <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="pEmail" type="email" inputmode="email" placeholder="mail@ejemplo.com" value="'+es(c.email||'')+'"></div>'+
         '<div id="pDupAviso"></div>'+
         '<div class="fg"><label class="fl">Direccion</label><input class="fi" id="pDir" placeholder="Calle y numero" value="'+es(c.dir||'')+'"></div>'+
         '<div class="fg" style="position:relative"><label class="fl">Provincia *</label><input class="fi" id="pProv" autocomplete="off" placeholder="Escribi para buscar..." value="'+es(_zp.prov)+'"><div id="pProvSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>'+
         '<div class="fg" style="position:relative"><label class="fl">Ciudad *</label><input class="fi" id="pCiudad" autocomplete="off" placeholder="Escribi para buscar..." value="'+es(_zp.ciu)+'"><div id="pCiudadSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>'+
         '<div class="fg" id="pBarrioFg" style="position:relative;'+(_zp.ciu==='Córdoba Capital'?'':'display:none')+'"><label class="fl">Barrio</label><input class="fi" id="pBarrio" autocomplete="off" placeholder="Escribi para buscar..." value="'+es(_zp.bar)+'"><div id="pBarrioSugg" style="display:none;position:absolute;left:0;right:0;top:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);max-height:200px;overflow-y:auto;z-index:50"></div></div>'+
         (_zf?notaZonaFijaHTML(_zf):'')+
         '<div class="fg"><label class="fl">Tipo de negocio</label><div class="chips" style="margin-top:6px">'+tH+'</div></div>'+
         '<div class="fg"><label class="fl">Productos que le queremos vender (podes elegir varios)</label><div class="chips" style="margin-top:6px">'+prodH+'</div></div>';
     },
     init:function(){
       if(c.tipo)sc('tip',c.tipo);
       if(c.prods&&c.prods.length){c.prods.forEach(function(p){var el=document.querySelector('[data-id="'+p+'"][data-g="prods"]');if(el)el.classList.add('on');});}
       var nmE=document.getElementById('pNm'),telE=document.getElementById('pTel');
       if(nmE)nmE.addEventListener('blur',chequearDupVivo);
       if(telE){telE.addEventListener('blur',chequearDupVivo);telE.addEventListener('input',function(){if(this.value.replace(/\D/g,'').length>=8)chequearDupVivo();});}
       initAuto('pProv','pProvSugg',function(){return ARG_PROV;});
       initAuto('pCiudad','pCiudadSugg',function(){var pv=document.getElementById('pProv').value;return ARG_CIU[pv]||[];});
       initAuto('pBarrio','pBarrioSugg',function(){return ARG_BARRIOS;});
       document.getElementById('pProv').addEventListener('change',function(){document.getElementById('pCiudad').value='';});
       document.getElementById('pCiudad').addEventListener('change',function(){
         var v=this.value.trim();
         var bf=document.getElementById('pBarrioFg');if(bf)bf.style.display=(v==='Córdoba Capital')?'block':'none';
       });
     },
     val:function(){
       var nm=document.getElementById('pNm').value.trim();
       var tel=document.getElementById('pTel').value.trim();
       var prov=document.getElementById('pProv').value;
       var ciu=document.getElementById('pCiudad').value.trim();
       if(!nm)return 'Ingresa el nombre del local';
       if(!tel)return 'Ingresa el telefono';
       if(!prov)return 'Selecciona la provincia';
       if(!ciu)return 'Ingresa la ciudad';
       var tn=tel.replace(/\D/g,'');
       // Telefono exacto = bloqueo (es casi seguro el mismo comercio)
       var dp=D.cli.find(function(x){return x.tel&&x.tel.replace(/\D/g,'')===tn&&x.id!==W.cid;});
       if(dp)return 'Ya existe un contacto con ese telefono: '+dp.nm+(dp.eliminado?' (esta en la papelera)':dp.vend?' (vendedor '+dp.vend+')':'');
       return null;
     },
     sv:function(d){
       c.nm=d.nm=document.getElementById('pNm').value.trim();
       c.fan=d.fan=document.getElementById('pFan').value.trim();
       c.tel=d.tel=document.getElementById('pTel').value.trim();
       c.dir=d.dir=document.getElementById('pDir').value.trim();
       c.prov=d.prov=document.getElementById('pProv').value.trim();
       c.ciu=d.ciu=document.getElementById('pCiudad').value.trim();
       var bEl=document.getElementById('pBarrio');c.bar=d.bar=(bEl&&c.ciu==='Córdoba Capital')?bEl.value.trim():'';
       if(nu)guardarZonaFija(c.prov,c.ciu,c.bar);   // v9.19: queda fija 30 min para el proximo
       c.tipo=d.tipo=gc('tip');
       c.prods=d.prods=gcs('prods');
       var emailEl2=document.getElementById('pEmail');c.email=d.email=emailEl2?emailEl2.value.trim():'';
       var tel2El=document.getElementById('pTel2');c.tel2=d.tel2=tel2El?tel2El.value.trim():'';
       // Fuente del lead: la que quedo marcada en los chips
       var chipF=document.querySelector('#pFuenteChips .fb.on');
       c.fuente=d.fuente=(chipF?chipF.getAttribute('data-fuente'):(c.fuente||'Prospeccion directa'));
       fsSetContacto(c);
     }},

    {sub:'2/4 · Competencia',
     render:function(){
       return '<div style="font-size:20px;font-weight:800;margin-bottom:14px">Competencia</div>'+
         '<div class="fg"><label class="fl">Marcas presentes</label><div class="chips" style="margin-top:6px">'+
         ch('Frigor','Frigor','comp',true,'')+ch('Arcor','Arcor','comp',true,'')+ch('Grido','Grido','comp',true,'')+ch('Glups','Glups','comp',true,'')+ch('Sin competencia','Sin competencia','comp',true,'gon')+ch('Otra','Otra','comp',true,'')+'</div></div>'+
         '<div class="fg"><label class="fl">Freezer</label><div class="chips" style="margin-top:6px">'+
         ch('Propio','Freezer propio','cFr',false,'gon')+ch('Competencia','De la competencia','cFr',false,'oon')+ch('Sin freezer','Sin freezer','cFr',false,'')+'</div></div>'+
         '<div class="fg"><label class="fl">Observaciones de la competencia</label><textarea class="fi fta" id="cEx" placeholder="Precios, condiciones, notas...">'+es(c.cEx||'')+'</textarea></div>';
     },
     init:function(){if(c.comp){c.comp.split(',').forEach(function(cv){var el=document.querySelector('[data-id="'+cv.trim()+'"][data-g="comp"]');if(el)el.classList.add('on');});}if(c.cFr)sc('cFr',c.cFr);},
     sv:function(d){c.comp=d.comp=gcs('comp').join(', ');c.cFr=d.cFr=gc('cFr');c.cEx=d.cEx=document.getElementById('cEx').value;fsSetContacto(c);}},
    {sub:'3/4 · Evaluacion del comercio',
     render:function(){
       return '<div style="font-size:20px;font-weight:800;margin-bottom:14px">Evaluacion</div>'+
         '<div class="card"><div class="ct">Calificacion de ubicacion</div><div class="chips">'+ch('A','A — Excelente','cU',false,'gon')+ch('B','B — Buena','cU',false,'gon')+ch('C','C — Regular','cU',false,'oon')+ch('D','D — Baja','cU',false,'ron')+'</div></div>'+
         '<div class="card"><div class="ct">Transito</div><div class="chips">'+ch('Alto','Alto','tr',false,'gon')+ch('Medio','Medio','tr',false,'oon')+ch('Bajo','Bajo','tr',false,'ron')+'</div></div>'+
         '<div class="fg"><label class="fl">Proxima visita</label><input class="fi" type="date" id="pPV" value="'+es(c.prox||'')+'"></div>';
     },
     init:function(){if(c.calU)sc('cU',c.calU);if(c.trans)sc('tr',c.trans);},
     sv:function(d){c.calU=d.calU=gc('cU');c.trans=d.trans=gc('tr');d.prox=document.getElementById('pPV').value;if(d.prox)c.prox=d.prox;fsSetContacto(c);}},
    {sub:'4/4 · Observaciones',
     render:function(){
       var etH=ET.map(function(e){var col=EC[e];return '<div onclick="sEt(\''+es(e)+'\')" id="et_'+e.replace(/\s/g,'_')+'" style="padding:12px 14px;border-radius:var(--rsm);border:1px solid var(--border);background:var(--s2);cursor:pointer;margin-bottom:6px;display:flex;align-items:center;gap:10px"><div style="width:10px;height:10px;border-radius:50%;background:'+col+'"></div><div style="font-size:13px;font-weight:700">'+es(e)+'</div></div>';}).join('');
       return '<div style="font-size:20px;font-weight:800;margin-bottom:14px">Observaciones</div>'+
         '<div class="fg"><label class="fl">Notas de la visita</label><textarea class="fi fta" id="pObs" placeholder="Cualquier dato relevante...">'+es(c.obs||'')+'</textarea></div>'+
         '<div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">ETAPA DEL EMBUDO</div>'+etH;
     },
     init:function(){sEt(c.etapaEmbudo||'Nuevo Prospecto');},
     sv:function(d){c.obs=d.obs=document.getElementById('pObs').value;c.etapaEmbudo=d.eta=W.data.eta||'Nuevo Prospecto';if(!c.ing)c.ing=today();fsSetContacto(c);}}
  ];
  wInit(nu?'Nuevo prospecto':c.nm,steps,id,'prospecto',nu);
}
function sEt(et){
  W.data.eta=et;
  ET.forEach(function(e){var el=document.getElementById('et_'+e.replace(/\s/g,'_'));if(el){var col=EC[e];el.style.borderColor=e===et?col:'var(--border)';el.style.background=e===et?'rgba('+h2r(col)+',.1)':'var(--s2)';}});
}

// ── VISITA CLIENTE: wizard 3 pasos ────────────────────────────────────
// Paso freezer (con foto) solo si el cliente tiene un comodato ACTIVO (freezer nuestro).
// Estado de un comodato: 'por_firmar' -> 'por_entregar' -> 'activo' (y 'ret'=retirado).
// Los comodatos viejos sin campo 'estado' se consideran activos (retrocompatibilidad).
function estadoComodato(co){
  if(co.cancel)return 'cancel';   // se acordo pero la negociacion se cayo antes de entregar
  if(co.ret)return 'ret';
  return co.estado||'activo';
}
function labelEstadoCom(e){
  return {por_firmar:'POR FIRMAR',por_entregar:'POR ENTREGAR',activo:'ACTIVO',ret:'RETIRADO',cancel:'SE CAYO'}[e]||'ACTIVO';
}
function colorEstadoCom(e){
  return {por_firmar:'#fbbf24',por_entregar:'#22d3ee',activo:'#4ade80',ret:'#f87171',cancel:'#94a3b8'}[e]||'#4ade80';
}
// Cuando se acordo el freezer y despues no se entrego porque la negociacion se
// cayo. NO es un retiro: el freezer nunca salio. Queda registrado con el motivo
// para poder mirar despues por que se caen los acuerdos.
function caerComodato(id,despues){
  if(soloLectura())return;
  var co=D.com.find(function(x){return x.id===id;});if(!co)return;
  var e=estadoComodato(co);
  if(e!=='por_firmar'&&e!=='por_entregar'){toast('Solo se puede dar de baja un acuerdo que todavia no se entrego','err');return;}
  var m=prompt('Por que se cayo el acuerdo con "'+(co.cnm||'')+'"?\n(se guarda como motivo, podes dejarlo vacio)','');
  if(m===null)return;
  co.cancel=true;
  co.fcancel=fechaLocal();
  co.motivoCancel=(m||'').trim();
  logEvento('comodato',co.cid,co.cnm||'?','Acuerdo de freezer caido'+(co.motivoCancel?' · '+co.motivoCancel:''),e,'cancelado');
  fsSetComodato(co);
  toast('Acuerdo dado de baja','ok');
  if(despues==='v')renderVCo();else refrescarComodatos();
}
// Vuelve a poner en juego un acuerdo que se habia dado por caido
function revivirComodato(id,despues){
  if(soloLectura())return;
  var co=D.com.find(function(x){return x.id===id;});if(!co)return;
  if(!confirm('Volver a poner en juego el acuerdo con "'+(co.cnm||'')+'"?'))return;
  co.cancel=false;co.fcancel='';co.motivoCancel='';
  logEvento('comodato',co.cid,co.cnm||'?','Acuerdo de freezer reactivado','cancelado',co.estado||'por_firmar');
  fsSetComodato(co);
  toast('Acuerdo reactivado','ok');
  if(despues==='v')renderVCo();else refrescarComodatos();
}
// Un comodato sigue "en juego": ni retirado ni con el acuerdo caido.
// Antes se usaba !co.ret en media docena de lugares, asi que los acuerdos que
// Jorge daba de baja seguian contando en los avisos y en los tableros.
function comVigente(co){
  var e=estadoComodato(co);
  return e!=='ret'&&e!=='cancel';
}
// El cliente "tiene freezer nuestro" (para el control de freezer en visitas) solo si ya se entrego.
function tieneFreezerNuestro(cid){
  return D.com.some(function(co){return co.cid===cid&&estadoComodato(co)==='activo';});
}
// Muestra la foto del freezer guardada en una visita
function verFotoVisita(vid){
  var v=D.vis.find(function(x){return x.id===vid;});if(!v||!v.fF)return;
  oMod('Foto del freezer','<img src="'+v.fF+'" style="width:100%;border-radius:var(--rsm)"><div style="font-size:12px;color:var(--muted);text-align:center;margin-top:8px">'+fmt(v.fecha)+(v.vend?' · '+es(v.vend):'')+'</div>');
}
function aVisita(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var rz=D.cfg.razones||['Sin plata','Freezer lleno','Otro'];
  var conFreezer=tieneFreezerNuestro(id);
  var steps=[
    // PASO 1: Imagen del local (exterior + interior en una sola pantalla, sin foto)
    {sub:'Imagen del local',
     render:function(){return '<div style="font-size:20px;font-weight:800;margin-bottom:12px">Imagen del local</div>'+
       '<div class="card"><div class="ct">Exterior</div><div style="color:var(--muted);font-size:12px;margin-bottom:8px">Carteleria, limpieza y acceso</div><div class="chips">'+ch('OK','OK','ext',false,'gon')+ch('Mejorar','Necesita mejora','ext',false,'oon')+ch('Critico','Critico','ext',false,'ron')+'</div></div>'+
       '<div class="card"><div class="ct">Interior</div><div style="color:var(--muted);font-size:12px;margin-bottom:8px">Orden, limpieza y presentacion</div><div class="chips">'+ch('OK','OK','int',false,'gon')+ch('Mejorar','Necesita mejora','int',false,'oon')+ch('Critico','Critico','int',false,'ron')+'</div></div>'+
       '<div class="fg" style="margin-top:6px"><label class="fl">Observaciones</label><textarea class="fi fta" id="oLocal" placeholder="Detalles del local..."></textarea></div>';},
     init:function(){if(W.data.iE)sc('ext',W.data.iE);if(W.data.iI)sc('int',W.data.iI);var o=document.getElementById('oLocal');if(o&&W.data.oLocal)o.value=W.data.oLocal;},
     sv:function(d){d.iE=gc('ext');d.iI=gc('int');d.oLocal=document.getElementById('oLocal').value;}},
    // PASO 2: Control del freezer (mantenimiento) + 1 foto — SOLO si tiene comodato activo
    {sub:'Control del freezer',skip:!conFreezer,
     render:function(){return '<div style="font-size:20px;font-weight:800;margin-bottom:4px">Control del freezer</div><div style="color:var(--muted);font-size:12px;margin-bottom:14px">Mantenimiento de la unidad en comodato</div><div class="card"><div class="ct">Ubicacion</div><div class="chips">'+ch('OK','OK','fU',false,'gon')+ch('Mej','Mejorable','fU',false,'oon')+ch('Reu','Reubicar','fU',false,'ron')+'</div></div><div class="card"><div class="ct">Planimetria</div><div class="chips">'+ch('OK','OK','fP',false,'gon')+ch('Mej','Mejorable','fP',false,'oon')+ch('Cri','Critica','fP',false,'ron')+'</div></div><div class="card"><div class="ct">Estado exterior</div><div class="chips">'+ch('OK','OK','fX',false,'gon')+ch('Ate','Necesita atencion','fX',false,'oon')+ch('Rot','Roto/Falla','fX',false,'ron')+'</div></div><div class="card"><div class="ct">Estado interior</div><div class="chips">'+ch('OK','OK','fN',false,'gon')+ch('Esc','Escarchado','fN',false,'oon')+ch('Des','Desorganizado','fN',false,'ron')+'</div></div><label class="pb"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="1.8" stroke-linecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span id="lF">Foto del freezer (opcional)</span><input type="file" accept="image/*" capture="environment" style="display:none" onchange="wf(this,\'fF\',\'lF\',\'pF\')"></label><img id="pF" class="pp">';},
     init:function(){['fU','fP','fX','fN'].forEach(function(g){if(W.data['fr'+g])sc(g,W.data['fr'+g]);});if(W.data.fF){var p=document.getElementById('pF');if(p){p.src=W.data.fF;p.style.display='block';}var l=document.getElementById('lF');if(l)l.textContent='Foto guardada OK';}},
     sv:function(d){['fU','fP','fX','fN'].forEach(function(g){d['fr'+g]=gc(g);});}},
    // PASO 3: Venta
    {sub:'Venta',
     render:function(){
       // v9.21: si hoy ya se le tomo un pedido, es el pedido de esta visita
       if(!W.data.pid){var _pp=pedidoDelDiaSinVisita(W.cid);if(_pp){W.data.pid=_pp.id;W.data.vendio=true;W.data.monto=Number(_pp.total||0);}}
       var rzH=rz.map(function(r){return ch(r,r,'nv',true,'');}).join('');
       return '<div style="font-size:20px;font-weight:800;margin-bottom:14px">Venta</div><div id="deuWiz">'+deudaEnVisitaHTML(W.cid,'wiz')+'</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px"><div id="bS" onclick="tgV(true)" style="padding:18px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-size:18px;font-weight:800;cursor:pointer;background:var(--s2);color:var(--muted)">SI</div><div id="bN" onclick="tgV(false)" style="padding:18px;border-radius:var(--r);border:2px solid var(--border);text-align:center;font-size:18px;font-weight:800;cursor:pointer;background:var(--s2);color:var(--muted)">NO</div></div><div id="nvSi" style="display:none">'+pedidoEnVisitaHTML()+'</div><div id="nvS" style="display:none"><div class="ct">Motivo (podes elegir varios)</div><div class="chips">'+rzH+'</div><div id="nvO" style="display:none;margin-top:8px"><input class="fi" id="otroT" placeholder="Especifica el motivo..."></div></div><div class="fg" style="margin-top:14px"><label class="fl">Notas de la visita</label><textarea class="fi fta" id="ntV" placeholder="Observaciones, acuerdos..."></textarea></div><div class="fg"><label class="fl">Proxima visita</label><input class="fi" type="date" id="prV"></div>';
     },
     init:function(){if(W.data.vendio===true)tgV(true);else if(W.data.vendio===false)tgV(false);},
     sv:function(d){d.nt=document.getElementById('ntV').value;d.prox=document.getElementById('prV').value;if(d.vendio===false){d.razones=gcs('nv');var ot=document.getElementById('otroT');if(ot&&ot.value)d.otroM=ot.value;}}}
  ].filter(function(s){return !s.skip;}); // saca el paso freezer si no corresponde
  wInit(c.nm,steps,id,'cliente',false);
}
// Lo que se ve cuando el vendedor marca que SI vendio: o el boton para tomar
// el pedido, o el resumen del pedido que ya cargo en esta misma visita.
function pedidoEnVisitaHTML(){
  var p=W.data.pid?D.ped.find(function(x){return x.id===W.data.pid;}):null;
  if(p){
    var debe=p.cobrado!==undefined?(Number(p.total||0)-Number(p.cobrado||0)):0;
    var h='<div class="card" style="border:1px solid var(--green)"><div class="ct" style="color:var(--green)">PEDIDO CARGADO</div>';
    h+='<div style="font-size:20px;font-weight:900;color:var(--green)">'+plata(p.total)+'</div>';
    h+='<div style="font-size:12px;color:var(--muted)">'+(p.items?p.items.length:0)+' renglones</div>';
    if(debe>0)h+='<div style="font-size:12px;color:var(--red);font-weight:700;margin-top:4px">Quedo debiendo '+plata(debe)+'</div>';
    h+='<button class="sm" onclick="tomarPedidoEnVisita()" style="margin-top:8px">Corregir el pedido</button>';
    h+='</div>';
    return h;
  }
  return '<div class="card"><div style="font-size:12px;color:var(--muted);margin-bottom:8px">Carga el pedido con los productos: de ahi salen el total, el texto para fabrica y la deuda si no lo cobraste entero.</div>'+
    '<button class="btn" onclick="tomarPedidoEnVisita()" style="margin:0">Tomar el pedido</button></div>';
}
// Abre el modulo de pedidos desde el wizard. Al guardar, guardarPedido detecta
// que venimos de una visita y vuelve solo a este paso.
var volverAlWizard=false;
function tomarPedidoEnVisita(){
  if(!W.cid)return;
  volverAlWizard=true;
  abrirPedido(W.cid);
}
// Refresca el bloque del pedido cuando se vuelve de cargarlo
function refrescarPedidoEnVisita(){
  var box=document.getElementById('nvSi');
  if(box)box.innerHTML=pedidoEnVisitaHTML();
}
function tgV(si){
  W.data.vendio=si;
  var bS=document.getElementById('bS');var bN=document.getElementById('bN');var sec=document.getElementById('nvS');
  if(bS){bS.style.background=si?'rgba(74,222,128,.2)':'var(--s2)';bS.style.borderColor=si?'var(--green)':'var(--border)';bS.style.color=si?'var(--green)':'var(--muted)';}
  if(bN){bN.style.background=!si?'rgba(248,113,113,.2)':'var(--s2)';bN.style.borderColor=!si?'var(--red)':'var(--border)';bN.style.color=!si?'var(--red)':'var(--muted)';}
  if(sec)sec.style.display=si?'none':'block';
  var secSi=document.getElementById('nvSi');if(secSi)secSi.style.display=si?'block':'none';
  setTimeout(function(){var op=document.querySelector('[data-id="Otro"][data-g="nv"]');if(op&&!op._ok){op._ok=true;op.addEventListener('click',function(){var r=document.getElementById('nvO');if(r)r.style.display=op.classList.contains('on')?'block':'none';});}},50);
}

// ── GIRA UNIFICADA (semanal + tarjetas del día) ─────────────────────
var gSemOffset=0;
var giraVistaSemana=false;
// Turno del dia para cada parada de la gira: '' (sin definir) | 'manana' | 'tarde'
function cicloTurno(cid,fecha){
  if(giraBloqueada(cid,fecha))return;
  var g=D.gira.find(function(x){return x.cid===cid&&x.fecha===fecha;});if(!g)return;
  var ord=['','manana','tarde'];
  var i=ord.indexOf(g.turno||'');
  // En un dia con horarios no existe "sin horario": el toque alterna manana/tarde
  // y la deja fijada a mano (Cargar ruta la vuelve a automatica).
  if(g.hora){g.turno=g.turno==='tarde'?'manana':'tarde';g.turnoMan=true;delete g.horaFija;}
  else g.turno=ord[(i+1)%ord.length];
  fsSetGira(g);
  recalcSiHorario(fecha);
  if(giraCont==='gGB')renderGG();else renderVG();
}
function labelTurno(t){return t==='manana'?'Mañana':t==='tarde'?'Tarde':'Sin horario';}
// Vista de chequeo general: los 5 dias de la semana uno al lado del otro, cada uno
// con sus paradas separadas en Mañana / Tarde / Sin horario. Tarjetas minimas
// (solo nombre + local) a proposito, es para ver el panorama completo de un vistazo.
function renderGiraSemanaHTML(lunes,hoy){
  var diasLbl=['Lunes','Martes','Miercoles','Jueves','Viernes'];
  var h='<div class="scr"><div style="display:flex;gap:10px;overflow-x:auto;padding:4px 2px 14px">';
  for(var i=0;i<5;i++){
    var dia=new Date(lunes);dia.setDate(lunes.getDate()+i);
    var diaS=fechaLocal(dia);
    var esHoy=diaS===hoy;
    var plan=misGira().filter(function(g){return g.fecha===diaS;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
    h+='<div style="min-width:210px;max-width:210px;flex-shrink:0;background:var(--s1);border:1px solid '+(esHoy?'var(--cyan)':'var(--border)')+';border-radius:var(--r);overflow:hidden">';
    h+='<div style="padding:8px 10px;border-bottom:1px solid var(--border);background:'+(esHoy?'rgba(34,211,238,.08)':'transparent')+'">';
    h+='<div style="font-size:12px;font-weight:800;color:'+(esHoy?'var(--cyan)':'var(--text)')+'">'+diasLbl[i]+'</div>';
    h+='<div style="font-size:10px;color:var(--muted)">'+dia.getDate()+'/'+(dia.getMonth()+1)+' · '+plan.length+' parada'+(plan.length!==1?'s':'')+'</div>';
    h+='</div>';
    var _bl=bloquesDelDia(diaS);
    if(!plan.length){
      if(!_bl.length)h+='<div style="padding:14px 10px;text-align:center;font-size:11px;color:var(--muted)">Sin paradas</div>';
      else _bl.forEach(function(b){h+=filaBloqueHTML(b,true);});
    } else {
      // Las 3 secciones se muestran siempre (aunque esten vacias) para que se vea
      // la division Manana/Tarde desde el primer momento, no solo despues de etiquetar.
      ['manana','tarde',''].forEach(function(turno){
        var deLTurno=plan.filter(function(g){return (g.turno||'')===turno;});
        h+='<div style="padding:6px 10px 2px;font-size:9px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.4px">'+labelTurno(turno)+'</div>';
        var _blT=turno===''?[]:_bl.filter(function(b){return (hm2min(b.d)>=hm2min(cfgHorario().inicioTarde))===(turno==='tarde');});
        if(!deLTurno.length&&!_blT.length){h+='<div style="padding:0 10px 6px;font-size:11px;color:var(--muted);font-style:italic">— sin visitas —</div>';}
        deLTurno.forEach(function(g){
          var c=D.cli.find(function(x){return x.id===g.cid;});if(!c)return;
          var etaCol=EC[c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo')]||'#94a3b8';
          h+='<div style="display:flex;align-items:center;gap:6px;padding:6px 10px;border-left:3px solid '+etaCol+';margin:2px 6px;background:var(--s2);border-radius:6px;cursor:pointer" onclick="abrirVisita(\''+g.cid+'\')">';
          h+='<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(g.hora?'<span style="color:'+(g.fuera?'var(--red)':'var(--muted)')+';font-variant-numeric:tabular-nums">'+g.hora+'</span> ':'')+es(c.nm)+chipsMarcasHTML(g,true)+'</div>';
          if(c.fan)h+='<div style="font-size:11px;color:var(--cyan);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.fan)+'</div>';
          h+='</div>';
          h+='<button onclick="event.stopPropagation();cicloTurno(\''+g.cid+'\',\''+diaS+'\')" title="Tocar para cambiar el horario" style="background:none;border:1px solid var(--border);border-radius:5px;color:var(--muted);font-size:8px;font-weight:700;padding:3px 5px;cursor:pointer;flex-shrink:0">'+(g.turno==='manana'?'AM':g.turno==='tarde'?'PM':'—')+'</button>';
          h+='</div>';
        });
        _blT.forEach(function(b){h+=filaBloqueHTML(b,true);});
      });
    }
    h+='</div>';
  }
  h+='</div></div>';
  return h;
}
var gTab="ejec"; // compatibilidad con wFin y guardarVisitaProspecto
var gDiaActivo='';   // fecha 'YYYY-MM-DD' del día expandido

// La misma pantalla de Gira sirve para el vendedor y para el admin: lo unico
// que cambia es en que contenedor se dibuja y de quien son las paradas.
var giraCont='vGB';
function renderGG(){
  giraCont='gGB';
  var vendedores=D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});
  var enc='<div style="padding:10px 14px;background:var(--s1);border-bottom:1px solid var(--border)">';
  enc+='<div style="font-size:10px;color:var(--muted);font-weight:700;letter-spacing:.5px;margin-bottom:6px">GIRA DE</div>';
  enc+='<div style="display:flex;flex-wrap:wrap;gap:5px">';
  enc+='<span class="fb'+(gVendSel===''?' on':'')+'" onclick="setVendGlobal(\'\')" style="font-size:11px;padding:5px 11px">Todos</span>';
  vendedores.forEach(function(u){
    enc+='<span class="fb'+(gVendSel===u.n?' on':'')+'" onclick="setVendGlobal(this.getAttribute(\'data-v\'))" data-v="'+es(u.n)+'" style="font-size:11px;padding:5px 11px">'+es(u.n)+'</span>';
  });
  enc+='</div></div>';
  renderVG();
  var cont=document.getElementById('gGB');
  if(cont)cont.innerHTML=enc+cont.innerHTML;
}
function renderVG(){
  var hoy=today();
  if(!gDiaActivo){
    // Por defecto: hoy. Pero si hoy es sabado/domingo (dias que no existen en la
    // grilla Lun-Vie), arrancar mostrando el LUNES de la semana que viene.
    var dh=new Date();
    if(dh.getDay()===6||dh.getDay()===0){
      dh.setDate(dh.getDate()+(dh.getDay()===6?2:1));
      gDiaActivo=fechaLocal(dh);
      gSemOffset=1;
    } else {
      gDiaActivo=hoy;
    }
  }
  // Calcular lunes de la semana según offset
  var lunes=new Date();
  var dow=lunes.getDay()===0?6:lunes.getDay()-1;
  lunes.setDate(lunes.getDate()-dow+(gSemOffset*7));
  lunes.setHours(0,0,0,0);
  var viernes=new Date(lunes);viernes.setDate(lunes.getDate()+4);
  var lunesS=fechaLocal(lunes);
  var viernesS=fechaLocal(viernes);
  var nomSem=lunes.toLocaleDateString('es-AR',{day:'numeric',month:'short'})+' — '+viernes.toLocaleDateString('es-AR',{day:'numeric',month:'short'});
  var h='';
  // Navegación semana
  h+='<div style="display:flex;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border);flex-shrink:0">';
  h+='<button onclick="gSemOffset-=1;renderVG()" style="background:none;border:none;color:var(--cyan);font-size:20px;cursor:pointer;padding:4px 10px;border-radius:6px">&#8249;</button>';
  h+='<div style="flex:1;text-align:center"><div style="font-size:13px;font-weight:700">'+nomSem+'</div>';
  h+='<div style="font-size:10px;color:var(--muted)">'+(gSemOffset===0?'Esta semana':gSemOffset===1?'Próxima semana':gSemOffset>0?'+'+gSemOffset+' semanas':gSemOffset+' semanas')+'</div></div>';
  h+='<button onclick="gSemOffset+=1;if(gSemOffset>4)gSemOffset=4;renderVG()" style="background:none;border:none;color:'+(gSemOffset>=4?'var(--border)':'var(--cyan)')+';font-size:20px;cursor:pointer;padding:4px 10px;border-radius:6px" '+(gSemOffset>=4?'disabled':'')+'>&#8250;</button>';
  h+='</div>';
  // Grilla Lun-Vie
  var dias=['Lun','Mar','Mie','Jue','Vie'];
  h+='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:8px 10px;border-bottom:1px solid var(--border);flex-shrink:0">';
  for(var i=0;i<5;i++){
    var dia=new Date(lunes);dia.setDate(lunes.getDate()+i);
    var diaS=fechaLocal(dia);
    var plan=misGira().filter(function(g){return g.fecha===diaS;});
    var visitados=plan.filter(function(g){return D.vis.some(function(v){return v.cid===g.cid&&v.fecha===diaS;});}).length;
    var esHoy=diaS===hoy;var esActivo=diaS===gDiaActivo;
    var borderCol=esActivo?'var(--cyan)':esHoy?'rgba(34,211,238,.3)':'var(--border)';
    h+='<div onclick="gDiaActivo=\''+diaS+'\';renderVG()" style="background:'+(esActivo?'rgba(34,211,238,.1)':'var(--s1)')+';border:2px solid '+borderCol+';border-radius:8px;padding:8px 4px;text-align:center;cursor:pointer">';
    h+='<div style="font-size:10px;font-weight:700;color:'+(esHoy?'var(--cyan)':'var(--muted)')+';text-transform:uppercase">'+dias[i]+'</div>';
    h+='<div style="font-size:17px;font-weight:900;color:'+(esActivo?'var(--cyan)':'var(--text)')+'">'+dia.getDate()+'</div>';
    if(plan.length){
      h+='<div style="font-size:10px;color:'+(visitados===plan.length?'var(--green)':esActivo?'var(--cyan)':'var(--muted)')+'">'+visitados+'/'+plan.length+'</div>';
    }
    h+='</div>';
  }
  h+='</div>';
  h+='<div style="padding:6px 14px;display:flex;gap:6px"><button class="sm cy" style="font-size:11px" onclick="abrirCargarSemana()" title="Visitas fijas de la semana tipo, con su hora">&#128467; Cargar semana</button><button class="sm" style="margin-left:auto;font-size:11px" onclick="giraVistaSemana=!giraVistaSemana;renderVG()">'+(giraVistaSemana?'&#128203; Ver por dia':'&#128197; Ver semana completa')+'</button></div>';
  // Verificar si el día activo está en esta semana; si no, seleccionar el lunes
  if(gDiaActivo<lunesS||gDiaActivo>viernesS){gDiaActivo=lunesS;}
  // Tarjetas del día activo
  var diaActivoD=new Date(gDiaActivo+'T12:00:00');
  var nomDia=diaActivoD.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  var planActivo=misGira().filter(function(g){return g.fecha===gDiaActivo;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  if(giraVistaSemana){
    h+=renderGiraSemanaHTML(lunes,hoy);
  } else {
  h+='<div class="scr">';
  h+='<div style="padding:10px 14px 6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">';
  h+='<div style="font-size:13px;font-weight:700;text-transform:capitalize;flex:1;min-width:140px">'+nomDia+(gDiaActivo===hoy?' <span style="background:rgba(34,211,238,.15);color:var(--cyan);font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px">HOY</span>':'')+'</div>';
  var limiteMapa=new Date();limiteMapa.setDate(limiteMapa.getDate()+7);
  var dentroDeRango=gDiaActivo>=hoy&&gDiaActivo<=fechaLocal(limiteMapa);
  if(dentroDeRango&&planActivo.length)h+='<button class="sm" onclick="toggleGiraMapaVG()">'+(giraMapaOn?'&#9776; Lista':'&#128506; Mapa')+'</button>';
  if(planActivo.length>1)h+='<button class="sm" onclick="agruparGiraPorBarrio(\''+gDiaActivo+'\')" title="Ordenar las paradas por zona">&#128205; Por barrio</button>';
  if(dentroDeRango)h+='<button class="sm cy" onclick="abrirCargarRuta(\''+gDiaActivo+'\')" title="Clientes activos de los barrios del dia, ordenados por GPS y con hora">&#128339; Cargar ruta</button>';
  if(dentroDeRango)h+='<button class="sm cy" onclick="abrirCargarZona(\''+gDiaActivo+'\')" title="Cargar los contactos de la zona de este dia">&#10133; Zona del dia</button>';
  h+='<button class="sm g" onclick="abrirAgregarAGira(\''+gDiaActivo+'\')">+ Agregar</button>';
  h+='</div>';
  h+=resumenHorarioHTML(planActivo,gDiaActivo);
  h+=resumenMarcasHTML(planActivo);
  var _cola=bloquesDelDia(gDiaActivo);
  if(!planActivo.length){
    if(!_cola.length)h+='<div style="text-align:center;padding:30px 14px;color:var(--muted)"><div style="font-size:28px;margin-bottom:8px">📅</div><div style="font-size:13px">Sin visitas para este día</div></div>';
  } else if(vistaModo==='lista'){
    var _conH=diaConHorario(gDiaActivo);
    var _gr=_conH?tramosGiraDia(planActivo):gruposGiraDia(planActivo), _i=0, _tuAnt='manana';
    _gr.forEach(function(gru,gi){
      h+=bloquesAntesDe(_cola,gru.gs[0]);
      if(_conH&&gru.turno==='tarde'&&_tuAnt!=='tarde'){_tuAnt='tarde';h+='<div class="sep-fin" style="margin:14px 14px 0;padding:6px 10px;border-radius:6px;background:rgba(251,146,60,.12);color:var(--orange);font-size:11px;font-weight:800;letter-spacing:.4px">TARDE · desde '+es(cfgHorario().inicioTarde)+'</div>';}
      h+=_conH?sepHTML('gira:'+gru.barrio,{t:'&#128205; '+es(gru.barrio),n:gru.gs.length,m:'12px 14px 6px'}):encabezadoBarrioGira(gDiaActivo,gru.barrio,gru.gs.length,gi===0,gi===_gr.length-1);
      gru.gs.forEach(function(g){
      h+=bloquesAntesDe(_cola,g);
      var idx=_i++;
      var c=D.cli.find(function(x){return x.id===g.cid;});if(!c)return;
      var yaVis=D.vis.some(function(v){return v.cid===g.cid&&v.fecha===gDiaActivo;});
      var etaCol=EC[c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo')]||'#94a3b8';
      h+='<div class="lrow" onclick="abrirVisita(\''+g.cid+'\')" style="border-left:4px solid '+etaCol+'">';
      h+='<div class="lnum" style="background:'+(yaVis?'var(--green)':'var(--s3)')+';color:'+(yaVis?'#000':'var(--text)')+'">'+(yaVis?'✓':idx+1)+'</div>';
      h+=chipHora(g);
      h+='<div class="ln"><div class="lnm">'+es(c.nm)+(c.fan?' <span class="lfan">· '+es(c.fan)+'</span>':'')+'</div>';
      h+='<div class="lsub">'+(c.dir?'📍 '+es(c.dir):es(c.ciu||c.bar||''))+'</div>'+chipsMarcasHTML(g)+'</div>';
      h+='<span class="tg '+(c.esP?'o':'g')+' ltg">'+(c.esP?'PROS':'CLI')+'</span>';
      h+=botonMarcasHTML(g,gDiaActivo);
      if(_conH){
        h+='<button class="lx" title="Subir" style="color:var(--muted)" onclick="event.stopPropagation();moverEnGira(\''+g.cid+'\',\''+gDiaActivo+'\',-1)">&#9650;</button>';
        h+='<button class="lx" title="Bajar" style="color:var(--muted)" onclick="event.stopPropagation();moverEnGira(\''+g.cid+'\',\''+gDiaActivo+'\',1)">&#9660;</button>';
      }
      h+='<button class="lx" title="Pasar al dia siguiente" style="color:var(--cyan)" onclick="event.stopPropagation();pasarAlDiaSiguiente(\''+g.cid+'\',\''+gDiaActivo+'\')">▶</button>';
      h+='<button class="lx" onclick="event.stopPropagation();quitarDeGira(\''+g.cid+'\',\''+gDiaActivo+'\')">✕</button>';
      h+='</div>';
      });
    });
    h+=sepFinHTML();
  } else {
    var n=planActivo.length, _tuAntT='manana';
    planActivo.forEach(function(g,idx){
      var c=D.cli.find(function(x){return x.id===g.cid;});if(!c)return;
      h+=bloquesAntesDe(_cola,g);
      if(g.hora&&g.turno==='tarde'&&_tuAntT!=='tarde'){_tuAntT='tarde';h+='<div style="margin:6px 10px 10px;padding:6px 10px;border-radius:6px;background:rgba(251,146,60,.12);color:var(--orange);font-size:11px;font-weight:800;letter-spacing:.4px">TARDE · desde '+es(cfgHorario().inicioTarde)+'</div>';}
      var yaVis=D.vis.some(function(v){return v.cid===g.cid&&v.fecha===gDiaActivo;});
      var d7=dias_fn(c.ul);
      var colVis=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
      var etaCol=EC[c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo')]||'#94a3b8';
      h+='<div style="margin:0 10px 10px;border:1px solid '+(yaVis?'var(--green)':'var(--border)')+';border-left:4px solid '+etaCol+';border-radius:var(--r);background:var(--s1);overflow:hidden">';
      // Header de la tarjeta
      h+='<div style="display:flex;align-items:center;padding:10px 12px;gap:8px;border-bottom:1px solid var(--border)">';
      h+='<div style="display:flex;flex-direction:column;gap:1px;flex-shrink:0">';
      h+='<button style="background:none;border:none;font-size:12px;cursor:pointer;padding:1px 4px;color:var(--muted);'+(idx===0?'opacity:.2':'')+';" '+(idx===0?'disabled':'')+' onclick="moverEnGira(\''+g.cid+'\',\''+gDiaActivo+'\',-1)">▲</button>';
      h+='<button style="background:none;border:none;font-size:12px;cursor:pointer;padding:1px 4px;color:var(--muted);'+(idx===n-1?'opacity:.2':'')+';" '+(idx===n-1?'disabled':'')+' onclick="moverEnGira(\''+g.cid+'\',\''+gDiaActivo+'\',1)">▼</button>';
      h+='</div>';
      h+='<div style="width:28px;height:28px;border-radius:50%;background:'+(yaVis?'var(--green)':'var(--s3)')+';display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:'+(yaVis?'#000':'var(--text)')+';flex-shrink:0">'+(yaVis?'✓':idx+1)+'</div>';
      h+=chipHora(g);
      h+='<div style="flex:1;min-width:0">';
      h+='<div style="font-size:15px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.nm)+'</div>';
      if(c.fan)h+='<div style="font-size:15px;font-weight:700;color:var(--cyan);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.fan)+'</div>';
      if(c.dir)h+='<div style="font-size:12px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">📍 '+es(c.dir)+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">'+es(c.tipo||'')+(c.ciu?' · '+es(c.ciu):c.bar?' · '+es(c.bar):'')+'</div>';
      h+=chipsMarcasHTML(g);
      h+='</div>';
      h+='<span class="tg '+(c.esP?'o':'g')+' ltg">'+(c.esP?'PROS':'CLI')+'</span>';
      h+=botonMarcasHTML(g,gDiaActivo);
      h+='<button title="Pasar al dia siguiente" onclick="pasarAlDiaSiguiente(\''+g.cid+'\',\''+gDiaActivo+'\')" style="background:none;border:none;color:var(--cyan);font-size:15px;cursor:pointer;padding:4px;flex-shrink:0">▶</button>';
      h+='<button onclick="quitarDeGira(\''+g.cid+'\',\''+gDiaActivo+'\')" style="background:none;border:none;color:var(--muted);font-size:16px;cursor:pointer;padding:4px;flex-shrink:0">✕</button>';
      h+='</div>';
      // Datos clave
      h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border)">';
      h+='<div style="background:var(--s1);padding:7px 12px"><div style="font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:.3px">Última visita</div><div style="font-size:12px;font-weight:700;color:'+colVis+'">'+fmt(c.ul)+'</div></div>';
      h+='<div style="background:var(--s1);padding:7px 12px"><div style="font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:.3px">Último pedido</div><div style="font-size:12px;font-weight:700;color:var(--green)">'+fmt(c.uv)+'</div></div>';
      h+='</div>';
      // Botones de acción
      h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:0;border-top:1px solid var(--border)">';
      h+='<button onclick="abrirVisita(\''+g.cid+'\')" style="padding:12px;background:none;border:none;border-right:1px solid var(--border);color:var(--cyan);font-size:12px;font-weight:700;cursor:pointer">'+(yaVis?'✓ Ver visita':'Registrar visita')+'</button>';
      if(c.tel){
        h+='<button onclick="abrirPedido(\''+g.cid+'\')" style="padding:12px;background:none;border:none;color:var(--green);font-size:12px;font-weight:700;cursor:pointer">📦 Tomar pedido</button>';
      } else {
        h+='<div style="padding:12px;text-align:center;font-size:11px;color:var(--muted)">Sin teléfono</div>';
      }
      h+='</div>';
      h+='</div>';
    });
  }
  // Los bloques que quedan (despues de la ultima visita, o dias sin visitas)
  while(_cola.length)h+=filaBloqueHTML(_cola.shift());
  h+='</div>';
  }
  var _vgb=document.getElementById(giraCont);if(_vgb)_vgb.innerHTML=h;
}
// Alias para dias() con nombre diferente para usar dentro de renderVG sin conflicto de scope
function dias_fn(f){return dias(f);}

// Lo que se llevo la ultima vez, en palabras: sirve para que el cliente no
// tenga que acordarse de nada. Solo cuenta lo que se entrego de verdad.
function ultimoPedidoTexto(cid){
  var ps=D.ped.filter(function(p){return p.cid===cid&&estadoPedido(p)==='entregado';})
    .sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');});
  if(!ps.length)return '';
  var it=(ps[0].items||[]).filter(function(x){return x.q>0;});
  if(!it.length)return '';
  // Un renglon por producto: en una sola linea se vuelve ilegible, sobre todo
  // cuando un sabor ya trae comas adentro ("Frutilla, Anana, Naranja").
  var L=it.slice(0,15).map(function(x){
    return '• '+x.q+' '+(x.n||'')+(x.s?' '+x.s:'');
  });
  if(it.length>15)L.push('• y '+(it.length-15)+' productos mas');
  return L.join('\n');
}
// Mensaje de la ronda: el de Config con las variables reemplazadas.
function textoRonda(c){
  var base=D.cfg.msgRonda||MSG_RONDA_DEF;
  var ult=ultimoPedidoTexto(c.id);
  var ps=D.ped.filter(function(p){return p.cid===c.id&&estadoPedido(p)==='entregado';})
    .sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');});
  var f=new Date(proximaEntrega()+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  var texto=base
    .replace(/\{nombre\}/gi, c.fan||c.nm||'')
    .replace(/\{negocio\}/gi, c.nm||'')
    .replace(/\{vendedor\}/gi, c.vend||(D.user&&D.user.n)||'')
    .replace(/\{entrega\}/gi, f)
    .replace(/\{fechaultimo\}/gi, ps.length?fmt(ps[0].fecha):'')
    .replace(/\{ultimo\}/gi, ult||'\u0000');   // marca temporal si no hay historial
  // Si el cliente nunca compro, se borra el renglon del {ultimo} y tambien el
  // titulo que lo introduce (el de arriba, si termina en dos puntos).
  var lineas=texto.split('\n');
  if(!ult){
    var i=lineas.findIndex(function(l){return l.indexOf('\u0000')>=0;});
    if(i>=0){
      lineas.splice(i,1);
      if(i>0&&/:\s*$/.test(lineas[i-1]))lineas.splice(i-1,1);
    }
  }
  return lineas.join('\n').replace(/\n{3,}/g,'\n\n').trim();
}
function enviarRondaWA(id){
  var c=D.cli.find(function(x){return x.id===id;});
  if(!c){toast('Contacto no encontrado','err');return;}
  if(!c.tel){toast('Este contacto no tiene telefono','err');return;}
  window.open('https://wa.me/54'+c.tel.replace(/\D/g,'')+'?text='+encodeURIComponent(textoRonda(c)),'_blank');
}
// Vista previa antes de mandar, para que se vea como le llega al cliente
function verMensajeRonda(id){
  var c=D.cli.find(function(x){return x.id===id;});if(!c)return;
  var h='<div style="font-size:15px;font-weight:800;margin-bottom:10px">'+es(c.nm)+'</div>';
  h+='<div style="background:var(--s2);border-radius:var(--rsm);padding:12px;font-size:13px;line-height:1.5;white-space:pre-wrap;margin-bottom:12px">'+es(textoRonda(c))+'</div>';
  if(c.tel)h+='<button class="btn wa" onclick="cMod();enviarRondaWA(\''+c.id+'\')" style="margin:0 0 8px;background:#25D366;color:#000">Mandar por WhatsApp</button>';
  else h+='<div style="font-size:12px;color:var(--red);margin-bottom:8px">Este contacto no tiene telefono cargado.</div>';
  h+='<button class="btn sec" onclick="abrirPedido(\''+c.id+'\')" style="margin:0">Cargar el pedido a mano</button>';
  oMod('Mensaje de pedido',h);
}
function enviarPedidoWA(id){
  var c=D.cli.find(function(x){return x.id===id;});
  if(!c||!c.tel){toast('Sin telefono','err');return;}
  var msg=(D.cfg.msgPedido||'Hola {nombre}! Nos podés pasar el pedido de {negocio}?')
    .replace(/\{nombre\}/gi,c.fan||c.nm||'')
    .replace(/\{negocio\}/gi,c.nm||'')
    .replace(/\{ciudad\}/gi,c.ciu||c.bar||'')
    .replace(/\{vendedor\}/gi,c.vend||'');
  // Agregar link de catálogo si está configurado
  var linkPed=D.cfg.msgLinks&&D.cfg.msgLinks.todos?D.cfg.msgLinks.todos:'';
  if(linkPed)msg=msg+'\n\n'+linkPed;
  window.open('https://wa.me/54'+c.tel.replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank');
}

// ── GIRA SEMANAL ─────────────────────────────────────────────────────
function moverEnGira(cid,fecha,dir){
  if(arguments[1]<today()&&!(D.user&&D.user.r==='admin')){toast('Los dias pasados no se pueden modificar','err');return;}
  var dd=D.gira.filter(function(g){return g.fecha===fecha;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  var idx=dd.findIndex(function(g){return g.cid===cid;});
  var idx2=idx+dir;if(idx2<0||idx2>=dd.length)return;
  dd.forEach(function(g,i){g.orden=i;});
  var tmp=dd[idx].orden;dd[idx].orden=dd[idx2].orden;dd[idx2].orden=tmp;
  // Con horas fijas, los horarios son los turnos del dia: la parada que se mueve
  // toma la hora del lugar al que va, y la otra la suya
  if(dd[idx].horaFija||dd[idx2].horaFija){
    var th=dd[idx].hora,tf=dd[idx].horaFija;
    dd[idx].hora=dd[idx2].hora;dd[idx].horaFija=dd[idx2].horaFija;
    dd[idx2].hora=th;dd[idx2].horaFija=tf;
    if(!dd[idx].horaFija)delete dd[idx].horaFija;
    if(!dd[idx2].horaFija)delete dd[idx2].horaFija;
  }
  fsSetGira(dd[idx]);
  fsSetGira(dd[idx2]);
  recalcSiHorario(fecha);
  if(giraCont==='gGB')renderGG();else renderVG();
}
// Pasa una parada al dia siguiente sin tener que entrar a ese dia y buscarla:
// sirve para reprogramar rapido lo que quedo sin visitar. Si cae sabado o
// domingo, se corre al lunes (la gira trabaja de lunes a viernes).
function pasarAlDiaSiguiente(cid,fecha){
  if(giraBloqueada(cid,fecha))return;
  var d=new Date(fecha+'T12:00:00');
  d.setDate(d.getDate()+1);
  var sig=ajustarDiaHabil(fechaLocal(d));
  var c=D.cli.find(function(x){return x.id===cid;});
  if(D.gira.some(function(g){return g.cid===cid&&g.fecha===sig;})){
    toast('Ya estaba agendado para el '+fmt(sig),'err');
    return;
  }
  var _vieja=D.gira.find(function(g){return g.cid===cid&&g.fecha===fecha;});
  D.gira=D.gira.filter(function(g){return !(g.cid===cid&&g.fecha===fecha);});
  fsDelGira(cid,fecha);
  var ng={cid:cid,fecha:sig,orden:D.gira.filter(function(x){return x.fecha===sig;}).length};
  if(_vieja&&_vieja.marcas&&_vieja.marcas.length)ng.marcas=_vieja.marcas.slice();
  D.gira.push(ng);
  fsSetGira(ng);
  recalcSiHorario(fecha);
  recalcSiHorario(sig);
  toast((c?c.nm:'Contacto')+' pasado al '+fmt(sig),'ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
function verDiaGira(fecha){
  var planDia=D.gira.filter(function(g){return g.fecha===fecha;}).sort(function(a,b){return(a.orden||0)-(b.orden||0);});
  var hoy=today();var esHoy=fecha===hoy;
  var nomDia=new Date(fecha+'T12:00:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
  var h='<div style="font-size:13px;color:var(--muted);margin-bottom:14px;text-transform:capitalize">'+nomDia+(esHoy?' · <span style="color:var(--cyan);font-weight:700">HOY</span>':'')+'</div>';
  var n=planDia.length;
  if(n){
    planDia.forEach(function(g,idx){
      var c=D.cli.find(function(x){return x.id===g.cid;});if(!c)return;
      var yaVis=esHoy&&D.vis.some(function(v){return v.cid===g.cid&&v.fecha===hoy;});
      h+='<div style="display:flex;align-items:center;gap:6px;padding:9px 0;border-bottom:1px solid var(--border)">';
      h+='<div style="display:flex;flex-direction:column;gap:1px;flex-shrink:0">';
      h+='<button style="background:none;border:none;font-size:13px;cursor:pointer;padding:2px 5px;opacity:'+(idx===0?'.2':'1')+'" '+(idx===0?'disabled':'')+' onclick="moverEnGira(\''+g.cid+'\',\''+fecha+'\',-1)">&#9650;</button>';
      h+='<button style="background:none;border:none;font-size:13px;cursor:pointer;padding:2px 5px;opacity:'+(idx===n-1?'.2':'1')+'" '+(idx===n-1?'disabled':'')+' onclick="moverEnGira(\''+g.cid+'\',\''+fecha+'\',1)">&#9660;</button>';
      h+='</div>';
      h+='<div style="width:24px;height:24px;border-radius:50%;background:'+(yaVis?'var(--green)':'var(--s3)')+';display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;flex-shrink:0">'+(yaVis?'&#10003;':idx+1)+'</div>';
      h+='<div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.nm)+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">'+es(c.ciu||c.bar||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div>';
      if(esHoy&&!yaVis){h+='<button class="sm g" onclick="cMod();abrirVisita(\''+c.id+'\')">Ir</button>';}
      h+='<button class="sm rd" onclick="quitarDeGira(\''+c.id+'\',\''+fecha+'\');verDiaGira(\''+fecha+'\')">&#215;</button></div>';
    });
  } else {
    h+='<div style="color:var(--muted);font-size:13px;text-align:center;padding:20px 0">Sin visitas planificadas</div>';
  }
  h+='<button class="btn" onclick="abrirAgregarAGira(\''+fecha+'\')" style="margin-top:14px">+ Agregar contactos</button>';
  oMod('Gira del dia',h);
}

// ── EMBUDO: helper para filtros sin comillas anidadas
function setVEFiltro(el){
  var k=el.getAttribute('data-k');
  var v=el.getAttribute('data-v');
  if(k==='bar'){vEBar=(vEBar===v?'':v);}
  else if(k==='tip'){vETipNeg=(vETipNeg===v?'':v);}
  renderVE();
}
// ── EMBUDO: ordenamiento ──────────────────────────────────────────────
var vEOrd='nm';var vEBar='';var vETipNeg='';
function renderVE(){
  // Se traen TODOS (incluidos los que estan fuera del embudo) y se filtran mas
  // abajo segun la solapa elegida: asi las solapas "No Le Interesa" y "Perdido"
  // muestran algo, sin inundar la vista por defecto.
  var mcAll=misContactos(true);
  var mc=mcAll.filter(function(c){return c.etapaEmbudo!=='No Le Interesa'&&c.etapaEmbudo!=='Perdido';});
  var all=['Todos','Nuevo Prospecto','Contactado','Propuesta Enviada','Sin Respuesta','Negociacion','Cliente Activo','No Le Interesa','Perdido'];
  // Valores dinámicos de zona y tipo
  var eSet={};mc.forEach(function(c){if(c.bar)eSet[c.bar]=true;if(c.ciu)eSet[c.ciu]=true;});
  var eLugares=Object.keys(eSet).sort();
  var eTSet={};mc.forEach(function(c){if(c.tipo)eTSet[c.tipo]=true;});
  var eTipos=Object.keys(eTSet).sort();
  var fh='';
  // Mi embudo: grafico colapsable con % por etapa (solo datos del vendedor)
  fh+='<div style="margin-bottom:8px">';
  fh+='<span class="fb'+(vEChartOpen?' on':'')+'" onclick="vEChartOpen=!vEChartOpen;renderVE()" style="font-size:11px;padding:5px 11px">&#128202; Mi embudo '+(vEChartOpen?'&#9650;':'&#9660;')+'</span>';
  if(vEChartOpen)fh+='<div style="background:var(--s1);border:1px solid var(--border);border-radius:var(--rsm);padding:12px;margin-top:8px">'+embudoBarrasHTML(mc)+'</div>';
  fh+='</div>';
  // Etapas - fila compacta con scroll horizontal
  fh+='<div class="veRow">';
  fh+=all.map(function(e){
    var n=(e==='No Le Interesa'||e==='Perdido')?mcAll.filter(function(c){return c.etapaEmbudo===e;}).length:0;
    return '<span class="fb'+(vEFil===e?' on':'')+'" onclick="setVEF(this.getAttribute(\'data-e\'))" data-e="'+es(e)+'" style="font-size:11px;padding:6px 12px">'+es(e)+(n?' ('+n+')':'')+'</span>';
  }).join('');
  fh+='</div>';
  // Zona y Tipo como desplegables (solo opciones cargadas)
  fh+='<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">';
  if(eLugares.length){
    fh+='<select onchange="vEBar=this.value;renderVE()">';
    fh+='<option value="">Todas las zonas</option>';
    eLugares.forEach(function(l){fh+='<option value="'+es(l)+'"'+(vEBar===l?' selected':'')+'>'+es(l)+'</option>';});
    fh+='</select>';
  }
  if(eTipos.length){
    fh+='<select onchange="vETipNeg=this.value;renderVE()">';
    fh+='<option value="">Todos los tipos</option>';
    eTipos.forEach(function(t){fh+='<option value="'+es(t)+'"'+(vETipNeg===t?' selected':'')+'>'+es(t)+'</option>';});
    fh+='</select>';
  }
  fh+='</div>';
  // Orden
  fh+='<div class="veRow" style="margin-top:6px">';
  [['nm','A-Z'],['bar','Barrio'],['tipo','Tipo'],['_inac','Urgencia']].forEach(function(x){
    fh+='<span class="fb'+(vEOrd===x[0]?' on':'')+'" onclick="vEOrd=\''+x[0]+'\';renderVE()" style="font-size:10px">'+x[1]+'</span>';
  });
  fh+='</div>';
  if(vEFil===SIN_RESP)fh+=botonRondaSinRespHTML();
  var _vef=document.getElementById('vEF');if(_vef)_vef.innerHTML=fh;
  // Filtrar
  var fueraDelEmbudo=(vEFil==='No Le Interesa'||vEFil==='Perdido');
  var baseE=fueraDelEmbudo?mcAll:mc;
  var cs=vEFil==='Todos'?baseE.slice():baseE.filter(function(c){
    if(vEFil==='Nuevo Prospecto')return c.esP&&(!c.etapaEmbudo||c.etapaEmbudo==='Nuevo Prospecto');
    return c.etapaEmbudo===vEFil;
  });
  if(vEBar)cs=cs.filter(function(c){return c.bar===vEBar||c.ciu===vEBar;});
  if(vETipNeg)cs=cs.filter(function(c){return c.tipo===vETipNeg;});
  var vqEl=document.getElementById('vEQ');var vq=vqEl?vqEl.value.toLowerCase().trim():'';
  if(vq)cs=cs.filter(function(c){return (c.nm||'').toLowerCase().includes(vq)||(c.fan||'').toLowerCase().includes(vq)||(c.bar||'').toLowerCase().includes(vq);});
  if(vEOrd==='_inac'){
    cs.sort(function(a,b){var da=diasSinGestion(a);var db=diasSinGestion(b);return(db===null?9999:db)-(da===null?9999:da);});
  } else {
    cs.sort(function(a,b){return(a[vEOrd]||'').localeCompare(b[vEOrd]||'');});
  }
  var _veb=document.getElementById('vEB');if(!_veb)return;
  // En escritorio con "Todos" seleccionado: tablero Kanban por etapa
  if(window.innerWidth>=900&&vEFil==='Todos'){
    var etapasK=['Nuevo Prospecto','Contactado','Propuesta Enviada','Sin Respuesta','Negociacion','Cliente Activo','No Le Interesa','Perdido'];
    var kh='<div class="kanban">';
    etapasK.forEach(function(eta){
      var colCards=cs.filter(function(c){return(c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo'))===eta;});
      var colorEta=EC[eta]||'var(--muted)';
      kh+='<div class="kbCol"><div class="kbHead" style="color:'+colorEta+'"><span>'+eta+'</span><span style="color:var(--muted)">'+colCards.length+'</span></div>';
      if(!colCards.length)kh+='<div style="font-size:11px;color:var(--muted);padding:8px 0">Sin contactos</div>';
      colCards.forEach(function(c){kh+=embudoCardHTML(c);});
      kh+='</div>';
    });
    kh+='</div>';
    _veb.innerHTML=kh;
    return;
  }
  if(!cs.length){_veb.innerHTML='<div class="empty">Sin contactos con los filtros actuales</div>';return;}
  var _totVE=cs.length, _topeVE=tope('ve');
  cs=cs.slice(0,_topeVE);
  var h='';
  if(vistaModo==='lista'){
    cs.forEach(function(c){
      var eta=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
      var colE=EC[eta]||'var(--muted)';
      h+='<div class="lrow" onclick="abrirFichaV(\''+c.id+'\')">';
      h+='<span class="ldot" style="background:'+colE+'"></span>';
      h+='<div class="ln"><div class="lnm">'+es(c.nm)+(c.fan?' <span class="lfan">· '+es(c.fan)+'</span>':'')+'</div>';
      h+='<div class="lsub" style="color:'+colE+'">'+es(eta)+'<span style="color:var(--muted)"> · '+es(c.bar||c.ciu||c.tipo||'')+'</span></div></div>';
      h+='</div>';
    });
    h+=masHTML('ve',cs.length,_totVE);
    _veb.innerHTML=h;return;
  }
  cs.forEach(function(c){h+=embudoCardHTML(c);});
  h+=masHTML('ve',cs.length,_totVE);
  _veb.innerHTML=h;
}
// Tarjeta de contacto del Embudo (reusada en la lista mobile y en el tablero Kanban de escritorio)
function embudoCardHTML(c){
  var col=EC[c.etapaEmbudo]||'var(--muted)';
  var eta=c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');
  var dInac=diasSinGestion(c);
  var esInac=eta!=='No Le Interesa'&&eta!=='Perdido'&&(dInac===null||dInac>=umbralEtapa(eta));
  var h='<div class="cc">';
  h+='<div style="display:flex;align-items:center;gap:10px;margin-bottom:9px">';
  h+='<div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700">'+es(c.nm)+'</div>';
  if(c.fan)h+='<div style="font-size:15px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
  h+='<div style="font-size:12px;color:var(--muted)">'+es(c.bar||c.ciu||'')+(c.tipo?' · '+es(c.tipo):'')+'</div>';
  if(esInac)h+='<div style="font-size:11px;color:var(--red);font-weight:700;margin-top:2px">&#9888; '+(dInac===null?'Sin visitas registradas':dInac+' dias sin gestion')+'</div>';
  h+='</div>';
  h+='<span style="background:rgba('+h2r(col)+',.15);color:'+col+';padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;white-space:nowrap">'+es(c.etapaEmbudo||'Prospecto')+'</span></div>';
  h+='<div style="display:flex;gap:6px">';
  h+='<button class="sm g" onclick="abrirVisita(\''+c.id+'\')">Visita</button>';
  if(c.tel)h+='<button class="sm wa" onclick="envWA(\''+c.id+'\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>';
  h+='<select class="sm" onchange="cambiarEtapa(\''+c.id+'\',this.value);this.value=\'\'" style="border-color:'+col+';color:'+col+';max-width:120px">';
  h+='<option value="">Mover etapa</option>';
  ET.concat(SA).forEach(function(et){if(et!==c.etapaEmbudo)h+='<option value="'+es(et)+'">'+es(et)+'</option>';});
  h+='</select></div></div>';
  return h;
}

// ── CONTACTOS: tarjetas mejoradas con todos los datos ─────────────────
function renderVC(){
  var q=(document.getElementById('vCQ')&&document.getElementById('vCQ').value||'').toLowerCase();
  // Por defecto se esconden los descartados; el filtro "Estado" los trae.
  var cs=misContactos(true).slice();
  var verFuera=vcF.est.indexOf('fuera')>=0, soloFuera=vcF.est.indexOf('solofuera')>=0;
  cs=cs.filter(function(c){
    var fuera=(c.etapaEmbudo==='No Le Interesa'||c.etapaEmbudo==='Perdido');
    if(soloFuera)return fuera;
    if(verFuera)return true;
    return !fuera;
  });
  if(vcF.tipo_ctx.length)cs=cs.filter(function(c){return (vcF.tipo_ctx.indexOf('prospecto')>=0&&c.esP)||(vcF.tipo_ctx.indexOf('cliente')>=0&&!c.esP);});
  if(vcF.bar.length)cs=cs.filter(function(c){return vcF.bar.indexOf(c.bar)>=0||vcF.bar.indexOf(c.ciu)>=0;});
  if(vcF.tipOneg.length)cs=cs.filter(function(c){return vcF.tipOneg.indexOf(c.tipo)>=0;});
  if(vcF.vis.length)cs=cs.filter(function(c){return (vcF.vis.indexOf('v')>=0&&!!c.ul)||(vcF.vis.indexOf('sv')>=0&&!c.ul);});
  if(vcF.frez.length)cs=cs.filter(function(c){var sin=(c.cFr==='Sin freezer'||!c.cFr),pro=c.cFr==='Propio',comp=c.cFr==='Competencia';return (vcF.frez.indexOf('sin')>=0&&sin)||(vcF.frez.indexOf('pro')>=0&&pro)||(vcF.frez.indexOf('comp')>=0&&comp);});
  if(vcF.comp.length)cs=cs.filter(function(c){return vcF.comp.some(function(cp){return c.comp&&c.comp.includes(cp);});});
  if(vcF.calU.length)cs=cs.filter(function(c){return vcF.calU.indexOf(c.calU)>=0;});
  if(vcF.trans.length)cs=cs.filter(function(c){return vcF.trans.indexOf(c.trans)>=0;});
  if(vcF.prods.length)cs=cs.filter(function(c){return vcF.prods.some(function(p){return c.prods&&c.prods.indexOf(p)>=0;});});
  if(q)cs=cs.filter(function(c){return (c.nm||'').toLowerCase().includes(q)||(c.fan||'').toLowerCase().includes(q)||(c.dir||'').toLowerCase().includes(q)||(c.bar||'').toLowerCase().includes(q);});
  cs.sort(function(a,b){return(a.nm||'').localeCompare(b.nm||'');});
  var chips='';
  function chipF(k,txt){return '<span class="ch on" onclick="qFiltro(\''+k+'\')" style="font-size:11px;padding:5px 10px">'+txt+' &#215;</span>';}
  if(vcF.tipo_ctx.length)chips+=chipF('tipo_ctx',vcF.tipo_ctx.map(function(x){return x==='prospecto'?'Prospecto':'Cliente';}).join(', '));
  if(vcF.bar.length)chips+=chipF('bar',es(vcF.bar.join(', ')));
  if(vcF.tipOneg.length)chips+=chipF('tipOneg',es(vcF.tipOneg.join(', ')));
  if(vcF.vis.length)chips+=chipF('vis',vcF.vis.map(function(x){return x==='v'?'Visitados':'Sin visitar';}).join(', '));
  if(vcF.frez.length)chips+=chipF('frez','Freezer: '+vcF.frez.map(function(x){return x==='sin'?'Sin':x==='pro'?'Propio':'Competencia';}).join(', '));
  if(vcF.comp.length)chips+=chipF('comp','Comp: '+es(vcF.comp.join(', ')));
  if(vcF.calU.length)chips+=chipF('calU','Ubic: '+vcF.calU.join(', '));
  if(vcF.trans.length)chips+=chipF('trans','Transito: '+vcF.trans.join(', '));
  if(vcF.prods.length)chips+=chipF('prods','Vende: '+es(vcF.prods.join(', ')));
  if(vcF.est.length)chips+=chipF('est',vcF.est.indexOf('solofuera')>=0?'Solo descartados':'Incluye descartados');
  var actDiv=document.getElementById('vCActivos');
  if(actDiv){actDiv.innerHTML=chips;actDiv.style.display=chips?'block':'none';}
  var vDiv=document.getElementById('vCVista');if(vDiv)vDiv.innerHTML=botonesVistaHTML();
  var _vcbLm=document.getElementById('vCB');if(_vcbLm)_vcbLm.classList.toggle('lmode',vistaModo==='lista');
  var h='<div style="padding:6px 14px;font-size:11px;color:var(--muted);font-weight:700">'+cs.length+' CONTACTOS</div>';
  if(!cs.length){h+='<div class="empty">Sin resultados</div>';document.getElementById('vCB').innerHTML=h;return;}
  var _totVC=cs.length, _topeVC=tope('vc');
  cs=cs.slice(0,_topeVC);
  if(vistaModo==='lista'){
    cs.forEach(function(c){
      var d7=dias(c.ul);
      var colVis=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
      h+='<div class="lrow" onclick="abrirFichaV(\''+c.id+'\')">';
      h+='<span class="ldot" style="background:'+colVis+'"></span>';
      h+='<div class="ln"><div class="lnm">'+es(c.nm)+(c.fan?' <span class="lfan">· '+es(c.fan)+'</span>':'')+'</div>';
      h+='<div class="lsub">'+es(c.dir||c.bar||c.ciu||'')+(c.tipo?' · '+es(c.tipo):'')+'</div></div>';
      h+='<span class="tg '+(c.esP?'o':'g')+' ltg">'+(c.esP?'PROS':'CLI')+'</span>';
      h+='</div>';
    });
    h+=masHTML('vc',cs.length,_totVC);
    var _vcb0=document.getElementById('vCB');if(_vcb0)_vcb0.innerHTML=h;return;
  }
  cs.forEach(function(c){
    var d7=dias(c.ul);
    var colVis=d7===null?'var(--red)':d7>14?'var(--red)':d7>7?'var(--orange)':'var(--green)';
    h+='<div class="cc" onclick="abrirFichaV(\''+c.id+'\')">';
    h+='<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:8px">';
    h+='<div style="flex:1;min-width:0">';
    h+='<div style="font-size:15px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.nm)+'</div>';
    if(c.fan)h+='<div style="font-size:15px;font-weight:700;color:var(--cyan)">'+es(c.fan)+'</div>';
    h+=(c.tipo?'<div style="font-size:12px;color:var(--muted)">'+es(c.tipo)+(c.bar?' · '+es(c.bar):'')+'</div>':'');
    h+='<div style="font-size:12px;color:var(--muted)">'+es(c.dir||'')+'</div>';
    h+='</div>';
    h+='<span class="tg '+(c.esP?'o':'g')+'">'+(c.esP?'PROS':'CLI')+'</span></div>';
    h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">';
    h+='<div style="background:var(--s2);border-radius:6px;padding:6px 8px"><div style="font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:.3px">Ultima visita</div><div style="font-size:12px;font-weight:700;color:'+colVis+'">'+fmt(c.ul)+'</div></div>';
    h+='<div style="background:var(--s2);border-radius:6px;padding:6px 8px"><div style="font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:.3px">Ultimo pedido</div><div style="font-size:12px;font-weight:700;color:var(--green)">'+fmt(c.uv)+'</div></div>';
    h+='</div>';
    h+='<div style="display:flex;gap:6px">';
    h+='<button class="sm g" onclick="event.stopPropagation();abrirVisita(\''+c.id+'\')" style="flex:1">Registrar visita</button>';
    if(c.tel){h+='<button class="sm wa" onclick="event.stopPropagation();envWA(\''+c.id+'\')" title="WhatsApp"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>';}
    h+='</div></div>';
  });
  h+=masHTML('vc',cs.length,_totVC);
  var _vcb=document.getElementById('vCB');if(_vcb)_vcb.innerHTML=h;
}

// INIT
// Al cambiar el ancho de la ventana (ej: pasar de mobile a escritorio), re-renderizar el Embudo
// para que alterne entre lista y tablero Kanban segun corresponda.
var _resizeT=null;
window.addEventListener('resize',function(){
  clearTimeout(_resizeT);
  _resizeT=setTimeout(function(){
    var s=document.getElementById('sVE');
    if(s&&s.classList.contains('on'))renderVE();
  },250);
});
window.addEventListener('load',function(){
  // PWA: registrar service worker
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
  document.getElementById('lP').addEventListener('keypress',function(e){if(e.key==='Enter')doLogin();});
  document.getElementById('modal').addEventListener('click',function(e){if(e.target===this)cMod();});
  var _lv=document.getElementById('lVer');if(_lv)_lv.textContent='Version '+VERSION;

  fsBootMsg('Conectando...');

  // Inicializar Firebase con protección total - si falla, la app funciona igual en modo local
  try{
    if(typeof firebase==='undefined'){throw new Error('Firebase CDN no cargó');}
    firebase.initializeApp(firebaseConfig);
    fsDB=firebase.firestore();
    try{fsDB.enablePersistence({synchronizeTabs:true});}catch(e){debugLog('warn','cache offline no disponible: '+e.message);}

    // Autenticacion real: si ya hay sesion abierta en este dispositivo, entra solo.
    // Si no, se muestra el login. Se elimino el acceso anonimo (era el agujero principal).
    firebase.auth().onAuthStateChanged(function(fbUser){
      if(fbUser){
        AUTH_USER=fbUser;
        if(!FS_LISTENERS_ON){
          FS_LISTENERS_ON=true;
          fsBootMsg('Sincronizando datos...');
          fsSetupListeners();
        } else if(FS_READY){
          iniciarSesionApp(fbUser);
        }
      } else {
        AUTH_USER=null;
        D.user=null;ls('jses',null);
        if(typeof bootTimeout!=='undefined')clearTimeout(bootTimeout);
        document.getElementById('sBoot').classList.remove('on');
        document.querySelectorAll('.sc').forEach(function(s){s.classList.remove('on');});
        document.getElementById('sLogin').classList.add('on');
        var nv=document.getElementById('vNav');if(nv)nv.style.display='none';
      }
    },function(err){
      debugLog('error','Auth: '+err.message);
      fsBootMsg('Error de conexion - abriendo en modo local...');
      setTimeout(function(){FS_READY=true;fsArrancarApp();},2000);
    });
  } catch(e){
    // Firebase no disponible: usar datos de localStorage si existen
    debugLog('error','Firebase init: '+e.message);
    fsBootMsg('Modo sin conexion...');
    // Cargar datos del localStorage como fallback
    var c=lg('jc',null);if(c){D.cli=c;}
    var v=lg('jv',null);if(v){D.vis=v;}
    var o=lg('jo',null);if(o){D.com=o;}
    var g=lg('jg',null);if(g){D.gira=g;}
    var f=lg('jf',null);if(f){Object.keys(CFG).forEach(function(k){if(f[k]!==undefined)D.cfg[k]=f[k];});}
    var u=lg('ju',null);if(u){D.usrs=u;}
    var dd=lg('jd',null);if(dd){D.deudas=dd;}
    normalizarDatos();
    setTimeout(function(){
      FS_READY=true;
      fsArrancarApp();
    },1000);
  }
});

// ══════════════════════════════════════════════════════════════════════
// v9.9 — COBRO AL ENTREGAR
// El cobro ya no se elige al tomar el pedido (todavia no se sabe). Se registra
// al entregar: cobro todo, una parte o no pago. Solo queda debiendo el que
// recibio la mercaderia y no pago. Los pedidos entregados se pueden corregir
// despues (faltantes, cambios) y la deuda se recalcula con lo que de verdad
// se cobro; si se cobro de mas, queda a favor del cliente.
// ══════════════════════════════════════════════════════════════════════
// Que mostrar preseleccionado al entregar. Los pedidos viejos traen lo que se
// eligio al tomarlos; los nuevos arrancan en "cobro todo".
function cobroInicial(p){
  var tot=Number(p.total||0);
  if(p.cobrado===undefined||p.cobrado===null)return {modo:'todo',monto:tot};
  var c=Number(p.cobrado||0);
  if(c>=tot)return {modo:'todo',monto:tot};
  if(c<=0)return {modo:'nada',monto:0};
  return {modo:'parte',monto:c};
}
function cobradoSegun(modo,monto,tot){
  if(modo==='todo')return tot;
  if(modo==='nada')return 0;
  return Math.min(tot,Math.max(0,Math.round(Number(monto)||0)));
}
// Nucleo de la entrega, sin pantallas: lo usan la entrega de a uno y el cierre del dia
function entregarPedido(p,cobrado,prom){
  p.estado='entregado';
  p.fechaEntrega=fechaLocal();
  p.cobrado=Math.round(Number(cobrado)||0);
  p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
  fsSetPedido(p);
  var c=D.cli.find(function(x){return x.id===p.cid;});
  var convertido=false;
  if(c){
    c.uv=p.fechaEntrega;
    if(c.esP){c.esP=false;c.etapaEmbudo='Cliente Activo';c.fAlta=p.fechaEntrega;convertido=true;logEvento('conversion',c.id,c.nm,'Paso a Cliente Activo con su primer pedido entregado','',"Cliente Activo");}
    fsSetContacto(c);
  }
  var debe=Number(p.total||0)-p.cobrado;
  ajustarDeudaDePedido(p,debe);
  if(debe>0&&prom)setCompromiso(p.cid,prom);
  logEvento('venta',p.cid,p.cliente,'Pedido ENTREGADO por '+plata(p.total)+(debe>0?' · cobro '+plata(p.cobrado)+', queda debiendo '+plata(debe):' · cobrado'),'tomado','entregado');
  return {debe:debe,convertido:convertido};
}
function anularPedidoSinPreguntar(p){
  p.estado='anulado';
  p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
  fsSetPedido(p);
  ajustarDeudaDePedido(p,0);
  logEvento('venta',p.cid,p.cliente,'Pedido NO entregado ('+plata(p.total)+')','tomado','anulado');
}
function refrescarPedidosYDeudas(){
  if(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))renderGP();else renderVV();
  refrescarVistaActual();
}
// ── Entrega de un pedido ──
var entTmp=null;
var _altaDespuesDeEntrega='';
function abrirEntrega(pid){
  if(soloLectura())return;
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  var ci=cobroInicial(p);
  entTmp={pid:pid,modo:ci.modo,monto:ci.monto,prom:''};
  pintarEntrega();
}
function pintarEntrega(){
  var p=entTmp&&D.ped.find(function(x){return x.id===entTmp.pid;});if(!p)return;
  var tot=Number(p.total||0);
  var h='<div style="font-size:15px;font-weight:800">'+es(p.cliente||'')+'</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">Tomado el '+fmt(p.fecha)+' · '+(p.items?p.items.length:0)+' renglones</div>';
  h+='<div style="text-align:center;padding:10px;background:var(--s1);border-radius:var(--rsm);margin-bottom:12px"><div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Total entregado</div><div style="font-size:24px;font-weight:900;color:var(--green)">'+plata(tot)+'</div></div>';
  h+='<div class="fl" style="margin-bottom:6px">¿Pagó?</div>';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">';
  [['todo','Cobró todo'],['parte','Cobró una parte'],['nada','No pagó']].forEach(function(o){
    h+='<span class="fb'+(entTmp.modo===o[0]?' on':'')+'" onclick="setEntModo(\''+o[0]+'\')">'+o[1]+'</span>';
  });
  h+='</div>';
  if(entTmp.modo==='parte')h+='<div class="fg"><label class="fl">Cuánto cobró</label><input class="fi" type="number" min="0" id="entMonto" value="'+(entTmp.monto||'')+'" oninput="setEntMonto(this.value)" style="font-size:16px;font-weight:700;margin:0"></div>';
  if(entTmp.modo!=='todo'){
    h+='<div class="fg"><label class="fl">Cuándo paga el resto <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" type="date" id="entProm" min="'+today()+'" value="'+es(entTmp.prom||'')+'" oninput="entTmp.prom=this.value" style="margin:0"></div>';
  }
  h+='<div id="entDeu" style="margin-bottom:12px">'+entDeudaHTML()+'</div>';
  h+='<button class="btn" onclick="confirmarEntrega()" style="margin:0 0 8px">Confirmar entrega</button>';
  h+='<button class="btn sec" onclick="verPedido(\''+p.id+'\')" style="margin:0">Corregir el pedido antes (faltó algo)</button>';
  oMod('Entrega',h);
}
function setEntModo(m){entTmp.modo=m;if(m==='parte'&&!(entTmp.monto>0))entTmp.monto='';pintarEntrega();}
function setEntMonto(v){entTmp.monto=v;var d=document.getElementById('entDeu');if(d)d.innerHTML=entDeudaHTML();}
function entDeudaHTML(){
  var p=D.ped.find(function(x){return x.id===entTmp.pid;});if(!p)return '';
  var tot=Number(p.total||0);
  var debe=tot-cobradoSegun(entTmp.modo,entTmp.monto,tot);
  if(debe<=0)return '<div style="font-size:12px;color:var(--green);font-weight:700">Queda saldado: no genera deuda.</div>';
  return '<div style="font-size:12px;color:var(--red);font-weight:700">Queda debiendo '+plata(debe)+'.</div>';
}
function confirmarEntrega(){
  if(soloLectura())return;
  var p=entTmp&&D.ped.find(function(x){return x.id===entTmp.pid;});if(!p)return;
  if(entTmp.modo==='parte'&&!(Number(entTmp.monto)>0)){toast('Poné cuánto cobró, o elegí "No pagó"','err');return;}
  var r=entregarPedido(p,cobradoSegun(entTmp.modo,entTmp.monto,Number(p.total||0)),entTmp.prom);
  var cid=p.cid;entTmp=null;
  cMod();
  toast(r.debe>0?'Entregado. Quedó debiendo '+plata(r.debe):'Entregado y cobrado','ok');
  refrescarPedidosYDeudas();
  if(r.convertido||_altaDespuesDeEntrega===cid){_altaDespuesDeEntrega='';pedirDatosAlta(cid);}
}
// ── Cierre del dia de entrega: todos juntos, uno por renglon ──
var cierreTmp=null;
function abrirCierreEntrega(){
  if(soloLectura())return;
  // Solo lo que tocaba entregar hasta hoy: lo reprogramado para otro dia queda afuera
  var ps=misPendientes().filter(function(p){return !p.entrega||p.entrega<=today();});
  if(!ps.length){toast('No hay pedidos para entregar hoy. Los reprogramados se entregan de a uno en su día.','err');return;}
  cierreTmp={};
  ps.forEach(function(p){var ci=cobroInicial(p);cierreTmp[p.id]={modo:ci.modo,monto:ci.modo==='parte'?ci.monto:''};});
  pintarCierre();
}
function pintarCierre(){
  var ps=misPendientes().filter(function(p){return cierreTmp[p.id];});
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Lo que te pasó el repartidor, pedido por pedido. Viene marcado "Cobró todo": cambiá solo los que no pagaron o pagaron una parte.</div>';
  ps.forEach(function(p){
    var t=cierreTmp[p.id];
    h+='<div style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(p.cliente||'')+'</div><div style="font-size:13px;font-weight:800;color:var(--green)">'+plata(p.total)+'</div></div>';
    h+='<div style="display:flex;gap:6px;margin-top:6px;align-items:center">';
    h+='<select class="fi" data-pid="'+es(p.id)+'" onchange="setCierreModo(this)" style="margin:0;flex:1;padding:6px;font-size:12px">';
    [['todo','Cobró todo'],['parte','Cobró una parte'],['nada','No pagó'],['no','No se entregó']].forEach(function(o){
      h+='<option value="'+o[0]+'"'+(t.modo===o[0]?' selected':'')+'>'+o[1]+'</option>';
    });
    h+='</select>';
    if(t.modo==='parte')h+='<input class="fi" type="number" min="0" placeholder="$ cobrado" data-pid="'+es(p.id)+'" value="'+es(String(t.monto||''))+'" oninput="setCierreMonto(this)" style="margin:0;width:110px;padding:6px;font-size:13px">';
    h+='</div></div>';
  });
  h+='<div id="cierreRes" style="margin:12px 0">'+cierreResumenHTML()+'</div>';
  h+='<button class="btn" onclick="confirmarCierre()" style="margin:0">Confirmar la entrega</button>';
  oMod('Cierre de la entrega',h);
}
function setCierreModo(el){cierreTmp[el.getAttribute('data-pid')].modo=el.value;pintarCierre();}
function setCierreMonto(el){cierreTmp[el.getAttribute('data-pid')].monto=el.value;var r=document.getElementById('cierreRes');if(r)r.innerHTML=cierreResumenHTML();}
function cierreResumenHTML(){
  var ent=0,cob=0,deu=0,no=0;
  misPendientes().forEach(function(p){
    var t=cierreTmp[p.id];if(!t)return;
    if(t.modo==='no'){no++;return;}
    var tot=Number(p.total||0),c=cobradoSegun(t.modo,t.monto,tot);
    ent++;cob+=c;deu+=tot-c;
  });
  return '<div style="display:flex;gap:14px;flex-wrap:wrap;font-size:12px"><span><b>'+ent+'</b> entregados</span><span style="color:var(--green)"><b>'+plata(cob)+'</b> cobrado</span>'+(deu>0?'<span style="color:var(--red)"><b>'+plata(deu)+'</b> queda debiendo</span>':'')+(no?'<span style="color:var(--muted)"><b>'+no+'</b> no entregados</span>':'')+'</div>';
}
function confirmarCierre(){
  if(soloLectura())return;
  var ps=misPendientes().filter(function(p){return cierreTmp&&cierreTmp[p.id];});
  var falta=ps.filter(function(p){var t=cierreTmp[p.id];return t.modo==='parte'&&!(Number(t.monto)>0);});
  if(falta.length){toast('Falta cuánto cobró en '+falta[0].cliente,'err');return;}
  var n=0,tot=0,conv=0,no=0;
  ps.forEach(function(p){
    var t=cierreTmp[p.id];
    if(t.modo==='no'){anularPedidoSinPreguntar(p);no++;return;}
    var r=entregarPedido(p,cobradoSegun(t.modo,t.monto,Number(p.total||0)),'');
    n++;tot+=Number(p.total||0);if(r.convertido)conv++;
  });
  logEvento('venta','','','Entrega del dia: '+n+' pedidos por '+plata(tot)+(no?' · '+no+' no entregados':''),'tomado','entregado');
  cierreTmp=null;
  cMod();
  toast(n+' entregados'+(no?' · '+no+' no entregados':'')+(conv?' · '+conv+' pasaron a cliente':''),'ok');
  refrescarPedidosYDeudas();
}
// ── Entregados de los ultimos dias, para corregir despues ──
function pedidosVisiblesUsuario(){
  if(!D.user||D.user.r==='admin'||D.user.r==='gerente'){
    return pedidosAlcanceAdmin();
  }
  return misPedidos();
}
function entregadosRecientesHTML(){
  var d=new Date();d.setDate(d.getDate()-14);var desde=fechaLocal(d);
  var ps=pedidosVisiblesUsuario().filter(function(p){return pedidoEntregado(p)&&(p.fechaEntrega||p.fecha||'')>=desde;})
    .sort(function(a,b){return (b.fechaEntrega||b.fecha||'').localeCompare(a.fechaEntrega||a.fecha||'');});
  var h='<div style="padding:0 14px 14px">'+sepHTML('entr14',{t:'Entregados · últimos 14 días'});
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Si el repartidor te avisa después que faltó algo o se cambió un producto, tocá <b>Corregir</b>: la deuda se recalcula sola con lo que de verdad cobró.</div>';
  if(!ps.length){h+='<div style="font-size:12px;color:var(--muted)">Nada entregado en estos días.</div></div>';return h;}
  ps.slice(0,60).forEach(function(p){
    var tot=Number(p.total||0),cob=p.cobrado!==undefined?Number(p.cobrado||0):tot,dif=tot-cob;
    h+='<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(p.cliente||'')+'</div>';
    h+='<div style="font-size:11px;color:var(--muted)">Entregado el '+fmt(p.fechaEntrega||p.fecha)+(p.corr?' · corregido el '+fmt(p.corr):'')+'</div></div>';
    h+='<div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:800">'+plata(tot)+'</div>';
    h+='<div style="font-size:10px;font-weight:700;color:'+(dif>0?'var(--red)':dif<0?'var(--cyan)':'var(--muted)')+'">'+(dif>0?'debe '+plata(dif):dif<0?'a favor '+plata(-dif):'cobrado')+'</div></div>';
    h+='<button class="sm" onclick="verPedido(\''+p.id+'\')" style="font-size:11px;padding:4px 9px">Corregir</button>';
    h+='</div>';
  });
  h+='</div>';
  return h;
}
// ══════════════════════════════════════════════════════════════════════
// v9.9 — REVISAR DEUDAS
// Busca deudas que no deberian estar: de pedidos que no se entregaron, que se
// borraron, repetidas, o que no coinciden con lo que dice el pedido. Cada una
// se corrige con tu OK.
// ══════════════════════════════════════════════════════════════════════
function anomaliasDeudas(){
  var porPid={},out=[];
  (D.deudas||[]).forEach(function(m){
    if(!m.pid)return;
    if(m.tipo==='pago'&&!m.aFavor)return;   // los pagos reales no se tocan
    (porPid[m.pid]=porPid[m.pid]||[]).push(m);
  });
  Object.keys(porPid).forEach(function(pid){
    var ms=porPid[pid];
    var p=D.ped.find(function(x){return x.id===pid;});
    var c=D.cli.find(function(x){return x.id===ms[0].cid;});
    var actual=ms.reduce(function(t,m){return t+(m.tipo==='pago'?-1:1)*Number(m.monto||0);},0);
    var nCargos=ms.filter(function(m){return m.tipo!=='pago';}).length;
    var esperado=0,motivo='';
    if(!p)motivo='El pedido ya no existe (fue borrado)';
    else if(!pedidoEntregado(p))motivo=p.estado==='anulado'?'El pedido figura como NO entregado':'El pedido todavía no se entregó';
    else{
      esperado=Number(p.total||0)-(p.cobrado!==undefined?Number(p.cobrado||0):Number(p.total||0));
      if(actual!==esperado)motivo='La deuda no coincide con el pedido';
      else if(nCargos>1)motivo='La deuda está repetida '+nCargos+' veces';
    }
    if(!motivo||(actual===0&&esperado===0&&nCargos<=1))return;
    out.push({pid:pid,p:p,c:c,cid:ms[0].cid,cliente:(c&&c.nm)||ms[0].cliente||'?',actual:actual,esperado:esperado,motivo:motivo,ms:ms});
  });
  // Entregados sin cobrar cuya deuda nunca llego a Deudores (solo se veian en Pedidos)
  D.ped.forEach(function(p){
    if(!pedidoEntregado(p)||porPid[p.id]||p.cobrado===undefined)return;
    var esp=Number(p.total||0)-Number(p.cobrado||0);
    if(esp<=0)return;
    var c=D.cli.find(function(x){return x.id===p.cid;});
    if(!c||c.eliminado)return;
    out.push({pid:p.id,p:p,c:c,cid:p.cid,cliente:c.nm,actual:0,esperado:esp,motivo:'Se entregó sin cobrar y la deuda nunca pasó a Deudores',ms:[]});
  });
  return out.sort(function(a,b){return a.cliente.localeCompare(b.cliente);});
}
// Deudas cargadas a mano (sin pedido) de los que hoy figuran como deudores
function deudasManualesActivas(){
  var out=[];
  deudores().forEach(function(d){
    (D.deudas||[]).filter(function(m){return m.cid===d.c.id&&m.tipo!=='pago'&&!m.pid;}).forEach(function(m){out.push({c:d.c,m:m});});
  });
  return out;
}
function abrirRevisarDeudas(){
  if(!D.user||D.user.r!=='admin'){toast('Solo el administrador','err');return;}
  var an=anomaliasDeudas(),man=deudasManualesActivas();
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Deudas que no coinciden con los pedidos. Nada se toca hasta que toques <b>Corregir</b>. Los pagos que registraste no se modifican.</div>';
  if(!an.length)h+='<div style="font-size:13px;color:var(--green);font-weight:700;margin-bottom:12px">✓ Todas las deudas de pedidos coinciden con lo entregado.</div>';
  else{
    h+='<button class="btn" onclick="corregirTodasDeudas()" style="margin:0 0 12px">Corregir las '+an.length+'</button>';
    an.forEach(function(a){
      h+='<div style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
      h+='<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0;font-size:13px;font-weight:800">'+es(a.cliente)+'</div>';
      h+='<button class="sm" onclick="verCuenta(\''+a.cid+'\')" style="font-size:11px;padding:3px 8px">Cuenta</button>';
      h+='<button class="sm g" onclick="corregirDeuda(\''+a.pid+'\')" style="font-size:11px;padding:3px 8px">Corregir</button></div>';
      h+='<div style="font-size:11px;color:var(--orange)">'+es(a.motivo)+(a.p?' · pedido del '+fmt(a.p.fecha):'')+'</div>';
      h+='<div style="font-size:11px;color:var(--muted)">Figura '+plata(a.actual)+' → tiene que ser '+plata(a.esperado)+'</div>';
      h+='</div>';
    });
  }
  if(man.length){
    h+='<div class="fl" style="margin:16px 0 6px">DEUDAS CARGADAS A MANO (sin pedido)</div>';
    h+='<div style="font-size:11px;color:var(--muted);margin-bottom:6px">Desde la 9.16 la deuda a mano se toma como pedido impago. Estas son anteriores: <b>Atar al pedido</b> las pasa al último pedido entregado (el saldo no cambia). Si alguna no corresponde, entrá a la cuenta y borrala.</div>';
    man.forEach(function(x){
      h+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06)"><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(x.c.nm)+'</div><div style="font-size:11px;color:var(--muted)">'+fmt(x.m.fecha)+' · '+plata(x.m.monto)+(x.m.concepto?' · '+es(x.m.concepto):'')+'</div></div>'+(pedidosParaImpago(x.c.id).length?'<button class="sm g" onclick="vincularDeudaManual(\''+x.m.id+'\')" style="font-size:11px;padding:3px 8px">Atar al pedido</button>':'')+'<button class="sm" onclick="verCuenta(\''+x.c.id+'\')" style="font-size:11px;padding:3px 8px">Cuenta</button></div>';
    });
  }
  oMod('Revisar deudas',h);
}
function _corregirDeudaSinPintar(pid){
  var a=anomaliasDeudas().find(function(x){return x.pid===pid;});if(!a)return false;
  if(a.p)ajustarDeudaDePedido(a.p,a.esperado);
  else{
    a.ms.forEach(function(m){D.deudas=D.deudas.filter(function(y){return y.id!==m.id;});fsDelDeuda(m.id);});
    sincronizarMarcaDeudor(a.cid);
  }
  logEvento('venta',a.cid,a.cliente,'Deuda corregida ('+a.motivo+'): '+plata(a.actual)+' -> '+plata(a.esperado),'','');
  return true;
}
function corregirDeuda(pid){
  if(soloLectura())return;
  var a=anomaliasDeudas().find(function(x){return x.pid===pid;});if(!a)return;
  if(!confirm(a.cliente+'\n'+a.motivo+'\n\nFigura '+plata(a.actual)+' y tiene que ser '+plata(a.esperado)+'.\n\n¿Corregimos?'))return;
  _corregirDeudaSinPintar(pid);
  toast('Deuda corregida','ok');
  abrirRevisarDeudas();refrescarVistaActual();
}
function corregirTodasDeudas(){
  if(soloLectura())return;
  var an=anomaliasDeudas();if(!an.length)return;
  if(!confirm('Corregir las '+an.length+' deudas que no coinciden con los pedidos?\n\nLos pagos registrados no se tocan.'))return;
  var n=0;an.forEach(function(a){if(_corregirDeudaSinPintar(a.pid))n++;});
  toast(n+' deudas corregidas','ok');
  abrirRevisarDeudas();refrescarVistaActual();
}
// ══════════════════════════════════════════════════════════════════════
// v9.9 — VENTAS POR MES (administrador y gerente)
// Venta = pedido ENTREGADO, en el mes en que se entrego (los tomados y los
// no entregados no cuentan). Respeta el vendedor elegido arriba.
// ══════════════════════════════════════════════════════════════════════
function ventasPorMes(n){
  n=n||12;
  var hoy=new Date(),meses=[];
  for(var i=n-1;i>=0;i--){var d=new Date(hoy.getFullYear(),hoy.getMonth()-i,1);meses.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'));}
  var idx={};meses.forEach(function(m,i){idx[m]={mes:m,total:0,ped:0,cli:{}};});
  pedidosVisiblesUsuario().forEach(function(p){
    if(!pedidoEntregado(p))return;
    var m=(p.fechaEntrega||p.fecha||'').slice(0,7);
    if(!idx[m])return;
    idx[m].total+=Number(p.total||0);idx[m].ped++;idx[m].cli[p.cid]=true;
  });
  return meses.map(function(m){var x=idx[m];return {mes:m,total:x.total,ped:x.ped,cli:Object.keys(x.cli).length};});
}
var MES_CORTO=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function etiquetaMes(m){var p=m.split('-');return MES_CORTO[Number(p[1])-1]+(p[1]==='01'?' '+p[0].slice(2):'');}
function plataCorta(n){
  if(n>=1000000)return '$'+(n/1000000).toFixed(1).replace('.',',')+'M';
  if(n>=1000)return '$'+Math.round(n/1000)+'k';
  return '$'+Math.round(n);
}
function ventasMesHTML(){
  var datos=ventasPorMes(12);
  // Se arranca en el primer mes con ventas (no tiene sentido una fila de ceros)
  var primero=datos.findIndex(function(d){return d.total>0;});
  if(primero<0)return sG('Ventas por mes','<div style="font-size:12px;color:var(--muted)">Todavía no hay pedidos entregados. La venta se cuenta cuando el pedido se marca como entregado.</div>');
  datos=datos.slice(Math.min(primero,datos.length-2));
  var max=Math.max.apply(null,datos.map(function(d){return d.total;}))||1;
  var actual=datos[datos.length-1],prev=datos[datos.length-2];
  var varPct=prev&&prev.total>0?Math.round((actual.total-prev.total)/prev.total*100):null;
  var h='<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end;margin-bottom:12px">';
  h+='<div><div style="font-size:24px;font-weight:900">'+plata(actual.total)+'</div><div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.4px">'+es(nombreMes(actual.mes))+' (en curso)</div></div>';
  // El mes en curso no se compara en %: todavia no termino y siempre pareceria caida
  if(prev)h+='<div style="font-size:12px;color:var(--muted)">'+es(nombreMes(prev.mes).split(' ')[0])+' cerró en <b style="color:var(--text)">'+plata(prev.total)+'</b></div>';
  h+='</div>';
  // Barras: un solo color (es una sola serie), punta redondeada, grilla tenue
  var W=Math.max(datos.length*44,260),H=150,top=18,base=H-22,anchoB=Math.min(26,W/datos.length-14);
  h+='<div style="overflow-x:auto"><svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+W+'px;display:block" role="img" aria-label="Ventas por mes">';
  [0.5,1].forEach(function(f){var y=base-(base-top)*f;h+='<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="var(--border)" stroke-width="1"/><text x="0" y="'+(y-3)+'" font-size="9" fill="var(--muted)">'+plataCorta(max*f)+'</text>';});
  h+='<line x1="0" x2="'+W+'" y1="'+base+'" y2="'+base+'" stroke="var(--border)" stroke-width="1"/>';
  datos.forEach(function(d,i){
    var cx=(i+0.5)*(W/datos.length),alto=d.total>0?Math.max(3,(base-top)*d.total/max):0,x=cx-anchoB/2,y=base-alto,r=Math.min(4,alto);
    var esAct=i===datos.length-1;
    var tip=nombreMes(d.mes)+': '+plata(d.total)+' · '+d.ped+' pedidos · '+d.cli+' clientes';
    h+='<g data-t="'+es(tip)+'" onclick="toast(this.getAttribute(\'data-t\'))" style="cursor:pointer"><title>'+es(tip)+'</title><rect x="'+(cx-(W/datos.length)/2)+'" y="'+top+'" width="'+(W/datos.length)+'" height="'+(base-top)+'" fill="transparent"/>';
    if(alto>0)h+='<path d="M'+x+','+base+' V'+(y+r)+' Q'+x+','+y+' '+(x+r)+','+y+' H'+(x+anchoB-r)+' Q'+(x+anchoB)+','+y+' '+(x+anchoB)+','+(y+r)+' V'+base+' Z" fill="var(--cyan)" opacity="'+(esAct?0.55:1)+'"/>';
    if(esAct||d.total===max)h+='<text x="'+cx+'" y="'+(y-4)+'" font-size="9" font-weight="700" text-anchor="middle" fill="var(--text)">'+plataCorta(d.total)+'</text>';
    h+='<text x="'+cx+'" y="'+(H-8)+'" font-size="10" text-anchor="middle" fill="var(--muted)">'+etiquetaMes(d.mes)+'</text></g>';
  });
  h+='</svg></div>';
  h+='<div style="font-size:10px;color:var(--muted);margin:4px 0 10px">El mes en curso va más claro porque todavía no terminó. Tocá una barra para ver el detalle.</div>';
  // Tabla: los mismos numeros, para leer exacto
  h+='<div style="font-size:12px">';
  h+='<div style="display:grid;grid-template-columns:1.2fr 1.3fr .8fr .8fr .8fr;gap:4px;padding:5px 0;border-bottom:1px solid var(--border);color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.3px"><span>Mes</span><span style="text-align:right">Vendido</span><span style="text-align:right">Pedidos</span><span style="text-align:right">Clientes</span><span style="text-align:right">vs ant.</span></div>';
  datos.slice().reverse().forEach(function(d,i,arr){
    var ant=arr[i+1];var v=ant&&ant.total>0?Math.round((d.total-ant.total)/ant.total*100):null;
    var _p=d.mes.split('-');
    if(i===0)v=null;   // mes en curso
    h+='<div style="display:grid;grid-template-columns:1.2fr 1.3fr .8fr .8fr .8fr;gap:4px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05);font-variant-numeric:tabular-nums"><span>'+MES_CORTO[Number(_p[1])-1]+' '+_p[0].slice(2)+(i===0?' <span style="font-size:9px;color:var(--muted)">en curso</span>':'')+'</span><span style="text-align:right;font-weight:700">'+plata(d.total)+'</span><span style="text-align:right">'+d.ped+'</span><span style="text-align:right">'+d.cli+'</span><span style="text-align:right;color:var(--muted)">'+(v===null?'—':(v>=0?'+':'')+v+'%')+'</span></div>';
  });
  h+='</div>';
  return sG('Ventas por mes',h);
}
// ══════════════════════════════════════════════════════════════════════
// v9.9 — PROSPECCION (martes y miercoles)
// El bloque "Prospeccion" de la semana tipo se puede tocar: propone los
// prospectos a visitar y tiene el boton para cargar un local nuevo.
// ══════════════════════════════════════════════════════════════════════
function esBloqueProspeccion(b){return /prospec|clientes nuevos/i.test((b&&b.t)||'');}
// Agrega una sola vez el bloque de prospeccion al miercoles, si no tiene uno.
function migrarProspeccionMiercoles(){
  if(!D.user||D.user.r==='gerente')return;
  if(!CFG_CARGADA||!D.cfg.semanaTipo||D.cfg.prospeccionMieV>=1)return;
  var mie=D.cfg.semanaTipo['3']||(D.cfg.semanaTipo['3']={visitas:[],bloques:[]});
  mie.bloques=mie.bloques||[];
  if(!mie.bloques.some(esBloqueProspeccion)){
    mie.bloques.push({d:'14:00',a:'16:00',t:'Prospección: búsqueda de clientes nuevos'});
    mie.bloques.sort(function(a,b){return hm2min(a.d)-hm2min(b.d);});
  }
  D.cfg.prospeccionMieV=1;
  fsSetConfig({semanaTipo:D.cfg.semanaTipo,prospeccionMieV:1});
}
function prioridadProspecto(c){
  return {'Negociacion':0,'Propuesta Enviada':1,'Sin Respuesta':1.5,'Contactado':2,'Nuevo Prospecto':3}[c.etapaEmbudo||'Nuevo Prospecto'];
}
function abrirProspeccion(fecha){
  fecha=fecha||today();
  var dow=new Date(fecha+'T12:00:00').getDay();
  var zonas=zonasDelDia(dow);
  var yaEnDia={};D.gira.filter(function(g){return g.fecha===fecha;}).forEach(function(g){yaEnDia[g.cid]=true;});
  var lista=contactosParaGira().filter(function(c){
    if(!c.esP||yaEnDia[c.id])return false;
    return !zonas.length||barrioEnZonas(c.bar,zonas);
  }).map(function(c){return {c:c,pri:prioridadProspecto(c),dias:diasSinGestion(c)};});
  lista.sort(function(a,b){
    if(a.pri!==b.pri)return a.pri-b.pri;
    var da=a.dias===null?99999:a.dias,db=b.dias===null?99999:b.dias;return db-da;
  });
  var elegidos=lista.slice(0,15);
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">'+(zonas.length?'Barrios del día: '+es(zonas.join(', '))+'. ':'')+'Primero los que están más cerca de cerrar, y dentro de cada etapa el que hace más que no visitás.</div>';
  h+='<button class="btn" onclick="cMod();nuevoPros()" style="margin:0 0 12px">+ Cargar un local nuevo</button>';
  if(!elegidos.length)h+='<div class="empty">No hay prospectos pendientes'+(zonas.length?' en estos barrios':'')+'.</div>';
  else{
    h+='<div class="fl" style="margin-bottom:4px">PROSPECTOS PARA REVISITAR ('+lista.length+')</div>';
    var priAnt=-1;
    elegidos.forEach(function(it){
      var c=it.c;
      if(it.pri!==priAnt){priAnt=it.pri;h+='<div style="font-size:10px;font-weight:800;color:var(--cyan);text-transform:uppercase;letter-spacing:.4px;margin:10px 0 4px">'+es(c.etapaEmbudo||'Nuevo Prospecto')+'</div>';}
      h+='<label style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
      h+='<input type="checkbox" class="prChk" data-cid="'+es(c.id)+'" style="width:18px;height:18px;flex-shrink:0;accent-color:var(--cyan)">';
      h+='<span style="flex:1;min-width:0"><span style="display:block;font-size:13px;font-weight:700">'+es(c.nm)+'</span><span style="display:block;font-size:11px;color:var(--muted)">'+es(c.bar||'')+' · '+(it.dias===null?'nunca visitado':'hace '+it.dias+' días')+'</span></span></label>';
    });
    h+='<button class="btn sec" onclick="agregarProspeccionAGira(\''+fecha+'\')" style="margin:12px 0 0">Agregar los marcados a la gira</button>';
  }
  oMod('Prospección',h);
}
function agregarProspeccionAGira(fecha){
  if(soloLectura())return;
  var chks=document.querySelectorAll('.prChk'),n=0;
  for(var i=0;i<chks.length;i++){
    if(!chks[i].checked)continue;
    var cid=chks[i].getAttribute('data-cid');
    if(D.gira.some(function(g){return g.cid===cid&&g.fecha===fecha;}))continue;
    var g={cid:cid,fecha:fecha,orden:D.gira.filter(function(x){return x.fecha===fecha;}).length};
    D.gira.push(g);fsSetGira(g);n++;
  }
  if(!n){toast('No marcaste ninguno','err');return;}
  recalcSiHorario(fecha);
  cMod();toast(n+' prospectos agregados a la gira','ok');
  if(giraCont==='gGB')renderGG();else renderVG();
}
// ── Pedidos y deudas: filtro desde-hasta ──
var rangoPedD='',rangoPedH='';
function rangoDefault(){
  if(!rangoPedD)rangoPedD=today().slice(0,7)+'-01';
  if(!rangoPedH)rangoPedH=today();
}
function filtroRangoHTML(fnSet){
  rangoDefault();
  return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:-2px 0 10px">'+
    '<label style="font-size:11px;color:var(--muted)">Desde</label><input class="fi" type="date" value="'+rangoPedD+'" onchange="setRangoPed(\'d\',this.value,\''+fnSet+'\')" style="margin:0;width:auto;padding:6px;font-size:12px">'+
    '<label style="font-size:11px;color:var(--muted)">hasta</label><input class="fi" type="date" value="'+rangoPedH+'" onchange="setRangoPed(\'h\',this.value,\''+fnSet+'\')" style="margin:0;width:auto;padding:6px;font-size:12px"></div>';
}
function setRangoPed(k,v,fnSet){
  if(!v)return;
  if(k==='d')rangoPedD=v;else rangoPedH=v;
  if(rangoPedD>rangoPedH){var t=rangoPedD;rangoPedD=rangoPedH;rangoPedH=t;}
  refrescarPedidosYDeudas();
}
function enPeriodo(f,per){
  f=f||'';
  if(per==='rango'){rangoDefault();return f>=rangoPedD&&f<=rangoPedH;}
  return f>=desdePeriodo(per);
}

// ══════════════════════════════════════════════════════════════════════
// v9.10 — DIA DE ENTREGA, REPROGRAMAR Y VOLVER A ENTREGAR
// Un pedido que no se pudo entregar puede pasar a otro dia (sigue tomado) o
// cancelarse. Si un pedido cancelado se edita o se reactiva, vuelve a estar
// pendiente de entrega.
// ══════════════════════════════════════════════════════════════════════
function diaHabilSiguiente(desde){
  var d=new Date((desde||today())+'T12:00:00');d.setDate(d.getDate()+1);
  return ajustarDiaHabil(fechaLocal(d));
}
function fechaLarga(f){
  return new Date(f+'T12:00:00').toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'numeric'});
}
// Cambia el dia de entrega de un pedido y mueve su parada de reparto en la gira
function moverEntregaPedido(p,nueva){
  var vieja=p.entrega||'';
  if(vieja&&vieja!==nueva){
    var g=D.gira.find(function(x){return x.cid===p.cid&&x.fecha===vieja&&x.reparto;});
    var visitado=g&&D.vis.some(function(v){return v.cid===p.cid&&v.fecha===vieja;});
    if(g&&!visitado){D.gira=D.gira.filter(function(x){return x!==g;});fsDelGira(p.cid,vieja);}
  }
  p.entrega=nueva;
  if(!D.gira.some(function(x){return x.cid===p.cid&&x.fecha===nueva;})){
    var ng={cid:p.cid,fecha:nueva,orden:D.gira.filter(function(x){return x.fecha===nueva;}).length,reparto:true};
    D.gira.push(ng);fsSetGira(ng);
  }
}
// Vuelve a dejar un pedido cancelado como pendiente de entrega (sin pantallas)
function reactivarPedido(p,fecha){
  var antes=estadoPedido(p);
  p.estado='tomado';
  delete p.cobrado;delete p.fechaEntrega;
  moverEntregaPedido(p,fecha||proximaEntrega());
  p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
  ajustarDeudaDePedido(p,0);
  logEvento('venta',p.cid,p.cliente,'Pedido vuelve a estar para entregar el '+fmt(p.entrega)+' ('+plata(p.total)+')',antes,'tomado');
}
// ── "No se entrego": otro dia o se cancela ──
var noEntTmp=null;
function abrirNoEntregado(pid){
  if(soloLectura())return;
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  noEntTmp={pid:pid,fecha:diaHabilSiguiente()};
  var h='<div style="font-size:15px;font-weight:800">'+es(p.cliente||'')+'</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:14px">Pedido del '+fmt(p.fecha)+' · '+plata(p.total)+'</div>';
  h+='<div class="card" style="margin-bottom:10px"><div class="ct">SE ENTREGA OTRO DÍA</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Sigue pendiente, con el mismo pedido. No genera deuda hasta que se entregue.</div>';
  h+='<input class="fi" type="date" id="noEntF" min="'+today()+'" value="'+noEntTmp.fecha+'" style="margin:0 0 8px">';
  h+='<button class="btn" onclick="confirmarReprogramar()" style="margin:0">Pasar a ese día</button></div>';
  h+='<div class="card" style="margin-bottom:0"><div class="ct">NO SE ENTREGA</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Se cancela: no cuenta como venta ni genera deuda. Si después lo quiere igual, lo editás o tocás "Volver a entregar" y vuelve a quedar pendiente.</div>';
  h+='<button class="btn red" onclick="confirmarCancelarPedido()" style="margin:0">Cancelar el pedido</button></div>';
  oMod('No se entregó',h);
}
function confirmarReprogramar(){
  if(soloLectura())return;
  var p=noEntTmp&&D.ped.find(function(x){return x.id===noEntTmp.pid;});if(!p)return;
  var f=(document.getElementById('noEntF')||{}).value;
  if(!f){toast('Elegí el día','err');return;}
  if(f<today()){toast('Tiene que ser hoy o más adelante','err');return;}
  var ant=p.entrega;
  if(estadoPedido(p)!=='tomado'){reactivarPedido(p,f);}
  else{
    moverEntregaPedido(p,f);
    p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
    logEvento('venta',p.cid,p.cliente,'Entrega reprogramada: '+(ant?fmt(ant):'-')+' -> '+fmt(f),'','');
  }
  fsSetPedido(p);
  noEntTmp=null;cMod();
  toast('Se entrega el '+fechaLarga(f),'ok');
  refrescarPedidosYDeudas();
}
function confirmarCancelarPedido(){
  if(soloLectura())return;
  var p=noEntTmp&&D.ped.find(function(x){return x.id===noEntTmp.pid;});if(!p)return;
  anularPedidoSinPreguntar(p);
  noEntTmp=null;cMod();
  toast('Pedido cancelado','ok');
  refrescarPedidosYDeudas();
}
// ── Cambiar el dia de entrega de un pedido pendiente / volver a entregar un cancelado ──
function abrirCambiarDiaEntrega(pid){
  if(soloLectura())return;
  var p=D.ped.find(function(x){return x.id===pid;});if(!p)return;
  noEntTmp={pid:pid};
  var cancelado=estadoPedido(p)==='anulado';
  var def=(!cancelado&&p.entrega&&p.entrega>=today())?p.entrega:(cancelado?proximaEntrega():diaHabilSiguiente());
  var h='<div style="font-size:15px;font-weight:800">'+es(p.cliente||'')+'</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Pedido del '+fmt(p.fecha)+' · '+plata(p.total)+(p.entrega&&!cancelado?' · hoy figura para el '+fechaLarga(p.entrega):'')+'</div>';
  if(cancelado)h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Estaba como <b>no entregado</b>. Vuelve a quedar pendiente con estos productos (si querés cambiarlos, usá "Editar el pedido completo").</div>';
  h+='<label class="fl">Día de entrega</label><input class="fi" type="date" id="noEntF" min="'+today()+'" value="'+def+'" style="margin:0 0 12px">';
  h+='<button class="btn" onclick="confirmarReprogramar()" style="margin:0">'+(cancelado?'Volver a entregar ese día':'Cambiar el día')+'</button>';
  oMod(cancelado?'Volver a entregar':'Día de entrega',h);
}
// ══════════════════════════════════════════════════════════════════════
// v9.10 — TOMADOS VS ENTREGADOS (administrador y gerente)
// De lo que se tomo, cuanto se entrego, cuanto esta pendiente y cuanto se
// cancelo. Por fecha de toma: asi se ve que paso con lo que se vendio.
// ══════════════════════════════════════════════════════════════════════
function resumenTomados(ps){
  var r={n:0,tot:0,ent:0,entN:0,pen:0,penN:0,can:0,canN:0,atr:0,atrN:0};
  var hoy=today();
  ps.forEach(function(p){
    var t=Number(p.total||0),e=estadoPedido(p);
    r.n++;r.tot+=t;
    if(e==='entregado'){r.ent+=t;r.entN++;}
    else if(e==='anulado'){r.can+=t;r.canN++;}
    else{r.pen+=t;r.penN++;if(p.entrega&&p.entrega<hoy){r.atr+=t;r.atrN++;}}
  });
  r.pct=r.tot>0?Math.round(r.ent/r.tot*100):0;
  return r;
}
function lunesDe(f){var d=new Date(f+'T12:00:00');d.setDate(d.getDate()-(d.getDay()===0?6:d.getDay()-1));return fechaLocal(d);}
function tomadosVsEntregadosHTML(per){
  var todos=pedidosVisiblesUsuario();
  var ps=todos.filter(function(p){return (p.fecha||'')>=per.desde&&(p.fecha||'')<=per.hasta;});
  var r=resumenTomados(ps);
  var h='';
  if(!r.n)h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">No se tomaron pedidos en este período.</div>';
  else{
    h+='<div class="sg" style="margin-bottom:10px">';
    h+='<div class="sb"><div class="sn">'+plata(r.tot)+'</div><div class="sl2">Tomado · '+r.n+'</div></div>';
    h+='<div class="sb"><div class="sn" style="color:var(--green)">'+plata(r.ent)+'</div><div class="sl2">Entregado · '+r.entN+'</div></div>';
    h+='<div class="sb"><div class="sn" style="color:#fbbf24">'+plata(r.pen)+'</div><div class="sl2">Por entregar · '+r.penN+'</div></div>';
    h+='<div class="sb"><div class="sn" style="color:var(--red)">'+plata(r.can)+'</div><div class="sl2">Cancelado · '+r.canN+'</div></div>';
    h+='</div>';
    // Barra de proporcion: de lo tomado, que parte se entrego / esta pendiente / se cancelo
    var w=function(x){return r.tot>0?(x/r.tot*100).toFixed(1):0;};
    h+='<div style="display:flex;height:10px;border-radius:5px;overflow:hidden;gap:2px;margin-bottom:6px;background:var(--s2)">';
    if(r.ent)h+='<div title="Entregado" style="width:'+w(r.ent)+'%;background:var(--green)"></div>';
    if(r.pen)h+='<div title="Por entregar" style="width:'+w(r.pen)+'%;background:#fbbf24"></div>';
    if(r.can)h+='<div title="Cancelado" style="width:'+w(r.can)+'%;background:var(--red)"></div>';
    h+='</div>';
    h+='<div style="font-size:12px;margin-bottom:12px"><b>'+r.pct+'%</b> de lo tomado ya se entregó'+(r.atrN?' · <span style="color:var(--red);font-weight:700">'+r.atrN+' atrasado'+(r.atrN>1?'s':'')+' ('+plata(r.atr)+')</span>':'')+'</div>';
  }
  // Ultimas 8 semanas, por semana en que se tomo
  var semanas=[],d=new Date(lunesDe(today())+'T12:00:00');
  for(var i=7;i>=0;i--){var x=new Date(d);x.setDate(d.getDate()-7*i);semanas.push(fechaLocal(x));}
  var cols='1.1fr 1.2fr 1.2fr 1fr .9fr .7fr';
  h+='<div class="fl" style="margin-bottom:4px">POR SEMANA EN QUE SE TOMÓ</div>';
  h+='<div style="font-size:12px"><div style="display:grid;grid-template-columns:'+cols+';gap:4px;padding:5px 0;border-bottom:1px solid var(--border);color:var(--muted);font-size:10px;text-transform:uppercase;letter-spacing:.3px"><span>Semana</span><span style="text-align:right">Tomado</span><span style="text-align:right">Entregado</span><span style="text-align:right">Pend.</span><span style="text-align:right">Canc.</span><span style="text-align:right">%</span></div>';
  semanas.slice().reverse().forEach(function(l){
    var fin=new Date(l+'T12:00:00');fin.setDate(fin.getDate()+6);var hasta=fechaLocal(fin);
    var s=resumenTomados(todos.filter(function(p){return (p.fecha||'')>=l&&(p.fecha||'')<=hasta;}));
    var dd=l.split('-');
    h+='<div style="display:grid;grid-template-columns:'+cols+';gap:4px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05);font-variant-numeric:tabular-nums"><span>'+Number(dd[2])+'/'+Number(dd[1])+(l===semanas[semanas.length-1]?' <span style="font-size:9px;color:var(--muted)">esta</span>':'')+'</span><span style="text-align:right">'+(s.n?plataCorta(s.tot):'—')+'</span><span style="text-align:right;color:var(--green)">'+(s.entN?plataCorta(s.ent):'—')+'</span><span style="text-align:right;color:#fbbf24">'+(s.penN?plataCorta(s.pen):'—')+'</span><span style="text-align:right;color:var(--red)">'+(s.canN?plataCorta(s.can):'—')+'</span><span style="text-align:right;color:var(--muted)">'+(s.n?s.pct+'%':'—')+'</span></div>';
  });
  h+='</div>';
  // Atrasados: tomados cuya fecha de entrega ya paso
  var atr=todos.filter(function(p){return estadoPedido(p)==='tomado'&&p.entrega&&p.entrega<today();}).sort(function(a,b){return (a.entrega||'').localeCompare(b.entrega||'');});
  if(atr.length){
    h+='<div class="fl" style="margin:14px 0 4px;color:var(--red)">ATRASADOS (la fecha de entrega ya pasó)</div>';
    atr.forEach(function(p){
      h+='<div onclick="abrirCambiarDiaEntrega(\''+p.id+'\')" style="display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer"><div style="flex:1;min-width:0;font-size:13px;font-weight:700">'+es(p.cliente||'')+'</div><div style="font-size:11px;color:var(--red)">era el '+fechaLarga(p.entrega)+'</div><div style="font-size:13px;font-weight:800">'+plata(p.total)+'</div><span style="color:var(--muted)">&rsaquo;</span></div>';
    });
  }
  return sG('Pedidos tomados vs entregados',h);
}

// ══════════════════════════════════════════════════════════════════════
// v9.18 — ALTA DE USUARIOS DESDE EL ADMIN (sin entrar a Firebase)
// La cuenta de acceso se crea con una segunda conexion a Firebase, asi la
// sesion del admin no se cierra. El admin pone una contrasena inicial y se la
// pasa al usuario; despues cada uno la cambia con "Olvide mi contrasena".
// ══════════════════════════════════════════════════════════════════════
function authAltas(){
  var app=(firebase.apps||[]).find(function(a){return a.name==='altaUsuarios';});
  if(!app)app=firebase.initializeApp(firebaseConfig,'altaUsuarios');
  return app.auth();
}
// Crea la cuenta de acceso. Si el mail ya tenia cuenta, sigue igual (ok:'existia').
function crearCuentaAcceso(mail,pass){
  if(typeof firebase==='undefined'||!firebase.auth||!firebase.initializeApp)return Promise.reject({code:'auth/network-request-failed'});
  var a=authAltas();
  var persist=(firebase.auth.Auth&&firebase.auth.Auth.Persistence)?a.setPersistence(firebase.auth.Auth.Persistence.NONE):Promise.resolve();
  return persist.then(function(){return a.createUserWithEmailAndPassword(mail,pass);})
    .then(function(){return a.signOut().catch(function(){});})
    .then(function(){return 'creada';})
    .catch(function(e){
      if(e&&e.code==='auth/email-already-in-use')return 'existia';
      throw e;
    });
}
function msgErrorAlta(cod){
  switch(cod){
    case 'auth/weak-password':return 'La contraseña tiene que tener al menos 6 caracteres.';
    case 'auth/invalid-email':return 'El email no es válido.';
    case 'auth/network-request-failed':return 'Sin conexión a internet. Probá de nuevo con señal.';
    case 'auth/operation-not-allowed':return 'El ingreso con email y contraseña no está habilitado en Firebase.';
    case 'auth/too-many-requests':return 'Demasiados intentos. Esperá unos minutos.';
    default:return 'No se pudo crear la cuenta ('+(cod||'error')+').';
  }
}
function crearUsuario(){
  if(soloLectura())return;
  if(!D.user||D.user.r!=='admin'){toast('Solo el administrador crea usuarios','err');return;}
  var n=(document.getElementById('nuNom').value||'').trim();
  var u=(document.getElementById('nuUsr').value||'').trim().toLowerCase();
  var mail=(document.getElementById('nuMail').value||'').trim().toLowerCase();
  var pass=((document.getElementById('nuPass')||{}).value||'').trim();
  var r=document.getElementById('nuRol').value;
  if(!n||!u||!mail){toast('Completá nombre, usuario y email','err');return;}
  if(mail.indexOf('@')<1){toast('El email no es válido','err');return;}
  if(/\s/.test(u)){toast('El usuario no puede tener espacios','err');return;}
  if(pass.length<6){toast('La contraseña inicial tiene que tener al menos 6 caracteres','err');return;}
  if(VENDEDORES_DADOS_DE_BAJA.indexOf(u)>=0){toast('Ese nombre de usuario está reservado, elegí otro','err');return;}
  if(D.usrs.some(function(x){return x.u===u;})){toast('Ya existe un usuario "'+u+'"','err');return;}
  if(D.usrs.some(function(x){return x.n.toLowerCase()===n.toLowerCase();})){toast('Ya existe un usuario con el nombre "'+n+'"','err');return;}
  if(D.usrs.some(function(x){return (x.email||'').toLowerCase()===mail;})){toast('Ya hay un usuario con ese email','err');return;}
  var btn=document.getElementById('nuBtn');if(btn){btn.disabled=true;btn.textContent='Creando...';}
  crearCuentaAcceso(mail,pass).then(function(estado){
    var maxId=D.usrs.reduce(function(m,x){return Math.max(m,Number(x.id)||0);},0);
    var nu={id:maxId+1,n:n,u:u,email:mail,r:r,activo:true,creado:today(),ua:''};
    D.usrs.push(nu);
    fsSetUsuario(nu);
    logEvento('usuario','','','Usuario creado: '+n+' ('+r+')'+(estado==='existia'?' · el mail ya tenía cuenta':''),'','');
    renderVendBtns();
    renderGCfg();
    mostrarAltaUsuario(nu,pass,estado);
  }).catch(function(e){
    if(btn){btn.disabled=false;btn.textContent='+ Crear usuario';}
    toast(msgErrorAlta(e&&e.code),'err');
  });
}
function textoBienvenida(nu,pass){
  var url=location.origin+location.pathname;
  return 'Hola '+nu.n+'! Ya tenés tu usuario en el CRM.\n\nEntrá acá: '+url+'\nUsuario: '+nu.email+'\nContraseña: '+pass+'\n\nLa primera vez entrá con el mail. Después podés cambiar la contraseña con "Olvidé mi contraseña" en la pantalla de ingreso.';
}
var _ultimaAlta=null;
function enviarBienvenidaWA(){if(_ultimaAlta)window.open('https://wa.me/?text='+encodeURIComponent(textoBienvenida(_ultimaAlta.nu,_ultimaAlta.pass)),'_blank');}
function mostrarAltaUsuario(nu,pass,estado){
  _ultimaAlta={nu:nu,pass:pass};
  var h='<div style="font-size:14px;margin-bottom:10px"><b>'+es(nu.n)+'</b> ya puede entrar como <b>'+es(nu.r)+'</b>.</div>';
  if(estado==='existia')h+='<div style="font-size:12px;color:var(--orange);margin-bottom:10px">Ese mail ya tenía una cuenta: entra con la contraseña que ya tenía. Si no la sabe, mandale el mail para elegir una nueva.</div>';
  else{
    h+='<div style="background:var(--s1);border-radius:var(--rsm);padding:12px;margin-bottom:10px;font-size:13px;line-height:1.7">';
    h+='Usuario: <b style="color:var(--cyan)">'+es(nu.email)+'</b><br>Contraseña: <b style="color:var(--cyan)">'+es(pass)+'</b></div>';
    h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">La primera vez en su celular entra con el mail (después también con "'+es(nu.u)+'"). Puede cambiar la contraseña con "Olvidé mi contraseña".</div>';
    h+='<button class="btn" onclick="enviarBienvenidaWA()" style="margin:0 0 8px">Pasarle los datos por WhatsApp</button>';
  }
  h+='<button class="btn sec" onclick="confPass(\''+nu.id+'\')" style="margin:0 0 8px">Mandarle el mail para que elija su contraseña</button>';
  h+='<button class="btn sec" onclick="cMod()" style="margin:0">Listo</button>';
  oMod('Usuario creado',h);
}
// ══════════════════════════════════════════════════════════════════════
// v9.18 — ETAPA "SIN RESPUESTA" Y SU RONDA DE MENSAJES
// Los que recibieron la propuesta y no contestaron. Tolerancia de 30 dias sin
// gestion; despues aparecen en las alertas de inaccion. Cada mensaje enviado
// desde la ronda cuenta como gestion del dia y vuelve a contar los 30 dias.
// ══════════════════════════════════════════════════════════════════════
var SIN_RESP='Sin Respuesta';
var _srFiltro='todos';
function contactosSinRespuesta(){
  var base=(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))?cliGlobal():misContactos();
  return base.filter(function(c){return !c.eliminado&&c.etapaEmbudo===SIN_RESP;})
    .map(function(c){return {c:c,dias:diasSinGestion(c)};})
    .sort(function(a,b){return (b.dias===null?9999:b.dias)-(a.dias===null?9999:a.dias);});
}
function msgEnviadoHoy(cid){
  return D.vis.some(function(v){return v.cid===cid&&v.fecha===today()&&v.msgSR===true;});
}
function botonRondaSinRespHTML(){
  if(D.user&&D.user.r==='gerente')return '';
  var n=contactosSinRespuesta().length;if(!n)return '';
  return '<button class="btn" onclick="abrirRondaSinRespuesta()" style="margin:8px 0 4px">&#9993; Enviar mensaje a los '+n+' sin respuesta</button>';
}
function abrirRondaSinRespuesta(f){
  if(f)_srFiltro=f;
  var umb=umbralEtapa(SIN_RESP);
  var todos=contactosSinRespuesta();
  var venc=todos.filter(function(x){return x.dias===null||x.dias>=umb;});
  var lista=_srFiltro==='vencidos'?venc:todos;
  var env=todos.filter(function(x){return msgEnviadoHoy(x.c.id);}).length;
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Tocá <b>Enviar</b>: se abre WhatsApp con el mensaje de "Sin Respuesta" armado para ese contacto. Cada envío cuenta como gestión de hoy y los '+umb+' días vuelven a empezar.</div>';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
  h+='<span class="fb'+(_srFiltro==='todos'?' on':'')+'" onclick="abrirRondaSinRespuesta(\'todos\')">Todos ('+todos.length+')</span>';
  h+='<span class="fb'+(_srFiltro==='vencidos'?' on':'')+'" onclick="abrirRondaSinRespuesta(\'vencidos\')">'+umb+' días o más ('+venc.length+')</span>';
  h+='</div>';
  h+='<div style="font-size:12px;margin-bottom:8px"><b style="color:var(--green)">'+env+'</b> de '+todos.length+' enviados hoy</div>';
  if(!lista.length)h+='<div class="empty">Nadie en esta lista.</div>';
  lista.forEach(function(x){
    var c=x.c,ya=msgEnviadoHoy(c.id),vence=x.dias===null||x.dias>=umb;
    h+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(c.nm)+'</div>';
    h+='<div style="font-size:11px;color:'+(vence?'var(--orange)':'var(--muted)')+'">'+es(c.bar||'')+(c.vend&&D.user&&D.user.r!=='vendedor'?' · '+es(c.vend):'')+' · '+(x.dias===null?'sin gestiones':'hace '+x.dias+' días')+'</div></div>';
    if(ya)h+='<span style="font-size:11px;font-weight:800;color:var(--green)">&#10003; enviado</span>';
    else if(!c.tel)h+='<span style="font-size:11px;color:var(--muted)">sin teléfono</span>';
    else h+='<button class="sm wa" onclick="enviarMsgSinResp(\''+c.id+'\')">Enviar</button>';
    h+='</div>';
  });
  oMod('Sin Respuesta · ronda de mensajes',h);
}
function enviarMsgSinResp(cid){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c||!c.tel)return;
  envWA(cid);
  var hoy=today(),vend=D.user?D.user.n:'';
  var v=D.vis.find(function(x){return x.cid===cid&&x.fecha===hoy&&x.vend===vend;});
  if(v){
    v.msgSR=true;if(!v.gestion)v.gestion='mensaje';
    if((v.obs||'').indexOf('Mensaje de WhatsApp')<0)v.obs=(v.obs?v.obs+' · ':'')+'Mensaje de WhatsApp (Sin Respuesta)';
  } else {
    v={id:uid(),cid:cid,fecha:hoy,vend:vend,tipo:c.esP?'prospecto':'cliente',obs:'Mensaje de WhatsApp (Sin Respuesta)',gestion:'mensaje',msgSR:true};
    D.vis.push(v);
  }
  fsSetVisita(v);
  c.ul=hoy;c._modBy=vend||'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  logEvento('visita',cid,c.nm,'Mensaje de WhatsApp enviado (Sin Respuesta)','','');
  abrirRondaSinRespuesta();
}
// ══════════════════════════════════════════════════════════════════════
// v9.11/v9.17 — Vendedores que ya no estan (Chamu y Pablo, eran de ejemplo).
// No se muestran nunca y el admin borra sus usuarios de la base apenas cargan.
// ══════════════════════════════════════════════════════════════════════
var VENDEDORES_DADOS_DE_BAJA=['chamu','pablo'];
function esVendedorDeBaja(u){return !!(u&&u.r==='vendedor'&&VENDEDORES_DADOS_DE_BAJA.indexOf(String(u.u||'').toLowerCase())>=0);}
var _bajaBorrando={};
function borrarVendedoresDeBaja(lista){
  if(gVendSel&&lista.some(function(u){return u.n===gVendSel;}))gVendSel='';
  if(!D.user||D.user.r!=='admin'||!fsDB)return;
  lista.forEach(function(u){
    var k=String(u.id);if(_bajaBorrando[k])return;_bajaBorrando[k]=1;
    fsDB.collection('usuarios').doc(k).delete()
      .then(function(){logEvento('edicion','','','Usuario borrado (ya no es vendedor): '+u.n,'','');})
      .catch(function(e){_bajaBorrando[k]=0;debugLog('error','borrar usuario '+u.u+': '+e.message);});
  });
}
function migrarBajaVendedores(){
  var b=(D.usrs||[]).filter(esVendedorDeBaja);
  if(!b.length)return;
  D.usrs=D.usrs.filter(function(u){return !esVendedorDeBaja(u);});
  borrarVendedoresDeBaja(b);
}
// ══════════════════════════════════════════════════════════════════════
// v9.16 — LA DEUDA CARGADA A MANO ES UN PEDIDO IMPAGO
// Cargar deuda = "no pagó (todo) el último pedido entregado". No es una venta
// nueva: el total del pedido no cambia, baja lo cobrado y la deuda queda
// atada a ese pedido. Si el monto es más que lo cobrado del último, sigue con
// el anterior. Solo si no hay pedidos que alcancen queda como saldo anterior.
// ══════════════════════════════════════════════════════════════════════
var _permitirSaldoGerente=false;
function fechaEntPed(p){return p.fechaEntrega||p.fecha||'';}
function cobradoEfectivo(p){return (p.cobrado!==undefined&&p.cobrado!==null)?Number(p.cobrado||0):Number(p.total||0);}
function pedidosParaImpago(cid){
  return D.ped.filter(function(p){return p.cid===cid&&pedidoEntregado(p)&&cobradoEfectivo(p)>0;})
    .sort(function(a,b){return fechaEntPed(b).localeCompare(fechaEntPed(a));});
}
// De que pedidos sale lo impago. No guarda nada.
function planImpago(cid,monto){
  var resto=Math.round(Number(monto)||0),partes=[];
  pedidosParaImpago(cid).forEach(function(p){
    if(resto<=0)return;
    var q=Math.min(resto,cobradoEfectivo(p));
    partes.push({p:p,monto:q});resto-=q;
  });
  return {partes:partes,sinPedido:Math.max(0,resto)};
}
function textoPlanImpago(pl){
  if(!pl.partes.length&&!pl.sinPedido)return '';
  var l=pl.partes.map(function(x){
    return 'No pagó <b>'+plata(x.monto)+'</b> del pedido del '+fmt(x.p.fecha)+' (entregado el '+fmt(fechaEntPed(x.p))+', total '+plata(x.p.total)+')';
  });
  if(pl.sinPedido)l.push('<span style="color:var(--orange)"><b>'+plata(pl.sinPedido)+'</b> no tiene pedido entregado al que atarse: queda como <b>saldo anterior</b></span>');
  return l.join('<br>');
}
function aplicarImpago(cid,monto,nota){
  var pl=planImpago(cid,monto);
  pl.partes.forEach(function(x){
    var p=x.p;
    p.cobrado=cobradoEfectivo(p)-x.monto;
    p._modBy=D.user?D.user.n:'?';p._modAt=new Date().toISOString();
    fsSetPedido(p);
    ajustarDeudaDePedido(p,Number(p.total||0)-p.cobrado);
  });
  if(pl.sinPedido>0)nuevoMovimiento(cid,'cargo',pl.sinPedido,'Saldo anterior'+(nota?' · '+nota:''),'');
  var c=D.cli.find(function(x){return x.id===cid;});
  logEvento('venta',cid,c?c.nm:'','Deuda cargada como impago: '+plata(monto)+' ('+pl.partes.map(function(x){return plata(x.monto)+' del pedido del '+fmt(x.p.fecha);}).concat(pl.sinPedido?[plata(pl.sinPedido)+' saldo anterior']:[]).join(', ')+')'+(nota?' · '+nota:''),'','');
  return pl;
}
// ── "+ Cargar deuda" (vendedor y admin) ──────────────────────────────
function cargarDeudaManual(cid,volverA){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var h='<div style="font-size:15px;font-weight:800;margin-bottom:4px">'+es(c.nm)+'</div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Se toma como que <b>no pagó (todo) el último pedido entregado</b>. No suma ventas: el pedido queda igual y pasa a figurar con deuda.</div>';
  h+='<div class="fg"><label class="fl">Cuánto quedó sin pagar</label><input class="fi" type="number" min="1" id="dmMonto" oninput="previewImpago(\''+cid+'\')" style="font-size:18px;font-weight:700"></div>';
  h+='<div id="dmPlan" style="font-size:12px;line-height:1.5;margin:-4px 0 12px;min-height:16px"></div>';
  h+='<div class="fg"><label class="fl">Nota <span style="font-size:10px;color:var(--muted)">(opcional)</span></label><input class="fi" id="dmNota" placeholder="Ej: pagó con transferencia que no llegó"></div>';
  h+='<button class="btn" onclick="guardarDeudaManual(\''+cid+'\',\''+(volverA||'')+'\')" style="margin:0">Cargar la deuda</button>';
  oMod('Cargar deuda',h);
  previewImpago(cid);
}
function previewImpago(cid){
  var el=document.getElementById('dmPlan');if(!el)return;
  var m=Math.round(Number((document.getElementById('dmMonto')||{}).value)||0);
  if(m<=0){
    var ps=pedidosParaImpago(cid);
    el.innerHTML=ps.length?'<span style="color:var(--muted)">Último pedido entregado: '+fmt(ps[0].fecha)+' · '+plata(ps[0].total)+'</span>':'<span style="color:var(--orange)">No tiene pedidos entregados en el sistema: quedaría como saldo anterior.</span>';
    return;
  }
  el.innerHTML=textoPlanImpago(planImpago(cid,m));
}
function guardarDeudaManual(cid,volverA){
  if(soloLectura())return;
  var el=document.getElementById('dmMonto');
  var monto=Math.round(Number(el&&el.value)||0);
  if(monto<=0){toast('Poné el monto','err');return;}
  var nota=((document.getElementById('dmNota')||{}).value||'').trim();
  var pl=aplicarImpago(cid,monto,nota);
  toast('Deuda cargada: '+plata(monto)+(pl.partes.length?' (pedido del '+fmt(pl.partes[0].p.fecha)+')':' (saldo anterior)'),'ok');
  if(volverA==='panel')verDeudores();else if(volverA==='cuenta')verCuenta(cid);else{cMod();if(volverA==='tab')renderVV();}
  refrescarVistaActual();
}
// ══════════════════════════════════════════════════════════════════════
// v9.16 — CORREGIR SALDO CON LA ADMINISTRACION (admin y gerente)
// Se pone el saldo que dice la administracion y el sistema arma la diferencia:
//  · más alto  -> no pagó (todo) el último pedido (igual que Cargar deuda)
//  · más bajo  -> entró un pago (cuenta en Pagos), o una nota de crédito /
//                 redondeo si no entró plata (no cuenta como cobro)
// Las ventas no se tocan nunca.
// ══════════════════════════════════════════════════════════════════════
function puedeCorregirSaldo(){return !!(D.user&&(D.user.r==='admin'||D.user.r==='gerente'));}
function abrirCorregirSaldo(cid){
  if(!puedeCorregirSaldo()){toast('Solo administrador o gerente','err');return;}
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var sal=saldoDe(cid);
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Vendedor: '+es(c.vend||'-')+'</div>';
  h+='<div style="font-size:13px;margin-bottom:12px">Saldo en el sistema: <b style="color:'+(sal>0?'var(--red)':sal<0?'var(--cyan)':'var(--green)')+'">'+(sal<0?'a favor ':'')+plata(Math.abs(sal))+'</b></div>';
  h+='<div class="fg"><label class="fl">Saldo según la administración</label><input class="fi" type="number" id="csReal" value="'+sal+'" oninput="previewCorreccion(\''+cid+'\')" style="font-size:18px;font-weight:700;margin:0"><div style="font-size:10px;color:var(--muted);margin-top:3px">Si tiene saldo a favor, poné el número en negativo.</div></div>';
  h+='<div id="csPrev" style="font-size:12px;line-height:1.5;margin:0 0 12px"></div>';
  h+='<div id="csResta" style="display:none">';
  h+='<div class="fl">¿Qué pasó con la diferencia?</div>';
  h+='<label style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13px"><input type="radio" name="csTipo" value="pago" checked onchange="previewCorreccion(\''+cid+'\')" style="margin-top:2px"><span><b>Entró un pago</b><br><span style="font-size:11px;color:var(--muted)">Pago parcial del último pedido o del saldo. Cuenta en Pagos y en lo cobrado.</span></span></label>';
  h+='<label style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13px"><input type="radio" name="csTipo" value="ajuste" onchange="previewCorreccion(\''+cid+'\')" style="margin-top:2px"><span><b>No entró plata</b><br><span style="font-size:11px;color:var(--muted)">Nota de crédito, redondeo, descuento. No cuenta como cobro.</span></span></label>';
  h+='<div class="fg" id="csFechaW"><label class="fl">Fecha del pago</label><input class="fi" type="date" id="csFecha" value="'+today()+'" max="'+today()+'" style="margin:0"></div>';
  h+='</div>';
  h+='<div class="fg"><label class="fl">Motivo / de dónde sale la diferencia</label><input class="fi" id="csNota" placeholder="Ej: control con administración, recibo 0012" style="margin:0"></div>';
  h+='<button class="btn" id="csBtn" onclick="guardarCorreccionSaldo(\''+cid+'\')" style="margin:0 0 8px">Corregir el saldo</button>';
  h+='<button class="btn sec" onclick="verCuenta(\''+cid+'\')" style="margin:0">Ver la cuenta</button>';
  oMod('Corregir saldo',h);
  previewCorreccion(cid);
}
function _difCorreccion(cid){
  var real=Math.round(Number((document.getElementById('csReal')||{}).value));
  if(isNaN(real))return null;
  return real-saldoDe(cid);
}
function _tipoCorreccion(){var r=document.querySelector('input[name="csTipo"]:checked');return r?r.value:'pago';}
function previewCorreccion(cid){
  var el=document.getElementById('csPrev'),rs=document.getElementById('csResta');if(!el)return;
  var dif=_difCorreccion(cid);
  if(rs)rs.style.display=dif<0?'':'none';
  var fw=document.getElementById('csFechaW');if(fw)fw.style.display=_tipoCorreccion()==='pago'?'':'none';
  if(dif===null||dif===0){el.innerHTML='<span style="color:var(--muted)">Sin diferencia.</span>';return;}
  if(dif>0)el.innerHTML='<div style="color:var(--red);font-weight:800;margin-bottom:3px">Suma '+plata(dif)+' de deuda</div>'+textoPlanImpago(planImpago(cid,dif));
  else el.innerHTML='<div style="color:var(--green);font-weight:800">Resta '+plata(-dif)+'</div>';
}
function guardarCorreccionSaldo(cid){
  if(!puedeCorregirSaldo()){toast('Solo administrador o gerente','err');return;}
  var dif=_difCorreccion(cid);
  if(dif===null){toast('Poné el saldo','err');return;}
  if(dif===0){toast('El saldo ya es ese','err');return;}
  var nota=((document.getElementById('csNota')||{}).value||'').trim();
  if(!nota){toast('Poné el motivo: queda registrado en la cuenta','err');return;}
  var c=D.cli.find(function(x){return x.id===cid;});
  var ant=saldoDe(cid);
  _permitirSaldoGerente=true;
  try{
    if(dif>0)aplicarImpago(cid,dif,'Corrección: '+nota);
    else if(_tipoCorreccion()==='ajuste')nuevoMovimiento(cid,'pago',-dif,'Ajuste (corrección con administración): '+nota,'',{ajuste:true,corr:true});
    else{
      var f=((document.getElementById('csFecha')||{}).value)||today();
      if(f>today())f=today();
      nuevoMovimiento(cid,'pago',-dif,'Pago (corrección con administración): '+nota,'',{fecha:f,corr:true});
    }
    logEvento('venta',cid,c?c.nm:'','Saldo corregido con administración: '+plata(ant)+' -> '+plata(saldoDe(cid))+' · '+nota,'','');
  }finally{_permitirSaldoGerente=false;}
  toast('Saldo corregido: '+plata(saldoDe(cid)),'ok');
  verCuenta(cid);
  refrescarVistaActual();
}
// ── Control de saldos: el gerente/admin confirma que el saldo coincide con
// la administracion y queda la fecha. Si despues el saldo cambia, se avisa.
function estadoCtrlSaldo(c){
  var k=c&&c.saldoCtrl;
  if(!k||!k.fecha)return {e:'no'};
  return {e:Number(k.saldo)===saldoDe(c.id)?'ok':'cambio',k:k};
}
function ctrlSaldoHTML(c){
  var s=estadoCtrlSaldo(c);
  if(s.e==='no')return '<span style="color:var(--muted)">Saldo sin controlar</span>';
  if(s.e==='ok')return '<span style="color:var(--green);font-weight:700">&#10003; Controlado OK el '+fmt(s.k.fecha)+(s.k.por?' por '+es(s.k.por):'')+'</span>';
  return '<span style="color:var(--orange);font-weight:700">&#9888; Cambió desde el control del '+fmt(s.k.fecha)+' (era '+plata(s.k.saldo)+')</span>';
}
function resumenCtrlHTML(lista){
  var ok=lista.filter(function(d){return estadoCtrlSaldo(d.c).e==='ok';}).length;
  var cam=lista.filter(function(d){return estadoCtrlSaldo(d.c).e==='cambio';}).length;
  return '<div style="margin:0 0 10px;padding:9px 12px;border-radius:8px;background:var(--s1);font-size:12px"><b style="color:var(--green)">'+ok+'</b> de '+lista.length+' saldos controlados'+(cam?' · <b style="color:var(--orange)">'+cam+'</b> cambiaron desde el control':'')+(lista.length-ok-cam?' · <b>'+(lista.length-ok-cam)+'</b> sin controlar':'')+'</div>';
}
function marcarSaldoOK(cid,volverA){
  if(!puedeCorregirSaldo()){toast('Solo administrador o gerente','err');return;}
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var sal=saldoDe(cid);
  c.saldoCtrl={fecha:today(),saldo:sal,por:D.user.n};
  c._modBy=D.user.n;c._modAt=new Date().toISOString();
  _permitirSaldoGerente=true;
  try{
    fsSetContacto(c);
    logEvento('venta',cid,c.nm,'Saldo controlado OK con administración: '+plata(sal),'','');
  }finally{_permitirSaldoGerente=false;}
  toast('Saldo OK al '+fmt(today())+': '+plata(sal),'ok');
  if(volverA==='cuenta')verCuenta(cid);
  else if(volverA==='panel')verDeudores();
  else if(D.user.r==='vendedor')renderVV();else renderGP();
}
// Elegir cliente para corregir (admin/gerente, todos los clientes)
function elegirClienteCorreccion(){
  if(!puedeCorregirSaldo())return;
  _dqModo='corr';
  elegirClienteDeuda(true);
}
var _dqModo='deuda';
// Pasar una deuda vieja cargada a mano (sin pedido) al ultimo pedido
function vincularDeudaManual(mid){
  if(soloLectura())return;
  var m=(D.deudas||[]).find(function(x){return x.id===mid;});if(!m)return;
  if(!pedidosParaImpago(m.cid).length){toast('Ese cliente no tiene pedidos entregados para atarla','err');return;}
  if(!confirm('Pasar '+plata(m.monto)+' como no pagado del último pedido entregado?\n\nEl saldo queda igual, pero la deuda queda atada al pedido.'))return;
  D.deudas=D.deudas.filter(function(x){return x.id!==mid;});
  fsDelDeuda(mid);
  aplicarImpago(m.cid,Number(m.monto||0),m.concepto||'');
  toast('Deuda atada al pedido','ok');
  abrirRevisarDeudas();
  refrescarVistaActual();
}
// ══════════════════════════════════════════════════════════════════════
// v9.11 — AJUSTE DE SALDO / NOTA DE CREDITO
// Para las diferencias chicas que quedan por notas de credito o redondeos.
// No cuenta como cobro (no aparece en Pagos) y queda registrado con el motivo.
// ══════════════════════════════════════════════════════════════════════
function abrirAjusteSaldo(cid){
  if(soloLectura())return;
  var c=D.cli.find(function(x){return x.id===cid;});if(!c)return;
  var sal=saldoDe(cid);
  if(!sal){toast('El saldo ya está en 0','err');return;}
  var h='<div style="font-size:15px;font-weight:800">'+es(c.nm)+'</div>';
  h+='<div style="font-size:13px;margin:6px 0 12px">Saldo actual: <b style="color:'+(sal>0?'var(--red)':'var(--cyan)')+'">'+(sal>0?'debe ':'a favor ')+plata(Math.abs(sal))+'</b></div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Para diferencias que no se van a cobrar: notas de crédito, redondeos, descuentos. No cuenta como cobro y queda registrado en la cuenta con el motivo.</div>';
  h+='<div class="fg"><label class="fl">Monto a ajustar</label><input class="fi" type="number" min="1" id="ajMonto" value="'+Math.abs(sal)+'" style="font-size:16px;font-weight:700;margin:0"></div>';
  h+='<div class="fg"><label class="fl">Motivo</label><select class="fi" id="ajMot" style="margin:0"><option>Nota de crédito</option><option>Redondeo</option><option>Descuento acordado</option><option>Otro</option></select></div>';
  h+='<div class="fg"><label class="fl">Detalle <span style="font-size:10px;color:var(--muted)">(opcional, ej: N° de nota de crédito)</span></label><input class="fi" id="ajDet" style="margin:0"></div>';
  h+='<button class="btn" onclick="guardarAjusteSaldo(\''+cid+'\')" style="margin:0 0 8px">'+(sal>0?'Descontar del saldo':'Sacar el saldo a favor')+'</button>';
  h+='<button class="btn sec" onclick="verCuenta(\''+cid+'\')" style="margin:0">Volver a la cuenta</button>';
  oMod('Ajuste de saldo',h);
}
function guardarAjusteSaldo(cid){
  if(soloLectura())return;
  var sal=saldoDe(cid);
  var monto=Math.round(Number((document.getElementById('ajMonto')||{}).value)||0);
  if(monto<=0){toast('Poné un monto','err');return;}
  if(monto>Math.abs(sal)){toast('No puede ser más que el saldo ('+plata(Math.abs(sal))+')','err');return;}
  var mot=(document.getElementById('ajMot')||{}).value||'Ajuste';
  var det=((document.getElementById('ajDet')||{}).value||'').trim();
  // Debe -> movimiento a su favor. A favor -> movimiento que lo descuenta.
  nuevoMovimiento(cid,sal>0?'pago':'cargo',monto,'Ajuste: '+mot+(det?' · '+det:''),'',{ajuste:true});
  toast('Saldo ajustado: '+(sal>0?'-':'+')+plata(monto),'ok');
  verCuenta(cid);
  refrescarVistaActual();
}
// ══════════════════════════════════════════════════════════════════════
// v9.11 — CONTACTOS SIN UBICACION, POR ZONA
// ══════════════════════════════════════════════════════════════════════
var sinUbFiltro='todos';
function contactosSinUbicacion(){
  var base=(D.user&&(D.user.r==='admin'||D.user.r==='gerente'))?cliGlobal():misContactos();
  return base.filter(function(c){return !c.eliminado&&!(c.gpsOk&&c.lat&&c.lng);});
}
function claseSinUb(c){
  if(!c.esP)return tieneFreezerNuestro(c.id)?'freezer':'cliente';
  return c.etapaEmbudo==='Negociacion'?'negociacion':'prospecto';
}
function abrirSinUbicacion(f){
  if(f)sinUbFiltro=f;
  var todos=contactosSinUbicacion();
  var lista=todos.filter(function(c){
    var k=claseSinUb(c);
    if(sinUbFiltro==='clientes')return k==='cliente'||k==='freezer';
    if(sinUbFiltro==='negociacion')return k==='negociacion';
    if(sinUbFiltro==='prospectos')return k==='prospecto';
    return true;
  });
  var cuenta=function(fn){return todos.filter(fn).length;};
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">No aparecen en el mapa porque nadie confirmó su ubicación parado en el local. Se confirma sola en la próxima visita (o desde la ficha, con "Marcar GPS").</div>';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">';
  [['todos','Todos',todos.length],['clientes','Clientes',cuenta(function(c){return !c.esP;})],['negociacion','Negociación',cuenta(function(c){return c.esP&&c.etapaEmbudo==='Negociacion';})],['prospectos','Otros prospectos',cuenta(function(c){return c.esP&&c.etapaEmbudo!=='Negociacion';})]].forEach(function(o){
    h+='<span class="fb'+(sinUbFiltro===o[0]?' on':'')+'" onclick="abrirSinUbicacion(\''+o[0]+'\')">'+o[1]+' ('+o[2]+')</span>';
  });
  h+='</div>';
  if(!lista.length){h+='<div class="empty">Nada para mostrar.</div>';oMod('Sin ubicación',h);return;}
  // Por zona: barrio; si no tiene, la ciudad
  var g={};
  lista.forEach(function(c){var k=(c.bar||'').trim()||((c.ciu||'').trim()?(c.ciu.trim()+' (sin barrio)'):'Sin barrio ni ciudad');(g[k]=g[k]||[]).push(c);});
  var orden={freezer:0,cliente:1,negociacion:2,prospecto:3};
  var etq={freezer:['Cliente con freezer','#4ade80'],cliente:['Cliente','#22d3ee'],negociacion:['Negociación','#facc15'],prospecto:['Prospecto','var(--muted)']};
  var esAdm=D.user&&(D.user.r==='admin'||D.user.r==='gerente');
  Object.keys(g).sort(function(a,b){return g[b].length-g[a].length||a.localeCompare(b);}).forEach(function(k){
    h+=sepHTML('su:'+k,{t:'&#128205; '+es(k),n:g[k].length});
    g[k].sort(function(a,b){return orden[claseSinUb(a)]-orden[claseSinUb(b)]||(a.nm||'').localeCompare(b.nm||'');}).forEach(function(c){
      var e=etq[claseSinUb(c)];
      h+='<div onclick="cMod();'+(esAdm?'aFicha':'abrirFichaV')+'(\''+c.id+'\')" style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
      h+='<span style="width:8px;height:8px;border-radius:50%;background:'+e[1]+';flex-shrink:0"></span>';
      h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(c.nm)+'</div><div style="font-size:11px;color:var(--muted)">'+es(e[0])+(c.dir?' · '+es(c.dir):'')+((c.lat&&c.lng)?' · ubicación por confirmar':'')+'</div></div>';
      h+='<span style="color:var(--muted)">&rsaquo;</span></div>';
    });
  });
  oMod('Sin ubicación ('+lista.length+')',h);
}
// ══════════════════════════════════════════════════════════════════════
// v9.11 — RANKING DE FREEZERS (administrador y gerente)
// Cuanto vende cada cliente con freezer activo, desde que se le puso.
// Venta = pedido ENTREGADO. No hay costos cargados: se mide venta, no ganancia.
// ══════════════════════════════════════════════════════════════════════
var rankFzOrden='mes';
function datosRankingFreezers(){
  var hoy=today();
  var ids={};cliGlobal().forEach(function(c){ids[c.id]=c;});
  var vistos={},out=[];
  (D.com||[]).forEach(function(co){
    if(estadoComodato(co)!=='activo'||!ids[co.cid]||vistos[co.cid])return;
    vistos[co.cid]=true;
    var c=ids[co.cid];
    var desde=fechaFreezerPuesto(c.id)||co.fe||'';
    var ps=D.ped.filter(function(p){return p.cid===c.id&&pedidoEntregado(p)&&(p.fechaEntrega||p.fecha||'')>=(desde||'0');})
      .sort(function(a,b){return (a.fechaEntrega||a.fecha||'').localeCompare(b.fechaEntrega||b.fecha||'');});
    var tot=ps.reduce(function(t,p){return t+Number(p.total||0);},0);
    var diasFz=desde?Math.max(1,dias(desde)):null;
    var meses=diasFz?Math.max(1,diasFz/30.4):1;
    var fechas=ps.map(function(p){return p.fechaEntrega||p.fecha;});
    var frec=null;
    if(fechas.length>1){var a=new Date(fechas[0]+'T12:00:00'),b=new Date(fechas[fechas.length-1]+'T12:00:00');frec=Math.round((b-a)/86400000/(fechas.length-1));}
    var ult=fechas.length?fechas[fechas.length-1]:'';
    var d30=new Date();d30.setDate(d30.getDate()-30);var lim30=fechaLocal(d30);
    var ult30=ps.filter(function(p){return (p.fechaEntrega||p.fecha)>=lim30;}).reduce(function(t,p){return t+Number(p.total||0);},0);
    out.push({c:c,co:co,desde:desde,diasFz:diasFz,tot:tot,n:ps.length,mes:Math.round(tot/meses),
      ticket:ps.length?Math.round(tot/ps.length):0,frec:frec,ult:ult,sinPedir:ult?dias(ult):(desde?dias(desde):null),
      ult30:ult30,deuda:Math.max(0,saldoDe(c.id)),nro:co.nro||''});
  });
  // Bajo rendimiento: menos de la mitad del promedio mensual del resto (con 30+ dias de freezer)
  var conHist=out.filter(function(r){return r.diasFz&&r.diasFz>=30;});
  var prom=conHist.length?conHist.reduce(function(t,r){return t+r.mes;},0)/conHist.length:0;
  out.forEach(function(r){
    r.bajo=!!(r.diasFz&&r.diasFz>=30&&prom>0&&r.mes<prom*0.5);
    r.nuevo=!r.diasFz||r.diasFz<30;
    r.parado=r.sinPedir!==null&&r.sinPedir>diasRecaida();
  });
  return {filas:out,prom:Math.round(prom)};
}
function rankingFreezersHTML(){
  var d=datosRankingFreezers(),f=d.filas.slice();
  if(!f.length)return sG('Ranking de freezers','<div style="font-size:12px;color:var(--muted)">Todavía no hay freezers activos.</div>');
  var ord={mes:function(a,b){return b.mes-a.mes;},tot:function(a,b){return b.tot-a.tot;},sin:function(a,b){return (b.sinPedir||0)-(a.sinPedir||0);}}[rankFzOrden]||function(a,b){return b.mes-a.mes;};
  f.sort(ord);
  var totMes=d.filas.reduce(function(t,r){return t+r.mes;},0);
  var bajos=d.filas.filter(function(r){return r.bajo;}).length,parados=d.filas.filter(function(r){return r.parado;}).length;
  var h='<div class="sg" style="margin-bottom:10px">';
  h+='<div class="sb"><div class="sn">'+d.filas.length+'</div><div class="sl2">Freezers activos</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--green)">'+plata(d.prom)+'</div><div class="sl2">Venta promedio por freezer / mes</div></div>';
  h+='<div class="sb"><div class="sn">'+plata(totMes)+'</div><div class="sl2">Suma mensual de todos</div></div>';
  h+='<div class="sb"><div class="sn" style="color:var(--red)">'+(bajos+parados)+'</div><div class="sl2">Para revisar</div></div>';
  h+='</div>';
  h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><span style="font-size:11px;color:var(--muted);align-self:center">Ordenar por</span>';
  [['mes','Venta por mes'],['tot','Venta total'],['sin','Días sin pedir']].forEach(function(o){
    h+='<span class="fb'+(rankFzOrden===o[0]?' on':'')+'" onclick="rankFzOrden=\''+o[0]+'\';renderGI()" style="font-size:11px;padding:4px 10px">'+o[1]+'</span>';
  });
  h+='</div>';
  var max=Math.max.apply(null,f.map(function(r){return r.mes;}))||1;
  f.forEach(function(r,i){
    var marca=r.parado?['Sin pedir hace '+r.sinPedir+' días','var(--red)']:r.bajo?['Rinde menos de la mitad del promedio','var(--orange)']:r.nuevo?['Freezer nuevo (menos de 30 días)','var(--muted)']:null;
    h+='<div onclick="aFicha(\''+r.c.id+'\')" style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<div style="display:flex;align-items:center;gap:8px"><span style="width:22px;font-size:12px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums">'+(i+1)+'</span>';
    h+='<div style="flex:1;min-width:0;font-size:13px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+es(r.c.nm)+(r.nro?' <span style="font-size:10px;color:var(--muted);font-weight:600">#'+es(r.nro)+'</span>':'')+'</div>';
    h+='<div style="text-align:right;flex-shrink:0"><div style="font-size:14px;font-weight:900;color:var(--green)">'+plata(r.mes)+'<span style="font-size:10px;color:var(--muted);font-weight:600">/mes</span></div></div></div>';
    h+='<div style="margin:5px 0 4px 30px;height:5px;border-radius:3px;background:var(--s2)"><div style="width:'+Math.max(2,Math.round(r.mes/max*100))+'%;height:100%;border-radius:3px;background:var(--cyan)"></div></div>';
    h+='<div style="margin-left:30px;font-size:11px;color:var(--muted);line-height:1.5">';
    h+=es(r.c.bar||r.c.ciu||'')+' · freezer desde '+(r.desde?fmt(r.desde):'—')+' · '+r.n+' pedido'+(r.n!==1?'s':'')+' · total '+plata(r.tot);
    h+='<br>Ticket promedio '+(r.n?plata(r.ticket):'—')+' · '+(r.frec?'pide cada '+r.frec+' días':'—')+' · último '+(r.ult?fmt(r.ult):'nunca')+' · últimos 30 días '+plata(r.ult30);
    if(r.deuda>0)h+=' · <span style="color:var(--red)">debe '+plata(r.deuda)+'</span>';
    h+='</div>';
    if(marca)h+='<div style="margin-left:30px;font-size:11px;font-weight:700;color:'+marca[1]+'">'+marca[0]+'</div>';
    h+='</div>';
  });
  h+='<div style="font-size:10px;color:var(--muted);margin-top:8px">Venta por mes = lo entregado desde que se puso el freezer, dividido por los meses que lleva puesto. Mide venta, no ganancia (no hay costos cargados). "Para revisar": sin pedir hace más de '+diasRecaida()+' días, o con más de 30 días de freezer y menos de la mitad del promedio.</div>';
  return sG('Ranking de freezers',h);
}

// ══════════════════════════════════════════════════════════════════════
// v9.13 — INFORME DEL VENDEDOR PARA LA JUNTA
// Se arma en el momento con los datos del sistema y se exporta a PDF
// (Imprimir -> Guardar como PDF). No se guarda en la base.
// Ciclo de venta = jueves a miercoles: los pedidos se toman de jueves a lunes y
// se entregan (y cobran) el miercoles, que es cuando el ciclo cierra.
// ══════════════════════════════════════════════════════════════════════
var infTmp=null;
// v10.2: finDeCicloHasta y ciclosRecientes pasaron al módulo de fechas de entrega especiales
function sumarDias(f,n){var d=new Date(f+'T12:00:00');d.setDate(d.getDate()+n);return fechaLocal(d);}
function fCorta(f){var p=f.split('-');return Number(p[2])+'/'+Number(p[1]);}
function diaSem(f){return ['dom','lun','mar','mié','jue','vie','sáb'][new Date(f+'T12:00:00').getDay()];}
function vendedoresActivos(){return D.usrs.filter(function(u){return u.r==='vendedor'&&u.activo!==false;});}
function metasDe(v){return ((D.cfg&&D.cfg.metas)||{})[v]||{};}
// ── Pantalla para elegir vendedor, periodo y comentarios ──
function abrirInformeVendedor(){
  var esAdm=D.user&&(D.user.r==='admin'||D.user.r==='gerente');
  var vends=esAdm?vendedoresActivos():[D.user];
  if(!vends.length){toast('No hay vendedores activos','err');return;}
  var cs=ciclosRecientes(8);
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:12px">Resumen de lo realizado para presentar en la junta. Se arma con los datos del sistema y se guarda como PDF. No queda guardado en la base.</div>';
  h+='<div class="fg"><label class="fl">Vendedor</label><select class="fi" id="infV" style="margin:0" onchange="pintarMetasInforme()">';
  vends.forEach(function(u){h+='<option value="'+es(u.n)+'">'+es(u.n)+'</option>';});
  h+='</select></div>';
  h+='<div class="fg"><label class="fl">Período</label><select class="fi" id="infP" style="margin:0">';
  cs.forEach(function(c,i){h+='<option value="c|'+c.desde+'|'+c.hasta+'">Ciclo '+diaSem(c.desde)+' '+fCorta(c.desde)+' → '+diaSem(c.hasta)+' '+fCorta(c.hasta)+(i===0?(c.hasta===today()?' (cierra hoy)':' (último cerrado)'):'')+'</option>';});
  var hoy=new Date();
  for(var m=0;m<6;m++){
    var d=new Date(hoy.getFullYear(),hoy.getMonth()-m,1),y=d.getFullYear(),mm=String(d.getMonth()+1).padStart(2,'0');
    var ult=new Date(y,d.getMonth()+1,0).getDate();
    h+='<option value="m|'+y+'-'+mm+'-01|'+y+'-'+mm+'-'+String(ult).padStart(2,'0')+'">Mes: '+es(nombreMes(y+'-'+mm))+(m===0?' (en curso)':'')+'</option>';
  }
  h+='</select></div>';
  h+='<div class="fg"><label class="fl">Comentario del vendedor <span style="font-size:10px;color:var(--muted)">(qué salió bien, qué costó, qué necesita)</span></label><textarea class="fi fta" id="infCom" rows="3" style="margin:0"></textarea></div>';
  h+='<div class="fg"><label class="fl">Objetivos que se propone para el próximo período</label><textarea class="fi fta" id="infObj" rows="2" style="margin:0"></textarea></div>';
  if(D.user&&D.user.r==='admin')h+='<div id="infMetas"></div>';
  h+='<button class="btn" onclick="generarInformeVendedor()" style="margin:8px 0 0">Generar informe</button>';
  oMod('Informe para la junta',h);
  pintarMetasInforme();
}
// Metas por ciclo: las define el administrador, el informe muestra el cumplimiento
var METAS_CAMPOS=[['visitas','Visitas'],['nuevos','Prospectos nuevos'],['freezers','Freezers colocados'],['ventas','Ventas entregadas ($)']];
function pintarMetasInforme(){
  var el=document.getElementById('infMetas');if(!el)return;
  var v=(document.getElementById('infV')||{}).value;var m=metasDe(v);
  var h='<div class="card" style="margin:6px 0"><div class="ct">METAS DE '+es((v||'').toUpperCase())+' POR CICLO SEMANAL</div><div style="font-size:11px;color:var(--muted);margin-bottom:8px">Opcional. Si las cargás, el informe muestra el cumplimiento con semáforo. En el informe mensual se multiplican por las semanas del mes.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
  METAS_CAMPOS.forEach(function(f){h+='<div><label class="fl">'+f[1]+'</label><input class="fi" type="number" min="0" id="meta_'+f[0]+'" value="'+(m[f[0]]||'')+'" style="margin:0"></div>';});
  h+='</div><button class="sm" onclick="guardarMetasInforme()" style="margin-top:8px">Guardar metas</button></div>';
  el.innerHTML=h;
}
function guardarMetasInforme(){
  if(soloLectura())return;
  var v=(document.getElementById('infV')||{}).value;if(!v)return;
  var m={};METAS_CAMPOS.forEach(function(f){var n=Math.round(Number((document.getElementById('meta_'+f[0])||{}).value)||0);if(n>0)m[f[0]]=n;});
  if(!D.cfg.metas)D.cfg.metas={};D.cfg.metas[v]=m;
  fsSetConfig({metas:D.cfg.metas});
  logEvento('edicion','','','Metas de '+v+' actualizadas','','');
  toast('Metas guardadas','ok');
}
function generarInformeVendedor(){
  var v=document.getElementById('infV').value;
  var p=document.getElementById('infP').value.split('|');
  infTmp={v:v,tipo:p[0],desde:p[1],hasta:p[2],com:(document.getElementById('infCom')||{}).value||'',obj:(document.getElementById('infObj')||{}).value||''};
  cMod();
  toast('Armando el informe...','ok');
  // El historial (cambios de etapa) se carga a pedido
  cargarLogCompleto(function(){mostrarInforme(datosInforme(infTmp));});
}
// ── Datos ──
function datosInforme(t){
  var v=t.v,desde=t.desde,hasta=t.hasta;
  var largo=Math.round((new Date(hasta+'T12:00:00')-new Date(desde+'T12:00:00'))/86400000)+1;
  var pDesde=sumarDias(desde,-largo),pHasta=sumarDias(desde,-1);
  if(t.tipo==='c'){var _pc=cicloDeEntrega(finDeCicloHasta(sumarDias(desde,-1)));pDesde=_pc.desde;pHasta=_pc.hasta;}
  var en=function(f,a,b){f=f||'';return f>=a&&f<=b;};
  var misCli=D.cli.filter(function(c){return c.vend===v;});
  var ids={};misCli.forEach(function(c){ids[c.id]=c;});
  var vivos=misCli.filter(function(c){return !c.eliminado;});
  var peds=D.ped.filter(function(p){return ids[p.cid]||p.vend===v;});
  var fEnt=function(p){return p.fechaEntrega||p.fecha;};
  var vis=D.vis.filter(function(x){return x.vend===v;});
  function bloque(a,b){
    var ent=peds.filter(function(p){return pedidoEntregado(p)&&en(fEnt(p),a,b);});
    var tom=peds.filter(function(p){return en(p.fecha,a,b);});
    var vs=vis.filter(function(x){return en(x.fecha,a,b);});
    var pagos=(D.deudas||[]).filter(function(m){return ids[m.cid]&&m.tipo==='pago'&&!m.aFavor&&!m.ajuste&&en(m.fecha,a,b);});
    var nuevos=misCli.filter(function(c){return c.esP!==undefined&&en(c.ing,a,b);});
    var colocados=D.com.filter(function(co){return ids[co.cid]&&estadoComodato(co)!=='cancel'&&(co.estado==='activo'||co.ret)&&en(co.fe,a,b);});
    var firmados=D.com.filter(function(co){return ids[co.cid]&&comodatoFirmadoEn(co,a,b);});
    var conv=convertidosEn(misCli.filter(function(c){return !c.eliminado;}),a,b);
    return {ent:ent,entT:ent.reduce(function(s,p){return s+Number(p.total||0);},0),
      tom:tom,tomT:tom.reduce(function(s,p){return s+Number(p.total||0);},0),
      can:tom.filter(function(p){return estadoPedido(p)==='anulado';}),
      vis:vs,visCli:vs.filter(function(x){return x.tipo==='cliente';}).length,visPros:vs.filter(function(x){return x.tipo!=='cliente';}).length,
      visVenta:vs.filter(visitaConVenta).length,
      dias:Object.keys(vs.reduce(function(o,x){o[x.fecha]=1;return o;},{})).length,
      cobrado:pagos.reduce(function(s,m){return s+Number(m.monto||0);},0),
      nuevos:nuevos,colocados:colocados,firmados:firmados,conv:conv};
  }
  var act=bloque(desde,hasta),ant=bloque(pDesde,pHasta);
  // Cambios de etapa del periodo (historial)
  var movs=(D.log||[]).filter(function(l){return (l.tipo==='etapa'||l.tipo==='conversion')&&ids[l.cid]&&en((l.ts||'').slice(0,10),desde,hasta);});
  var orden={};ET.concat(SA).forEach(function(e,i){orden[e]=i;});
  var avances=movs.filter(function(l){return l.ant&&l.nue&&orden[l.nue]>orden[l.ant]&&SA.indexOf(l.nue)<0&&l.nue!=='Sin Respuesta';});
  var perdidos=movs.filter(function(l){return SA.indexOf(l.nue)>=0;});
  // Situacion actual (foto al momento de generar)
  var embudo=ET.concat(SA).map(function(e){return {e:e,n:vivos.filter(function(c){return (c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo'))===e;}).length};});
  var deud=deudores().filter(function(d){return d.c.vend===v;});
  var pend=D.com.filter(function(co){var e=estadoComodato(co);return ids[co.cid]&&(e==='por_firmar'||e==='por_entregar');});
  var fzAct=D.com.filter(function(co){return ids[co.cid]&&estadoComodato(co)==='activo';});
  var rk=datosRankingFreezers().filas.filter(function(r){return r.c.vend===v;});
  var clientes=vivos.filter(function(c){return !c.esP;});
  var pidieron={};act.tom.forEach(function(p){pidieron[p.cid]=1;});
  var sinPedir=clientes.filter(function(c){return !pidieron[c.id];});
  var visitados={};act.vis.forEach(function(x){visitados[x.cid]=1;});
  var fzSinVisita=fzAct.map(function(co){return ids[co.cid];}).filter(function(c){return c&&!c.eliminado&&!visitados[c.id];});
  var sinUb=vivos.filter(function(c){return !tieneUbicacion(c);}).length;
  var top={};act.ent.forEach(function(p){top[p.cid]=(top[p.cid]||0)+Number(p.total||0);});
  var topCli=Object.keys(top).map(function(id){return {c:ids[id]||{nm:'?'},t:top[id]};}).sort(function(a,b){return b.t-a.t;}).slice(0,5);
  // Serie de los ultimos 8 ciclos (ventas entregadas)
  var serie=[],h8=finDeCicloHasta(hasta);
  var _cs8=[],_hh=h8;for(var i=0;i<8;i++){var _c=cicloDeEntrega(_hh);_cs8.unshift(_c);_hh=sumarDias(_c.desde,-1);}
  _cs8.forEach(function(c){var b=bloque(c.desde,c.hasta);serie.push({desde:c.desde,hasta:c.hasta,ent:b.entT,vis:b.vis.length});});
  // Visitas por dia del periodo
  var porDia=[];for(var f=desde;f<=hasta;f=sumarDias(f,1)){(function(ff){var vs=act.vis.filter(function(x){return x.fecha===ff;});porDia.push({f:ff,cli:vs.filter(function(x){return x.tipo==='cliente';}).length,pros:vs.filter(function(x){return x.tipo!=='cliente';}).length});})(f);}
  var semanas=Math.max(1,Math.round(largo/7));
  var metas=metasDe(v),mx={};Object.keys(metas).forEach(function(k){mx[k]=metas[k]*(t.tipo==='m'?semanas:1);});
  return {t:t,largo:largo,pDesde:pDesde,pHasta:pHasta,act:act,ant:ant,avances:avances,perdidos:perdidos,embudo:embudo,deud:deud,pend:pend,fzAct:fzAct,rk:rk,
    clientes:clientes,sinPedir:sinPedir,fzSinVisita:fzSinVisita,sinUb:sinUb,topCli:topCli,serie:serie,porDia:porDia,metas:mx,vivos:vivos};
}
// ── Armado del documento ──
function varHTML(a,b,plataFmt){
  if(!b&&!a)return '<span class="iv">=</span>';
  if(!b)return '<span class="iv up">nuevo</span>';
  var p=Math.round((a-b)/b*100);
  return '<span class="iv '+(p>0?'up':p<0?'dn':'')+'">'+(p>0?'▲ ':p<0?'▼ ':'= ')+Math.abs(p)+'%</span>';
}
function tileInf(lbl,val,ant,num,plataFmt){
  return '<div class="it"><div class="itv">'+val+'</div><div class="itl">'+lbl+'</div><div class="itc">'+(ant!==null?varHTML(num,ant)+' <span class="ia">ant. '+(plataFmt?plata(ant):ant)+'</span>':'&nbsp;')+'</div></div>';
}
function barrasSVG(datos,valor,etiqueta,fmtV,color,alto){
  alto=alto||130;var W=Math.max(datos.length*48,300),base=alto-20,top=14;
  var max=Math.max.apply(null,datos.map(valor))||1,ancho=Math.min(26,W/datos.length-12);
  var s='<svg viewBox="0 0 '+W+' '+alto+'" width="100%" style="max-width:'+W+'px;display:block">';
  s+='<line x1="0" x2="'+W+'" y1="'+base+'" y2="'+base+'" stroke="#d0d5dc"/>';
  datos.forEach(function(d,i){
    var cx=(i+0.5)*W/datos.length,v=valor(d),hh=v>0?Math.max(2,(base-top)*v/max):0,x=cx-ancho/2,y=base-hh,r=Math.min(4,hh);
    if(hh>0)s+='<path d="M'+x+','+base+' V'+(y+r)+' Q'+x+','+y+' '+(x+r)+','+y+' H'+(x+ancho-r)+' Q'+(x+ancho)+','+y+' '+(x+ancho)+','+(y+r)+' V'+base+' Z" fill="'+(typeof color==='function'?color(d,i):color)+'"/>';
    if(v>0)s+='<text x="'+cx+'" y="'+(y-3)+'" font-size="9" text-anchor="middle" fill="#334155">'+fmtV(v)+'</text>';
    s+='<text x="'+cx+'" y="'+(alto-6)+'" font-size="9" text-anchor="middle" fill="#64748b">'+etiqueta(d)+'</text>';
  });
  return s+'</svg>';
}
function apiladasSVG(datos){
  var alto=130,W=Math.max(datos.length*48,300),base=alto-20,top=14,ancho=Math.min(26,W/datos.length-12);
  var max=Math.max.apply(null,datos.map(function(d){return d.cli+d.pros;}))||1;
  var s='<svg viewBox="0 0 '+W+' '+alto+'" width="100%" style="max-width:'+W+'px;display:block"><line x1="0" x2="'+W+'" y1="'+base+'" y2="'+base+'" stroke="#d0d5dc"/>';
  datos.forEach(function(d,i){
    var cx=(i+0.5)*W/datos.length,x=cx-ancho/2,u=(base-top)/max,h1=d.cli*u,h2=d.pros*u;
    if(h1>0)s+='<rect x="'+x+'" y="'+(base-h1)+'" width="'+ancho+'" height="'+h1+'" fill="#0891b2"/>';
    if(h2>0)s+='<rect x="'+x+'" y="'+(base-h1-h2-(h1>0?2:0))+'" width="'+ancho+'" height="'+h2+'" rx="2" fill="#ea580c"/>';
    if(d.cli+d.pros>0)s+='<text x="'+cx+'" y="'+(base-h1-h2-5)+'" font-size="9" text-anchor="middle" fill="#334155">'+(d.cli+d.pros)+'</text>';
    s+='<text x="'+cx+'" y="'+(alto-6)+'" font-size="9" text-anchor="middle" fill="#64748b">'+diaSem(d.f)+' '+fCorta(d.f)+'</text>';
  });
  return s+'</svg><div class="ileg"><span><i style="background:#0891b2"></i>Clientes</span><span><i style="background:#ea580c"></i>Prospectos</span></div>';
}
function alertasInforme(d){
  var a=[],A=d.act,P=d.ant;
  if(P.vis.length&&A.vis.length<P.vis.length*0.7)a.push(['r','Las visitas bajaron '+Math.round((1-A.vis.length/P.vis.length)*100)+'% contra el período anterior ('+P.vis.length+' → '+A.vis.length+').']);
  if(P.entT&&A.entT<P.entT*0.7)a.push(['r','Las ventas entregadas bajaron '+Math.round((1-A.entT/P.entT)*100)+'% contra el período anterior.']);
  if(A.can.length)a.push(['y',A.can.length+' pedido'+(A.can.length>1?'s':'')+' tomado'+(A.can.length>1?'s':'')+' no se entregó ('+plata(A.can.reduce(function(s,p){return s+Number(p.total||0);},0))+').']);
  var venc=d.deud.filter(function(x){return x.promVenc;});
  if(venc.length)a.push(['r',venc.length+' cliente'+(venc.length>1?'s':'')+' no cumplió la promesa de pago: '+venc.map(function(x){return x.c.nm;}).join(', ')+'.']);
  var viejas=d.deud.filter(function(x){return x.dias!==null&&x.dias>30;});
  if(viejas.length)a.push(['r',viejas.length+' deuda'+(viejas.length>1?'s':'')+' con más de 30 días.']);
  if(d.fzSinVisita.length)a.push(['y',d.fzSinVisita.length+' cliente'+(d.fzSinVisita.length>1?'s':'')+' con freezer no se visitó en el período: '+d.fzSinVisita.slice(0,8).map(function(c){return c.nm;}).join(', ')+(d.fzSinVisita.length>8?'…':'')+'.']);
  var parados=d.rk.filter(function(r){return r.parado;});
  if(parados.length)a.push(['r',parados.length+' freezer'+(parados.length>1?'s':'')+' sin pedir hace más de '+diasRecaida()+' días: '+parados.map(function(r){return r.c.nm;}).join(', ')+'.']);
  var bajos=d.rk.filter(function(r){return r.bajo&&!r.parado;});
  if(bajos.length)a.push(['y',bajos.length+' freezer'+(bajos.length>1?'s':'')+' vende menos de la mitad del promedio: '+bajos.map(function(r){return r.c.nm;}).join(', ')+'.']);
  var pendViejos=d.pend.filter(function(co){return co.fe&&co.fe<today();});
  if(pendViejos.length)a.push(['y',pendViejos.length+' comodato'+(pendViejos.length>1?'s':'')+' pendiente'+(pendViejos.length>1?'s':'')+' con la fecha pactada vencida.']);
  if(A.vis.length&&A.visVenta===0)a.push(['y','Ninguna visita del período terminó en venta.']);
  if(d.sinUb>0)a.push(['g',d.sinUb+' contacto'+(d.sinUb>1?'s':'')+' de su cartera sin ubicación en el mapa.']);
  return a;
}
function metasInformeHTML(d){
  var M=d.metas;if(!Object.keys(M).length)return '';
  var real={visitas:d.act.vis.length,nuevos:d.act.nuevos.length,freezers:d.act.colocados.length,ventas:d.act.entT};
  var h='<h2>Cumplimiento de metas</h2><table class="itab"><tr><th>Meta</th><th class="r">Objetivo</th><th class="r">Real</th><th class="r">%</th><th></th></tr>';
  METAS_CAMPOS.forEach(function(f){
    if(!M[f[0]])return;
    var r=real[f[0]],pct=Math.round(r/M[f[0]]*100),col=pct>=100?'#16a34a':pct>=70?'#d97706':'#dc2626';
    var fm=f[0]==='ventas'?plata:function(x){return x;};
    h+='<tr><td>'+f[1]+'</td><td class="r">'+fm(M[f[0]])+'</td><td class="r"><b>'+fm(r)+'</b></td><td class="r" style="color:'+col+';font-weight:800">'+pct+'%</td><td style="width:35%"><div class="ibar"><div style="width:'+Math.min(100,pct)+'%;background:'+col+'"></div></div></td></tr>';
  });
  return h+'</table>'+(d.t.tipo==='m'?'<div class="inota">Metas semanales × '+Math.max(1,Math.round(d.largo/7))+' semanas del mes.</div>':'');
}
function resumenTextoInforme(d){
  var A=d.act,P=d.ant,x=[];
  x.push('En el período '+d.t.v+' registró <b>'+A.vis.length+' visitas</b> en '+A.dias+' día'+(A.dias!==1?'s':'')+' de trabajo ('+A.visCli+' a clientes y '+A.visPros+' a prospectos)'+(P.vis.length?', '+(A.vis.length>=P.vis.length?'más':'menos')+' que las '+P.vis.length+' del período anterior':'')+'.');
  x.push('Se entregaron <b>'+A.ent.length+' pedidos por '+plata(A.entT)+'</b>'+(A.ent.length?' (ticket promedio '+plata(Math.round(A.entT/A.ent.length))+')':'')+' y se tomaron '+A.tom.length+' por '+plata(A.tomT)+'.');
  x.push('Cargó <b>'+A.nuevos.length+' prospecto'+(A.nuevos.length!==1?'s':'')+' nuevo'+(A.nuevos.length!==1?'s':'')+'</b>, '+d.avances.length+' avanzaron de etapa y '+A.conv.length+' pasaron a cliente.');
  x.push('Se colocaron <b>'+A.colocados.length+' freezer'+(A.colocados.length!==1?'s':'')+'</b> y se firmaron '+A.firmados.length+' comodato'+(A.firmados.length!==1?'s':'')+'. Quedan '+d.pend.length+' pendientes de firma o entrega.');
  var totDeu=d.deud.reduce(function(s,y){return s+y.saldo;},0);
  x.push('Cobró <b>'+plata(A.cobrado)+'</b> en el período. Hoy su cartera debe '+plata(totDeu)+' entre '+d.deud.length+' cliente'+(d.deud.length!==1?'s':'')+'.');
  return '<p>'+x.join(' ')+'</p>';
}
function htmlInforme(d){
  var t=d.t,A=d.act,P=d.ant;
  var titulo=t.tipo==='m'?'Informe mensual':'Informe semanal de gestión';
  var per=(t.tipo==='m'?es(nombreMes(t.desde.slice(0,7)))+' · ':'Ciclo ')+diaSem(t.desde)+' '+fCorta(t.desde)+' al '+diaSem(t.hasta)+' '+fCorta(t.hasta)+'/'+t.hasta.slice(0,4);
  var h='<div class="ihead"><div><div class="ibrand">Punto Sei Tu · Córdoba</div><h1>'+titulo+'</h1><div class="isub">Vendedor: <b>'+es(t.v)+'</b> · '+per+'</div></div>';
  h+='<div class="imeta">Generado el '+fmt(today())+'<br>por '+es(D.user?D.user.n:'')+'<br>Compara con '+fCorta(d.pDesde)+' al '+fCorta(d.pHasta)+'</div></div>';
  if(t.tipo==='c')h+='<div class="inota">Ciclo de venta: los pedidos se toman de jueves a lunes y se entregan y cobran el miércoles, que es cuando el ciclo cierra.</div>';
  h+='<h2>Resumen</h2>'+resumenTextoInforme(d);
  h+='<div class="igrid">';
  h+=tileInf('Ventas entregadas',plata(A.entT),P.entT,A.entT,true);
  h+=tileInf('Pedidos tomados',plata(A.tomT),P.tomT,A.tomT,true);
  h+=tileInf('Visitas',A.vis.length,P.vis.length,A.vis.length);
  h+=tileInf('Prospectos nuevos',A.nuevos.length,P.nuevos.length,A.nuevos.length);
  h+=tileInf('Freezers colocados',A.colocados.length,P.colocados.length,A.colocados.length);
  h+=tileInf('Cobrado',plata(A.cobrado),P.cobrado,A.cobrado,true);
  h+=tileInf('Efectividad (visitas con venta)',A.vis.length?Math.round(A.visVenta/A.vis.length*100)+'%':'—',null,0);
  h+=tileInf('Deuda de su cartera hoy',plata(d.deud.reduce(function(s,y){return s+y.saldo;},0)),null,0);
  h+='</div>';
  h+=metasInformeHTML(d);
  // Ventas
  h+='<h2>Ventas</h2><div class="icols"><div>';
  h+='<table class="itab"><tr><td>Pedidos entregados</td><td class="r"><b>'+A.ent.length+'</b> · '+plata(A.entT)+'</td></tr>';
  h+='<tr><td>Ticket promedio</td><td class="r">'+(A.ent.length?plata(Math.round(A.entT/A.ent.length)):'—')+'</td></tr>';
  h+='<tr><td>Pedidos tomados</td><td class="r">'+A.tom.length+' · '+plata(A.tomT)+'</td></tr>';
  h+='<tr><td>No entregados (cancelados)</td><td class="r">'+A.can.length+'</td></tr>';
  h+='<tr><td>Clientes que pidieron</td><td class="r">'+(d.clientes.length-d.sinPedir.length)+' de '+d.clientes.length+'</td></tr></table>';
  if(d.topCli.length){h+='<div class="isub2">Los que más compraron</div><table class="itab">';d.topCli.forEach(function(x){h+='<tr><td>'+es(x.c.nm)+'</td><td class="r">'+plata(x.t)+'</td></tr>';});h+='</table>';}
  h+='</div><div><div class="isub2">Ventas entregadas · últimos 8 ciclos</div>'+barrasSVG(d.serie,function(x){return x.ent;},function(x){return fCorta(x.hasta);},plataCorta,function(x,i){return i===d.serie.length-1?'#0e7490':'#67c3d6';})+'</div></div>';
  if(d.sinPedir.length&&t.tipo==='c')h+='<div class="isub2">Clientes que no pidieron en el ciclo ('+d.sinPedir.length+')</div><div class="ichips">'+d.sinPedir.map(function(c){return '<span>'+es(c.nm)+'</span>';}).join('')+'</div>';
  // Visitas
  h+='<h2>Visitas y gestión</h2><div class="icols"><div><table class="itab">';
  h+='<tr><td>Visitas totales</td><td class="r"><b>'+A.vis.length+'</b> (ant. '+P.vis.length+')</td></tr>';
  h+='<tr><td>A clientes / a prospectos</td><td class="r">'+A.visCli+' / '+A.visPros+'</td></tr>';
  h+='<tr><td>Con venta</td><td class="r">'+A.visVenta+'</td></tr>';
  h+='<tr><td>Días con actividad</td><td class="r">'+A.dias+'</td></tr>';
  h+='<tr><td>Promedio por día trabajado</td><td class="r">'+(A.dias?(A.vis.length/A.dias).toFixed(1).replace('.',','):'—')+'</td></tr></table></div>';
  h+='<div><div class="isub2">Visitas por día</div>'+(d.porDia.length<=10?apiladasSVG(d.porDia):barrasSVG(d.serie,function(x){return x.vis;},function(x){return fCorta(x.hasta);},function(x){return x;},'#0891b2'))+'</div></div>';
  // Prospeccion
  h+='<h2>Prospección y embudo</h2><div class="icols"><div><table class="itab">';
  h+='<tr><td>Prospectos nuevos</td><td class="r"><b>'+A.nuevos.length+'</b></td></tr>';
  h+='<tr><td>Avanzaron de etapa</td><td class="r">'+d.avances.length+'</td></tr>';
  h+='<tr><td>Pasaron a cliente</td><td class="r">'+A.conv.length+'</td></tr>';
  h+='<tr><td>Descartados (no le interesa / perdido)</td><td class="r">'+d.perdidos.length+'</td></tr></table>';
  h+='</div><div><div class="isub2">Embudo actual de su cartera</div>';
  var maxE=Math.max.apply(null,d.embudo.map(function(x){return x.n;}))||1;
  d.embudo.forEach(function(x){if(!x.n&&SA.indexOf(x.e)>=0)return;h+='<div class="ifun"><span class="ifl">'+es(x.e)+'</span><span class="ifb"><i style="width:'+Math.max(x.n?2:0,Math.round(x.n/maxE*100))+'%;background:'+(EC[x.e]||'#94a3b8')+'"></i></span><b>'+x.n+'</b></div>';});
  h+='</div></div>';
  // Freezers
  h+='<h2>Freezers</h2><div class="icols"><div><table class="itab">';
  h+='<tr><td>Colocados en el período</td><td class="r"><b>'+A.colocados.length+'</b></td></tr>';
  h+='<tr><td>Comodatos firmados</td><td class="r">'+A.firmados.length+'</td></tr>';
  h+='<tr><td>Pendientes de firma o entrega</td><td class="r">'+d.pend.length+'</td></tr>';
  h+='<tr><td>Freezers activos en su cartera</td><td class="r">'+d.fzAct.length+'</td></tr></table>';
  if(d.pend.length)h+='<div class="isub2">Pendientes</div><table class="itab">'+d.pend.map(function(co){var e=estadoComodato(co);return '<tr><td>'+es(co.cnm||'')+'</td><td>'+(e==='por_firmar'?'por firmar':'por entregar')+'</td><td class="r">'+(co.fe?'pactado '+fCorta(co.fe):'')+'</td></tr>';}).join('')+'</table>';
  h+='</div><div>';
  if(d.rk.length){
    var rk=d.rk.slice().sort(function(a,b){return b.mes-a.mes;});
    h+='<div class="isub2">Rendimiento de sus freezers (venta por mes)</div><table class="itab">'+rk.slice(0,10).map(function(r){return '<tr><td>'+es(r.c.nm)+'</td><td class="r">'+plata(r.mes)+'</td><td class="r" style="color:'+(r.parado?'#dc2626':r.bajo?'#d97706':'#64748b')+'">'+(r.parado?'sin pedir '+r.sinPedir+'d':r.bajo?'rinde poco':r.nuevo?'nuevo':'ok')+'</td></tr>';}).join('')+'</table>';
  }
  h+='</div></div>';
  // Cobranza
  var totDeu=d.deud.reduce(function(s,y){return s+y.saldo;},0);
  h+='<h2>Cobranza y deudas</h2><table class="itab"><tr><td>Cobrado en el período</td><td class="r"><b>'+plata(A.cobrado)+'</b> (ant. '+plata(P.cobrado)+')</td></tr><tr><td>Deuda total de su cartera hoy</td><td class="r"><b>'+plata(totDeu)+'</b> · '+d.deud.length+' cliente'+(d.deud.length!==1?'s':'')+'</td></tr></table>';
  if(d.deud.length)h+='<table class="itab"><tr><th>Cliente</th><th class="r">Debe</th><th class="r">Desde</th><th class="r">Promesa</th></tr>'+d.deud.map(function(x){return '<tr><td>'+es(x.c.nm)+'</td><td class="r">'+plata(x.saldo)+'</td><td class="r">'+(x.desde?fCorta(x.desde)+' ('+x.dias+'d)':'')+'</td><td class="r" style="color:'+(x.promVenc?'#dc2626':'#334155')+'">'+(x.prom?fCorta(x.prom)+(x.promVenc?' vencida':''):'—')+'</td></tr>';}).join('')+'</table>';
  // Alertas
  var al=alertasInforme(d);
  h+='<h2>Puntos a revisar</h2>';
  if(!al.length)h+='<p>Sin alertas en el período.</p>';
  else h+='<ul class="ial">'+al.map(function(x){return '<li class="'+x[0]+'">'+x[1]+'</li>';}).join('')+'</ul>';
  // Comentarios y espacio para la junta
  h+='<h2>Comentario del vendedor</h2><div class="ibox">'+(t.com.trim()?es(t.com).replace(/\n/g,'<br>'):'&nbsp;')+'</div>';
  h+='<h2>Objetivos propuestos para el próximo período</h2><div class="ibox">'+(t.obj.trim()?es(t.obj).replace(/\n/g,'<br>'):'&nbsp;')+'</div>';
  h+='<div class="ijunta"><h2>Para la junta</h2>';
  ['Logros','A corregir','Ayuda o recursos que necesita','Compromisos para el próximo período'].forEach(function(s){h+='<div class="ilin"><b>'+s+'</b><div></div><div></div><div></div></div>';});
  h+='<div class="ifirmas"><div>Vendedor</div><div>Gerente</div><div>Fecha</div></div></div>';
  return h;
}
var CSS_INFORME='#infOv{position:fixed;inset:0;z-index:9999;background:#e2e8f0;overflow:auto;-webkit-overflow-scrolling:touch}'+
'#infBar{position:sticky;top:0;display:flex;gap:8px;padding:10px;background:#0f172a;z-index:2}'+
'#infBar button{flex:1;padding:11px;border:none;border-radius:8px;font-weight:800;font-size:14px}'+
'#infDoc{background:#fff;color:#0f172a;max-width:820px;margin:14px auto;padding:28px 30px;font-family:Arial,Helvetica,sans-serif;font-size:12.5px;line-height:1.45;box-shadow:0 2px 12px rgba(0,0,0,.15)}'+
'#infDoc h1{font-size:22px;margin:2px 0 4px;color:#0e7490}#infDoc h2{font-size:14px;margin:22px 0 8px;padding-bottom:4px;border-bottom:2px solid #0e7490;color:#0e7490;break-after:avoid}'+
'#infDoc p{margin:6px 0}.ihead{display:flex;justify-content:space-between;gap:12px;border-bottom:3px solid #0e7490;padding-bottom:10px}.ibrand{font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#64748b}'+
'.isub{font-size:13px}.imeta{font-size:10.5px;color:#64748b;text-align:right}.inota{font-size:10.5px;color:#64748b;margin:6px 0}'+
'.igrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}.it{border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;break-inside:avoid}.itv{font-size:17px;font-weight:900}.itl{font-size:10.5px;color:#475569}.itc{font-size:10px;margin-top:2px}'+
'.iv{font-weight:800;color:#64748b}.iv.up{color:#16a34a}.iv.dn{color:#dc2626}.ia{color:#94a3b8}'+
'.icols{display:grid;grid-template-columns:1fr 1fr;gap:18px}.itab{width:100%;border-collapse:collapse;margin:4px 0 8px}.itab td,.itab th{padding:4px 6px;border-bottom:1px solid #e2e8f0;text-align:left;font-size:11.5px;vertical-align:top}.itab th{font-size:10px;color:#64748b;text-transform:uppercase}.itab .r{text-align:right;white-space:nowrap}'+
'.isub2{font-size:11px;font-weight:800;color:#334155;margin:10px 0 4px;text-transform:uppercase;letter-spacing:.3px}.ichips{display:flex;flex-wrap:wrap;gap:4px}.ichips span{font-size:10.5px;border:1px solid #cbd5e1;border-radius:10px;padding:2px 8px}'+
'.ileg{display:flex;gap:12px;font-size:10px;color:#475569;margin-top:2px}.ileg i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px;vertical-align:-1px}'+
'.ifun{display:flex;align-items:center;gap:8px;font-size:11px;margin:3px 0}.ifl{width:120px}.ifb{flex:1;height:10px;background:#f1f5f9;border-radius:5px;overflow:hidden}.ifb i{display:block;height:100%;border-radius:5px}'+
'.ibar{height:9px;background:#f1f5f9;border-radius:5px;overflow:hidden}.ibar div{height:100%;border-radius:5px}'+
'.ial{margin:4px 0;padding-left:18px}.ial li{margin:4px 0}.ial li.r::marker{color:#dc2626}.ial li.y::marker{color:#d97706}.ial li.g::marker{color:#64748b}'+
'.ibox{border:1px solid #cbd5e1;border-radius:6px;min-height:48px;padding:8px 10px}.ijunta{break-before:auto}.ilin{margin:12px 0}.ilin div{border-bottom:1px solid #94a3b8;height:22px}'+
'.ifirmas{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:40px;text-align:center;font-size:11px;color:#475569}.ifirmas div{border-top:1px solid #334155;padding-top:4px}'+
'@media (max-width:640px){#infDoc{padding:16px;margin:0}.igrid{grid-template-columns:1fr 1fr}.icols{grid-template-columns:1fr}}'+
'@media print{@page{size:A4;margin:12mm}html,body{height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important}body>*:not(#infOv){display:none!important}#infOv{position:static!important;inset:auto!important;height:auto!important;background:#fff;overflow:visible!important}#infBar{display:none}#infDoc{box-shadow:none;margin:0;max-width:none;padding:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.it,.itab tr,.ifun,.ilin,.icols>div,.ibox{break-inside:avoid}}';
function mostrarInforme(d){
  var ov=document.getElementById('infOv');if(ov)ov.remove();
  var st=document.getElementById('infCss');
  if(!st){st=document.createElement('style');st.id='infCss';st.textContent=CSS_INFORME;document.head.appendChild(st);}
  ov=document.createElement('div');ov.id='infOv';
  ov.innerHTML='<div id="infBar"><button onclick="imprimirInforme()" style="background:#22d3ee;color:#0b1220">&#128424; Guardar PDF / Imprimir</button><button onclick="cerrarInforme()" style="background:#334155;color:#fff">Cerrar</button></div><div id="infDoc">'+htmlInforme(d)+'</div>';
  document.body.appendChild(ov);
  logEvento('visita','','','Informe '+(d.t.tipo==='m'?'mensual':'semanal')+' de '+d.t.v+' generado ('+d.t.desde+' a '+d.t.hasta+')','','');
}
function imprimirInforme(){
  var t=infTmp||{};
  var antes=document.title;
  // El nombre del archivo PDF sale del titulo de la pagina
  document.title='Informe '+(t.tipo==='m'?'mensual':'semanal')+' - '+(t.v||'')+' - '+(t.desde||'')+' a '+(t.hasta||'');
  setTimeout(function(){window.print();setTimeout(function(){document.title=antes;},1500);},100);
}
function cerrarInforme(){var ov=document.getElementById('infOv');if(ov)ov.remove();}
// ══════════════════════════════════════════════════════════════════════
// v9.13 — EMBUDO: el administrador y el gerente mueven etapas
// El gerente sigue en solo lectura para todo lo demas.
// ══════════════════════════════════════════════════════════════════════
var _permitirEtapaGerente=false;
// v9.17: flechas para mover un paso atras o adelante dentro del embudo
function flechasEtapaHTML(c){
  var i=ET.indexOf(c.etapaEmbudo);if(i<0)return '';
  var b='background:var(--s2);border:1px solid var(--border);color:var(--text);border-radius:6px;padding:4px 9px;font-size:13px;font-weight:800;cursor:pointer;flex-shrink:0';
  var h='';
  if(i>0)h+='<button title="Volver a '+es(ET[i-1])+'" style="'+b+'" onclick="event.stopPropagation();cambiarEtapa(\''+c.id+'\',\''+es(ET[i-1])+'\')">&#9664;</button>';
  if(i<ET.length-1)h+='<button title="Pasar a '+es(ET[i+1])+'" style="'+b+'" onclick="event.stopPropagation();cambiarEtapa(\''+c.id+'\',\''+es(ET[i+1])+'\')">&#9654;</button>';
  return h;
}
function selectorEtapaHTML(c,estilo){
  var col=EC[c.etapaEmbudo]||'var(--muted)';
  var h='<select class="sm" onclick="event.stopPropagation()" onchange="event.stopPropagation();cambiarEtapa(\''+c.id+'\',this.value);this.value=\'\'" style="border-color:'+col+';color:'+col+';'+(estilo||'max-width:140px')+'">';
  h+='<option value="">Mover etapa</option>';
  ET.concat(SA).forEach(function(et){if(et!==c.etapaEmbudo)h+='<option value="'+es(et)+'">'+es(et)+'</option>';});
  return h+'</select>';
}

// ══════════════════════════════════════════════════════════════════════
// v9.15 — MARCADORES DE GESTION EN LA GIRA
// Cada parada del dia puede llevar marcadores de color con la gestion a hacer
// (cerrar acuerdo de freezer, cobrar, tomar pedido...). La lista se edita.
// Algunos se ponen solos: "Cobrar deuda" si el cliente debe, "Firmar comodato"
// si tiene uno por firmar.
// ══════════════════════════════════════════════════════════════════════
var MARCADORES_DEF=[
  {id:'acuerdo',t:'Cerrar acuerdo de freezer',c:'#2563eb'},
  {id:'deuda',t:'Cobrar deuda',c:'#dc2626',auto:'deuda'},
  {id:'firma',t:'Firmar comodato',c:'#eab308',auto:'firma'},
  {id:'pedido',t:'Tomar pedido',c:'#16a34a'},
  {id:'pop',t:'Llevar material / POP',c:'#9333ea'},
  {id:'reclamo',t:'Reclamo o problema',c:'#ea580c'}
];
var COLORES_MARCADOR=['#2563eb','#dc2626','#eab308','#16a34a','#9333ea','#ea580c','#0891b2','#db2777','#64748b','#78350f'];
// Letra oscura sobre colores claros (amarillo), blanca sobre el resto
function textoSobre(hex){var h=String(hex||'').replace('#','');if(h.length!==6)return '#fff';var r=parseInt(h.substr(0,2),16),g=parseInt(h.substr(2,2),16),b=parseInt(h.substr(4,2),16);return (0.299*r+0.587*g+0.114*b)>150?'#0b1220':'#fff';}
function marcadores(){return (D.cfg&&D.cfg.marcadores&&D.cfg.marcadores.length)?D.cfg.marcadores:MARCADORES_DEF;}
function marcadorPorId(id){return marcadores().find(function(m){return m.id===id;});}
// Los que aplican hoy a una parada: los puestos a mano + los automaticos que se cumplen
function marcasDeParada(g){
  var out=[],vistos={};
  (g.marcas||[]).forEach(function(id){var m=marcadorPorId(id);if(m&&!vistos[id]){vistos[id]=1;out.push({m:m,auto:false});}});
  marcadores().forEach(function(m){
    if(!m.auto||vistos[m.id])return;
    if(m.auto==='deuda'&&saldoDe(g.cid)>0){vistos[m.id]=1;out.push({m:m,auto:true,det:'debe '+plata(saldoDe(g.cid))});}
    if(m.auto==='firma'&&(D.com||[]).some(function(co){return co.cid===g.cid&&estadoComodato(co)==='por_firmar';})){vistos[m.id]=1;out.push({m:m,auto:true});}
  });
  return out;
}
function chipsMarcasHTML(g,chico){
  var ms=marcasDeParada(g);if(!ms.length)return '';
  if(chico)return '<span style="display:inline-flex;gap:3px;vertical-align:middle;margin-left:4px">'+ms.map(function(x){return '<span title="'+es(x.m.t)+'" style="width:8px;height:8px;border-radius:50%;background:'+x.m.c+';display:inline-block"></span>';}).join('')+'</span>';
  return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+ms.map(function(x){
    return '<span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:10px;background:'+x.m.c+';color:'+textoSobre(x.m.c)+';white-space:nowrap">'+es(x.m.t)+(x.det?' · '+es(x.det):'')+'</span>';
  }).join('')+'</div>';
}
function botonMarcasHTML(g,fecha){
  return '<button class="lx" title="Marcar la gestión del día" style="color:var(--cyan)" onclick="event.stopPropagation();abrirMarcas(\''+g.cid+'\',\''+fecha+'\')">&#127991;</button>';
}
// Resumen del dia: cuantas paradas tiene cada gestion
function resumenMarcasHTML(plan){
  var cnt={},orden=[];
  plan.forEach(function(g){marcasDeParada(g).forEach(function(x){if(!cnt[x.m.id]){cnt[x.m.id]={m:x.m,n:0};orden.push(x.m.id);}cnt[x.m.id].n++;});});
  if(!orden.length)return '';
  return '<div style="margin:0 14px 8px;display:flex;flex-wrap:wrap;gap:6px">'+orden.map(function(id){var x=cnt[id];return '<span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:12px;border:1px solid '+x.m.c+';color:'+x.m.c+'">'+x.n+' · '+es(x.m.t)+'</span>';}).join('')+'</div>';
}
function abrirMarcas(cid,fecha){
  var g=D.gira.find(function(x){return x.cid===cid&&x.fecha===fecha;});if(!g)return;
  var c=D.cli.find(function(x){return x.id===cid;});
  var auto={};marcasDeParada(g).forEach(function(x){if(x.auto)auto[x.m.id]=x;});
  var puestos={};(g.marcas||[]).forEach(function(id){puestos[id]=1;});
  var h='<div style="font-size:14px;font-weight:800;margin-bottom:4px">'+es(c?c.nm:'')+'</div><div style="font-size:12px;color:var(--muted);margin-bottom:12px">Qué gestión hay que hacer el '+es(fechaLarga(fecha))+'.</div>';
  marcadores().forEach(function(m){
    var a=auto[m.id];
    h+='<label style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<input type="checkbox" class="mkChk" data-id="'+es(m.id)+'"'+(puestos[m.id]||a?' checked':'')+(a?' disabled':'')+' style="width:18px;height:18px;accent-color:'+m.c+'">';
    h+='<span style="width:12px;height:12px;border-radius:50%;background:'+m.c+';flex-shrink:0"></span>';
    h+='<span style="flex:1;font-size:13px;font-weight:700">'+es(m.t)+(a?'<span style="display:block;font-size:11px;font-weight:600;color:var(--muted)">automático'+(a.det?': '+es(a.det):'')+'</span>':'')+'</span></label>';
  });
  h+='<button class="btn" onclick="guardarMarcas(\''+cid+'\',\''+fecha+'\')" style="margin:14px 0 8px">Guardar</button>';
  h+='<button class="btn sec" onclick="abrirEditarMarcadores(\''+cid+'\',\''+fecha+'\')" style="margin:0">Editar la lista de marcadores</button>';
  oMod('Gestión del día',h);
}
function guardarMarcas(cid,fecha){
  if(soloLectura())return;
  var g=D.gira.find(function(x){return x.cid===cid&&x.fecha===fecha;});if(!g)return;
  var ids=[];document.querySelectorAll('.mkChk').forEach(function(el){
    var m=marcadorPorId(el.getAttribute('data-id'));
    if(el.checked&&!el.disabled&&m)ids.push(m.id);
  });
  if(ids.length)g.marcas=ids;else delete g.marcas;
  fsSetGira(g);
  cMod();
  if(giraCont==='gGB')renderGG();else renderVG();
}
// ── Editar la lista de marcadores ──
var _mkEdit=null,_mkVolver=null;
function abrirEditarMarcadores(cid,fecha){
  _mkEdit=JSON.parse(JSON.stringify(marcadores()));
  _mkVolver=cid?{cid:cid,fecha:fecha}:null;
  pintarEditarMarcadores();
}
function pintarEditarMarcadores(){
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Agregá los que vayan surgiendo. Tocá el color para cambiarlo. "Cobrar deuda" y "Firmar comodato" se ponen solos cuando corresponde.</div>';
  _mkEdit.forEach(function(m,i){
    h+='<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)">';
    h+='<button onclick="ciclarColorMarcador('+i+')" title="Cambiar color" style="width:26px;height:26px;border-radius:50%;border:2px solid var(--border);background:'+m.c+';flex-shrink:0;cursor:pointer"></button>';
    h+='<input class="fi" value="'+es(m.t)+'" data-i="'+i+'" oninput="_mkEdit[+this.getAttribute(\'data-i\')].t=this.value" style="margin:0;flex:1;padding:7px">';
    if(m.auto)h+='<span style="font-size:10px;color:var(--muted)">auto</span>';
    else h+='<button class="lx" onclick="_mkEdit.splice('+i+',1);pintarEditarMarcadores()">✕</button>';
    h+='</div>';
  });
  h+='<button class="sm g" onclick="agregarMarcador()" style="margin-top:10px">+ Agregar marcador</button>';
  h+='<button class="btn" onclick="guardarListaMarcadores()" style="margin:14px 0 8px">Guardar la lista</button>';
  h+='<button class="btn sec" onclick="volverDeMarcadores()" style="margin:0">Volver</button>';
  oMod('Marcadores',h);
}
function ciclarColorMarcador(i){var m=_mkEdit[i];var k=COLORES_MARCADOR.indexOf(m.c);m.c=COLORES_MARCADOR[(k+1)%COLORES_MARCADOR.length];pintarEditarMarcadores();}
function agregarMarcador(){
  var usados={};_mkEdit.forEach(function(m){usados[m.c]=1;});
  var col=COLORES_MARCADOR.find(function(c){return !usados[c];})||COLORES_MARCADOR[0];
  _mkEdit.push({id:'m'+Date.now().toString(36),t:'',c:col});pintarEditarMarcadores();
  setTimeout(function(){var ins=document.querySelectorAll('#mB input.fi');if(ins.length)ins[ins.length-1].focus();},50);
}
function guardarListaMarcadores(){
  if(soloLectura())return;
  var lista=_mkEdit.map(function(m){return {id:m.id,t:(m.t||'').trim(),c:m.c,auto:m.auto||undefined};}).filter(function(m){return m.t;});
  lista.forEach(function(m){if(!m.auto)delete m.auto;});
  if(!lista.length){toast('Dejá al menos un marcador','err');return;}
  D.cfg.marcadores=lista;
  fsSetConfig({marcadores:lista});
  toast('Marcadores guardados','ok');
  volverDeMarcadores();
}
function volverDeMarcadores(){
  if(_mkVolver)abrirMarcas(_mkVolver.cid,_mkVolver.fecha);else cMod();
}
// ══════════════════════════════════════════════════════════════════════
// v9.15 — "Acordo freezer" cuenta como gestion del dia
// ══════════════════════════════════════════════════════════════════════
function registrarGestionAcuerdo(c,estado){
  var hoy=today(),vend=D.user?D.user.n:'';
  var nota='Acordó freezer'+(estado==='por_entregar'?' (firmado, por entregar)':' (por firmar)');
  var v=D.vis.find(function(x){return x.cid===c.id&&x.fecha===hoy&&x.vend===vend;});
  if(v){
    v.acuerdoFreezer=true;
    if((v.obs||'').indexOf('Acordó freezer')<0)v.obs=(v.obs?v.obs+' · ':'')+nota;
  } else {
    v={id:uid(),cid:c.id,fecha:hoy,vend:vend,tipo:c.esP?'prospecto':'cliente',obs:nota,acuerdoFreezer:true,gestion:'acuerdo_freezer'};
    D.vis.push(v);
  }
  fsSetVisita(v);
  c.ul=hoy;c._modBy=vend||'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
}

// ── VOLVER DONDE ESTABAS (v9.8) ──────────────────────────────────────
// Cuando el telefono cierra la app en segundo plano (pasa seguido al ir a
// WhatsApp), al volver arranca de cero. No se puede evitar que el telefono la
// cierre, pero si que al volver te deje donde estabas: cada vez que la app
// queda en segundo plano se anota en el equipo la pantalla, el dia de la gira,
// la ficha o formulario abierto, lo que se estaba escribiendo y el scroll.
// Al arrancar (si pasaron menos de VUELTA_MIN minutos y es el mismo usuario)
// se vuelve ahi. Es solo del equipo: no viaja a la base.
var VUELTA_MIN=60;
var vTabActual='H';        // solapa activa del vendedor
var _modalActual=null;     // que hay abierto en el modal y como reabrirlo
var _wizOrigen=null;       // que wizard esta abierto (solo se restaura la visita a cliente)
var _vueltaTocado=false;   // si el usuario ya toco algo despues de volver, no se le mueve el scroll
// Envuelve una funcion global para anotar que abrio (despues de que la abre).
function _rastrearModal(nombre,tipo){
  var f=window[nombre];if(typeof f!=='function')return;
  window[nombre]=function(){
    var r=f.apply(this,arguments);
    var m=document.getElementById('modal');
    if(m&&m.classList.contains('on'))_modalActual={tipo:tipo,args:Array.prototype.slice.call(arguments)};
    return r;
  };
}
(function(){
  var _oMod=oMod;
  window.oMod=function(t,h){_modalActual=null;return _oMod(t,h);};
  var _vGo=vGo;
  window.vGo=function(t){vTabActual=t;return _vGo(t);};
  var _wInit=wInit;
  window.wInit=function(){_wizOrigen=null;return _wInit.apply(this,arguments);};
  var _aVisita=aVisita;
  window.aVisita=function(id){var r=_aVisita(id);_wizOrigen={tipo:'visitaCliente',cid:id};return r;};
  _rastrearModal('abrirFichaV','fichaV');
  _rastrearModal('aFicha','fichaA');
  _rastrearModal('abrirVisitaProspecto','visitaPros');
  _rastrearModal('renderPedido','pedido');
  _rastrearModal('verMensajeRonda','ronda');
})();
// Los valores escritos en el modal (por id): textos, selects, fechas, tildes
function _valoresModal(){
  var out={};
  var mb=document.getElementById('mB');if(!mb)return out;
  mb.querySelectorAll('input[id],textarea[id],select[id]').forEach(function(el){
    if(el.type==='file')return;
    out[el.id]=(el.type==='checkbox'||el.type==='radio')?{c:el.checked}:{v:el.value};
  });
  return out;
}
function _ponerValoresModal(vals){
  if(!vals)return;
  Object.keys(vals).forEach(function(id){
    var el=document.getElementById(id);if(!el)return;
    if(vals[id].c!==undefined)el.checked=vals[id].c;else if(vals[id].v!==undefined)el.value=vals[id].v;
  });
}
function _scrolls(){
  var out=[];
  document.querySelectorAll('.sc.on, .sc.on .scr').forEach(function(el){out.push(el.scrollTop||0);});
  var mb=document.getElementById('mB');
  var box=mb&&mb.parentElement;
  return {pant:out,modal:box?box.scrollTop:0,mb:mb?mb.scrollTop:0,win:window.scrollY||0};
}
function _ponerScrolls(s){
  if(!s||_vueltaTocado)return;
  var els=document.querySelectorAll('.sc.on, .sc.on .scr');
  (s.pant||[]).forEach(function(y,i){if(els[i]&&y)els[i].scrollTop=y;});
  var mb=document.getElementById('mB');
  if(mb){if(s.mb)mb.scrollTop=s.mb;if(mb.parentElement&&s.modal)mb.parentElement.scrollTop=s.modal;}
  if(s.win)window.scrollTo(0,s.win);
}
// Saca las fotos (texto base64 largo) para no llenar la memoria del equipo
function _sinFotos(o){
  var r={};
  Object.keys(o||{}).forEach(function(k){
    var v=o[k];
    if(typeof v==='string'&&v.length>20000)return;
    r[k]=v;
  });
  return r;
}
function guardarVuelta(){
  try{
    if(!D.user)return;
    var esAdm=D.user.r==='admin'||D.user.r==='gerente';
    var st={t:Date.now(),u:D.user.u,ver:VERSION,adm:esAdm,
      sec:esAdm?gSecActual:vTabActual,
      gira:{dia:gDiaActivo,off:gSemOffset,sem:giraVistaSemana,vend:gVendSel},
      scroll:_scrolls()};
    var modal=document.getElementById('modal');
    if(modal&&modal.classList.contains('on')&&_modalActual){
      st.modal={tipo:_modalActual.tipo,args:_modalActual.args,vals:_valoresModal()};
      if(_modalActual.tipo==='pedido'){
        try{leerNotas();}catch(e){}
        st.modal.ped=JSON.parse(JSON.stringify(pedActual));
      }
      if(_modalActual.tipo==='visitaPros')st.modal.vpVendio=vpVendio;
    }
    var wiz=document.getElementById('sWiz');
    if(wiz&&wiz.classList.contains('on')&&_wizOrigen&&_wizOrigen.tipo==='visitaCliente'&&W.cid===_wizOrigen.cid){
      // Lo que esta escrito en el paso actual pasa a W.data antes de guardar
      try{var s=W.steps[W.cur];if(s&&s.sv)s.sv(W.data);}catch(e){}
      st.wiz={cid:W.cid,cur:W.cur,data:_sinFotos(W.data)};
    }
    ls('jvuelta',st);
  }catch(e){debugLog('warn','no se pudo guardar donde estabas: '+e.message);}
}
document.addEventListener('visibilitychange',function(){if(document.hidden)guardarVuelta();});
window.addEventListener('pagehide',guardarVuelta);
['touchstart','wheel','keydown'].forEach(function(ev){
  window.addEventListener(ev,function(){if(VUELTA_RESTAURANDO)_vueltaTocado=true;},{passive:true});
});
var VUELTA_RESTAURANDO=false;
// Se llama al final del arranque (startApp). Devuelve true si restauro algo.
function restaurarVuelta(){
  var st=lg('jvuelta',null);
  if(!st||!D.user||st.u!==D.user.u)return false;
  if(!st.t||Date.now()-st.t>VUELTA_MIN*60000)return false;
  ls('jvuelta',null);   // una sola vez: si falla algo, el proximo arranque es normal
  VUELTA_RESTAURANDO=true;_vueltaTocado=false;
  try{
    if(st.gira){
      if(st.gira.dia)gDiaActivo=st.gira.dia;
      if(typeof st.gira.off==='number')gSemOffset=st.gira.off;
      giraVistaSemana=!!st.gira.sem;
      if(st.adm&&typeof st.gira.vend==='string')gVendSel=st.gira.vend;
    }
    if(st.adm){if(st.sec&&st.sec!=='D')gGo(st.sec);}
    else if(st.sec&&st.sec!=='H')vGo(st.sec);
    var m=st.modal;
    if(m){
      var cid=m.args&&m.args[0];
      var existe=function(id){return D.cli.some(function(c){return c.id===id&&!c.eliminado;});};
      if(m.tipo==='fichaV'&&existe(cid))abrirFichaV(cid);
      else if(m.tipo==='fichaA'&&existe(cid))aFicha(cid);
      else if(m.tipo==='ronda'&&existe(cid))verMensajeRonda(cid);
      else if(m.tipo==='visitaPros'&&existe(cid)){
        abrirVisitaProspecto(cid);
        _ponerValoresModal(m.vals);
        if(m.vpVendio===true||m.vpVendio===false){try{togVP(m.vpVendio);}catch(e){}}
      }
      else if(m.tipo==='pedido'&&m.ped&&existe(m.ped.cid)){
        // Sin abrirPedido: no se vuelve a preguntar por la deuda ni se vacia lo cargado
        pedActual=m.ped;
        renderPedido();
        _ponerValoresModal(m.vals);
      }
    }
    if(st.wiz&&existe2(st.wiz.cid)){
      aVisita(st.wiz.cid);
      W.data=st.wiz.data||{};
      W.cur=Math.min(Math.max(0,st.wiz.cur|0),W.steps.length-1);
      wRender();
    }
    // El scroll se repone cuando la pantalla ya termino de dibujarse
    [120,700,1600].forEach(function(ms){setTimeout(function(){_ponerScrolls(st.scroll);},ms);});
    setTimeout(function(){VUELTA_RESTAURANDO=false;},1800);
    debugLog('info','Volviste donde estabas ('+Math.round((Date.now()-st.t)/60000)+' min)');
    return true;
  }catch(e){
    VUELTA_RESTAURANDO=false;
    debugLog('error','volver donde estabas: '+e.message);
    return false;
  }
}
function existe2(id){return D.cli.some(function(c){return c.id===id&&!c.eliminado;});}
// ── Tiempo de arranque (se ve en Config > Debug) ──
var BOOT_T0=Date.now();
var BOOT_TIEMPOS={};       // coleccion -> ms hasta su primera carga
function bootMarca(k){if(BOOT_TIEMPOS[k]===undefined)BOOT_TIEMPOS[k]=Date.now()-BOOT_T0;}
var _bootGuardado=false;
function bootGuardar(){
  if(_bootGuardado)return;_bootGuardado=true;
  try{
    var h=lg('jboot',[]);if(!Array.isArray(h))h=[];
    h.unshift({f:new Date().toISOString(),ms:Date.now()-BOOT_T0,col:BOOT_TIEMPOS});
    ls('jboot',h.slice(0,5));
  }catch(e){}
}
function arranquesHTML(){
  var h=lg('jboot',[]);if(!Array.isArray(h)||!h.length)return '';
  var x='<div class="div"></div><div class="fl" style="margin-bottom:8px">ULTIMOS ARRANQUES (de abrir la app a verla)</div>';
  h.forEach(function(b){
    var cols=Object.keys(b.col||{}).sort(function(a,c){return b.col[c]-b.col[a];}).slice(0,3)
      .map(function(k){return k+' '+(b.col[k]/1000).toFixed(1).replace('.',',')+'s';}).join(' · ');
    x+='<div style="padding:5px 0;border-bottom:1px solid var(--border);font-size:12px"><b>'+(b.ms/1000).toFixed(1).replace('.',',')+' s</b> <span style="color:var(--muted)">'+fmtTs(b.f)+'</span><div style="font-size:11px;color:var(--muted)">Lo mas lento: '+es(cols||'-')+'</div></div>';
  });
  return x;
}

// ══════════════════════════════════════════════════════════════════════
// v9.20 — UNA SOLA REGLA PARA CADA NUMERO
// Antes el Dashboard, Visitas e Informes contaban las "ventas" con las visitas
// marcadas "vendio", y la pestaña Pedidos con los pedidos: un pedido cargado
// sin visita (directo o por la ronda de WhatsApp) no aparecia en el Dashboard.
// Reglas, iguales en todas las pestañas:
//  · Pedido TOMADO: por la fecha en que se tomo (incluye los que despues se
//    cancelaron, que se muestran aparte).
//  · Pedido ENTREGADO = venta real / facturado: por la fecha de entrega.
//  · Visita CON VENTA: marcada "vendio" o con un pedido de ese cliente ese dia.
//  · Contacto NUEVO: ingresado en el periodo (sea hoy prospecto o cliente).
//  · CONVERSION: el dia que el contacto paso a cliente.
//  · COMODATO FIRMADO: por la fecha de firma.
// ══════════════════════════════════════════════════════════════════════
function etapaDe(c){return c.etapaEmbudo||(c.esP?'Nuevo Prospecto':'Cliente Activo');}
function enRango(f,desde,hasta){f=f||'';return !!f&&f>=desde&&f<=hasta;}
// Pedidos que le corresponden a un vendedor: los de sus clientes y los que tomo el
function pedidosDeVendedor(vend){
  if(!vend)return D.ped.slice();
  var ids={};D.cli.forEach(function(c){if(c.vend===vend)ids[c.id]=true;});
  return D.ped.filter(function(p){return ids[p.cid]||p.vend===vend;});
}
// Pedidos del alcance que esta mirando el admin/gerente (todos o el vendedor elegido)
function pedidosAlcanceAdmin(){return pedidosDeVendedor(gVendSel||'');}
function pedidosTomadosEn(lista,desde,hasta){return lista.filter(function(p){return enRango(p.fecha,desde,hasta);});}
function pedidosEntregadosEn(lista,desde,hasta){return lista.filter(function(p){return pedidoEntregado(p)&&enRango(fechaEntPed(p),desde,hasta);});}
function sumaPedidos(l){return l.reduce(function(t,p){return t+Number(p.total||0);},0);}
function cidsUnicos(l){var o={},r=[];l.forEach(function(x){var id=x.cid||x.id;if(id&&!o[id]){o[id]=1;r.push(id);}});return r;}
// Indice cliente+dia de pedidos vigentes (no cancelados), para saber si una visita vendio
var _idxPV={n:-1,ref:null,t:0,set:null};
function _indicePedidosDia(){
  var ahora=Date.now();
  if(_idxPV.set&&_idxPV.ref===D.ped&&_idxPV.n===D.ped.length&&ahora-_idxPV.t<3000)return _idxPV.set;
  var s={};D.ped.forEach(function(p){if(estadoPedido(p)!=='anulado'&&p.cid&&p.fecha)s[p.cid+'|'+p.fecha]=true;});
  _idxPV={n:D.ped.length,ref:D.ped,t:ahora,set:s};
  return s;
}
function visitaConVenta(v){
  if(!v)return false;
  if(v.vendio===true)return true;
  return !!_indicePedidosDia()[v.cid+'|'+v.fecha];
}
function visitaSinVenta(v){return !visitaConVenta(v)&&v.vendio===false;}
// Fecha en que el contacto paso a cliente. Para los viejos (sin la fecha guardada):
// la visita de conversion o el primer pedido entregado.
function fechaAltaCliente(c){
  if(!c||c.esP)return '';
  if(c.fAlta)return c.fAlta;
  var f='';
  D.vis.forEach(function(v){if(v.cid===c.id&&v.conversion===true&&v.fecha&&(!f||v.fecha<f))f=v.fecha;});
  D.ped.forEach(function(p){if(p.cid===c.id&&pedidoEntregado(p)){var x=fechaEntPed(p);if(x&&(!f||x<f))f=x;}});
  return f;
}
function convertidosEn(lista,desde,hasta){return lista.filter(function(c){return enRango(fechaAltaCliente(c),desde,hasta);});}
function contactosNuevosEn(lista,desde,hasta){return lista.filter(function(c){return enRango(c.ing,desde,hasta);});}
function comodatoFirmadoEn(co,desde,hasta){
  if(co.ff)return enRango(co.ff,desde,hasta);
  var e=estadoComodato(co);
  return (e==='por_entregar'||e==='activo')&&enRango(co.fe,desde,hasta);
}
// Prospecto que paso los dias de tolerancia de su etapa (los mismos de las alertas de inaccion)
function fueraDePlazo(c){
  var e=etapaDe(c);if(SA.indexOf(e)>=0)return false;
  var d=diasSinGestion(c);
  return d===null||d>=umbralEtapa(e);
}
// ══════════════════════════════════════════════════════════════════════
// v9.21 — PEDIDO, VISITA Y EMBUDO CRUZADOS
// ══════════════════════════════════════════════════════════════════════
// Pedido de hoy (o de la fecha dada) de ese cliente que todavia no esta
// vinculado a ninguna visita: es el que se tomo en la visita que se registra.
function pedidoDelDiaSinVisita(cid,fecha){
  fecha=fecha||today();
  var usados={};D.vis.forEach(function(v){if(v.pid&&!v.auto)usados[v.pid]=1;});
  var ps=D.ped.filter(function(p){return p.cid===cid&&p.fecha===fecha&&estadoPedido(p)!=='anulado'&&!usados[p.id];});
  return ps.length?ps[ps.length-1]:null;
}
function ultimoPedidoVigente(cid){
  var f='';D.ped.forEach(function(p){if(p.cid===cid&&estadoPedido(p)!=='anulado'&&p.fecha&&p.fecha>f)f=p.fecha;});
  return f;
}
// Un pedido convierte al prospecto en Cliente Activo en el momento en que se toma
function pasarAClientePorPedido(c,fecha){
  if(!c||!c.esP)return false;
  var ant=c.etapaEmbudo||'Nuevo Prospecto';
  c.esP=false;c.etapaEmbudo='Cliente Activo';c.fAlta=fecha||today();
  c._modBy=D.user?D.user.n:'?';c._modAt=new Date().toISOString();
  fsSetContacto(c);
  logEvento('conversion',c.id,c.nm,'Paso a Cliente Activo al tomarle el pedido',ant,'Cliente Activo');
  return true;
}
// Al abrir (admin): los prospectos que ya tienen un pedido reciente pasan a
// cliente, y la etapa del embudo queda igual a lo que dice el resto del sistema.
function sincronizarClientesConPedidos(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  var lim=sumarDias(today(),-diasRecaida());
  var nConv=0,nEta=0;
  D.cli.forEach(function(c){
    if(c.eliminado)return;
    var lp=ultimoPedidoVigente(c.id);
    if(c.esP&&lp&&lp>=lim){
      var prim='';D.ped.forEach(function(p){if(p.cid===c.id&&estadoPedido(p)!=='anulado'&&p.fecha&&p.fecha>=lim&&(!prim||p.fecha<prim))prim=p.fecha;});
      var ant=c.etapaEmbudo||'Nuevo Prospecto';
      c.esP=false;c.etapaEmbudo='Cliente Activo';c.fAlta=prim||lp;
      c._modBy='Sistema';c._modAt=new Date().toISOString();fsSetContacto(c);
      logEvento('conversion',c.id,c.nm,'Paso a Cliente Activo: tenia pedido del '+fmt(prim||lp),ant,'Cliente Activo');
      nConv++;
    } else if(!c.esP&&c.etapaEmbudo!=='Cliente Activo'){
      var a2=c.etapaEmbudo||'';
      c.etapaEmbudo='Cliente Activo';c._modBy='Sistema';c._modAt=new Date().toISOString();fsSetContacto(c);
      logEvento('etapa',c.id,c.nm,'Etapa corregida: figuraba como cliente con etapa "'+a2+'"',a2,'Cliente Activo');
      nEta++;
    } else if(c.esP&&c.etapaEmbudo==='Cliente Activo'){
      c.etapaEmbudo='Negociacion';c._modBy='Sistema';c._modAt=new Date().toISOString();fsSetContacto(c);
      logEvento('etapa',c.id,c.nm,'Etapa corregida: figuraba como Cliente Activo sin pedidos recientes','Cliente Activo','Negociacion');
      nEta++;
    }
  });
  if(nConv||nEta)toast((nConv?nConv+' prospecto'+(nConv>1?'s':'')+' con pedido pasaron a cliente':'')+(nConv&&nEta?' · ':'')+(nEta?nEta+' etapa'+(nEta>1?'s':'')+' corregida'+(nEta>1?'s':''):''),'ok');
}

// ══════════════════════════════════════════════════════════════════════
// v9.22 — SEMANA A / SEMANA B (clientes semanales y quincenales)
// El ciclo va de jueves a miercoles. La semana A arranca el jueves del ancla
// (por defecto 12/11/2026) y despues se alternan. Cada visita de la semana tipo
// lleva "sem": '' = todas las semanas, 'A' o 'B' = quincenal. Un cliente
// semanal tiene dos visitas el mismo dia (una A y una B, con su propia hora).
// ══════════════════════════════════════════════════════════════════════
var ANCLA_SEMANA_A_DEF='2026-11-12';
function anclaSemanaA(){return (D.cfg&&D.cfg.anclaSemanaA)||ANCLA_SEMANA_A_DEF;}
// Jueves que abre el ciclo de esa fecha (jueves a miercoles)
function juevesDelCiclo(fecha){
  var d=new Date(fecha+'T12:00:00');
  var atras=(d.getDay()-4+7)%7;
  d.setDate(d.getDate()-atras);
  return fechaLocal(d);
}
function letraSemana(fecha){
  var j=new Date(juevesDelCiclo(fecha)+'T12:00:00'),a=new Date(juevesDelCiclo(anclaSemanaA())+'T12:00:00');
  var sem=Math.round((j-a)/(7*864e5));
  return ((sem%2)+2)%2===0?'A':'B';
}
function visitaVaEnFecha(v,fecha){return !v.sem||v.sem===letraSemana(fecha);}
function etiquetaSem(s){return s==='A'?'semana A':s==='B'?'semana B':'todas las semanas';}
// Letras que ocupa una visita, para no vincular dos visitas de la misma semana al mismo contacto
function letrasDe(v){return v.sem?[v.sem]:['A','B'];}
// Como figura un contacto en la semana tipo (para su ficha)
function visitaFijaDe(cid){
  var st=semanaTipo();if(!st||!cid)return [];
  var out=[];
  [1,2,3,4,5].forEach(function(dw){
    var vs=((st[String(dw)]||{}).visitas||[]).filter(function(v){return v.cid===cid;});
    if(!vs.length)return;
    var tieneTodas=vs.some(function(v){return !v.sem;});
    var A=vs.filter(function(v){return v.sem==='A';}),B=vs.filter(function(v){return v.sem==='B';});
    var semanal=tieneTodas||(A.length&&B.length);
    var det=vs.slice().sort(function(a,b){return hm2min(a.h)-hm2min(b.h);}).map(function(v){return (v.sem?v.sem+' ':'')+v.h;}).join(' · ');
    out.push({dw:dw,tipo:semanal?'Semanal':'Quincenal',sem:semanal?'':(A.length?'A':'B'),det:det});
  });
  return out;
}
function visitaFijaHTML(cid){
  var vf=visitaFijaDe(cid);
  if(!vf.length)return '<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Visita fija: no está en la semana tipo.</div>';
  return vf.map(function(x){
    var proxLetra=letraSemana(today());
    return '<div style="font-size:12px;margin-bottom:6px;padding:6px 9px;border-radius:8px;border:1px solid var(--cyan)"><b>Visita fija:</b> '+DIAS_NOM[x.dw]+' · <b>'+x.tipo+'</b>'+(x.sem?' · semana '+x.sem:'')+' <span style="color:var(--muted)">('+es(x.det)+')</span>'+(x.sem?'<span style="display:block;font-size:10px;color:var(--muted)">Esta semana es '+proxLetra+(x.sem===proxLetra?': le toca':': no le toca')+'</span>':'')+'</div>';
  }).join('');
}
// ── Ruta del 12/11/2026 (migracion unica, semanaTipoV = 2) ──
var RUTA_AB_2026={
  '4':{A:[['08:30','Club Municipal'],['08:53','La cantina'],['09:15','Athe minimarket'],['09:37','MaxiKiosco Emilio'],['10:03','Despensa MyM'],['10:28','Corner Despensa'],['10:52','Almacén Patria']],
       B:[['08:30','Club Municipal'],['08:57','Minimarket Vale'],['09:19','Al lado'],['09:41','Despensa Hidalgo'],['10:04','Despensa MyM'],['10:26','La esquina Market'],['10:52','Almacén Patria']],
       bloques:[['11:15','14:00','Prospección en Alta Córdoba, Cofico y Pueyrredón'],['16:00','19:00','Prospección y revisitas zona norte (pedido del viernes: corte jueves 12:00)']]},
  '5':{A:[['08:30','Drugstore del boulevard'],['08:52','Pantri'],['09:15','Minimarket 27'],['09:37','Super homero'],['10:05','Colegio Garzon'],['10:28','Minimarket Ohana'],['10:56','La fiambreta 3']],
       B:[['08:30','Alto Paz - Patria'],['08:54','Lo de Sonia'],['09:16','Colegio Garzon'],['09:42','Olmos Mercado'],['10:04','Maxikiosco kiostar'],['10:26','Panda 2'],['10:48','Panda']],
       bloques:[['11:15','14:00','Prospección en Centro y General Paz'],['16:00','19:00','Prospección y revisitas en General Paz y Pueyrredón']]},
  '1':{A:[['08:30','Keops 1'],['08:54','Uff! Que Miga'],['09:17','Keops 1 - Sucursal Caseros 1440'],['09:39','Keops 1 - Sucursal Caseros 1244'],['10:05','Palta'],['10:27','Pecorino'],['10:49','Autoservicio NC'],['11:11','Norte drugstore'],['11:33','24/7 - Sucursal Ob. Oro 321'],['11:55','Sur almacén'],['12:23','Lo de Pol']],
       B:[['08:30','Di Navarro'],['08:52','Sur almacén'],['09:14','Coco loco'],['09:36','Lo de Ema'],['10:00','Free time'],['10:22','Buenos muchachos'],['10:44','La fiambreta 2'],['11:06','Max Candy'],['11:28','24/7'],['11:50','Unagi']],
       bloques:[['12:45','14:00','Prospección en Nueva Córdoba y Alberdi'],['16:00','19:00','Ronda de WhatsApp a todos los clientes, revisitas y cierres, armado del pedido']]},
  '2':{A:[['10:30','La campiña']],B:[['10:30','M&M Sandwich']],
       bloques:[['08:30','10:00','Cerrar y enviar el pedido del miércoles (corte 10:00)'],['11:00','14:00','Reforzar una zona y cerrar negociaciones abiertas'],['16:00','19:00','Revisitas a los que dijeron "me interesa"']]}
};
function diaDesdeRutaAB(r){
  var vis=[];
  ['A','B'].forEach(function(s){(r[s]||[]).forEach(function(x){vis.push({h:x[0],n:x[1],cid:'',sem:s});});});
  vis.sort(function(a,b){return hm2min(a.h)-hm2min(b.h)||(a.sem<b.sem?-1:1);});
  return {visitas:vis,bloques:(r.bloques||[]).map(function(x){return {d:x[0],a:x[1],t:x[2]};})};
}
function migrarRutaAB(intento){
  intento=intento||0;
  if(!CFG_CARGADA||!D.user){if(intento<10)setTimeout(function(){migrarRutaAB(intento+1);},2000);return;}
  if(D.user.r==='gerente'||soloLectura())return;
  if((Number(D.cfg.semanaTipoV)||0)>=2)return;
  var st=JSON.parse(JSON.stringify(semanaTipo()||{}));
  ['1','2','4','5'].forEach(function(dw){st[dw]=diaDesdeRutaAB(RUTA_AB_2026[dw]);});
  if(!st['3'])st['3']={visitas:[],bloques:[]};
  vincularSemanaTipo(st);
  var hor=Object.assign({},D.cfg.rutaHorario||{},{inicio:'08:30',finTarde:'19:00',minVisita:20});
  D.cfg.semanaTipo=st;D.cfg.semanaTipoV=2;D.cfg.rutaHorario=hor;
  if(!D.cfg.anclaSemanaA)D.cfg.anclaSemanaA=ANCLA_SEMANA_A_DEF;
  fsSetConfig({semanaTipo:st,semanaTipoV:2,rutaHorario:hor,anclaSemanaA:D.cfg.anclaSemanaA});
  var sin=0;Object.keys(st).forEach(function(dw){(st[dw].visitas||[]).forEach(function(v){if(!v.cid)sin++;});});
  logEvento('edicion','','','Semana tipo A/B cargada (ruta del 12/11/2026)'+(sin?' · '+sin+' visitas sin vincular':''),'','');
  toast('Ruta nueva con semana A/B cargada'+(sin?' · '+sin+' para vincular a mano':''),sin?'err':'ok');
}

// ══════════════════════════════════════════════════════════════════════
// v9.23 — AJUSTES GENERALES (Config > Reglas y ajustes)
// ══════════════════════════════════════════════════════════════════════
var AJ_DEF={waPedidos:'',deudaMinAtraso:5000,clasMontoA:60000,clasDiasA:14,clasDiasRevisar:21};
function aj(k){var v=D.cfg&&D.cfg.ajustes&&D.cfg.ajustes[k];return (v!==undefined&&v!==null&&v!=='')?v:AJ_DEF[k];}
function ajustesHTML(){
  var h='<div class="card"><div class="ct">REGLAS Y AJUSTES</div>';
  h+='<div class="fg"><label class="fl">WhatsApp para enviar los pedidos</label><input class="fi" id="ajWa" inputmode="tel" placeholder="Opcional. Ej: 5493511234567" value="'+es(aj('waPedidos'))+'" style="margin:0"><div style="font-size:11px;color:var(--muted);margin-top:4px">Número con código de país, sin + ni espacios. El pedido siempre tiene el botón para <b>elegir el chat</b> (sirve para grupos). Si cargás un número, aparece además un botón directo a ese chat. WhatsApp no deja abrir un grupo directo con un número.</div></div>';
  h+='<div class="fg"><label class="fl">Deuda mínima que cuenta días de atraso ($)</label><input class="fi" type="number" min="0" id="ajDeudaMin" value="'+aj('deudaMinAtraso')+'" style="margin:0;width:140px"><div style="font-size:11px;color:var(--muted);margin-top:4px">Si después de pagar queda menos que esto, el saldo pasa al pedido siguiente y no sigue sumando días de atraso.</div></div>';
  h+='<div class="fl" style="margin-top:6px">Clasificación por consumo</div>';
  h+='<div style="display:grid;grid-template-columns:1fr auto;gap:8px 10px;align-items:center;font-size:12px">';
  h+='<span>Categoría A: reposición semanal desde ($)</span><input class="fi" type="number" min="0" id="ajMontoA" value="'+aj('clasMontoA')+'" style="margin:0;width:110px">';
  h+='<span>Categoría A: pide cada (días o menos)</span><input class="fi" type="number" min="1" id="ajDiasA" value="'+aj('clasDiasA')+'" style="margin:0;width:110px">';
  h+='<span>"Revisar": sin reponer hace más de (días)</span><input class="fi" type="number" min="1" id="ajDiasRev" value="'+aj('clasDiasRevisar')+'" style="margin:0;width:110px">';
  h+='</div>';
  h+='<button class="btn sec" onclick="guardarAjustes()" style="margin:14px 0 0">Guardar</button></div>';
  return h;
}
function guardarAjustes(){
  if(soloLectura())return;
  var wa=((document.getElementById('ajWa')||{}).value||'').replace(/\D/g,'');
  var n=function(id,min){var x=parseInt((document.getElementById(id)||{}).value,10);return isNaN(x)||x<min?null:x;};
  var o={waPedidos:wa,deudaMinAtraso:n('ajDeudaMin',0),clasMontoA:n('ajMontoA',0),clasDiasA:n('ajDiasA',1),clasDiasRevisar:n('ajDiasRev',1)};
  if(o.deudaMinAtraso===null||o.clasMontoA===null||o.clasDiasA===null||o.clasDiasRevisar===null){toast('Revisá los números','err');return;}
  if(wa&&wa.length<10){toast('El número de WhatsApp parece incompleto','err');return;}
  D.cfg.ajustes=o;fsSetConfig({ajustes:o});
  logEvento('edicion','','','Reglas y ajustes guardados','','');
  toast('Guardado','ok');renderGCfg();
}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — ANTIGUEDAD DE LA DEUDA
// Los pagos cancelan primero la deuda mas vieja. El atraso cuenta desde el
// pedido impago mas viejo que siga debiendo. Si lo que queda de las deudas
// viejas es menos que el minimo ($5.000), se suma al pedido siguiente y el
// atraso arranca en ese pedido (si no hay otro impago, no cuenta atraso).
// ══════════════════════════════════════════════════════════════════════
function infoDeuda(cid){
  var mov=(D.deudas||[]).filter(function(m){return m.cid===cid;});
  var cargos=mov.filter(function(m){return m.tipo!=='pago';}).map(function(m){return {f:m.fecha||'',r:Number(m.monto||0)};})
    .sort(function(a,b){return a.f.localeCompare(b.f);});
  var pagos=mov.filter(function(m){return m.tipo==='pago';}).map(function(m){return {f:m.fecha||'',x:Number(m.monto||0)};})
    .sort(function(a,b){return a.f.localeCompare(b.f);});
  // Se recorren los dias en orden: primero entran los cargos del dia, despues se aplican los pagos (FIFO)
  var credito=0,ci=0,pi=0,abiertos=[];
  var fechas={};cargos.forEach(function(c){fechas[c.f]=1;});pagos.forEach(function(p){fechas[p.f]=1;});
  Object.keys(fechas).sort().forEach(function(f){
    while(ci<cargos.length&&cargos[ci].f===f){abiertos.push({f:cargos[ci].f,r:cargos[ci].r});ci++;}
    while(pi<pagos.length&&pagos[pi].f===f){credito+=pagos[pi].x;pi++;}
    while(credito>0&&abiertos.length){
      var q=Math.min(credito,abiertos[0].r);abiertos[0].r-=q;credito-=q;
      if(abiertos[0].r<=0.5)abiertos.shift();
    }
  });
  var saldo=abiertos.reduce(function(t,a){return t+a.r;},0)-credito;
  var min=Number(aj('deudaMinAtraso'))||0,acum=0,desde='';
  for(var i=0;i<abiertos.length;i++){acum+=abiertos[i].r;if(acum>=min&&acum>0){desde=abiertos[i].f;break;}}
  if(saldo<=0)desde='';
  return {saldo:Math.round(saldo),desde:desde,dias:desde?dias(desde):null,chica:saldo>0&&!desde};
}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — PEDIDO Y ENTREGA DE FREEZER CUENTAN COMO VISITA
// Se registra sola una gestion (visita automatica) ese dia. Si despues se
// carga la visita a mano, se fusiona con la automatica (no queda doble).
// ══════════════════════════════════════════════════════════════════════
function registrarGestionAuto(c,fecha,tipo,extra,vend){
  if(!c||!fecha)return null;
  vend=vend||(D.user?D.user.n:'')||c.vend||'';
  var v=D.vis.find(function(x){return x.cid===c.id&&x.fecha===fecha;});
  var nota=tipo==='pedido'?'Pedido tomado':tipo==='entrega_freezer'?'Entrega de freezer':'Gestión';
  if(v){
    if(tipo==='pedido'&&extra&&extra.pid&&!v.pid){v.pid=extra.pid;v.vendio=true;v.monto=extra.monto;}
    if((v.obs||'').indexOf(nota)<0&&v.auto)v.obs=(v.obs?v.obs+' · ':'')+nota+(extra&&extra.det?' '+extra.det:'');
    if(tipo==='entrega_freezer')v.entregaFreezer=true;
  } else {
    v={id:uid(),cid:c.id,fecha:fecha,vend:vend,tipo:c.esP?'prospecto':'cliente',obs:nota+(extra&&extra.det?' '+extra.det:''),gestion:tipo,auto:true};
    if(tipo==='pedido'&&extra){v.pid=extra.pid;v.vendio=true;v.monto=extra.monto;}
    if(tipo==='entrega_freezer')v.entregaFreezer=true;
    D.vis.push(v);
  }
  fsSetVisita(v);
  if(!c.ul||fecha>c.ul){c.ul=fecha;c._modBy=vend||'?';c._modAt=new Date().toISOString();fsSetContacto(c);}
  return v;
}
// Al guardar una visita cargada a mano: si ese dia ya habia una automatica, la reemplaza
function fusionarConAuto(v){
  var a=D.vis.find(function(x){return x.cid===v.cid&&x.fecha===v.fecha&&x.auto&&x.id!==v.id;});
  if(!a)return v;
  Object.keys(a).forEach(function(k){if(k!=='auto'&&k!=='id'&&k!=='obs'&&k!=='gestion'&&(v[k]===undefined||v[k]===null||v[k]===''))v[k]=a[k];});
  if(a.obs&&(v.obs||'').indexOf(a.obs)<0)v.obs=(v.obs?v.obs+' · ':'')+a.obs;
  v.id=a.id;
  D.vis.splice(D.vis.indexOf(a),1);
  return v;
}
// Por unica vez: los pedidos y entregas de freezer ya cargados sin visita ese dia
function migrarGestionesAuto(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.gestionesAutoV)||0)>=1)return;
  var hay={};D.vis.forEach(function(v){hay[v.cid+'|'+v.fecha]=true;});
  var n=0;
  D.ped.forEach(function(p){
    if(estadoPedido(p)==='anulado'||!p.fecha||hay[p.cid+'|'+p.fecha])return;
    var c=D.cli.find(function(x){return x.id===p.cid;});if(!c||c.eliminado)return;
    registrarGestionAuto(c,p.fecha,'pedido',{pid:p.id,monto:Number(p.total||0)},p.vend||c.vend);
    hay[p.cid+'|'+p.fecha]=true;n++;
  });
  (D.com||[]).forEach(function(co){
    if(estadoComodato(co)!=='activo'||!co.fe||hay[co.cid+'|'+co.fe])return;
    var c=D.cli.find(function(x){return x.id===co.cid;});if(!c||c.eliminado)return;
    registrarGestionAuto(c,co.fe,'entrega_freezer',{det:co.nro?'#'+co.nro:''},c.vend);
    hay[co.cid+'|'+co.fe]=true;n++;
  });
  D.cfg.gestionesAutoV=1;fsSetConfig({gestionesAutoV:1});
  if(n){logEvento('visita','','','Gestiones registradas: '+n+' pedidos y entregas de freezer sin visita ese día','','');toast(n+' pedidos y entregas de freezer se sumaron como visitas','ok');}
}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — CLIENTE INACTIVO (reemplaza "vuelve a prospecto")
// Un cliente nunca deja de ser cliente: si pasa el plazo sin pedido queda
// INACTIVO (tenga o no freezer). Con el proximo pedido vuelve a estar activo.
// ══════════════════════════════════════════════════════════════════════
function clienteInactivo(c){
  if(!c||c.esP||c.eliminado)return false;
  var ref=refInactividad(c);if(!ref)return false;
  var d=dias(ref);return d!==null&&d>=diasRecaida();
}
function clientesInactivos(lista){return (lista||D.cli).filter(clienteInactivo);}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — CLASIFICACION AUTOMATICA POR CONSUMO
// Con los pedidos del CRM (no cancelados). El primer pedido es la carga
// inicial: no cuenta como consumo. Se mira lo de las ultimas 12 semanas.
//   A · Alto consumo: reposicion semanal >= $60 mil y pide cada 14 dias o menos -> visita semanal
//   B · Estable: ya repone -> quincenal
//   Nuevo: solo la carga inicial, hace 3 semanas o menos -> quincenal
//   Revisar: sin reponer hace mas de 3 semanas -> quincenal + visita de diagnostico
//   Inactivo: sin pedido hace mas del plazo (45 dias) -> WhatsApp / evaluar retiro del freezer
// ══════════════════════════════════════════════════════════════════════
var CATS={
  A:{t:'A · Alto consumo',c:'#22c55e',f:'Semanal',o:0},
  B:{t:'B · Estable',c:'#22d3ee',f:'Quincenal',o:1},
  N:{t:'Nuevo',c:'#a78bfa',f:'Quincenal',o:2},
  R:{t:'Revisar',c:'#f59e0b',f:'Quincenal + diagnóstico',o:3},
  I:{t:'Inactivo',c:'#64748b',f:'WhatsApp / evaluar retiro',o:4},
  S:{t:'Sin pedidos',c:'#94a3b8',f:'—',o:5}
};
var VENT_CONSUMO=84;
function statsConsumo(cid){
  var ps=D.ped.filter(function(p){return p.cid===cid&&p.fecha&&estadoPedido(p)!=='anulado';})
    .sort(function(a,b){return a.fecha.localeCompare(b.fecha)||String(a.id).localeCompare(String(b.id));});
  var o={pedidos:ps.length,reps:0,consumoSem:0,repProm:0,cadaDias:null,sinPedir:null,primera:'',ultima:'',tend:null,total:0};
  if(!ps.length)return o;
  o.primera=ps[0].fecha;o.ultima=ps[ps.length-1].fecha;o.sinPedir=dias(o.ultima);
  var reps=ps.slice(1);o.reps=reps.length;
  var lim=sumarDias(today(),-VENT_CONSUMO);
  var rv=reps.filter(function(p){return p.fecha>=lim;});
  var base=Math.max(7,Math.min(dias(o.primera)||0,VENT_CONSUMO));
  var tot=rv.reduce(function(t,p){return t+Number(p.total||0);},0);
  o.total=tot;
  o.consumoSem=Math.round(tot/(base/7));
  o.repProm=rv.length?Math.round(tot/rv.length):(reps.length?Math.round(Number(reps[reps.length-1].total||0)):0);
  // dias entre pedidos: promedio de los intervalos (los que caen en la ventana)
  var gaps=[];for(var i=1;i<ps.length;i++){if(ps[i].fecha>=lim){var g=(new Date(ps[i].fecha)-new Date(ps[i-1].fecha))/864e5;if(g>0)gaps.push(g);}}
  if(gaps.length)o.cadaDias=Math.round(gaps.reduce(function(t,g){return t+g;},0)/gaps.length);
  // tendencia: ultimas 4 semanas contra las 4 anteriores
  var l4=sumarDias(today(),-28),l8=sumarDias(today(),-56);
  var a=reps.filter(function(p){return p.fecha>=l4;}).reduce(function(t,p){return t+Number(p.total||0);},0);
  var b=reps.filter(function(p){return p.fecha>=l8&&p.fecha<l4;}).reduce(function(t,p){return t+Number(p.total||0);},0);
  if(a||b)o.tend=b?Math.round((a-b)/b*100):100;
  return o;
}
function categoriaDe(c,st){
  if(!c||c.esP)return '';
  st=st||statsConsumo(c.id);
  if(clienteInactivo(c))return 'I';
  if(!st.pedidos){
    var fz=fechaFreezerPuesto(c.id);
    if(fz)return dias(fz)>Number(aj('clasDiasRevisar'))?'R':'N';
    return 'S';
  }
  if(st.sinPedir>Number(aj('clasDiasRevisar')))return 'R';
  if(!st.reps)return 'N';
  if(st.consumoSem>=Number(aj('clasMontoA'))&&st.cadaDias!==null&&st.cadaDias<=Number(aj('clasDiasA')))return 'A';
  return 'B';
}
// Frecuencia que tiene hoy en la semana tipo
function frecuenciaActual(cid){
  var vf=visitaFijaDe(cid);if(!vf.length)return '';
  return vf.some(function(x){return x.tipo==='Semanal';})?'Semanal':'Quincenal';
}
function clasificacion(lista){
  return (lista||D.cli).filter(function(c){return !c.esP&&!c.eliminado;}).map(function(c){
    var st=statsConsumo(c.id),k=categoriaDe(c,st);
    var fa=frecuenciaActual(c.id),fs=CATS[k].f;
    var cambio='';
    if(k==='A'&&fa==='Quincenal')cambio='Pasar a semanal';
    else if((k==='B'||k==='N'||k==='R')&&fa==='Semanal')cambio='Pasar a quincenal';
    else if((k==='A'||k==='B'||k==='N'||k==='R')&&!fa&&tieneFreezerNuestro(c.id))cambio='Sumar a la ruta';
    else if(k==='I'&&fa)cambio='Sacar de la ruta (solo WhatsApp)';
    return {c:c,st:st,k:k,cat:CATS[k],fAct:fa,fSug:fs,cambio:cambio,fz:tieneFreezerNuestro(c.id)};
  });
}
function chipCategoria(k,chico){
  var x=CATS[k];if(!x)return '';
  return '<span style="font-size:'+(chico?'10':'11')+'px;font-weight:800;padding:2px 8px;border-radius:10px;background:'+x.c+';color:#0b1220;white-space:nowrap">'+es(x.t)+'</span>';
}
function consumoFichaHTML(cid){
  var c=D.cli.find(function(x){return x.id===cid;});if(!c||c.esP)return '';
  var st=statsConsumo(cid),k=categoriaDe(c,st);
  var h='<div style="margin-bottom:8px;padding:8px 10px;border-radius:8px;background:var(--s1)">';
  h+='<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">'+chipCategoria(k)+'<span style="font-size:11px;color:var(--muted)">visita sugerida: <b>'+es(CATS[k].f)+'</b></span></div>';
  if(st.pedidos)h+='<div style="font-size:11px;color:var(--muted);line-height:1.6">Consumo <b style="color:var(--text)">'+plata(st.consumoSem)+'/semana</b> · reposición promedio '+plata(st.repProm)+(st.cadaDias!==null?' · pide cada '+st.cadaDias+' días':'')+' · último pedido hace '+st.sinPedir+' días'+(st.tend!==null?' · tendencia '+(st.tend>=0?'+':'')+st.tend+'%':'')+'</div>';
  else h+='<div style="font-size:11px;color:var(--muted)">Todavía sin pedidos registrados.</div>';
  return h+'</div>';
}
// ── Informe: clasificacion, ranking de puntos Sei Tu y cambios sugeridos ──
var _clasFiltro='';
function clasificacionHTML(){
  var cl=clasificacion(cliGlobal());
  var cnt={};cl.forEach(function(x){cnt[x.k]=(cnt[x.k]||0)+1;});
  var conRep=cl.filter(function(x){return x.st.consumoSem>0;}).sort(function(a,b){return b.st.consumoSem-a.st.consumoSem;});
  var totalSem=conRep.reduce(function(t,x){return t+x.st.consumoSem;},0);
  var fzR=conRep.filter(function(x){return x.fz;});
  var h='<div class="card"><div class="ct">CLASIFICACIÓN DE CLIENTES POR CONSUMO</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:10px">Automática con los pedidos del CRM. La carga inicial no cuenta como consumo. Últimas 12 semanas.</div>';
  h+='<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
  h+='<span class="fb'+(!_clasFiltro?' on':'')+'" onclick="_clasFiltro=\'\';renderGI()">Todos ('+cl.length+')</span>';
  Object.keys(CATS).forEach(function(k){if(cnt[k])h+='<span class="fb'+(_clasFiltro===k?' on':'')+'" onclick="_clasFiltro=\''+k+'\';renderGI()" style="border-color:'+CATS[k].c+'">'+es(CATS[k].t)+' ('+cnt[k]+')</span>';});
  h+='</div>';
  h+='<div class="sg" style="margin-bottom:10px"><div class="sb"><div class="sn" style="font-size:20px;color:var(--green)">'+plata(totalSem)+'</div><div class="sl2">Consumo semanal de la zona</div></div>';
  h+='<div class="sb"><div class="sn" style="font-size:20px;color:var(--cyan)">'+plata(fzR.length?Math.round(fzR.reduce(function(t,x){return t+x.st.consumoSem;},0)/fzR.length):0)+'</div><div class="sl2">Promedio por freezer</div></div></div>';
  // Ranking
  var lista=_clasFiltro?cl.filter(function(x){return x.k===_clasFiltro;}).sort(function(a,b){return b.st.consumoSem-a.st.consumoSem||(a.st.sinPedir||0)-(b.st.sinPedir||0);}):conRep;
  h+='<div style="font-size:12px;font-weight:800;margin:6px 0">'+(_clasFiltro?es(CATS[_clasFiltro].t):'Ranking de puntos Sei Tu (consumo semanal)')+'</div>';
  if(!lista.length)h+='<div class="empty">Nadie en esta categoría.</div>';
  lista.slice(0,60).forEach(function(x,i){
    var part=totalSem?Math.round(x.st.consumoSem/totalSem*100):0;
    h+='<div onclick="aFicha(\''+x.c.id+'\')" style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer">';
    h+='<span style="width:22px;font-size:12px;font-weight:800;color:var(--muted);text-align:right">'+(i+1)+'</span>';
    h+='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(x.c.nm)+(x.fz?' <span style="color:var(--green)">&#10052;</span>':'')+'</div>';
    h+='<div style="font-size:10px;color:var(--muted)">'+chipCategoria(x.k,true)+' '+(x.st.cadaDias!==null?'cada '+x.st.cadaDias+' d · ':'')+(x.st.sinPedir!==null?'último hace '+x.st.sinPedir+' d':'sin pedidos')+(x.fAct?' · ruta: '+x.fAct:'')+(x.st.tend!==null?' · '+(x.st.tend>=0?'&#9650;':'&#9660;')+Math.abs(x.st.tend)+'%':'')+'</div></div>';
    h+='<div style="text-align:right"><div style="font-size:13px;font-weight:800">'+plata(x.st.consumoSem)+'</div><div style="font-size:10px;color:var(--muted)">'+(part?part+'% de la zona':'/semana')+'</div></div></div>';
  });
  // Cambios sugeridos
  var camb=cl.filter(function(x){return x.cambio;});
  if(camb.length){
    h+='<div style="font-size:12px;font-weight:800;margin:14px 0 6px">Cambios de frecuencia sugeridos ('+camb.length+')</div>';
    camb.sort(function(a,b){return a.cat.o-b.cat.o;}).forEach(function(x){
      h+='<div style="font-size:12px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)"><b>'+es(x.c.nm)+'</b> '+chipCategoria(x.k,true)+' <span style="color:var(--orange);font-weight:700">'+es(x.cambio)+'</span><span style="color:var(--muted)"> · '+plata(x.st.consumoSem)+'/sem</span></div>';
    });
    h+='<button class="sm" onclick="abrirSemanaTipo()" style="margin-top:8px">Editar la semana tipo</button>';
  }
  h+='<button class="btn sec" onclick="exportarClasificacion()" style="margin:12px 0 0">Exportar a Excel</button>';
  h+='<div style="font-size:10px;color:var(--muted);margin-top:8px">A: reposición de '+plata(aj('clasMontoA'))+' o más por semana y pide cada '+aj('clasDiasA')+' días o menos → semanal. B: ya repone → quincenal. Nuevo: solo la carga inicial. Revisar: sin reponer hace más de '+aj('clasDiasRevisar')+' días. Inactivo: sin pedido hace más de '+diasRecaida()+' días. Los criterios se cambian en Config › Reglas y ajustes.</div>';
  return h+'</div>';
}
function exportarClasificacion(){
  if(typeof XLSX==='undefined'){toast('Necesita conexión para exportar','err');return;}
  var cl=clasificacion(cliGlobal()).sort(function(a,b){return a.cat.o-b.cat.o||b.st.consumoSem-a.st.consumoSem;});
  var rows=[['Cliente','Barrio','Vendedor','Freezer','Categoría','Consumo semanal','Reposición promedio','Pedidos','Reposiciones','Pide cada (días)','Días sin pedir','Tendencia 4 sem (%)','Frecuencia en la ruta','Frecuencia sugerida','Cambio sugerido']];
  cl.forEach(function(x){rows.push([x.c.nm,x.c.bar||'',x.c.vend||'',x.fz?'Sí':'No',x.cat.t,x.st.consumoSem,x.st.repProm,x.st.pedidos,x.st.reps,x.st.cadaDias===null?'':x.st.cadaDias,x.st.sinPedir===null?'':x.st.sinPedir,x.st.tend===null?'':x.st.tend,x.fAct||'',x.fSug,x.cambio]);});
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),'Clasificación');
  XLSX.writeFile(wb,'Clasificacion_clientes_'+today()+'.xlsx');
}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — MAPA: fondo claro y legible, plan B si fallan los mosaicos,
// y reacomodo cuando la pantalla termina de mostrarse
// ══════════════════════════════════════════════════════════════════════
// v9.24: oscuro en alta definicion (mosaicos dobles: letras y calles mas nitidas y un poco
// mas grandes, con mas brillo y contraste) y calles de OpenStreetMap. Se saco el claro.
// v9.25: el oscuro sale de las mismas imagenes de OpenStreetMap (las que cargan bien),
// invertidas a colores oscuros. El servidor anterior (CARTO) fallaba en esta conexion.
var CAPAS_MAPA={
  oscuro:{n:'Oscuro',url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',att:'&copy; OpenStreetMap',sub:'',cls:'tl-oscuro'},
  osm:{n:'Calles (OpenStreetMap)',url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',att:'&copy; OpenStreetMap',sub:''}
};
function estiloMapa(){try{var e=localStorage.getItem('jmapaEstilo');return CAPAS_MAPA[e]?e:'oscuro';}catch(e){return 'oscuro';}}
function estiloTilesOscuros(){
  if(document.getElementById('tlOscuroCss'))return;
  var st=document.createElement('style');st.id='tlOscuroCss';
  st.textContent='.tl-oscuro{filter:invert(1) hue-rotate(180deg) brightness(0.95) contrast(0.92) saturate(0.55)}';
  document.head.appendChild(st);
}
function capaBase(estilo){
  var c=CAPAS_MAPA[estilo]||CAPAS_MAPA.oscuro;
  var o={attribution:c.att,maxZoom:20,keepBuffer:4,updateWhenIdle:false};
  if(c.sub)o.subdomains=c.sub;
  if(c.hd){o.tileSize=512;o.zoomOffset=-1;o.minZoom=1;}
  if(c.cls){o.className=c.cls;estiloTilesOscuros();}
  return L.tileLayer(c.url,o);
}
function ponerCapasMapa(mapa){
  var capas={},act=estiloMapa();
  Object.keys(CAPAS_MAPA).forEach(function(k){capas[CAPAS_MAPA[k].n]=capaBase(k);capas[CAPAS_MAPA[k].n]._estilo=k;});
  var base=capas[CAPAS_MAPA[act].n];base.addTo(mapa);
  if(L.control&&L.control.layers)L.control.layers(capas,null,{position:'topright',collapsed:true}).addTo(mapa);
  mapa.on&&mapa.on('baselayerchange',function(e){try{localStorage.setItem('jmapaEstilo',e.layer._estilo);}catch(x){}});
  // Plan B: si el servidor de mosaicos falla seguido, pasa solo a OpenStreetMap
  var errores=0,cambiado=false;
  if(base.on)base.on('tileerror',function(){
    errores++;
    if(errores>=6&&!cambiado&&act!=='osm'){cambiado=true;try{mapa.removeLayer(base);capas[CAPAS_MAPA.osm.n].addTo(mapa);}catch(x){}}
  });
  return base;
}
function asegurarMapaVisible(mapa){
  if(!mapa)return;
  [150,500,1200].forEach(function(t,i){
    setTimeout(function(){
      try{
        mapa.invalidateSize();
        if(mapa._ajustar&&mapa._ultBounds&&mapa._ultBounds.length){mapa.fitBounds(mapa._ultBounds,{padding:[35,35],maxZoom:15});if(i===2)mapa._ajustar=false;}
      }catch(e){}
    },t);
  });
}
function observarTamanoMapa(mapa,contId){
  try{
    var el=document.getElementById(contId);
    if(el&&typeof ResizeObserver!=='undefined'){new ResizeObserver(function(){try{mapa.invalidateSize();}catch(e){}}).observe(el);}
  }catch(e){}
}
// ══════════════════════════════════════════════════════════════════════
// v9.23 — ENVIAR EL PEDIDO POR WHATSAPP
// ══════════════════════════════════════════════════════════════════════
function enviarPedidoWA(){
  if(!controlarFormaVenta())return;
  var el=document.getElementById('pedTxt');
  var txt=el?(el.value||''):textoFabrica();
  if(!txt.trim()){toast('Cargá el pedido primero','err');return;}
  var num=String(aj('waPedidos')||'').replace(/\D/g,'');
  window.open('https://wa.me/'+(num||'')+'?text='+encodeURIComponent(txt),'_blank');
  if(!pedActual.editId)toast('Acordate de tocar "Guardar pedido"','ok');
}

// Por unica vez: los clientes que la regla vieja mando a prospecto (tenian freezer
// o ya habian comprado) vuelven a ser clientes; si no piden, quedan inactivos.
function restaurarClientesDeLaRegla(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.clientesInactivosV)||0)>=1)return;
  var n=0;
  D.cli.forEach(function(c){
    if(!c.esP||c.eliminado)return;
    if(SA.indexOf(c.etapaEmbudo)>=0)return;
    var compro=!!c.uv||D.ped.some(function(p){return p.cid===c.id&&pedidoEntregado(p);});
    if(!tieneFreezerNuestro(c.id)&&!compro)return;
    var ant=c.etapaEmbudo||'';
    c.esP=false;c.etapaEmbudo='Cliente Activo';c._modBy='Sistema';c._modAt=new Date().toISOString();
    fsSetContacto(c);
    logEvento('etapa',c.id,c.nm,'Vuelve a cliente (la regla de los '+diasRecaida()+' días ya no lo pasa a prospecto)',ant,'Cliente Activo');
    n++;
  });
  D.cfg.clientesInactivosV=1;fsSetConfig({clientesInactivosV:1});
  if(n)toast(n+' cliente'+(n>1?'s':'')+' con freezer o compras volvieron a ser clientes','ok');
}

// ══════════════════════════════════════════════════════════════════════
// v9.24 — USUARIOS A PRUEBA DE FALLAS
// Cada usuario del CRM se reconoce por el email de su ficha y, desde su
// primer ingreso, tambien por su identificador de cuenta (uid). Al entrar se
// completan solos los datos que falten. En Config > Usuarios se ve el email de
// cada uno, se avisa si falta y se puede corregir.
// ══════════════════════════════════════════════════════════════════════
function buscarUsuarioDeCuenta(fbUser){
  var mail=(fbUser.email||'').toLowerCase(),uid=fbUser.uid||'';
  return D.usrs.find(function(x){return uid&&x.uid===uid;})||
         D.usrs.find(function(x){return x.email&&x.email.toLowerCase()===mail;})||
         D.usrs.find(function(x){return EMAILS_USUARIOS[x.u]&&EMAILS_USUARIOS[x.u].toLowerCase()===mail;})||null;
}
// Guarda en la ficha el email y el uid con los que entro, para que nunca dependa de nada escrito en el codigo
function completarFichaUsuario(usr,fbUser){
  var mail=(fbUser.email||'').toLowerCase(),uid=fbUser.uid||'',cambio=false;
  if(mail&&(usr.email||'').toLowerCase()!==mail){usr.email=mail;cambio=true;}
  if(uid&&usr.uid!==uid){usr.uid=uid;cambio=true;}
  if(cambio){try{fsSetUsuario(usr);}catch(e){}}
}
function editarEmailUsuario(uid2){
  if(!D.user||D.user.r!=='admin'){toast('Solo el administrador','err');return;}
  var u=D.usrs.find(function(x){return x.id==uid2;});if(!u)return;
  var h='<div style="font-size:14px;margin-bottom:6px"><b>'+es(u.n)+'</b> <span style="color:var(--muted)">@'+es(u.u)+'</span></div>';
  h+='<div style="font-size:12px;color:var(--muted);margin-bottom:10px">Tiene que ser <b>el mismo email</b> con el que entra (el de su cuenta). Si no coincide, al entrar le dice "no tiene permisos".</div>';
  h+='<input class="fi" id="edMail" type="email" autocapitalize="none" value="'+es(u.email||EMAILS_USUARIOS[u.u]||'')+'" placeholder="email@ejemplo.com">';
  h+='<button class="btn" onclick="guardarEmailUsuario(\''+uid2+'\')" style="margin:6px 0 0">Guardar</button>';
  oMod('Email del usuario',h);
}
function guardarEmailUsuario(uid2){
  var u=D.usrs.find(function(x){return x.id==uid2;});if(!u)return;
  var m=((document.getElementById('edMail')||{}).value||'').trim().toLowerCase();
  if(m.indexOf('@')<1||m.indexOf('.')<0){toast('El email no es válido','err');return;}
  if(D.usrs.some(function(x){return x.id!=u.id&&(x.email||'').toLowerCase()===m;})){toast('Ese email ya es de otro usuario','err');return;}
  u.email=m;delete u.uid;   // el uid se vuelve a completar en su proximo ingreso
  fsSetUsuario(u);
  logEvento('usuario','','','Email de '+u.n+' corregido','','');
  cMod();renderGCfg();toast('Listo: '+u.n+' ya puede entrar con '+m,'ok');
}
function estadoUsuarioHTML(u){
  var mail=u.email||EMAILS_USUARIOS[u.u]||'';
  if(!mail)return '<div style="font-size:11px;color:var(--red);font-weight:700">Sin email: no puede entrar. Tocá "Email".</div>';
  return '<div style="font-size:11px;color:var(--muted)">'+es(mail)+(u.uid?' <span style="color:var(--green)">&#10003; vinculado</span>':' <span style="color:var(--orange)">· se vincula en su próximo ingreso</span>')+'</div>';
}
// ══════════════════════════════════════════════════════════════════════
// v9.24 — INFORME POR BARRIO
// Que barrio factura mas, cuanto rinde cada uno y a cual darle atencion.
// Usa lo ENTREGADO en el periodo elegido (igual que el resto de los informes).
// ══════════════════════════════════════════════════════════════════════
var _barrioInf='';
function datosBarrios(per){
  var cli=cliGlobal(),cl=clasificacion(cli),catDe={};
  cl.forEach(function(x){catDe[x.c.id]=x;});
  var ent=pedidosEntregadosEn(pedidosAlcanceAdmin(),per.desde,per.hasta);
  var B={};
  function b(c){
    var k=normTxt(c.bar||'')||'(sin barrio)';
    if(!B[k])B[k]={k:k,n:c.bar||'(sin barrio)',cli:0,act:0,inac:0,rev:0,fz:0,pros:0,fact:0,ped:0,sem:0,ids:[]};
    return B[k];
  }
  cli.forEach(function(c){
    var x=b(c);x.ids.push(c.id);
    if(c.esP){if(SA.indexOf(c.etapaEmbudo)<0)x.pros++;return;}
    x.cli++;
    var k=catDe[c.id];
    if(k){if(k.k==='I')x.inac++;else x.act++;if(k.k==='R')x.rev++;x.sem+=k.st.consumoSem;if(k.fz)x.fz++;}
  });
  var cidBar={};cli.forEach(function(c){cidBar[c.id]=normTxt(c.bar||'')||'(sin barrio)';});
  ent.forEach(function(p){var k=cidBar[p.cid];if(!k||!B[k])return;B[k].fact+=Number(p.total||0);B[k].ped++;});
  return Object.keys(B).map(function(k){return B[k];});
}
function barriosHTML(per){
  var L=datosBarrios(per).filter(function(x){return x.cli||x.pros;});
  var tot=L.reduce(function(t,x){return t+x.fact;},0);
  L.sort(function(a,b){return b.fact-a.fact||b.sem-a.sem||b.cli-a.cli;});
  var h='<div class="card"><div class="ct">POR BARRIO</div>';
  h+='<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Facturado = pedidos entregados en el período elegido arriba'+(gVendSel?' (vendedor: '+es(gVendSel)+')':'')+'. Consumo semanal = últimas 12 semanas.</div>';
  h+='<select onchange="_barrioInf=this.value;renderGI()" style="width:100%;background:var(--s2);border:1px solid var(--border);color:var(--text);border-radius:20px;padding:8px 12px;font-size:12px;font-weight:600;margin-bottom:10px"><option value="">Todos los barrios (ranking)</option>';
  L.slice().sort(function(a,b){return a.n.localeCompare(b.n);}).forEach(function(x){h+='<option value="'+es(x.k)+'"'+(_barrioInf===x.k?' selected':'')+'>'+es(x.n)+'</option>';});
  h+='</select>';
  if(_barrioInf){
    var x=L.find(function(z){return z.k===_barrioInf;});
    if(!x){_barrioInf='';return barriosHTML(per);}
    var pos=L.indexOf(x)+1;
    h+='<div class="sg" style="margin-bottom:10px">';
    h+='<div class="sb"><div class="sn" style="font-size:20px;color:var(--green)">'+plata(x.fact)+'</div><div class="sl2">Facturado · #'+pos+' de '+L.length+'</div></div>';
    h+='<div class="sb"><div class="sn" style="font-size:20px;color:var(--cyan)">'+plata(x.sem)+'</div><div class="sl2">Consumo semanal</div></div>';
    h+='<div class="sb"><div class="sn" style="font-size:20px">'+x.cli+'</div><div class="sl2">Clientes ('+x.fz+' con freezer)</div></div>';
    h+='<div class="sb"><div class="sn" style="font-size:20px;color:var(--purple)">'+x.pros+'</div><div class="sl2">Prospectos abiertos</div></div>';
    h+='</div>';
    var det=clasificacion(cliGlobal().filter(function(c){return (normTxt(c.bar||'')||'(sin barrio)')===x.k;})).sort(function(a,b){return b.st.consumoSem-a.st.consumoSem;});
    det.forEach(function(d){
      h+='<div onclick="aFicha(\''+d.c.id+'\')" style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer"><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">'+es(d.c.nm)+(d.fz?' <span style="color:var(--green)">&#10052;</span>':'')+'</div><div style="font-size:10px">'+chipCategoria(d.k,true)+' <span style="color:var(--muted)">'+(d.st.sinPedir!==null?'último pedido hace '+d.st.sinPedir+' d':'sin pedidos')+'</span></div></div><div style="font-size:13px;font-weight:800">'+plata(d.st.consumoSem)+'<span style="font-size:10px;color:var(--muted);font-weight:600">/sem</span></div></div>';
    });
    var pr=cliGlobal().filter(function(c){return c.esP&&SA.indexOf(c.etapaEmbudo)<0&&(normTxt(c.bar||'')||'(sin barrio)')===x.k;});
    if(pr.length)h+='<div style="font-size:12px;margin-top:10px"><b>Prospectos abiertos:</b> '+pr.map(function(c){return '<span onclick="aFicha(\''+c.id+'\')" style="cursor:pointer;text-decoration:underline">'+es(c.nm)+'</span> <span style="color:'+(EC[c.etapaEmbudo]||'var(--muted)')+'">('+es(c.etapaEmbudo)+')</span>';}).join(', ')+'</div>';
    return h+'</div>';
  }
  // Ranking
  h+='<div style="display:grid;grid-template-columns:22px 1fr auto;gap:2px 8px;font-size:12px;align-items:center">';
  L.forEach(function(x,i){
    var part=tot?Math.round(x.fact/tot*100):0;
    h+='<span style="color:var(--muted);font-weight:800;text-align:right">'+(i+1)+'</span>';
    h+='<div onclick="_barrioInf=\''+es(x.k).replace(/'/g,"\\'")+'\';renderGI()" style="cursor:pointer;padding:5px 0"><div style="font-weight:700">'+es(x.n)+'</div><div style="font-size:10px;color:var(--muted)">'+x.cli+' cliente'+(x.cli!==1?'s':'')+(x.fz?' · '+x.fz+' freezer'+(x.fz!==1?'s':''):'')+(x.inac?' · <span style="color:var(--orange)">'+x.inac+' inactivo'+(x.inac!==1?'s':'')+'</span>':'')+(x.pros?' · '+x.pros+' prospecto'+(x.pros!==1?'s':''):'')+'</div>';
    h+='<div style="height:4px;background:var(--s2);border-radius:2px;margin-top:3px"><div style="height:4px;width:'+Math.max(part,x.fact?2:0)+'%;background:var(--green);border-radius:2px"></div></div></div>';
    h+='<div style="text-align:right"><div style="font-weight:800">'+plata(x.fact)+'</div><div style="font-size:10px;color:var(--muted)">'+(part?part+'%':'')+(x.sem?' · '+plata(x.sem)+'/sem':'')+'</div></div>';
  });
  h+='</div>';
  // A cual darle atencion
  var at=[];
  L.forEach(function(x){
    if(x.inac>=2||(x.cli&&x.inac/x.cli>=0.4&&x.inac))at.push({x:x,m:x.inac+' cliente'+(x.inac!==1?'s':'')+' inactivo'+(x.inac!==1?'s':'')+' de '+x.cli+': ir a recuperarlos',o:1});
    else if(x.rev)at.push({x:x,m:x.rev+' freezer'+(x.rev!==1?'s':'')+' sin reponer hace más de '+aj('clasDiasRevisar')+' días',o:2});
    if(x.pros>=3&&x.cli<=2)at.push({x:x,m:x.pros+' prospectos abiertos y '+x.cli+' cliente'+(x.cli!==1?'s':'')+': zona para prospectar y cerrar',o:3});
    if(x.fz&&x.sem/x.fz<Number(aj('clasMontoA'))/3&&x.cli>=2)at.push({x:x,m:'rinde poco por freezer ('+plata(Math.round(x.sem/x.fz))+'/sem): revisar exhibición y surtido',o:4});
  });
  if(at.length){
    h+='<div style="font-size:12px;font-weight:800;margin:14px 0 6px">Barrios para darles atención</div>';
    at.sort(function(a,b){return a.o-b.o;}).slice(0,10).forEach(function(a){
      h+='<div onclick="_barrioInf=\''+es(a.x.k).replace(/'/g,"\\'")+'\';renderGI()" style="font-size:12px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer"><b>'+es(a.x.n)+'</b> <span style="color:var(--orange)">'+a.m+'</span></div>';
    });
  }
  h+='<button class="btn sec" onclick="exportarBarrios()" style="margin:12px 0 0">Exportar barrios a Excel</button>';
  return h+'</div>';
}
function exportarBarrios(){
  if(typeof XLSX==='undefined'){toast('Necesita conexión para exportar','err');return;}
  var per=getPerInf();
  var L=datosBarrios(per).filter(function(x){return x.cli||x.pros;}).sort(function(a,b){return b.fact-a.fact;});
  var rows=[['Barrio','Facturado ('+per.desde+' a '+per.hasta+')','Pedidos entregados','Consumo semanal','Clientes','Activos','Inactivos','Con freezer','Para revisar','Prospectos abiertos']];
  L.forEach(function(x){rows.push([x.n,x.fact,x.ped,x.sem,x.cli,x.act,x.inac,x.fz,x.rev,x.pros]);});
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),'Barrios');
  XLSX.writeFile(wb,'Barrios_'+today()+'.xlsx');
}
// ══════════════════════════════════════════════════════════════════════
// v9.24 — WhatsApp: siempre se puede elegir el chat; si hay uno fijo, boton directo
// ══════════════════════════════════════════════════════════════════════
function enviarPedidoWAElegir(){
  if(!controlarFormaVenta())return;
  var el=document.getElementById('pedTxt');
  var txt=el?(el.value||''):textoFabrica();
  if(!txt.trim()){toast('Cargá el pedido primero','err');return;}
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
  if(!pedActual.editId)toast('Acordate de tocar "Guardar pedido"','ok');
}

// ═════════════════════════════════════════════════════════════════════
// v9.27 — BARRIOS UNIFICADOS
// "Bo.General Paz", "B° Gral. Paz" y "general paz" son el mismo barrio.
// Cada barrio tiene una sola forma de escribirse: la de la lista, sin el "Bo."
// y con sus tildes. Se corrige al cargar los datos, al guardar un contacto y,
// una vez, en la base (lo hace el admin al entrar).
// ═════════════════════════════════════════════════════════════════════
var ARG_BARRIOS_ORIG=ARG_BARRIOS.slice();
var BARRIO_ALIAS={'nuevocordoba':'nuevacordoba'};
var _canonB=null,_extraB={};
var _PALABRAS_CHICAS={de:1,del:1,la:1,las:1,los:1,el:1,y:1};
function sinPrefijoBarrio(s){
  return String(s||'').trim().replace(/^(barrio\s+|bario\s+|b[o°º]\.\s*|b[o°º]\s+|b\.\s*|b\s+|[°º]\s*)/i,'').trim();
}
function idBarrio(s){
  var t=String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  t=t.replace(/[º°]/g,'o ').replace(/[^a-z0-9]+/g,' ').trim();
  t=t.replace(/^(barrio|bario|bo|b)\s+/,'');
  t=t.replace(/\bgral\b/g,'general').replace(/\bpque\b/g,'parque').replace(/\bnva\b/g,'nueva').replace(/\bsta\b/g,'santa').replace(/\bsto\b/g,'santo');
  t=t.replace(/\s+/g,'');
  return BARRIO_ALIAS[t]||t;
}
function etiquetaBarrio(s){
  var t=sinPrefijoBarrio(s).replace(/\s+/g,' ');
  t=t.replace(/\bGral\.?(?=\s)/gi,'General').replace(/\bPque\.?(?=\s)/gi,'Parque');
  return t.split(' ').map(function(w,i){
    var lw=w.toLocaleLowerCase('es');
    if(i>0&&_PALABRAS_CHICAS[lw])return lw;
    return lw.charAt(0).toLocaleUpperCase('es')+lw.slice(1);
  }).join(' ');
}
function _puntajeEtiq(l){return (l.normalize('NFD').match(/[̀-ͯ]/g)||[]).length;}
function mapaCanonBarrios(){
  if(_canonB)return _canonB;
  _canonB={};
  ARG_BARRIOS_ORIG.forEach(function(n){
    var k=idBarrio(n);if(!k)return;
    var l=etiquetaBarrio(n),p=_canonB[k];
    if(!p||_puntajeEtiq(l)>_puntajeEtiq(p))_canonB[k]=l;
  });
  return _canonB;
}
function canonBarrio(s){
  var t=String(s||'').trim();if(!t)return '';
  var k=idBarrio(t);if(!k)return '';
  return mapaCanonBarrios()[k]||_extraB[k]||etiquetaBarrio(t);
}
function mismoBarrio(a,b){var x=idBarrio(a);return x!==''&&x===idBarrio(b);}
// Corre cada vez que bajan los contactos: unifica en memoria y anota el valor
// viejo (_barOrig, no se guarda) para que el admin lo corrija en la base.
function unificarBarriosEnMemoria(){
  var canon=mapaCanonBarrios(),extra={};
  D.cli.forEach(function(c){
    var t=String(c.bar||'').trim();if(!t)return;
    var k=idBarrio(t);if(!k||canon[k])return;
    var l=etiquetaBarrio(t);
    if(!extra[k]||_puntajeEtiq(l)>_puntajeEtiq(extra[k]))extra[k]=l;
  });
  _extraB=extra;
  D.cli.forEach(function(c){
    if(c.bar===undefined||c.bar===null)return;
    var n=canonBarrio(c.bar);
    if(n!==c.bar){if(c._barOrig===undefined)c._barOrig=c.bar;c.bar=n;}
  });
}
function listaBarriosUnica(){
  var vis={},out=[];
  ARG_BARRIOS_ORIG.map(canonBarrio).forEach(function(b){var k=idBarrio(b);if(k&&!vis[k]){vis[k]=1;out.push(b);}});
  return out.sort(function(a,b){return a.localeCompare(b,'es');});
}
ARG_BARRIOS=listaBarriosUnica();
function unificarZonasPorDia(z){
  var out={},cambio=false;
  Object.keys(z||{}).forEach(function(k){
    var v=z[k];
    if(!Array.isArray(v)){out[k]=v;return;}
    var vis={},arr=[];
    v.forEach(function(b){var cb=canonBarrio(b),id=idBarrio(cb);if(!id||vis[id])return;vis[id]=1;arr.push(cb);});
    if(JSON.stringify(arr)!==JSON.stringify(v))cambio=true;
    out[k]=arr;
  });
  return {z:out,cambio:cambio};
}
function migrarBarrios(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  var n=0;
  D.cli.forEach(function(c){
    if(c._barOrig===undefined)return;
    var ant=c._barOrig;delete c._barOrig;
    if(ant===c.bar)return;
    fsSetContacto(c);n++;
  });
  var r=unificarZonasPorDia(D.cfg.zonasPorDia);
  if(r.cambio){D.cfg.zonasPorDia=r.z;fsSetConfig({zonasPorDia:r.z});}
  if(n||r.cambio){
    logEvento('sistema','','','Barrios unificados: '+n+' contacto'+(n===1?'':'s')+(r.cambio?' y las zonas de la ruta':''),'','');
    if(n)toast(n+' contacto'+(n===1?'':'s')+' con el barrio escrito distinto quedaron unificados','ok');
  }
}

// ═════════════════════════════════════════════════════════════════════
// v9.27 — BUSCADOR EN DEUDORES
// ═════════════════════════════════════════════════════════════════════
var gDeuQ='';
function filtrarListaDeudores(lista,q){
  q=normTxt(q);if(!q)return lista;
  return lista.filter(function(d){
    var c=d.c||{};
    return [c.nm,c.fan,c.bar,c.dir,c.tel,c.vend].some(function(x){return normTxt(x).indexOf(q)>=0;});
  });
}
function deudoresListaHTML(lista){
  var f=filtrarListaDeudores(lista,gDeuQ),h='';
  if(gDeuQ)h+='<div style="font-size:11px;color:var(--muted);margin:2px 0 6px">'+f.length+' de '+lista.length+' deudor'+(lista.length===1?'':'es')+' · '+plata(f.reduce(function(t,d){return t+d.saldo;},0))+'</div>';
  if(!f.length)return h+'<div class="empty">Ningún deudor coincide con "'+es(gDeuQ)+'".</div>';
  agruparPorBarrio(f).forEach(function(g){
    var totB=g.items.reduce(function(t,d){return t+d.saldo;},0);
    h+=sepHTML('deu:'+g.barrio,{t:'&#128205; '+es(g.barrio),n:g.items.length,x:'<span style="font-size:12px;color:var(--red);font-weight:800">'+plata(totB)+'</span>'});
    g.items.forEach(function(it){h+=tarjetaDeudor(it,'tab');});
  });
  return h;
}
function buscarDeudores(v){
  gDeuQ=v||'';
  var el=document.getElementById('deuLista');
  if(el)el.innerHTML=deudoresListaHTML(deudores());
  var x=document.getElementById('deuQx');if(x)x.style.display=gDeuQ?'':'none';
}
function limpiarBuscarDeudores(){
  var i=document.getElementById('deuQ');if(i){i.value='';i.focus();}
  buscarDeudores('');
}

// ═════════════════════════════════════════════════════════════════════
// v10.1 — SEPARADORES PLEGABLES
// Todas las líneas divisorias de las listas (Ronda, barrios, días, turnos)
// son más grandes y se pueden plegar: tocando el separador se ocultan o se
// muestran los que están debajo. Cada equipo recuerda qué dejó plegado.
// Funciona sobre los elementos hermanos que siguen al separador, hasta el
// próximo separador o una marca de fin (.sep-fin).
// ═════════════════════════════════════════════════════════════════════
var _sepEst=null;
function sepEstado(){if(!_sepEst)_sepEst=lg('jsepPleg',{})||{};return _sepEst;}
function sepHTML(key,o){
  o=o||{};
  var col=o.c||'var(--cyan)';
  var h='<div class="sep-plg" data-sep="'+es(key)+'" onclick="togSep(this)" style="display:flex;align-items:center;gap:10px;margin:'+(o.m||'16px 0 10px')+';padding:11px 12px;border-radius:10px;background:var(--s1);border:1px solid var(--border);border-left:5px solid '+col+';cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent">';
  h+='<span class="sep-ch" style="font-size:12px;color:'+col+';display:inline-block;width:12px;transition:transform .15s">&#9660;</span>';
  h+='<span style="font-size:13.5px;font-weight:800;color:'+col+';text-transform:'+(o.tt||'uppercase')+';letter-spacing:.4px;min-width:0">'+(o.t||'')+'</span>';
  if(o.n!==undefined&&o.n!==null)h+='<span style="font-size:11px;font-weight:800;color:'+col+';border:1px solid '+col+';border-radius:10px;padding:1px 8px">'+o.n+'</span>';
  if(o.x)h+=o.x;
  h+='<span style="flex:1"></span>';
  h+='<span class="sep-oc" style="font-size:10px;color:var(--muted);display:none">plegado</span>';
  if(o.r)h+=o.r;
  h+='</div>';
  return h;
}
function sepFinHTML(){return '<div class="sep-fin"></div>';}
function aplicarSep(el){
  var k=el.getAttribute('data-sep'),pleg=!!sepEstado()[k];
  var n=el.nextElementSibling;
  while(n&&!n.classList.contains('sep-plg')&&!n.classList.contains('sep-fin')){
    n.classList.toggle('sep-hid',pleg);
    n=n.nextElementSibling;
  }
  var ch=el.querySelector('.sep-ch');if(ch)ch.style.transform=pleg?'rotate(-90deg)':'';
  var oc=el.querySelector('.sep-oc');if(oc)oc.style.display=pleg?'':'none';
}
function togSep(el){
  var k=el.getAttribute('data-sep'),st=sepEstado();
  if(st[k])delete st[k];else st[k]=1;
  ls('jsepPleg',st);
  aplicarSep(el);
}
function aplicarTodosSep(root){
  var els=(root||document).querySelectorAll('.sep-plg');
  for(var i=0;i<els.length;i++)aplicarSep(els[i]);
}
(function(){
  try{
    var st=document.createElement('style');st.textContent='.sep-hid{display:none!important}.sep-plg:active{opacity:.8}';
    document.head.appendChild(st);
    var pend=false;
    var mo=new MutationObserver(function(){
      if(pend)return;pend=true;
      (window.requestAnimationFrame||setTimeout)(function(){pend=false;aplicarTodosSep();});
    });
    mo.observe(document.body||document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();

// ═════════════════════════════════════════════════════════════════════
// v10.1 — CATÁLOGO Y LISTA DE PRECIOS DEL 04/12/2026
// Pasa al catálogo guardado los precios, las cajas y los sabores exactos del
// catálogo 2026-2027, con nombres y abreviaturas que no se presten a confusión
// al pasar el pedido. Lo corre una sola vez el admin. Los productos que agregó
// Jorge por su cuenta (que no están en la lista) se conservan al final.
// Los sabores viejos quedan en "ant" para que los pedidos ya guardados se
// sigan pudiendo abrir y editar.
// ═════════════════════════════════════════════════════════════════════
function migrarPreciosDic26(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.preciosDic26)||0)>=1)return;
  var ps=D.cfg.productos;
  if(!ps||!ps.length){D.cfg.preciosDic26=1;fsSetConfig({preciosDic26:1});return;}
  var idsDef={};PRODUCTOS_DEF.forEach(function(p){idsDef[p.id]=1;});
  var porId={};ps.forEach(function(p){porId[p.id]=p;});
  var subieron=0,nuevos=[];
  var lista=PRODUCTOS_DEF.map(function(d){
    var v=porId[d.id];
    if(!v)nuevos.push(d.n);
    else if(Number(v.p||0)!==d.p)subieron++;
    return JSON.parse(JSON.stringify(d));
  });
  var propios=ps.filter(function(p){return !idsDef[p.id];});
  lista=lista.concat(propios);
  D.cfg.productos=lista;D.cfg.preciosDic26=1;
  fsSetConfig({productos:lista,preciosDic26:1});
  logEvento('sistema','','','Lista de precios 04/12/2026: '+subieron+' precios actualizados'+(nuevos.length?', nuevos: '+nuevos.join(', '):''),'','');
  toast('Catálogo y precios actualizados a la lista del 04/12/2026'+(nuevos.length?' · '+nuevos.length+' producto'+(nuevos.length>1?'s':'')+' nuevo'+(nuevos.length>1?'s':''):''),'ok');
}

// ═════════════════════════════════════════════════════════════════════
// v10.2 — FORMAS DE VENTA
// Algunos productos solo se venden en un formato (caja surtida armada, caja
// cerrada, completar la caja, o cantidades fijas por unidad). La regla vive en
// el producto (campo fv) y se controla al cargar el pedido: no deja guardar ni
// enviar un pedido que no respeta el formato.
//   fv.t = 'combo'     caja armada con composición fija (solo cajas enteras)
//          'caja'      solo caja cerrada
//          'completar' sabores a elección, el total suelto completa cajas
//          'unidades'  por unidad, solo las cantidades de fv.permitidos (+ cajas)
// ═════════════════════════════════════════════════════════════════════
function fvDe(p){return (p&&p.fv&&p.fv.t)?p.fv:null;}
function fvTexto(p){var f=fvDe(p);return f?(f.txt||''):'';}
function cantProducto(p){
  var cajas=0,sueltos=0,porSab=[];
  (p.sab||[]).forEach(function(sb,i){
    var k=p.id+'|'+i,q=Number(pedActual.items[k]||0),f=Number((pedActual.frac&&pedActual.frac[k])||0);
    cajas+=q;sueltos+=f;porSab.push({s:sb.s,q:q,f:f});
  });
  return {cajas:cajas,sueltos:sueltos,porSab:porSab};
}
function erroresFormaVenta(){
  var err=[];
  productos().forEach(function(p){
    var f=fvDe(p);if(!f)return;
    var c=cantProducto(p);if(!c.cajas&&!c.sueltos)return;
    var fq=fracDe(p),nm=p.n;
    if(f.t==='combo'||f.t==='caja'){
      if(c.sueltos)err.push(nm+': se vende solo por caja '+(f.t==='combo'?'surtida armada':'cerrada')+'. Pasá los sueltos a cajas.');
    }else if(f.t==='completar'&&fq){
      var r=c.sueltos%fq.fr;
      if(r)err.push(nm+': los sueltos suman '+c.sueltos+' '+plu(fq.fu,c.sueltos)+'. Faltan '+(fq.fr-r)+' para completar la caja de '+fq.fr+'.');
    }else if(f.t==='unidades'){
      var ok=(f.permitidos||[]).concat([0]);
      c.porSab.forEach(function(x){
        if(ok.indexOf(x.f)<0)err.push(nm+': por unidad se venden '+(f.permitidos||[]).join(' o ')+' (o la caja de '+(fq?fq.fr:'')+'). Lleva '+x.f+'.');
      });
    }
  });
  return err;
}
function erroresFormaVentaHTML(){
  var e=erroresFormaVenta();if(!e.length)return '';
  return '<div style="text-align:left;margin:0 0 8px;padding:8px 10px;border-radius:8px;border:1px solid var(--red);background:rgba(248,113,113,.08);font-size:11.5px;color:var(--red)"><b>Formato de venta no permitido</b><br>'+e.map(es).join('<br>')+'</div>';
}
function controlarFormaVenta(){
  var e=erroresFormaVenta();
  if(e.length){toast(e[0],'err');var el=document.getElementById('pedTotal');if(el)el.scrollIntoView({block:'center'});return false;}
  return true;
}
function productoVisibleEnPedido(p){
  if(p.baja)return false;
  if(!p.oculto)return true;
  return (p.sab||[]).some(function(sb,i){var k=p.id+'|'+i;return pedActual.items[k]||(pedActual.frac&&pedActual.frac[k]);});
}
function formasVentaHTML(){
  var ps=productos().filter(function(p){return fvDe(p)&&!p.baja;});
  if(!ps.length)return '';
  var h='<div class="card"><div class="ct">FORMAS DE VENTA</div><div style="font-size:11.5px;color:var(--muted);margin-bottom:8px">Estos productos solo se venden así. El pedido no se puede guardar ni enviar en otro formato.</div>';
  ps.forEach(function(p){h+='<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:12.5px"><b>'+es(p.n)+'</b><br><span style="color:var(--muted)">'+es(fvTexto(p))+'</span></div>';});
  var oc=productos().filter(function(p){return p.oculto&&!p.baja;});
  if(oc.length)h+='<div style="font-size:11px;color:var(--muted);margin-top:8px">No se venden sueltos (quedan para los pedidos viejos): '+oc.map(function(p){return es(p.n);}).join(', ')+'.</div>';
  return h+'</div>';
}
// Lo aplica una vez el admin sobre el catálogo guardado.
function migrarFormasVenta(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.formasVentaV)||0)>=1)return;
  var ps=D.cfg.productos;
  if(!ps||!ps.length){D.cfg.formasVentaV=1;fsSetConfig({formasVentaV:1});return;}
  var def={};PRODUCTOS_DEF.forEach(function(p){def[p.id]=p;});
  var ids=['i12','i17','p14','p20','p23','p01','p02','p04','p05','p07','p11','p12'];
  ps=ps.map(function(p){
    if(ids.indexOf(p.id)<0||!def[p.id])return p;
    var d=def[p.id],n=JSON.parse(JSON.stringify(p));
    ['fv','fr','fu','oculto'].forEach(function(k){if(d[k]!==undefined)n[k]=d[k];else delete n[k];});
    if(p.id==='i17')n.sab=JSON.parse(JSON.stringify(d.sab));
    return n;
  });
  var tiene={};ps.forEach(function(p){tiene[p.id]=1;});
  var nuevos=PRODUCTOS_DEF.filter(function(p){return /^c0/.test(p.id)&&!tiene[p.id];}).map(function(p){return JSON.parse(JSON.stringify(p));});
  // los surtidos van al principio de Postres
  var iPost=ps.findIndex(function(p){return p.linea==='Postres';});
  if(iPost<0)iPost=ps.length;
  ps=ps.slice(0,iPost).concat(nuevos,ps.slice(iPost));
  D.cfg.productos=ps;D.cfg.formasVentaV=1;
  fsSetConfig({productos:ps,formasVentaV:1});
  logEvento('sistema','','','Formas de venta: '+nuevos.length+' cajas surtidas nuevas y reglas en bomboncitos, gelato, frambuesas, arándanos y alfajor Seichoc','','');
  toast('Formas de venta aplicadas al catálogo','ok');
}

// ═════════════════════════════════════════════════════════════════════
// v10.2 — FECHA DE ENTREGA ESPECIAL (feriados, cambios de fábrica)
// El admin puede mover la entrega de un ciclo a otro día. Con eso se mueven el
// cierre de ese ciclo y la apertura del siguiente, y los informes los toman así.
// cfg.entregasEsp = { 'fecha normal': 'fecha real' }, hasta 6 días antes o después.
// ═════════════════════════════════════════════════════════════════════
function entregasEsp(){return (D.cfg&&D.cfg.entregasEsp)||{};}
function _entregaNormalDesde(f){
  var d=new Date(f+'T12:00:00');
  d.setDate(d.getDate()+((diaEntrega()-d.getDay()+7)%7));
  return fechaLocal(d);
}
function entregaReal(n){return entregasEsp()[n]||n;}
// Próximo día de entrega real a partir de una fecha (si es ese día, es ese día)
function proximaEntrega(desde){
  var f=desde||today(),n=_entregaNormalDesde(f);
  var cs=[sumarDias(n,-7),n,sumarDias(n,7),sumarDias(n,14)].map(entregaReal).filter(function(r){return r>=f;}).sort();
  return cs[0];
}
// Última entrega real <= f
function finDeCicloHasta(f){
  f=f||today();var n=_entregaNormalDesde(f);
  var cs=[sumarDias(n,-14),sumarDias(n,-7),n,sumarDias(n,7)].map(entregaReal).filter(function(r){return r<=f;}).sort();
  return cs[cs.length-1];
}
// Ciclo que cierra en esa entrega real: arranca el día después de la entrega anterior
function cicloDeEntrega(real){
  var prev=finDeCicloHasta(sumarDias(real,-1));
  return {desde:sumarDias(prev,1),hasta:real};
}
function cicloActual(){return cicloDeEntrega(proximaEntrega());}
function ciclosRecientes(n){
  var out=[],hasta=finDeCicloHasta(today());
  for(var i=0;i<n;i++){var c=cicloDeEntrega(hasta);out.push(c);hasta=sumarDias(c.desde,-1);}
  return out;
}
function entregasEspHTML(){
  if(!D.user||D.user.r!=='admin')return '';
  var h='<div class="card"><div class="ct">FECHA DE ENTREGA DE CADA CICLO</div>';
  h+='<div style="font-size:11.5px;color:var(--muted);margin-bottom:8px">Si una semana la entrega cambia de día (feriado, fábrica), cambiala acá. Se mueven el cierre de ese ciclo, la apertura del siguiente, los pedidos pendientes y los informes.</div>';
  var n=_entregaNormalDesde(sumarDias(today(),-7));
  for(var i=0;i<8;i++){
    var r=entregaReal(n),esp=r!==n,cic=cicloDeEntrega(r),pas=r<today();
    h+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);font-size:12.5px'+(pas?';opacity:.55':'')+'">';
    h+='<div style="flex:1;min-width:0"><b style="text-transform:capitalize">'+diaSem(r)+' '+fCorta(r)+'</b>'+(esp?' <span style="font-size:10px;color:var(--yellow,#fbbf24);border:1px solid currentColor;border-radius:8px;padding:0 6px">cambiada · era '+diaSem(n)+' '+fCorta(n)+'</span>':'');
    h+='<div style="font-size:10.5px;color:var(--muted)">Ciclo '+diaSem(cic.desde)+' '+fCorta(cic.desde)+' → '+diaSem(cic.hasta)+' '+fCorta(cic.hasta)+'</div></div>';
    if(!pas)h+='<button class="lx" style="color:var(--cyan)" onclick="abrirCambioEntrega(\''+n+'\')">Cambiar</button>';
    h+='</div>';
    n=sumarDias(n,7);
  }
  return h+'</div>';
}
function abrirCambioEntrega(n){
  if(!D.user||D.user.r!=='admin')return;
  var r=entregaReal(n);
  var h='<div style="font-size:12.5px;margin-bottom:10px">Entrega normal: <b>'+diaSem(n)+' '+fmt(n)+'</b>.<br>Elegí el día real (hasta 6 días antes o después).</div>';
  h+='<input class="fi" type="date" id="entEspF" value="'+r+'" min="'+sumarDias(n,-6)+'" max="'+sumarDias(n,6)+'">';
  var pend=D.ped.filter(function(p){return estadoPedido(p)==='tomado'&&p.entrega===r;}).length;
  if(pend)h+='<div style="font-size:11.5px;color:var(--muted);margin:6px 0 10px">Hay '+pend+' pedido'+(pend>1?'s':'')+' pendiente'+(pend>1?'s':'')+' para esa entrega: se mueven a la fecha nueva.</div>';
  h+='<button class="btn" onclick="guardarCambioEntrega(\''+n+'\')">Guardar</button>';
  if(r!==n)h+='<button class="btn sec" onclick="guardarCambioEntrega(\''+n+'\',true)">Volver al día normal</button>';
  oMod('Cambiar fecha de entrega',h);
}
function guardarCambioEntrega(n,normal){
  if(!D.user||D.user.r!=='admin')return;
  var vieja=entregaReal(n);
  var f=normal?n:((document.getElementById('entEspF')||{}).value||'');
  if(!f){toast('Elegí una fecha','err');return;}
  if(f<sumarDias(n,-6)||f>sumarDias(n,6)){toast('Tiene que ser hasta 6 días antes o después del '+fCorta(n),'err');return;}
  if(f<today()&&f!==vieja){toast('No se puede poner una entrega en el pasado','err');return;}
  var esp=JSON.parse(JSON.stringify(entregasEsp()));
  if(f===n)delete esp[n];else esp[n]=f;
  D.cfg.entregasEsp=esp;fsSetConfig({entregasEsp:esp});
  var mov=0;
  if(f!==vieja)D.ped.forEach(function(p){
    if(estadoPedido(p)==='tomado'&&p.entrega===vieja){moverEntregaPedido(p,f);p._modBy=D.user.n;p._modAt=new Date().toISOString();fsSetPedido(p);mov++;}
  });
  logEvento('sistema','','','Entrega del ciclo del '+fCorta(n)+': '+(f===n?'vuelve al día normal':'pasa al '+diaSem(f)+' '+fCorta(f))+(mov?' ('+mov+' pedidos movidos)':''),vieja,f);
  cMod();toast('Entrega del '+diaSem(f)+' '+fCorta(f)+' guardada'+(mov?' · '+mov+' pedido'+(mov>1?'s':'')+' movido'+(mov>1?'s':''):''),'ok');
  try{renderGCfg();}catch(e){}
}

// v10.2: la forma de venta se ve y se edita en cada producto del catálogo (Config › Abrir catálogo)
var FV_TIPOS=[['','Libre (cajas y sueltos sin reglas)'],['caja','Solo caja cerrada'],['combo','Caja surtida armada (composición fija)'],['completar','Sabores a disponibilidad, completando la caja'],['unidades','Por unidad, solo ciertas cantidades']];
function formaVentaEditorHTML(p){
  var f=fvDe(p)||{};
  var h='<div class="div"></div><div class="fl">FORMA DE VENTA <span style="font-size:10px;color:var(--muted)">(el pedido no se guarda ni se envía si no la respeta)</span></div>';
  h+='<div class="fg"><select class="fi" id="cpFvT" onchange="document.getElementById(\'cpFvPw\').style.display=this.value===\'unidades\'?\'\':\'none\'">'+FV_TIPOS.map(function(t){return '<option value="'+t[0]+'"'+((f.t||'')===t[0]?' selected':'')+'>'+t[1]+'</option>';}).join('')+'</select></div>';
  h+='<div class="fg" id="cpFvPw" style="'+(f.t==='unidades'?'':'display:none')+'"><label class="fl">Cantidades permitidas por unidad <span style="font-size:10px;color:var(--muted)">(separadas por coma, ej: 4,6)</span></label><input class="fi" id="cpFvP" value="'+es((f.permitidos||[]).join(','))+'"></div>';
  h+='<div class="fg"><label class="fl">Cómo se explica al vendedor</label><textarea class="fi fta" id="cpFvTxt" rows="2" placeholder="Ej: Caja x6 armada: 3 Clásico y 3 Blanco">'+es(f.txt||'')+'</textarea></div>';
  h+='<div class="sr"><span style="font-size:12.5px">No se carga suelto <span style="font-size:11px;color:var(--muted)">(va dentro de una caja surtida; queda para los pedidos viejos)</span></span><label class="sw"><input type="checkbox" id="cpOc"'+(p.oculto?' checked':'')+'><span class="sl3"></span></label></div>';
  return h;
}
function leerFormaVentaForm(p){
  var t=(document.getElementById('cpFvT')||{}).value||'';
  if(!t)delete p.fv;
  else{
    var fv={t:t,txt:((document.getElementById('cpFvTxt')||{}).value||'').trim()};
    if(t==='unidades')fv.permitidos=String((document.getElementById('cpFvP')||{}).value||'').split(/[,; ]+/).map(Number).filter(function(n){return n>0;});
    if(t==='completar'&&!(Number(p.fr)>1))toast('Para "completar la caja" cargá cuántos entran en la caja (fraccionado)','err');
    p.fv=fv;
  }
  var oc=document.getElementById('cpOc');
  if(oc&&oc.checked)p.oculto=true;else delete p.oculto;
}

// v10.4 — VUELVEN LAS ABREVIACIONES DE SIEMPRE
// La 10.1 había cambiado las abreviaciones del pedido a fábrica. Vuelven las de
// antes; los sabores y productos nuevos quedan sin abreviación para que el admin
// la complete a mano en el catálogo. Solo se toca lo que sigue igual a como lo
// dejó la 10.1 (si ya la cambiaste a mano, se respeta).
var ALIAS_101_A_VIEJO={"palito de agua frutilla": "paf", "palito de agua uva": "pau", "palito de agua limon": "pa limon", "palito piccole frutilla": "piccole fru", "palito piccole anana": "piccole anana", "palito piccole naranja": "piccole nar", "palito seitu fan naranja": "", "palito fruti frozen frutilla": "pal frutifrocen", "palito crema giovi frutilla": "pal crema fru", "palito crema giovi chocolate": "pal crema choco", "palito crema giovi americana": "pal crema super", "palito granizado": "pal granizado", "palito funcional cormillot vainilla y frutilla": "pal light", "palito bombon": "pal bmb", "palito bombon crocante": "pal bmb croc", "copa 220 cookies": "copa 220 cookie", "copa 220 seibom americana y frutilla": "copa 220 fru", "copa 220 seibom chocolate y ddl": "", "copita 110": "copita 110", "cono tu dulce de leche": "cono tu ddl", "cono tu americana": "cono tu amer", "bomboncitos americana": "bombocito amer", "bomboncitos pistacho": "bombocito pistacho", "bomboncitos menta": "bombocito menta", "bomboncitos dulce de leche": "bombocito ddl", "bomboncitos seichoc": "", "carita frutilla y americana": "carita frut", "carita chocolate y vainilla": "", "carita americana y crema del cielo": "carita cielo", "palito seibom almendras": "pal seibom almendras", "palito seibom cookies": "pal seibom cookie", "palito seibom blanco": "pal seibom blanco", "palito seibom dubai pistacho": "pal seibom pistacho", "palito friski": "", "palito extra acido": "pal acid", "caja alfajor helado seichoc x8": "", "pote frambuesas banadas": "frambuesa", "pote arandanos banados": "arandano", "caja torta surtida (2 cookies, 2 bombon, 2 isabella)": "", "caja escoces surtido (3 negro, 2 nevado, 1 pistacho)": "", "caja alfajor surtido (3 clasico, 3 blanco)": "", "caja almendrado y tricolor surtido (3 y 3)": "", "pack almendrado x8": "almendrado", "pack tricolor x8": "tricolor", "pack bombon suizo x8": "suizo", "pack escoces clasico y nevado x8": "escoces cla y nev", "pack escoces pistacho x8": "escoces pistacho", "pack mini torta cookies x8": "mini torta cookies", "pack alfajor helado clasico x8": "alfajor clasico", "pack alfajor helado blanco x8": "alfajor blanco", "pack alfajor seichoc x8": "alfajor seichoc", "pack tricolor funcional diet fun": "tricolor diet", "torta isabella frutilla y ddl": "torta isabella fru", "torta helada cookies": "torta cookies", "torta helada bombon": "torta bombon", "torta helada lemon pie": "torta lemon pie", "pote sin gluten ddl y chocolate": "pote choco ddl", "pote sin gluten frutilla y americana": "pote fru amer", "pote sin gluten limon": "pote limon", "pote gelato seichoc": "", "pote gelato super chocolate": "premium choco", "pote gelato ddl granizado": "premium ddl", "pote gelato frutilla a la crema": "premium fru", "pote gelato crema cookies": "premium cookies", "pote dubai pistacho y chocolate": "pote dubai", "pote vegano chocolate almendras y vainilla": "pote vegano", "pote funcional cormillot vainilla y chocolate": "cormillot choco", "balde 2 lt pistacho flan y cookies": "", "balde 2 lt flan granizado y ddl": "", "balde 3 lt banana flan granizado": "", "balde 3 lt chocolate frutilla ddl": "", "balde 3 lt americana ddl frutilla": "", "balde 3 lt tiramisu ddl tramontana": "", "balde 3 lt americana ddl chocolate frutilla": "", "balde 3 lt chocolate ddl flan granizado": "", "balde 5 lt banana flan granizado": "", "balde 5 lt chocolate frutilla ddl": "", "balde 5 lt americana ddl frutilla": "", "balde 5 lt tiramisu ddl tramontana": "", "balde 5 lt americana ddl chocolate frutilla": "", "balde 5 lt chocolate ddl flan granizado": "", "alfajor seichoc unidad": ""};
function restaurarAbreviaciones(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.aliasV)||0)>=1)return;
  var ps=D.cfg.productos;
  if(!ps||!ps.length){D.cfg.aliasV=1;fsSetConfig({aliasV:1});return;}
  var n=0;
  ps=ps.map(function(p){
    var q=JSON.parse(JSON.stringify(p));
    (q.sab||[]).forEach(function(sb){
      if(sb.a&&Object.prototype.hasOwnProperty.call(ALIAS_101_A_VIEJO,sb.a)){
        var ant=sb.ant||[];if(ant.indexOf(sb.a)<0)ant.push(sb.a);sb.ant=ant;
        sb.a=ALIAS_101_A_VIEJO[sb.a];n++;
      }
    });
    return q;
  });
  D.cfg.productos=ps;D.cfg.aliasV=1;
  fsSetConfig({productos:ps,aliasV:1});
  logEvento('sistema','','','Abreviaciones del pedido restauradas a las de antes ('+n+' sabores)','','');
  toast('Abreviaciones restauradas. Los sabores nuevos quedaron sin abreviación: completalas en el catálogo','ok');
}

// ═════════════════════════════════════════════════════════════════════
// v10.5 — CATÁLOGO DESDE LA PLANILLA DE JORGE
// Reemplaza el catálogo por el de la planilla (nombres, abreviaciones, precios,
// cajas y regla de venta de cada renglón). Los productos que se agregaron a mano
// desde Config (id que empieza con x) se conservan al final.
// Los pedidos viejos se reconocen por la abreviación (buscarRenglonViejo).
// ═════════════════════════════════════════════════════════════════════
function migrarCatalogoPlanilla(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.catalogoPlanillaV)||0)>=1)return;
  var propios=(D.cfg.productos||[]).filter(function(p){return /^x/.test(String(p.id));});
  var ps=JSON.parse(JSON.stringify(PRODUCTOS_DEF)).concat(propios);
  D.cfg.productos=ps;
  var marcas={catalogoPlanillaV:2,preciosDic26:1,formasVentaV:1,aliasV:1,preciosSet26:2};
  Object.keys(marcas).forEach(function(k){D.cfg[k]=marcas[k];});
  var up={productos:ps};Object.keys(marcas).forEach(function(k){up[k]=marcas[k];});
  fsSetConfig(up);
  logEvento('sistema','','','Catálogo cargado desde la planilla del 16/12/2026 ('+PRODUCTOS_DEF.length+' productos)','','');
  toast('Catálogo actualizado con tu planilla: '+PRODUCTOS_DEF.length+' productos','ok');
}
// Abreviaciones viejas que en la planilla quedaron escritas distinto
var ABREV_VIEJA_A_NUEVA={'pa limon':'pal','piccole fru':'Pal piccole','piccole anana':'Pal piccole','piccole nar':'Pal piccole','pal frutifrocen':'pal frutifrozen','pal crema choco':'pal crem choco','pal crema super':'pal crem super','pal crema fru':'pal crem fru','premium fru':'pote fru a la crem','premium choco':'pote super choco','premium ddl':'Pote ddl','premium cookies':'pote cookies','cormillot choco':'Pote funcional','torta isabella fru':'torta isabella','escoces cla y nev':'escoces clasico'};
function buscarRenglonViejo(it){
  var a=String(it.a||'').trim();
  if(typeof ALIAS_101_A_VIEJO!=='undefined'&&ALIAS_101_A_VIEJO[a])a=ALIAS_101_A_VIEJO[a];
  if(ABREV_VIEJA_A_NUEVA[a])a=ABREV_VIEJA_A_NUEVA[a];
  var la=a.toLowerCase(),ps=productos();
  for(var j=0;j<ps.length;j++){var sb=ps[j].sab||[];for(var i=0;i<sb.length;i++){if(la&&String(sb[i].a||'').trim().toLowerCase()===la)return {p:ps[j],i:i};}}
  var nn=normTxt((it.n||'')+' '+(it.s||''));
  for(j=0;j<ps.length;j++){sb=ps[j].sab||[];for(i=0;i<sb.length;i++){if(normTxt(ps[j].n+' '+(sb[i].s||''))===nn)return {p:ps[j],i:i};}}
  return null;
}

// v10.6 — sabores de las latas (lista del 16/12) y Pote Sin Gluten Surtido.
// Solo toca esos productos: el resto del catálogo queda como está.
function migrarCatalogoV2(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.catalogoPlanillaV)||0)>=2)return;
  if((Number(D.cfg.catalogoPlanillaV)||0)<1)return; // primero corre migrarCatalogoPlanilla (ya trae todo)
  var ps=JSON.parse(JSON.stringify(D.cfg.productos||[])),def={};
  PRODUCTOS_DEF.forEach(function(p){def[p.id]=p;});
  ['kl01','kl02','kl03','kl04'].forEach(function(id){
    var p=ps.find(function(x){return x.id===id;});
    if(p)p.sab=JSON.parse(JSON.stringify(def[id].sab));
  });
  if(!ps.some(function(x){return x.id==='kp22s';})){
    var i=ps.findIndex(function(x){return x.id==='kp22';});
    var nuevo=JSON.parse(JSON.stringify(def.kp22s));
    if(i>=0){nuevo.fam=ps[i].fam;ps.splice(i+1,0,nuevo);}else ps.push(nuevo);
  }
  D.cfg.productos=ps;D.cfg.catalogoPlanillaV=2;
  fsSetConfig({productos:ps,catalogoPlanillaV:2});
  logEvento('sistema','','','Catálogo: sabores de las latas y Pote Sin Gluten Surtido','','');
  toast('Sabores de las latas y Pote Sin Gluten Surtido agregados','ok');
}

// ═════════════════════════════════════════════════════════════════════
// v10.7 — EDICIÓN MASIVA DE SALDOS (solo admin)
// Lista de todos los clientes por orden alfabético con su saldo. El admin
// escribe el saldo real (el de la administración) en los que hagan falta y
// guarda todo junto. Cada diferencia se registra con las mismas reglas de
// "Corregir saldo": si sube, es el último pedido impago; si baja, es un pago
// (o un ajuste sin plata, según se elija). Las ventas no cambian.
// ═════════════════════════════════════════════════════════════════════
var gMasa={q:'',solo:false,val:{}};
function clientesMasa(){
  return D.cli.filter(function(c){return !c.esP||saldoDe(c.id)!==0;})
    .sort(function(a,b){return normTxt(a.nm).localeCompare(normTxt(b.nm),'es');});
}
function _valMasa(cid){
  var v=gMasa.val[cid];
  if(v===undefined||v===''||v===null)return null;
  var n=Math.round(Number(String(v).replace(/[.\s$]/g,'').replace(',','.')));
  return isNaN(n)?null:n;
}
function cambiosMasa(){
  return Object.keys(gMasa.val).map(function(cid){
    var r=_valMasa(cid);if(r===null)return null;
    var dif=r-saldoDe(cid);if(!dif)return null;
    return {cid:cid,real:r,dif:dif};
  }).filter(Boolean);
}
function abrirSaldosMasivo(){
  if(!D.user||D.user.r!=='admin'){toast('Solo el administrador','err');return;}
  gMasa={q:'',solo:false,val:{}};
  var h='<div style="font-size:12px;color:var(--muted);margin-bottom:8px">Escribí el saldo real (el de la administración) solo en los clientes que cambian. Los que dejes como están no se tocan. Si sube, se toma como el último pedido impago; si baja, como un pago.</div>';
  h+='<input class="fi" id="masaQ" autocomplete="off" placeholder="&#128269; Buscar cliente, barrio o vendedor..." oninput="gMasa.q=this.value;pintarMasa()" style="margin-bottom:6px">';
  h+='<label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:8px"><input type="checkbox" id="masaSolo" onchange="gMasa.solo=this.checked;pintarMasa()"> Ver solo los que tienen saldo</label>';
  h+='<div id="masaLista" style="max-height:48vh;overflow-y:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--border);border-radius:10px"></div>';
  h+='<div class="fl" style="margin-top:10px">Cuando el saldo baja, ¿qué pasó?</div>';
  h+='<label style="display:flex;gap:8px;font-size:12.5px;padding:3px 0"><input type="radio" name="masaTipo" value="pago" checked> Entró plata (pago)</label>';
  h+='<label style="display:flex;gap:8px;font-size:12.5px;padding:3px 0"><input type="radio" name="masaTipo" value="ajuste"> No entró plata (ajuste / nota de crédito)</label>';
  h+='<div class="fg" style="margin-top:6px"><label class="fl">Fecha de los pagos</label><input class="fi" type="date" id="masaFecha" value="'+today()+'" max="'+today()+'" style="margin:0"></div>';
  h+='<div class="fg"><label class="fl">Motivo (queda en cada cuenta)</label><input class="fi" id="masaNota" value="Control con administración '+fCorta(today())+'" style="margin:0"></div>';
  h+='<button class="btn" id="masaBtn" onclick="guardarSaldosMasivo()" style="margin:0">Guardar cambios</button>';
  oMod('Editar saldos en masa',h);
  pintarMasa();
}
function pintarMasa(){
  var el=document.getElementById('masaLista');if(!el)return;
  var q=normTxt(gMasa.q),h='',letra='',n=0;
  clientesMasa().forEach(function(c){
    var sal=saldoDe(c.id);
    if(gMasa.solo&&!sal&&_valMasa(c.id)===null)return;
    if(q&&[c.nm,c.fan,c.bar,c.vend].map(normTxt).join(' ').indexOf(q)<0)return;
    var l=normTxt(c.nm).charAt(0).toUpperCase()||'#';
    if(l!==letra){letra=l;h+='<div style="position:sticky;top:0;background:var(--s2);padding:3px 10px;font-size:11px;font-weight:800;color:var(--cyan)">'+es(l)+'</div>';}
    var v=gMasa.val[c.id];
    h+='<div id="masaR_'+c.id+'" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--border)">';
    h+='<div style="flex:1;min-width:0"><div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+es(c.nm)+'</div><div style="font-size:10.5px;color:var(--muted)">'+es(c.bar||'')+(c.vend?' · '+es(c.vend):'')+' · ahora <b style="color:'+(sal>0?'var(--red)':sal<0?'var(--cyan)':'var(--muted)')+'">'+plata(sal)+'</b></div><div id="masaD_'+c.id+'" style="font-size:10.5px"></div></div>';
    h+='<input type="number" inputmode="numeric" placeholder="'+sal+'" value="'+(v!==undefined?es(String(v)):'')+'" oninput="setMasa(\''+c.id+'\',this.value)" style="width:96px;background:var(--s2);border:1px solid var(--border);border-radius:8px;color:var(--text);padding:6px;font-size:13px;text-align:right">';
    h+='</div>';n++;
  });
  el.innerHTML=h||'<div class="empty">Ningún cliente coincide.</div>';
  clientesMasa().forEach(function(c){if(gMasa.val[c.id]!==undefined)marcarFilaMasa(c.id);});
  contarMasa();
}
function setMasa(cid,v){gMasa.val[cid]=v;marcarFilaMasa(cid);contarMasa();}
function marcarFilaMasa(cid){
  var d=document.getElementById('masaD_'+cid),row=document.getElementById('masaR_'+cid);if(!d)return;
  var r=_valMasa(cid),dif=r===null?0:r-saldoDe(cid);
  d.innerHTML=!dif?'':(dif>0?'<span style="color:var(--red);font-weight:700">Suma '+plata(dif)+' (pedido impago)</span>':'<span style="color:var(--green);font-weight:700">Resta '+plata(-dif)+'</span>');
  if(row)row.style.background=dif?'rgba(34,211,238,.07)':'';
}
function contarMasa(){
  var b=document.getElementById('masaBtn');if(!b)return;
  var n=cambiosMasa().length;
  b.textContent=n?'Guardar '+n+' cambio'+(n>1?'s':''):'Guardar cambios';
}
function guardarSaldosMasivo(){
  if(!D.user||D.user.r!=='admin'){toast('Solo el administrador','err');return;}
  var cs=cambiosMasa();
  if(!cs.length){toast('No cambiaste ningún saldo','err');return;}
  var nota=((document.getElementById('masaNota')||{}).value||'').trim();
  if(!nota){toast('Poné el motivo: queda registrado en cada cuenta','err');return;}
  var tipo=(document.querySelector('input[name="masaTipo"]:checked')||{}).value||'pago';
  var f=((document.getElementById('masaFecha')||{}).value)||today();if(f>today())f=today();
  var suma=cs.filter(function(x){return x.dif>0;}).reduce(function(t,x){return t+x.dif;},0);
  var resta=cs.filter(function(x){return x.dif<0;}).reduce(function(t,x){return t-x.dif;},0);
  if(!confirm('Vas a corregir '+cs.length+' saldo'+(cs.length>1?'s':'')+'.\nSuben: '+plata(suma)+' · Bajan: '+plata(resta)+(resta?' ('+(tipo==='pago'?'como pagos':'como ajustes')+')':'')+'\n\n¿Guardar?'))return;
  var ok=0,err=0;
  cs.forEach(function(x){
    try{
      var c=D.cli.find(function(y){return y.id===x.cid;}),ant=saldoDe(x.cid);
      if(x.dif>0)aplicarImpago(x.cid,x.dif,'Corrección: '+nota);
      else if(tipo==='ajuste')nuevoMovimiento(x.cid,'pago',-x.dif,'Ajuste (corrección con administración): '+nota,'',{ajuste:true,corr:true});
      else nuevoMovimiento(x.cid,'pago',-x.dif,'Pago (corrección con administración): '+nota,'',{fecha:f,corr:true});
      logEvento('venta',x.cid,c?c.nm:'','Saldo corregido (masivo): '+plata(ant)+' -> '+plata(x.real)+' · '+nota,'','');
      ok++;
    }catch(e){err++;debugLog('error','saldo masivo '+x.cid+': '+e.message);}
  });
  cMod();
  toast(ok+' saldo'+(ok!==1?'s':'')+' corregido'+(ok!==1?'s':'')+(err?' · '+err+' con error':''),err?'err':'ok');
  refrescarVistaActual();
}

// ═════════════════════════════════════════════════════════════════════
// v10.8 — EL TEXTO DE UN PEDIDO GUARDADO LLEVA TODOS SUS RENGLONES
// Antes el texto para WhatsApp de un pedido ya guardado se rearmaba contra el
// catálogo actual, y los renglones que no se encontraban (pedidos tomados con
// un catálogo anterior) se perdían sin aviso. Ahora sale de lo que el pedido
// tiene guardado: cada renglón con la abreviación del catálogo actual si el
// producto existe, y si no con la que se guardó. Nunca se saltea un renglón.
// ═════════════════════════════════════════════════════════════════════
var _lineasForzadas=null;
function abrevActualDe(it){
  var prod=productos().find(function(x){return x.id===it.id;}),sb=null;
  if(prod){
    sb=(prod.sab||[]).find(function(x){return (x.s||'')===(it.s||'');})||(prod.sab||[]).find(function(x){return (x.a||'')===(it.a||'');})||null;
    if(!sb&&(prod.sab||[]).length===1)sb=prod.sab[0];
  }else{
    var m=buscarRenglonViejo(it);if(m){prod=m.p;sb=m.p.sab[m.i];}
  }
  if(sb&&sb.a)return sb.a;
  if(it.a)return it.a;
  return ((it.n||(prod&&prod.n)||'')+' '+(it.s||'')).trim();
}
function lineasDePedidoGuardado(p){
  var orden=[],suma={};
  (p.items||[]).forEach(function(it){
    var q=Number(it.q||0);if(!q)return;
    var ab=abrevActualDe(it);
    var k=(it.fr?'F|'+(it.u||'')+'|':'C|')+ab;
    if(suma[k]===undefined){suma[k]=0;orden.push({k:k,ab:ab,fr:!!it.fr,u:it.u||'',fu:it.fr?fuActualDe(it):''});}
    suma[k]+=q;
  });
  return orden.map(function(o){
    var q=suma[o.k];
    if(o.fr)return q+' '+(o.fu?plu(o.fu,q):(o.u||'unidad'))+' '+o.ab;
    return q+' '+o.ab;
  });
}
function fuActualDe(it){
  var prod=productos().find(function(x){return x.id===it.id;});
  if(!prod){var m=buscarRenglonViejo(it);if(m)prod=m.p;}
  var fq=prod?fracDe(prod):null;
  return fq?fq.fu:'';
}

// ═════════════════════════════════════════════════════════════════════
// v10.9 — MIGRACIÓN DE PEDIDOS AL CATÁLOGO ACTUAL
// Los pedidos guardados con un catálogo anterior se pasan al actual: cada
// renglón queda apuntando al producto y la abreviación de hoy, así se pueden
// abrir, editar y enviar como cualquier pedido nuevo. No cambia cantidades,
// precios ni totales, y cada renglón guarda cómo estaba antes (orig). Lo que
// no tiene equivalente en el catálogo queda como estaba y se informa.
// Lo corre una vez el admin.
// ═════════════════════════════════════════════════════════════════════
function migrarPedidosAlCatalogo(){
  if(!D.user||D.user.r!=='admin'||!CFG_CARGADA)return;
  if((Number(D.cfg.pedidosCatalogoV)||0)>=1)return;
  if((Number(D.cfg.catalogoPlanillaV)||0)<1)return; // primero el catálogo nuevo
  if(!D.ped.length)return; // todavía no bajaron los pedidos: se intenta la próxima vez
  var ids={};productos().forEach(function(p){ids[p.id]=1;});
  var cambiados=0,renglones=0,sinEquiv={};
  D.ped.forEach(function(p){
    var toco=false;
    (p.items||[]).forEach(function(it){
      if(ids[it.id])return;
      var m=buscarRenglonViejo(it);
      if(!m){var k=(it.n||'')+(it.s?' '+it.s:'');sinEquiv[k]=(sinEquiv[k]||0)+1;return;}
      var sb=m.p.sab[m.i]||{};
      if(!it.orig)it.orig={id:it.id,n:it.n,s:it.s,a:it.a};
      it.id=m.p.id;it.n=m.p.n;it.s=sb.s||'';it.a=sb.a||'';
      toco=true;renglones++;
    });
    if(toco){fsSetPedido(p);cambiados++;}
  });
  D.cfg.pedidosCatalogoV=1;fsSetConfig({pedidosCatalogoV:1});
  var se=Object.keys(sinEquiv);
  logEvento('sistema','','','Pedidos pasados al catálogo actual: '+cambiados+' pedidos, '+renglones+' renglones'+(se.length?'. Sin equivalente: '+se.join(', '):''),'','');
  if(cambiados||se.length)toast(cambiados+' pedido'+(cambiados!==1?'s':'')+' pasado'+(cambiados!==1?'s':'')+' al catálogo actual'+(se.length?' · '+se.length+' artículo'+(se.length>1?'s':'')+' sin equivalente (ver Historial)':''),'ok');
}
