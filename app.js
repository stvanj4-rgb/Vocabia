const $=s=>document.querySelector(s);
const words=[
  {
    "es": "hola",
    "cs": "ahoj",
    "type": "pozdrav",
    "example": "¡Hola, Ana!",
    "translation": "Ahoj, Ano!",
    "level": "A1"
  },
  {
    "es": "buenos días",
    "cs": "dobré ráno",
    "type": "pozdrav",
    "example": "Buenos días, señor.",
    "translation": "Dobré ráno, pane.",
    "level": "A1"
  },
  {
    "es": "buenas tardes",
    "cs": "dobré odpoledne / večer",
    "type": "pozdrav",
    "example": "Buenas tardes, Marta.",
    "translation": "Dobrý večer, Marto.",
    "level": "A1"
  },
  {
    "es": "buenas noches",
    "cs": "dobrou noc / dobrý večer",
    "type": "pozdrav",
    "example": "Buenas noches. Hasta mañana.",
    "translation": "Dobrou noc. Uvidíme se zítra.",
    "level": "A1"
  },
  {
    "es": "adiós",
    "cs": "na shledanou",
    "type": "pozdrav",
    "example": "¡Adiós y hasta luego!",
    "translation": "Na shledanou a zatím!",
    "level": "A1"
  },
  {
    "es": "hasta luego",
    "cs": "zatím / na shledanou",
    "type": "pozdrav",
    "example": "Hasta luego, Pablo.",
    "translation": "Zatím, Pable.",
    "level": "A1"
  },
  {
    "es": "por favor",
    "cs": "prosím",
    "type": "zdvořilost",
    "example": "Un té, por favor.",
    "translation": "Jeden čaj, prosím.",
    "level": "A1"
  },
  {
    "es": "gracias",
    "cs": "děkuji",
    "type": "zdvořilost",
    "example": "Muchas gracias.",
    "translation": "Moc děkuji.",
    "level": "A1"
  },
  {
    "es": "de nada",
    "cs": "není zač",
    "type": "zdvořilost",
    "example": "— Gracias. — De nada.",
    "translation": "— Děkuji. — Není zač.",
    "level": "A1"
  },
  {
    "es": "perdón",
    "cs": "promiňte / promiň",
    "type": "zdvořilost",
    "example": "Perdón, ¿dónde está el baño?",
    "translation": "Promiňte, kde je toaleta?",
    "level": "A1"
  },
  {
    "es": "sí",
    "cs": "ano",
    "type": "základní slovo",
    "example": "Sí, entiendo.",
    "translation": "Ano, rozumím.",
    "level": "A1"
  },
  {
    "es": "no",
    "cs": "ne",
    "type": "základní slovo",
    "example": "No, gracias.",
    "translation": "Ne, děkuji.",
    "level": "A1"
  },
  {
    "es": "el agua",
    "cs": "voda",
    "type": "podstatné jméno · ženský rod · množné číslo: las aguas · zvláštní člen el v jednotném čísle",
    "example": "Quiero agua, por favor.",
    "translation": "Chci vodu, prosím.",
    "level": "A1"
  },
  {
    "es": "el café",
    "cs": "káva",
    "type": "podstatné jméno · mužský rod · množné číslo: los cafés",
    "example": "Tomo café por la mañana.",
    "translation": "Ráno piju kávu.",
    "level": "A1"
  },
  {
    "es": "la leche",
    "cs": "mléko",
    "type": "podstatné jméno · ženský rod · množné číslo: las leches",
    "example": "La leche está fría.",
    "translation": "Mléko je studené.",
    "level": "A1"
  },
  {
    "es": "el pan",
    "cs": "chléb",
    "type": "podstatné jméno · mužský rod · množné číslo: los panes",
    "example": "Compro pan.",
    "translation": "Kupuji chléb.",
    "level": "A1"
  },
  {
    "es": "la manzana",
    "cs": "jablko",
    "type": "podstatné jméno · ženský rod · množné číslo: las manzanas",
    "example": "Como una manzana.",
    "translation": "Jím jablko.",
    "level": "A1"
  },
  {
    "es": "la casa",
    "cs": "dům",
    "type": "podstatné jméno · ženský rod · množné číslo: las casas",
    "example": "Mi casa es pequeña.",
    "translation": "Můj dům je malý.",
    "level": "A1"
  },
  {
    "es": "el libro",
    "cs": "kniha",
    "type": "podstatné jméno · mužský rod · množné číslo: los libros",
    "example": "Leo un libro.",
    "translation": "Čtu knihu.",
    "level": "A1"
  },
  {
    "es": "el perro",
    "cs": "pes",
    "type": "podstatné jméno · mužský rod · množné číslo: los perros",
    "example": "El perro es pequeño.",
    "translation": "Pes je malý.",
    "level": "A1"
  },
  {
    "es": "el gato",
    "cs": "kočka",
    "type": "podstatné jméno · mužský rod · množné číslo: los gatos",
    "example": "Tengo un gato.",
    "translation": "Mám kočku.",
    "level": "A1"
  },
  {
    "es": "la familia",
    "cs": "rodina",
    "type": "podstatné jméno · ženský rod · množné číslo: las familias",
    "example": "Mi familia es grande.",
    "translation": "Moje rodina je velká.",
    "level": "A1"
  },
  {
    "es": "el amigo",
    "cs": "kamarád",
    "type": "podstatné jméno · mužský rod · množné číslo: los amigos",
    "example": "Luis es mi amigo.",
    "translation": "Luis je můj kamarád.",
    "level": "A1"
  },
  {
    "es": "la escuela",
    "cs": "škola",
    "type": "podstatné jméno · ženský rod · množné číslo: las escuelas",
    "example": "Voy a la escuela.",
    "translation": "Jdu do školy.",
    "level": "A1"
  },
  {
    "es": "el día",
    "cs": "den",
    "type": "podstatné jméno · mužský rod · množné číslo: los días",
    "example": "Hoy es un buen día.",
    "translation": "Dnes je dobrý den.",
    "level": "A1"
  },
  {
    "es": "la noche",
    "cs": "noc",
    "type": "podstatné jméno · ženský rod · množné číslo: las noches",
    "example": "Buenas noches.",
    "translation": "Dobrou noc.",
    "level": "A1"
  },
  {
    "es": "comer",
    "cs": "jíst",
    "type": "sloveso",
    "example": "Me gusta comer fruta.",
    "translation": "Rád/a jím ovoce.",
    "level": "A1"
  },
  {
    "es": "beber",
    "cs": "pít",
    "type": "sloveso",
    "example": "Quiero beber agua.",
    "translation": "Chci pít vodu.",
    "level": "A1"
  },
  {
    "es": "hablar",
    "cs": "mluvit",
    "type": "sloveso · -ar",
    "example": "Hablo checo y estudio español.",
    "translation": "Mluvím česky a učím se španělsky.",
    "level": "A1"
  },
  {
    "es": "vivir",
    "cs": "žít / bydlet",
    "type": "sloveso · -ir",
    "example": "Vivo en la República Checa.",
    "translation": "Bydlím v České republice.",
    "level": "A1"
  },
  {
    "es": "tener",
    "cs": "mít",
    "type": "nepravidelné sloveso",
    "example": "Tengo un hermano.",
    "translation": "Mám bratra.",
    "level": "A1"
  },
  {
    "es": "ser",
    "cs": "být (trvalá vlastnost / identita)",
    "type": "nepravidelné sloveso",
    "example": "Soy estudiante.",
    "translation": "Jsem student.",
    "level": "A1"
  },
  {
    "es": "estar",
    "cs": "být (stav / poloha)",
    "type": "nepravidelné sloveso",
    "example": "Estoy en casa.",
    "translation": "Jsem doma.",
    "level": "A1"
  },
  {
    "es": "querer",
    "cs": "chtít / mít rád",
    "type": "sloveso",
    "example": "Quiero aprender español.",
    "translation": "Chci se učit španělsky.",
    "level": "A1"
  },
  {
    "es": "grande",
    "cs": "velký",
    "type": "přídavné jméno · grande/grande · množné číslo grandes",
    "example": "La casa es grande.",
    "translation": "Dům je velký.",
    "level": "A1"
  },
  {
    "es": "pequeño",
    "cs": "malý",
    "type": "přídavné jméno · pequeño/pequeña · množné číslo pequeños/pequeñas",
    "example": "El perro es pequeño.",
    "translation": "Pes je malý.",
    "level": "A1"
  },
  {
    "es": "bueno",
    "cs": "dobrý",
    "type": "přídavné jméno · bueno/buena · množné číslo buenos/buenas · před mužským podstatným jménem v jednotném čísle často buen",
    "example": "Es un buen libro.",
    "translation": "Je to dobrá kniha.",
    "level": "A1"
  },
  {
    "es": "nuevo",
    "cs": "nový",
    "type": "přídavné jméno · nuevo/nueva · množné číslo nuevos/nuevas",
    "example": "Tengo un teléfono nuevo.",
    "translation": "Mám nový telefon.",
    "level": "A1"
  },
  {
    "es": "hoy",
    "cs": "dnes",
    "type": "časové slovo",
    "example": "Hoy estudio español.",
    "translation": "Dnes se učím španělsky.",
    "level": "A1"
  },
  {
    "es": "mañana",
    "cs": "zítra / ráno",
    "type": "časové slovo",
    "example": "Hasta mañana.",
    "translation": "Uvidíme se zítra.",
    "level": "A1"
  },
  {
    "es": "el hombre",
    "cs": "muž",
    "type": "podstatné jméno · mužský rod · množné číslo: los hombres",
    "example": "El hombre trabaja aquí.",
    "translation": "Ten muž pracuje tady.",
    "level": "A1"
  },
  {
    "es": "la mujer",
    "cs": "žena",
    "type": "podstatné jméno · ženský rod · množné číslo: las mujeres",
    "example": "La mujer habla español.",
    "translation": "Ta žena mluví španělsky.",
    "level": "A1"
  },
  {
    "es": "el niño",
    "cs": "chlapec / dítě",
    "type": "podstatné jméno · mužský rod · množné číslo: los niños",
    "example": "El niño juega en el parque.",
    "translation": "Chlapec si hraje v parku.",
    "level": "A1"
  },
  {
    "es": "la niña",
    "cs": "dívka",
    "type": "podstatné jméno · ženský rod · množné číslo: las niñas",
    "example": "La niña lee un cuento.",
    "translation": "Dívka čte pohádku.",
    "level": "A1"
  },
  {
    "es": "la madre",
    "cs": "matka",
    "type": "podstatné jméno · ženský rod · množné číslo: las madres",
    "example": "Mi madre está en casa.",
    "translation": "Moje matka je doma.",
    "level": "A1"
  },
  {
    "es": "el padre",
    "cs": "otec",
    "type": "podstatné jméno · mužský rod · množné číslo: los padres",
    "example": "Mi padre trabaja mucho.",
    "translation": "Můj otec hodně pracuje.",
    "level": "A1"
  },
  {
    "es": "el hermano",
    "cs": "bratr",
    "type": "podstatné jméno · mužský rod · množné číslo: los hermanos",
    "example": "Tengo un hermano.",
    "translation": "Mám bratra.",
    "level": "A1"
  },
  {
    "es": "la hermana",
    "cs": "sestra",
    "type": "podstatné jméno · ženský rod · množné číslo: las hermanas",
    "example": "Mi hermana estudia.",
    "translation": "Moje sestra studuje.",
    "level": "A1"
  },
  {
    "es": "el hijo",
    "cs": "syn",
    "type": "podstatné jméno · mužský rod · množné číslo: los hijos",
    "example": "Su hijo tiene diez años.",
    "translation": "Jejich syn má deset let.",
    "level": "A1"
  },
  {
    "es": "la hija",
    "cs": "dcera",
    "type": "podstatné jméno · ženský rod · množné číslo: las hijas",
    "example": "Su hija vive en Madrid.",
    "translation": "Jejich dcera žije v Madridu.",
    "level": "A1"
  },
  {
    "es": "el abuelo",
    "cs": "dědeček",
    "type": "podstatné jméno · mužský rod · množné číslo: los abuelos",
    "example": "Mi abuelo cuenta historias.",
    "translation": "Můj dědeček vypráví příběhy.",
    "level": "A1"
  },
  {
    "es": "la abuela",
    "cs": "babička",
    "type": "podstatné jméno · ženský rod · množné číslo: las abuelas",
    "example": "Mi abuela cocina muy bien.",
    "translation": "Moje babička velmi dobře vaří.",
    "level": "A1"
  },
  {
    "es": "el profesor",
    "cs": "učitel",
    "type": "podstatné jméno · mužský rod · množné číslo: los profesores",
    "example": "El profesor explica la lección.",
    "translation": "Učitel vysvětluje lekci.",
    "level": "A1"
  },
  {
    "es": "la profesora",
    "cs": "učitelka",
    "type": "podstatné jméno · ženský rod · množné číslo: las profesoras",
    "example": "La profesora habla despacio.",
    "translation": "Učitelka mluví pomalu.",
    "level": "A1"
  },
  {
    "es": "el estudiante",
    "cs": "student",
    "type": "podstatné jméno · mužský rod · množné číslo: los estudiantes",
    "example": "El estudiante aprende español.",
    "translation": "Student se učí španělsky.",
    "level": "A1"
  },
  {
    "es": "la estudiante",
    "cs": "studentka",
    "type": "podstatné jméno · ženský rod · množné číslo: las estudiantes",
    "example": "La estudiante tiene un libro.",
    "translation": "Studentka má knihu.",
    "level": "A1"
  },
  {
    "es": "la mesa",
    "cs": "stůl",
    "type": "podstatné jméno · ženský rod · množné číslo: las mesas",
    "example": "El libro está sobre la mesa.",
    "translation": "Kniha je na stole.",
    "level": "A1"
  },
  {
    "es": "la silla",
    "cs": "židle",
    "type": "podstatné jméno · ženský rod · množné číslo: las sillas",
    "example": "La silla es cómoda.",
    "translation": "Židle je pohodlná.",
    "level": "A1"
  },
  {
    "es": "la puerta",
    "cs": "dveře",
    "type": "podstatné jméno · ženský rod · množné číslo: las puertas",
    "example": "La puerta está abierta.",
    "translation": "Dveře jsou otevřené.",
    "level": "A1"
  },
  {
    "es": "la ventana",
    "cs": "okno",
    "type": "podstatné jméno · ženský rod · množné číslo: las ventanas",
    "example": "Abro la ventana.",
    "translation": "Otevírám okno.",
    "level": "A1"
  },
  {
    "es": "la habitación",
    "cs": "pokoj",
    "type": "podstatné jméno · ženský rod · množné číslo: las habitaciones",
    "example": "Mi habitación es pequeña.",
    "translation": "Můj pokoj je malý.",
    "level": "A1"
  },
  {
    "es": "la cocina",
    "cs": "kuchyně",
    "type": "podstatné jméno · ženský rod · množné číslo: las cocinas",
    "example": "La cocina está limpia.",
    "translation": "Kuchyně je čistá.",
    "level": "A1"
  },
  {
    "es": "el baño",
    "cs": "koupelna / toaleta",
    "type": "podstatné jméno · mužský rod · množné číslo: los baños",
    "example": "¿Dónde está el baño?",
    "translation": "Kde je toaleta?",
    "level": "A1"
  },
  {
    "es": "la ciudad",
    "cs": "město",
    "type": "podstatné jméno · ženský rod · množné číslo: las ciudades",
    "example": "Madrid es una ciudad grande.",
    "translation": "Madrid je velké město.",
    "level": "A1"
  },
  {
    "es": "el pueblo",
    "cs": "vesnice / městečko",
    "type": "podstatné jméno · mužský rod · množné číslo: los pueblos",
    "example": "Vivo en un pueblo pequeño.",
    "translation": "Bydlím v malé vesnici.",
    "level": "A1"
  },
  {
    "es": "la calle",
    "cs": "ulice",
    "type": "podstatné jméno · ženský rod · množné číslo: las calles",
    "example": "La calle es muy larga.",
    "translation": "Ulice je velmi dlouhá.",
    "level": "A1"
  },
  {
    "es": "la tienda",
    "cs": "obchod",
    "type": "podstatné jméno · ženský rod · množné číslo: las tiendas",
    "example": "La tienda abre a las nueve.",
    "translation": "Obchod otevírá v devět.",
    "level": "A1"
  },
  {
    "es": "el supermercado",
    "cs": "supermarket",
    "type": "podstatné jméno · mužský rod · množné číslo: los supermercados",
    "example": "Voy al supermercado.",
    "translation": "Jdu do supermarketu.",
    "level": "A1"
  },
  {
    "es": "el restaurante",
    "cs": "restaurace",
    "type": "podstatné jméno · mužský rod · množné číslo: los restaurantes",
    "example": "Comemos en un restaurante.",
    "translation": "Jíme v restauraci.",
    "level": "A1"
  },
  {
    "es": "la estación",
    "cs": "stanice / nádraží",
    "type": "podstatné jméno · ženský rod · množné číslo: las estaciones",
    "example": "La estación está cerca.",
    "translation": "Nádraží je blízko.",
    "level": "A1"
  },
  {
    "es": "el autobús",
    "cs": "autobus",
    "type": "podstatné jméno · mužský rod · množné číslo: los autobuses",
    "example": "El autobús llega tarde.",
    "translation": "Autobus přijíždí pozdě.",
    "level": "A1"
  },
  {
    "es": "el tren",
    "cs": "vlak",
    "type": "podstatné jméno · mužský rod · množné číslo: los trenes",
    "example": "El tren sale a las ocho.",
    "translation": "Vlak odjíždí v osm.",
    "level": "A1"
  },
  {
    "es": "el coche",
    "cs": "auto",
    "type": "podstatné jméno · mužský rod · množné číslo: los coches",
    "example": "Mi coche es rojo.",
    "translation": "Moje auto je červené.",
    "level": "A1"
  },
  {
    "es": "la bicicleta",
    "cs": "jízdní kolo",
    "type": "podstatné jméno · ženský rod · množné číslo: las bicicletas",
    "example": "Voy al trabajo en bicicleta.",
    "translation": "Jedu do práce na kole.",
    "level": "A1"
  },
  {
    "es": "el aeropuerto",
    "cs": "letiště",
    "type": "podstatné jméno · mužský rod · množné číslo: los aeropuertos",
    "example": "El aeropuerto está lejos.",
    "translation": "Letiště je daleko.",
    "level": "A1"
  },
  {
    "es": "el billete",
    "cs": "jízdenka / lístek (Španělsko)",
    "type": "podstatné jméno · mužský rod · množné číslo: los billetes",
    "example": "Necesito un billete de tren.",
    "translation": "Potřebuji jízdenku na vlak.",
    "level": "A1"
  },
  {
    "es": "el dinero",
    "cs": "peníze",
    "type": "podstatné jméno · mužský rod · obvykle jednotné číslo",
    "example": "No tengo mucho dinero.",
    "translation": "Nemám mnoho peněz.",
    "level": "A1"
  },
  {
    "es": "el precio",
    "cs": "cena",
    "type": "podstatné jméno · mužský rod · množné číslo: los precios",
    "example": "¿Cuál es el precio?",
    "translation": "Jaká je cena?",
    "level": "A1"
  },
  {
    "es": "la comida",
    "cs": "jídlo / pokrm",
    "type": "podstatné jméno · ženský rod · množné číslo: las comidas",
    "example": "La comida está muy buena.",
    "translation": "Jídlo je velmi dobré.",
    "level": "A1"
  },
  {
    "es": "el desayuno",
    "cs": "snídaně",
    "type": "podstatné jméno · mužský rod · množné číslo: los desayunos",
    "example": "El desayuno está listo.",
    "translation": "Snídaně je připravená.",
    "level": "A1"
  },
  {
    "es": "la cena",
    "cs": "večeře",
    "type": "podstatné jméno · ženský rod · množné číslo: las cenas",
    "example": "La cena es a las ocho.",
    "translation": "Večeře je v osm.",
    "level": "A1"
  },
  {
    "es": "el arroz",
    "cs": "rýže",
    "type": "podstatné jméno · mužský rod · obvykle jednotné číslo",
    "example": "Quiero arroz con verduras.",
    "translation": "Chci rýži se zeleninou.",
    "level": "A1"
  },
  {
    "es": "el queso",
    "cs": "sýr",
    "type": "podstatné jméno · mužský rod · množné číslo: los quesos",
    "example": "Me gusta el queso.",
    "translation": "Mám rád/a sýr.",
    "level": "A1"
  },
  {
    "es": "el huevo",
    "cs": "vejce",
    "type": "podstatné jméno · mužský rod · množné číslo: los huevos",
    "example": "Como un huevo para desayunar.",
    "translation": "Snídám jedno vejce.",
    "level": "A1"
  },
  {
    "es": "la fruta",
    "cs": "ovoce",
    "type": "podstatné jméno · ženský rod · množné číslo: las frutas",
    "example": "Como fruta todos los días.",
    "translation": "Jím ovoce každý den.",
    "level": "A1"
  },
  {
    "es": "la verdura",
    "cs": "zelenina",
    "type": "podstatné jméno · ženský rod · množné číslo: las verduras",
    "example": "Compro verduras frescas.",
    "translation": "Kupuji čerstvou zeleninu.",
    "level": "A1"
  },
  {
    "es": "el pollo",
    "cs": "kuře / kuřecí maso",
    "type": "podstatné jméno · mužský rod · množné číslo: los pollos",
    "example": "Hoy comemos pollo.",
    "translation": "Dnes jíme kuře.",
    "level": "A1"
  },
  {
    "es": "el pescado",
    "cs": "ryba / rybí maso",
    "type": "podstatné jméno · mužský rod · množné číslo: los pescados",
    "example": "El pescado está fresco.",
    "translation": "Ryba je čerstvá.",
    "level": "A1"
  },
  {
    "es": "la carne",
    "cs": "maso",
    "type": "podstatné jméno · ženský rod · obvykle jednotné číslo",
    "example": "No como carne.",
    "translation": "Nejím maso.",
    "level": "A1"
  },
  {
    "es": "el zumo",
    "cs": "džus (Španělsko)",
    "type": "podstatné jméno · mužský rod · množné číslo: los zumos",
    "example": "Quiero un zumo de naranja.",
    "translation": "Chci pomerančový džus.",
    "level": "A1"
  },
  {
    "es": "el agua mineral",
    "cs": "minerální voda",
    "type": "podstatné jméno · ženský rod · množné číslo: las aguas minerales",
    "example": "Una botella de agua mineral, por favor.",
    "translation": "Jednu láhev minerální vody, prosím.",
    "level": "A1"
  },
  {
    "es": "la naranja",
    "cs": "pomeranč",
    "type": "podstatné jméno · ženský rod · množné číslo: las naranjas",
    "example": "La naranja es dulce.",
    "translation": "Pomeranč je sladký.",
    "level": "A1"
  },
  {
    "es": "el plátano",
    "cs": "banán",
    "type": "podstatné jméno · mužský rod · množné číslo: los plátanos",
    "example": "Como un plátano.",
    "translation": "Jím banán.",
    "level": "A1"
  },
  {
    "es": "el tomate",
    "cs": "rajče",
    "type": "podstatné jméno · mužský rod · množné číslo: los tomates",
    "example": "El tomate está rojo.",
    "translation": "Rajče je červené.",
    "level": "A1"
  },
  {
    "es": "la patata",
    "cs": "brambora (Španělsko)",
    "type": "podstatné jméno · ženský rod · množné číslo: las patatas",
    "example": "Quiero patatas, por favor.",
    "translation": "Chci brambory, prosím.",
    "level": "A1"
  },
  {
    "es": "el tiempo",
    "cs": "čas / počasí",
    "type": "podstatné jméno · mužský rod · množné číslo: los tiempos",
    "example": "No tengo tiempo hoy.",
    "translation": "Dnes nemám čas.",
    "level": "A1"
  },
  {
    "es": "la semana",
    "cs": "týden",
    "type": "podstatné jméno · ženský rod · množné číslo: las semanas",
    "example": "Trabajo cinco días a la semana.",
    "translation": "Pracuji pět dní v týdnu.",
    "level": "A1"
  },
  {
    "es": "el mes",
    "cs": "měsíc",
    "type": "podstatné jméno · mužský rod · množné číslo: los meses",
    "example": "Este mes estudio mucho.",
    "translation": "Tento měsíc se hodně učím.",
    "level": "A1"
  },
  {
    "es": "el año",
    "cs": "rok",
    "type": "podstatné jméno · mužský rod · množné číslo: los años",
    "example": "Tengo veinte años.",
    "translation": "Je mi dvacet let.",
    "level": "A1"
  },
  {
    "es": "la mañana",
    "cs": "ráno / dopoledne",
    "type": "podstatné jméno · ženský rod · množné číslo: las mañanas",
    "example": "Estudio por la mañana.",
    "translation": "Učím se ráno.",
    "level": "A1"
  },
  {
    "es": "la tarde",
    "cs": "odpoledne / podvečer",
    "type": "podstatné jméno · ženský rod · množné číslo: las tardes",
    "example": "Trabajo por la tarde.",
    "translation": "Pracuji odpoledne.",
    "level": "A1"
  },
  {
    "es": "ahora",
    "cs": "teď",
    "type": "příslovce času",
    "example": "No puedo hablar ahora.",
    "translation": "Teď nemohu mluvit.",
    "level": "A1"
  },
  {
    "es": "después",
    "cs": "potom / později",
    "type": "příslovce času",
    "example": "Después voy a casa.",
    "translation": "Potom jdu domů.",
    "level": "A1"
  },
  {
    "es": "siempre",
    "cs": "vždycky",
    "type": "příslovce četnosti",
    "example": "Siempre desayuno en casa.",
    "translation": "Vždycky snídám doma.",
    "level": "A1"
  },
  {
    "es": "a veces",
    "cs": "někdy / občas",
    "type": "příslovečné spojení",
    "example": "A veces voy al cine.",
    "translation": "Někdy chodím do kina.",
    "level": "A1"
  },
  {
    "es": "nunca",
    "cs": "nikdy",
    "type": "příslovce četnosti",
    "example": "Nunca bebo café por la noche.",
    "translation": "Nikdy nepiji kávu večer.",
    "level": "A1"
  },
  {
    "es": "aquí",
    "cs": "tady",
    "type": "příslovce místa",
    "example": "Estoy aquí.",
    "translation": "Jsem tady.",
    "level": "A1"
  },
  {
    "es": "allí",
    "cs": "tam",
    "type": "příslovce místa",
    "example": "El libro está allí.",
    "translation": "Kniha je tam.",
    "level": "A1"
  },
  {
    "es": "cerca",
    "cs": "blízko",
    "type": "příslovce místa",
    "example": "La escuela está cerca.",
    "translation": "Škola je blízko.",
    "level": "A1"
  },
  {
    "es": "lejos",
    "cs": "daleko",
    "type": "příslovce místa",
    "example": "El aeropuerto está lejos.",
    "translation": "Letiště je daleko.",
    "level": "A1"
  },
  {
    "es": "gracias por",
    "cs": "děkuji za",
    "type": "užitečné spojení",
    "example": "Gracias por tu ayuda.",
    "translation": "Děkuji za tvoji pomoc.",
    "level": "A1"
  },
  {
    "es": "¿Cuánto cuesta?",
    "cs": "Kolik to stojí?",
    "type": "užitečná otázka",
    "example": "¿Cuánto cuesta este libro?",
    "translation": "Kolik stojí tato kniha?",
    "level": "A1"
  },
  {
    "es": "¿Dónde está…?",
    "cs": "Kde je…?",
    "type": "užitečná otázka",
    "example": "¿Dónde está la estación?",
    "translation": "Kde je nádraží?",
    "level": "A1"
  },
  {
    "es": "No entiendo.",
    "cs": "Nerozumím.",
    "type": "užitečná fráze",
    "example": "Perdón, no entiendo.",
    "translation": "Promiňte, nerozumím.",
    "level": "A1"
  },
  {
    "es": "¿Puede repetir?",
    "cs": "Můžete to zopakovat?",
    "type": "zdvořilá otázka",
    "example": "¿Puede repetir, por favor?",
    "translation": "Můžete to prosím zopakovat?",
    "level": "A1"
  },
  {
    "es": "estudiar",
    "cs": "studovat / učit se",
    "type": "sloveso · -ar",
    "example": "Estudio español cada día.",
    "translation": "Každý den se učím španělsky.",
    "level": "A1"
  },
  {
    "es": "trabajar",
    "cs": "pracovat",
    "type": "sloveso · -ar",
    "example": "Trabajo de lunes a viernes.",
    "translation": "Pracuji od pondělí do pátku.",
    "level": "A1"
  },
  {
    "es": "comprar",
    "cs": "kupovat",
    "type": "sloveso · -ar",
    "example": "Compro fruta en el mercado.",
    "translation": "Kupuji ovoce na trhu.",
    "level": "A1"
  },
  {
    "es": "escuchar",
    "cs": "poslouchat",
    "type": "sloveso · -ar",
    "example": "Escucho música en casa.",
    "translation": "Doma poslouchám hudbu.",
    "level": "A1"
  },
  {
    "es": "mirar",
    "cs": "dívat se",
    "type": "sloveso · -ar",
    "example": "Miro una película.",
    "translation": "Dívám se na film.",
    "level": "A1"
  },
  {
    "es": "caminar",
    "cs": "chodit / procházet se",
    "type": "sloveso · -ar",
    "example": "Camino al colegio.",
    "translation": "Chodím pěšky do školy.",
    "level": "A1"
  },
  {
    "es": "necesitar",
    "cs": "potřebovat",
    "type": "sloveso · -ar",
    "example": "Necesito ayuda.",
    "translation": "Potřebuji pomoc.",
    "level": "A1"
  },
  {
    "es": "aprender",
    "cs": "učit se / naučit se",
    "type": "sloveso · -er",
    "example": "Quiero aprender español.",
    "translation": "Chci se naučit španělsky.",
    "level": "A1"
  },
  {
    "es": "leer",
    "cs": "číst",
    "type": "sloveso · -er",
    "example": "Leo un libro por la noche.",
    "translation": "Večer čtu knihu.",
    "level": "A1"
  },
  {
    "es": "escribir",
    "cs": "psát",
    "type": "sloveso · -ir",
    "example": "Escribo un mensaje.",
    "translation": "Píšu zprávu.",
    "level": "A1"
  },
  {
    "es": "abrir",
    "cs": "otevřít / otevírat",
    "type": "sloveso · -ir",
    "example": "Abro la puerta.",
    "translation": "Otevírám dveře.",
    "level": "A1"
  },
  {
    "es": "ir",
    "cs": "jít / jet",
    "type": "nepravidelné sloveso",
    "example": "Voy a la escuela en autobús.",
    "translation": "Jezdím do školy autobusem.",
    "level": "A1"
  },
  {
    "es": "hacer",
    "cs": "dělat",
    "type": "nepravidelné sloveso",
    "example": "Hago los deberes por la tarde.",
    "translation": "Odpoledne dělám domácí úkoly.",
    "level": "A1"
  },
  {
    "es": "poder",
    "cs": "moci / umět",
    "type": "nepravidelné sloveso",
    "example": "¿Puedes ayudarme?",
    "translation": "Můžeš mi pomoct?",
    "level": "A1"
  },
  {
    "es": "venir",
    "cs": "přijít / přijet",
    "type": "nepravidelné sloveso",
    "example": "¿Vienes conmigo?",
    "translation": "Půjdeš se mnou?",
    "level": "A1"
  },
  {
    "es": "gustar",
    "cs": "líbit se / chutnat",
    "type": "sloveso s nepřímým předmětem",
    "example": "Me gusta la música.",
    "translation": "Líbí se mi hudba.",
    "level": "A1"
  },
  {
    "es": "tener que",
    "cs": "muset",
    "type": "slovesné spojení + infinitiv",
    "example": "Tengo que estudiar.",
    "translation": "Musím se učit.",
    "level": "A1"
  },
  {
    "es": "alto",
    "cs": "vysoký",
    "type": "přídavné jméno · alto/alta · množné číslo altos/altas",
    "example": "El edificio es alto.",
    "translation": "Budova je vysoká.",
    "level": "A1"
  },
  {
    "es": "bajo",
    "cs": "nízký / malý vzrůstem",
    "type": "přídavné jméno · bajo/baja · množné číslo bajos/bajas",
    "example": "La mesa es baja.",
    "translation": "Stůl je nízký.",
    "level": "A1"
  },
  {
    "es": "bonito",
    "cs": "hezký",
    "type": "přídavné jméno · bonito/bonita · množné číslo bonitos/bonitas",
    "example": "Es una ciudad bonita.",
    "translation": "Je to hezké město.",
    "level": "A1"
  },
  {
    "es": "fácil",
    "cs": "snadný",
    "type": "přídavné jméno · stejné pro oba rody · množné číslo fáciles",
    "example": "El ejercicio es fácil.",
    "translation": "Cvičení je snadné.",
    "level": "A1"
  },
  {
    "es": "difícil",
    "cs": "obtížný",
    "type": "přídavné jméno · stejné pro oba rody · množné číslo difíciles",
    "example": "El español no es difícil.",
    "translation": "Španělština není obtížná.",
    "level": "A1"
  },
  {
    "es": "caliente",
    "cs": "horký / teplý",
    "type": "přídavné jméno · caliente/caliente · množné číslo calientes",
    "example": "El café está caliente.",
    "translation": "Káva je horká.",
    "level": "A1"
  },
  {
    "es": "frío",
    "cs": "studený",
    "type": "přídavné jméno · frío/fría · množné číslo fríos/frías",
    "example": "El agua está fría.",
    "translation": "Voda je studená.",
    "level": "A1"
  },
  {
    "es": "rápido",
    "cs": "rychlý",
    "type": "přídavné jméno · rápido/rápida · množné číslo rápidos/rápidas",
    "example": "El tren es rápido.",
    "translation": "Vlak je rychlý.",
    "level": "A1"
  },
  {
    "es": "lento",
    "cs": "pomalý",
    "type": "přídavné jméno · lento/lenta · množné číslo lentos/lentas",
    "example": "El autobús es lento.",
    "translation": "Autobus je pomalý.",
    "level": "A1"
  },
  {
    "es": "feliz",
    "cs": "šťastný",
    "type": "přídavné jméno · feliz/feliz · množné číslo felices",
    "example": "Estoy feliz hoy.",
    "translation": "Dnes jsem šťastný/šťastná.",
    "level": "A1"
  },
  {
    "es": "rojo",
    "cs": "červený",
    "type": "přídavné jméno · rojo/roja · množné číslo rojos/rojas",
    "example": "El coche es rojo.",
    "translation": "Auto je červené.",
    "level": "A1"
  },
  {
    "es": "azul",
    "cs": "modrý",
    "type": "přídavné jméno · stejné pro oba rody · množné číslo azules",
    "example": "La mochila es azul.",
    "translation": "Batoh je modrý.",
    "level": "A1"
  },
  {
    "es": "blanco",
    "cs": "bílý",
    "type": "přídavné jméno · blanco/blanca · množné číslo blancos/blancas",
    "example": "La camisa es blanca.",
    "translation": "Košile je bílá.",
    "level": "A1"
  },
  {
    "es": "negro",
    "cs": "černý",
    "type": "přídavné jméno · negro/negra · množné číslo negros/negras",
    "example": "Los zapatos son negros.",
    "translation": "Boty jsou černé.",
    "level": "A1"
  },
  {
    "es": "uno",
    "cs": "jedna / jeden (číslo 1)",
    "type": "číslovka",
    "example": "Tengo un hermano y una hermana.",
    "translation": "Mám jednoho bratra a jednu sestru.",
    "level": "A1"
  },
  {
    "es": "dos",
    "cs": "dva",
    "type": "číslovka",
    "example": "Tengo dos libros.",
    "translation": "Mám dvě knihy.",
    "level": "A1"
  },
  {
    "es": "tres",
    "cs": "tři",
    "type": "číslovka",
    "example": "Hay tres personas.",
    "translation": "Jsou tam tři lidé.",
    "level": "A1"
  },
  {
    "es": "cuatro",
    "cs": "čtyři",
    "type": "číslovka",
    "example": "La clase empieza a las cuatro.",
    "translation": "Hodina začíná ve čtyři.",
    "level": "A1"
  },
  {
    "es": "cinco",
    "cs": "pět",
    "type": "číslovka",
    "example": "Tengo cinco euros.",
    "translation": "Mám pět eur.",
    "level": "A1"
  },
  {
    "es": "con",
    "cs": "s / se",
    "type": "předložka",
    "example": "Voy con mi amigo.",
    "translation": "Jdu se svým kamarádem.",
    "level": "A1"
  },
  {
    "es": "sin",
    "cs": "bez",
    "type": "předložka",
    "example": "Café sin azúcar, por favor.",
    "translation": "Kávu bez cukru, prosím.",
    "level": "A1"
  },
  {
    "es": "para",
    "cs": "pro / k / za účelem",
    "type": "předložka · význam závisí na kontextu",
    "example": "Este regalo es para ti.",
    "translation": "Tento dárek je pro tebe.",
    "level": "A1"
  },
  {
    "es": "porque",
    "cs": "protože",
    "type": "spojka",
    "example": "Estudio español porque me gusta.",
    "translation": "Učím se španělsky, protože mě baví.",
    "level": "A1"
  },
  {
    "es": "pero",
    "cs": "ale",
    "type": "spojka",
    "example": "Quiero ir, pero no puedo.",
    "translation": "Chci jít, ale nemohu.",
    "level": "A1"
  },
  {
    "es": "y",
    "cs": "a",
    "type": "spojka",
    "example": "Tengo un perro y un gato.",
    "translation": "Mám psa a kočku.",
    "level": "A1"
  },
  {
    "es": "el mapa",
    "cs": "mapa",
    "type": "podstatné jméno · mužský rod · množné číslo: los mapas",
    "example": "El mapa está sobre la mesa.",
    "translation": "Mapa je na stole.",
    "level": "A1"
  },
  {
    "es": "la mano",
    "cs": "ruka",
    "type": "podstatné jméno · ženský rod · množné číslo: las manos",
    "example": "Levanto la mano.",
    "translation": "Zvedám ruku.",
    "level": "A1"
  },
  {
    "es": "la foto",
    "cs": "fotografie",
    "type": "podstatné jméno · ženský rod · množné číslo: las fotos",
    "example": "Esta foto es muy bonita.",
    "translation": "Tato fotografie je moc hezká.",
    "level": "A1"
  }
,

  {
    "es": "el vecino",
    "cs": "soused",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los vecinos",
    "example": "El vecino es muy amable.",
    "translation": "Soused je velmi milý."
  },
  {
    "es": "la vecina",
    "cs": "sousedka",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · ženský rod · množné číslo: las vecinas",
    "example": "Mi vecina vive aquí.",
    "translation": "Moje sousedka bydlí tady."
  },
  {
    "es": "el barrio",
    "cs": "čtvrť",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los barrios",
    "example": "Mi barrio es tranquilo.",
    "translation": "Moje čtvrť je klidná."
  },
  {
    "es": "la plaza",
    "cs": "náměstí",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · ženský rod · množné číslo: las plazas",
    "example": "Nos vemos en la plaza.",
    "translation": "Uvidíme se na náměstí."
  },
  {
    "es": "el parque",
    "cs": "park",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los parques",
    "example": "Los niños juegan en el parque.",
    "translation": "Děti si hrají v parku."
  },
  {
    "es": "la farmacia",
    "cs": "lékárna",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · ženský rod · množné číslo: las farmacias",
    "example": "La farmacia está abierta.",
    "translation": "Lékárna je otevřená."
  },
  {
    "es": "el banco",
    "cs": "banka",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los bancos",
    "example": "El banco está cerca del centro.",
    "translation": "Banka je blízko centra."
  },
  {
    "es": "el mercado",
    "cs": "trh",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los mercados",
    "example": "Compro fruta en el mercado.",
    "translation": "Kupuji ovoce na trhu."
  },
  {
    "es": "la biblioteca",
    "cs": "knihovna",
    "level": "A1",
    "topic": "komunita",
    "type": "podstatné jméno · ženský rod · množné číslo: las bibliotecas",
    "example": "Estudio en la biblioteca.",
    "translation": "Učím se v knihovně."
  },
  {
    "es": "el semáforo",
    "cs": "semafor",
    "level": "A2",
    "topic": "komunita",
    "type": "podstatné jméno · mužský rod · množné číslo: los semáforos",
    "example": "Espera: el semáforo está en rojo.",
    "translation": "Počkej: na semaforu svítí červená."
  },
  {
    "es": "la acera",
    "cs": "chodník",
    "level": "A2",
    "topic": "komunita",
    "type": "podstatné jméno · ženský rod · množné číslo: las aceras",
    "example": "Camina por la acera.",
    "translation": "Jdi po chodníku."
  },
  {
    "es": "cruzar",
    "cs": "přejít / přecházet",
    "level": "A2",
    "topic": "komunita",
    "type": "sloveso · -ar",
    "example": "Cruza la calle con cuidado.",
    "translation": "Přejdi ulici opatrně."
  },
  {
    "es": "la botella",
    "cs": "láhev",
    "level": "A1",
    "topic": "jídlo",
    "type": "podstatné jméno · ženský rod · množné číslo: las botellas",
    "example": "Una botella de agua, por favor.",
    "translation": "Jednu láhev vody, prosím."
  },
  {
    "es": "la cuenta",
    "cs": "účet",
    "level": "A2",
    "topic": "jídlo",
    "type": "podstatné jméno · ženský rod · množné číslo: las cuentas",
    "example": "La cuenta, por favor.",
    "translation": "Účet, prosím."
  },
  {
    "es": "pedir",
    "cs": "objednat / požádat",
    "level": "A2",
    "topic": "jídlo",
    "type": "nepravidelné sloveso · e → i v některých tvarech",
    "example": "Quiero pedir una ensalada.",
    "translation": "Chci si objednat salát."
  },
  {
    "es": "la almohada",
    "cs": "polštář",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · ženský rod · množné číslo: las almohadas",
    "example": "La almohada es muy cómoda.",
    "translation": "Polštář je velmi pohodlný."
  },
  {
    "es": "la manta",
    "cs": "deka",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · ženský rod · množné číslo: las mantas",
    "example": "Necesito una manta.",
    "translation": "Potřebuji deku."
  },
  {
    "es": "el armario",
    "cs": "skříň",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · mužský rod · množné číslo: los armarios",
    "example": "La ropa está en el armario.",
    "translation": "Oblečení je ve skříni."
  },
  {
    "es": "el espejo",
    "cs": "zrcadlo",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · mužský rod · množné číslo: los espejos",
    "example": "Hay un espejo en el baño.",
    "translation": "V koupelně je zrcadlo."
  },
  {
    "es": "la nevera",
    "cs": "lednice",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · ženský rod · množné číslo: las neveras",
    "example": "La leche está en la nevera.",
    "translation": "Mléko je v lednici."
  },
  {
    "es": "el suelo",
    "cs": "podlaha / zem",
    "level": "A2",
    "topic": "domov",
    "type": "podstatné jméno · mužský rod",
    "example": "El suelo está limpio.",
    "translation": "Podlaha je čistá."
  },
  {
    "es": "la lámpara",
    "cs": "lampa",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · ženský rod · množné číslo: las lámparas",
    "example": "Enciende la lámpara, por favor.",
    "translation": "Rozsviť lampu, prosím."
  },
  {
    "es": "la ducha",
    "cs": "sprcha",
    "level": "A1",
    "topic": "domov",
    "type": "podstatné jméno · ženský rod · množné číslo: las duchas",
    "example": "Me ducho por la mañana.",
    "translation": "Ráno se sprchuji."
  },
  {
    "es": "limpiar",
    "cs": "uklízet / čistit",
    "level": "A1",
    "topic": "domov",
    "type": "sloveso · -ar",
    "example": "Limpio mi habitación los sábados.",
    "translation": "V sobotu uklízím svůj pokoj."
  },
  {
    "es": "ordenar",
    "cs": "uklízet / uspořádat",
    "level": "A2",
    "topic": "domov",
    "type": "sloveso · -ar",
    "example": "Ordeno mi escritorio.",
    "translation": "Uklízím si pracovní stůl."
  },
  {
    "es": "despertarse",
    "cs": "probudit se",
    "level": "A1",
    "topic": "denní rutina",
    "type": "zvratné sloveso · e → ie",
    "example": "Me despierto a las seis.",
    "translation": "Probouzím se v šest."
  },
  {
    "es": "levantarse",
    "cs": "vstávat",
    "level": "A1",
    "topic": "denní rutina",
    "type": "zvratné sloveso · -ar",
    "example": "Me levanto temprano.",
    "translation": "Vstávám brzy."
  },
  {
    "es": "ducharse",
    "cs": "sprchovat se",
    "level": "A1",
    "topic": "denní rutina",
    "type": "zvratné sloveso · -ar",
    "example": "Me ducho después de correr.",
    "translation": "Sprchuji se po běhání."
  },
  {
    "es": "vestirse",
    "cs": "oblékat se",
    "level": "A1",
    "topic": "denní rutina",
    "type": "zvratné sloveso · e → i",
    "example": "Me visto antes del desayuno.",
    "translation": "Oblékám se před snídaní."
  },
  {
    "es": "acostarse",
    "cs": "jít spát / ulehnout",
    "level": "A1",
    "topic": "denní rutina",
    "type": "zvratné sloveso · o → ue",
    "example": "Me acuesto a las diez.",
    "translation": "Chodím spát v deset."
  },
  {
    "es": "preparar",
    "cs": "připravit",
    "level": "A1",
    "topic": "denní rutina",
    "type": "sloveso · -ar",
    "example": "Preparo la mochila por la noche.",
    "translation": "Večer si připravuji batoh."
  },
  {
    "es": "tardar",
    "cs": "trvat / zabrat čas",
    "level": "A2",
    "topic": "denní rutina",
    "type": "sloveso · -ar",
    "example": "Tardo veinte minutos en llegar.",
    "translation": "Cesta mi trvá dvacet minut."
  },
  {
    "es": "a menudo",
    "cs": "často",
    "level": "A2",
    "topic": "denní rutina",
    "type": "příslovečné spojení",
    "example": "A menudo leo antes de dormir.",
    "translation": "Často čtu před spaním."
  },
  {
    "es": "el horario",
    "cs": "rozvrh / časový plán",
    "level": "A2",
    "topic": "škola a práce",
    "type": "podstatné jméno · mužský rod · množné číslo: los horarios",
    "example": "Mi horario cambia cada semana.",
    "translation": "Můj rozvrh se každý týden mění."
  },
  {
    "es": "la asignatura",
    "cs": "školní předmět",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · ženský rod · množné číslo: las asignaturas",
    "example": "Mi asignatura favorita es historia.",
    "translation": "Můj oblíbený předmět jsou dějiny."
  },
  {
    "es": "el examen",
    "cs": "zkouška / test",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · mužský rod · množné číslo: los exámenes",
    "example": "Mañana tengo un examen.",
    "translation": "Zítra mám test."
  },
  {
    "es": "los deberes",
    "cs": "domácí úkoly",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · množné číslo",
    "example": "Hago los deberes después de clase.",
    "translation": "Dělám domácí úkoly po vyučování."
  },
  {
    "es": "la pregunta",
    "cs": "otázka",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · ženský rod · množné číslo: las preguntas",
    "example": "Tengo una pregunta.",
    "translation": "Mám otázku."
  },
  {
    "es": "la respuesta",
    "cs": "odpověď",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · ženský rod · množné číslo: las respuestas",
    "example": "No sé la respuesta.",
    "translation": "Nevím odpověď."
  },
  {
    "es": "explicar",
    "cs": "vysvětlit",
    "level": "A1",
    "topic": "škola a práce",
    "type": "sloveso · -ar",
    "example": "La profesora explica la palabra.",
    "translation": "Učitelka vysvětluje to slovo."
  },
  {
    "es": "la reunión",
    "cs": "schůzka / porada",
    "level": "A2",
    "topic": "škola a práce",
    "type": "podstatné jméno · ženský rod · množné číslo: las reuniones",
    "example": "La reunión empieza a las nueve.",
    "translation": "Schůzka začíná v devět."
  },
  {
    "es": "el compañero",
    "cs": "spolužák / kolega",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · mužský rod · množné číslo: los compañeros",
    "example": "Mi compañero habla inglés.",
    "translation": "Můj spolužák mluví anglicky."
  },
  {
    "es": "la compañera",
    "cs": "spolužačka / kolegyně",
    "level": "A1",
    "topic": "škola a práce",
    "type": "podstatné jméno · ženský rod · množné číslo: las compañeras",
    "example": "Mi compañera es muy simpática.",
    "translation": "Moje spolužačka je velmi sympatická."
  },
  {
    "es": "el cuerpo",
    "cs": "tělo",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · mužský rod",
    "example": "Me duele el cuerpo.",
    "translation": "Bolí mě tělo."
  },
  {
    "es": "la cabeza",
    "cs": "hlava",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · ženský rod",
    "example": "Me duele la cabeza.",
    "translation": "Bolí mě hlava."
  },
  {
    "es": "la espalda",
    "cs": "záda",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · ženský rod",
    "example": "Me duele la espalda.",
    "translation": "Bolí mě záda."
  },
  {
    "es": "el brazo",
    "cs": "paže / ruka",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · mužský rod · množné číslo: los brazos",
    "example": "Levanto el brazo.",
    "translation": "Zvedám paži."
  },
  {
    "es": "la pierna",
    "cs": "noha",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · ženský rod · množné číslo: las piernas",
    "example": "Me duele la pierna.",
    "translation": "Bolí mě noha."
  },
  {
    "es": "el pie",
    "cs": "chodidlo / noha",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · mužský rod · množné číslo: los pies",
    "example": "Tengo frío en los pies.",
    "translation": "Je mi zima na nohy."
  },
  {
    "es": "la fiebre",
    "cs": "horečka",
    "level": "A2",
    "topic": "zdraví",
    "type": "podstatné jméno · ženský rod",
    "example": "Tengo fiebre desde ayer.",
    "translation": "Mám od včerejška horečku."
  },
  {
    "es": "el médico / la médica",
    "cs": "lékař / lékařka",
    "level": "A1",
    "topic": "zdraví",
    "type": "podstatné jméno · mužský a ženský rod",
    "example": "Necesito hablar con el médico.",
    "translation": "Potřebuji mluvit s lékařem."
  },
  {
    "es": "enfermo / enferma",
    "cs": "nemocný / nemocná",
    "level": "A1",
    "topic": "zdraví",
    "type": "přídavné jméno · tvary podle rodu a čísla",
    "example": "Hoy estoy enfermo.",
    "translation": "Dnes jsem nemocný."
  },
  {
    "es": "descansar",
    "cs": "odpočívat",
    "level": "A1",
    "topic": "zdraví",
    "type": "sloveso · -ar",
    "example": "Necesitas descansar.",
    "translation": "Potřebuješ odpočívat."
  },
  {
    "es": "el partido",
    "cs": "zápas",
    "level": "A1",
    "topic": "volný čas",
    "type": "podstatné jméno · mužský rod · množné číslo: los partidos",
    "example": "El partido empieza a las cinco.",
    "translation": "Zápas začíná v pět."
  },
  {
    "es": "entrenar",
    "cs": "trénovat",
    "level": "A1",
    "topic": "volný čas",
    "type": "sloveso · -ar",
    "example": "Entreno tres veces por semana.",
    "translation": "Trénuji třikrát týdně."
  },
  {
    "es": "el equipo",
    "cs": "tým",
    "level": "A1",
    "topic": "volný čas",
    "type": "podstatné jméno · mužský rod · množné číslo: los equipos",
    "example": "Mi equipo juega hoy.",
    "translation": "Můj tým dnes hraje."
  },
  {
    "es": "la música",
    "cs": "hudba",
    "level": "A1",
    "topic": "volný čas",
    "type": "podstatné jméno · ženský rod",
    "example": "Escucho música todos los días.",
    "translation": "Každý den poslouchám hudbu."
  },
  {
    "es": "la película",
    "cs": "film",
    "level": "A1",
    "topic": "volný čas",
    "type": "podstatné jméno · ženský rod · množné číslo: las películas",
    "example": "Vemos una película esta noche.",
    "translation": "Dnes večer se díváme na film."
  },
  {
    "es": "dibujar",
    "cs": "kreslit",
    "level": "A1",
    "topic": "volný čas",
    "type": "sloveso · -ar",
    "example": "Mi hermana sabe dibujar.",
    "translation": "Moje sestra umí kreslit."
  },
  {
    "es": "viajar",
    "cs": "cestovat",
    "level": "A1",
    "topic": "volný čas",
    "type": "sloveso · -ar",
    "example": "Quiero viajar por España.",
    "translation": "Chci cestovat po Španělsku."
  },
  {
    "es": "la entrada",
    "cs": "vstupenka / vstup",
    "level": "A2",
    "topic": "volný čas",
    "type": "podstatné jméno · ženský rod · množné číslo: las entradas",
    "example": "Compro dos entradas para el cine.",
    "translation": "Kupuji dvě vstupenky do kina."
  },
  {
    "es": "la lluvia",
    "cs": "déšť",
    "level": "A1",
    "topic": "počasí",
    "type": "podstatné jméno · ženský rod",
    "example": "La lluvia empieza por la tarde.",
    "translation": "Déšť začíná odpoledne."
  },
  {
    "es": "la nieve",
    "cs": "sníh",
    "level": "A1",
    "topic": "počasí",
    "type": "podstatné jméno · ženský rod",
    "example": "En invierno hay nieve en las montañas.",
    "translation": "V zimě je na horách sníh."
  },
  {
    "es": "el viento",
    "cs": "vítr",
    "level": "A1",
    "topic": "počasí",
    "type": "podstatné jméno · mužský rod",
    "example": "Hoy hace mucho viento.",
    "translation": "Dnes hodně fouká."
  },
  {
    "es": "la nube",
    "cs": "mrak",
    "level": "A1",
    "topic": "počasí",
    "type": "podstatné jméno · ženský rod · množné číslo: las nubes",
    "example": "Hay muchas nubes en el cielo.",
    "translation": "Na obloze je mnoho mraků."
  },
  {
    "es": "soleado / soleada",
    "cs": "slunečný / slunečná",
    "level": "A1",
    "topic": "počasí",
    "type": "přídavné jméno · tvary podle rodu a čísla",
    "example": "Mañana será un día soleado.",
    "translation": "Zítra bude slunečný den."
  },
  {
    "es": "hacer frío",
    "cs": "být chladno",
    "level": "A1",
    "topic": "počasí",
    "type": "ustálené slovesné spojení",
    "example": "En enero hace frío.",
    "translation": "V lednu je chladno."
  },
  {
    "es": "hacer calor",
    "cs": "být horko",
    "level": "A1",
    "topic": "počasí",
    "type": "ustálené slovesné spojení",
    "example": "En verano hace mucho calor.",
    "translation": "V létě je velké horko."
  },
  {
    "es": "el billete de ida y vuelta",
    "cs": "zpáteční jízdenka",
    "level": "A2",
    "topic": "cestování",
    "type": "ustálené podstatné jméno · mužský rod",
    "example": "Quiero un billete de ida y vuelta.",
    "translation": "Chci zpáteční jízdenku."
  },
  {
    "es": "la maleta",
    "cs": "kufr",
    "level": "A1",
    "topic": "cestování",
    "type": "podstatné jméno · ženský rod · množné číslo: las maletas",
    "example": "Mi maleta es pequeña.",
    "translation": "Můj kufr je malý."
  },
  {
    "es": "la reserva",
    "cs": "rezervace",
    "level": "A2",
    "topic": "cestování",
    "type": "podstatné jméno · ženský rod · množné číslo: las reservas",
    "example": "Tengo una reserva para dos personas.",
    "translation": "Mám rezervaci pro dvě osoby."
  },
  {
    "es": "el alojamiento",
    "cs": "ubytování",
    "level": "A2",
    "topic": "cestování",
    "type": "podstatné jméno · mužský rod",
    "example": "Buscamos alojamiento cerca del centro.",
    "translation": "Hledáme ubytování blízko centra."
  },
  {
    "es": "la salida",
    "cs": "odjezd / východ",
    "level": "A2",
    "topic": "cestování",
    "type": "podstatné jméno · ženský rod · množné číslo: las salidas",
    "example": "La salida del tren es a las diez.",
    "translation": "Odjezd vlaku je v deset."
  },
  {
    "es": "la llegada",
    "cs": "příjezd / příchod",
    "level": "A2",
    "topic": "cestování",
    "type": "podstatné jméno · ženský rod · množné číslo: las llegadas",
    "example": "La llegada está prevista para las seis.",
    "translation": "Příjezd je plánován na šestou."
  },
  {
    "es": "perder",
    "cs": "ztratit / zmeškat",
    "level": "A2",
    "topic": "cestování",
    "type": "nepravidelné sloveso · e → ie v některých tvarech",
    "example": "No quiero perder el autobús.",
    "translation": "Nechci zmeškat autobus."
  },
  {
    "es": "reservar",
    "cs": "rezervovat",
    "level": "A2",
    "topic": "cestování",
    "type": "sloveso · -ar",
    "example": "Quiero reservar una habitación.",
    "translation": "Chci rezervovat pokoj."
  }

,

  {
    "es": "el aceite",
    "cs": "olej",
    "type": "podstatné jméno · mužský rod · množné číslo: los aceites",
    "example": "Añade un poco de aceite a la ensalada.",
    "translation": "Přidej do salátu trochu oleje.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "la sal",
    "cs": "sůl",
    "type": "podstatné jméno · ženský rod",
    "example": "La sopa necesita un poco de sal.",
    "translation": "Polévka potřebuje trochu soli.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "el azúcar",
    "cs": "cukr",
    "type": "podstatné jméno · mužský rod; užívá se také ženský rod",
    "example": "No pongo azúcar en el café.",
    "translation": "Do kávy nedávám cukr.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "la sopa",
    "cs": "polévka",
    "type": "podstatné jméno · ženský rod · množné číslo: las sopas",
    "example": "La sopa está caliente.",
    "translation": "Polévka je horká.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "la ensalada",
    "cs": "salát",
    "type": "podstatné jméno · ženský rod · množné číslo: las ensaladas",
    "example": "Quiero una ensalada pequeña.",
    "translation": "Chci malý salát.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "el plato",
    "cs": "talíř / pokrm",
    "type": "podstatné jméno · mužský rod · množné číslo: los platos",
    "example": "El plato está sobre la mesa.",
    "translation": "Talíř je na stole.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "la cuchara",
    "cs": "lžíce",
    "type": "podstatné jméno · ženský rod · množné číslo: las cucharas",
    "example": "Necesito una cuchara para la sopa.",
    "translation": "Potřebuji lžíci na polévku.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "el tenedor",
    "cs": "vidlička",
    "type": "podstatné jméno · mužský rod · množné číslo: los tenedores",
    "example": "El tenedor está a la izquierda del plato.",
    "translation": "Vidlička je vlevo od talíře.",
    "level": "A1",
    "topic": "jídlo"
  },
  {
    "es": "el cuchillo",
    "cs": "nůž",
    "type": "podstatné jméno · mužský rod · množné číslo: los cuchillos",
    "example": "Corto el pan con un cuchillo.",
    "translation": "Krájím chléb nožem.",
    "level": "A1",
    "topic": "jídlo"
  }

]
const grammar=[
{title:"Rod podstatných jmen",body:"Španělská podstatná jména jsou mužského nebo ženského rodu. Koncovky -o a -a jsou užitečná vodítka, nikoli neomylná pravidla. Uč se podstatné jméno vždy společně se členem a všímej si shody přídavných jmen.",examples:["el libro → los libros – mužský rod","la casa → las casas – ženský rod","el problema → los problemas – mužský rod, přestože končí na -a","la mano → las manos – ženský rod, přestože končí na -o"]},
{title:"Určité a neurčité členy",body:"Určité členy jsou el, la, los, las. Neurčité členy jsou un, una, unos, unas. Člen se shoduje s podstatným jménem v rodě a čísle. Před ženským podstatným jménem začínajícím přízvučným a-/ha- se v jednotném čísle používá el, pokud bezprostředně následuje podstatné jméno: el agua fría; v množném čísle las aguas.",examples:["el perro / un perro – pes","la mesa / una mesa – stůl","los libros / unos libros – knihy","las casas / unas casas – domy","el agua fría – studená voda"]},
{title:"Množné číslo",body:"Po samohlásce se obvykle přidává -s. Po většině souhlásek -es. Slova končící na -z mění z na c a přidávají -es. Některé výrazy mají zvláštní nebo neměnnou podobu.",examples:["casa → casas","papel → papeles","lápiz → lápices","joven → jóvenes"]},
{title:"Shoda přídavných jmen",body:"Přídavné jméno se obvykle přizpůsobuje rodu a číslu podstatného jména. Přídavná jména končící na -o často mění -o na -a; mnoho přídavných jmen na -e nebo souhlásku má stejný tvar pro mužský i ženský rod.",examples:["un coche rojo / una casa roja","libros nuevos / casas nuevas","un libro interesante / una película interesante","un chico feliz / dos chicas felices"]},
{title:"Přítomný čas pravidelných sloves",body:"Infinitivy končí na -ar, -er nebo -ir. V přítomném čase se odtrhne koncovka a připojí se osobní koncovka. Ve Španělsku se používá vosotros/vosotras; v Latinské Americe se běžně používá ustedes.",examples:["hablar: hablo, hablas, habla, hablamos, habláis, hablan","comer: como, comes, come, comemos, coméis, comen","vivir: vivo, vives, vive, vivimos, vivís, viven"]},
{title:"Ser a estar – dvě slovesa „být“",body:"Ser se používá mimo jiné pro identitu, původ, povolání a charakteristické vlastnosti. Estar se používá pro polohu a stavy. Nejde o jednoduché pravidlo „trvalé versus dočasné“; význam závisí na konstrukci a kontextu.",examples:["Soy estudiante. – Jsem student.","Soy de Chequia. – Jsem z Česka.","Estoy en casa. – Jsem doma.","Estoy cansado/a. – Jsem unavený/á."]},
{title:"Tener a věk",body:"Tener znamená mít a je nepravidelné. Ve španělštině se věk vyjadřuje slovesem tener, nikoli ser nebo estar.",examples:["tengo, tienes, tiene, tenemos, tenéis, tienen","Tengo veinte años. – Je mi dvacet let.","Tengo hambre. – Mám hlad.","Tengo sed. – Mám žízeň."]},
{title:"Sloveso gustar",body:"Gustar se staví jinak než české „mít rád“. Věc, která se líbí, je gramatickým podmětem. Používá se me/te/le/nos/os/les gusta u jednotného čísla a infinitivu; gustan u množného čísla.",examples:["Me gusta el café. – Mám rád/a kávu.","Me gustan los libros. – Mám rád/a knihy.","¿Te gusta bailar? – Rád/a tančíš?"]},
{title:"Zápor a otázky",body:"Zápor se tvoří pomocí no před časovaným slovesem. Otázky mohou mít stejný slovosled jako oznamovací věty, ale v psaní mají úvodní i koncový otazník. Otázací slova mají často přízvuk.",examples:["No hablo francés. – Nemluvím francouzsky.","¿Dónde vives? – Kde bydlíš?","¿Qué quieres? – Co chceš?","¿Cuándo empieza? – Kdy to začíná?"]},
{title:"Předložky a spojky",body:"Předložky se často nepřekládají jedním českým slovem. Por a para mají více použití; začátečník se je učí nejlépe v celých spojeních a větách. De + el se stahuje na del, a + el na al.",examples:["Voy al colegio. – Jdu do školy.","El libro del profesor. – Učitelova kniha.","Este regalo es para ti. – Tento dárek je pro tebe.","Estudio porque tengo un examen. – Učím se, protože mám zkoušku."]},
{title:"Výslovnost a přízvuk",body:"Přízvuk je důležitý pro výslovnost i význam. Samohlásky a, e, i, o, u se vyslovují poměrně stálým způsobem. Písmeno ñ je samostatné písmeno a vyslovuje se podobně jako české ň. Přízvuková znaménka se musí psát.",examples:["año – rok; ano – konečník (pozor na ñ)","sí – ano; si – jestli","papá – táta; papa – brambora v některých regionech"]},
{title:"Rozdíly mezi Španělskem a Latinskou Amerikou",body:"Španělština má regionální varianty. Ve Španělsku se běžně používá vosotros a slovo ordenador; v mnoha zemích Latinské Ameriky ustedes a computadora. Výrazy jako zumo/jugo nebo patata/papa se liší podle země. Obě varianty jsou správné.",examples:["vosotros habláis – běžné ve Španělsku","ustedes hablan – běžné v Latinské Americe a formální množné oslovení ve Španělsku","zumo (Španělsko) / jugo (většina Latinské Ameriky)","patata (Španělsko) / papa (většina Latinské Ameriky)"]}
];
const courses=[{"id":"komunita","title":"Moje okolí","level":"A1–A2","icon":"🏙️","desc":"Místa, lidé a orientace ve městě"},{"id":"jídlo","title":"Jídlo a restaurace","level":"A1–A2","icon":"🍎","desc":"Jídla, suroviny a objednávání"},{"id":"domov","title":"Domov a domácnost","level":"A1–A2","icon":"🏡","desc":"Předměty, místnosti a domácí činnosti"},{"id":"denní rutina","title":"Každodenní život","level":"A1–A2","icon":"⏰","desc":"Ráno, večer a pravidelné činnosti"},{"id":"škola a práce","title":"Škola a práce","level":"A1–A2","icon":"📚","desc":"Vyučování, úkoly a pracovní den"},{"id":"zdraví","title":"Tělo a zdraví","level":"A1–A2","icon":"🩺","desc":"Části těla a běžné zdravotní situace"},{"id":"volný čas","title":"Volný čas a sport","level":"A1–A2","icon":"⚽","desc":"Záliby, pohyb a zábava"},{"id":"počasí","title":"Počasí a příroda","level":"A1","icon":"🌦️","desc":"Počasí a roční období"},{"id":"cestování","title":"Cestování","level":"A2","icon":"🧳","desc":"Ubytování, jízdenky a cesta"}];
const topicRules=[
{id:"jídlo",re:/voda|káva|mléko|chléb|jablko|ovoce|jíst|pít|čaj|sýr|snídan|oběd|večeř|maso|ryb|zelenin|rýže|vejce/i},
{id:"domov",re:/dům|pokoj|kuchyn|koupeln|stůl|židle|dveře|okno|byt|postel|nábytek/i},
{id:"komunita",re:/město|vesnice|ulice|obchod|supermarket|restaurace|nádraží|stanice|autobus|vlak|letiště|banka|park|škola/i},
{id:"cestování",re:/jízden|lístek|cest|hotel|letiště|vlak|autobus|mapa|zavazad|dovolen/i},
{id:"denní rutina",re:/dnes|zítra|ráno|večer|noc|den|vstáv|spát|pracovat|studovat|chodit|jít|dělat/i},
{id:"škola a práce",re:/učitel|student|studentka|kniha|sešit|úkol|zkoušk|práce|kancelář|počítač/i},
{id:"zdraví",re:/hlava|ruka|noha|tělo|zdrav|nemoc|lékař|doktor|bolest|nemocn/i},
{id:"volný čas",re:/fotbal|sport|hra|hudba|film|číst|kreslit|tančit|zpívat|běhat|trénovat|zápas|tým/i},
{id:"počasí",re:/počas|déšť|sníh|vítr|slunce|sluneč|mrak|teplo|chlad|léto|zima/i}
];
words.forEach(w=>{if(!w.topic){const hit=topicRules.find(rule=>rule.re.test(w.cs+" "+w.es));if(hit)w.topic=hit.id;}});
const defaults={xp:0,known:[],done:[],daily:0,dailyDate:"",name:"Student",goal:20,streak:0,lastDay:"",reviews:{},level:"A0–A1",duoUnit:"",duoCourse:"",duoTopic:"",duoUpdated:"",studyMode:"both",onboardingDone:false,grammarDone:[],game:{coins:0,owned:[],equipped:"none",actions:{},missionDate:"",weekKey:"",weekXP:0,weekClaimed:false,streakBest:0,secret:[],dailyClaimed:[]},sentenceWins:0};
let state;try{state=Object.assign({},defaults,JSON.parse(localStorage.getItem("vocabia-state")||"{}"));}catch(e){state={...defaults};}
state.reviews=state.reviews||{};state.grammarDone=state.grammarDone||[];state.game=Object.assign({coins:0,owned:[],equipped:"none",actions:{},missionDate:"",weekKey:"",weekXP:0,streakBest:0,secret:[]},state.game||{});state.game.actions=state.game.actions||{};
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
const todayKey=dateKey();if(state.dailyDate!==todayKey){state.daily=0;state.dailyDate=todayKey;}
let activeQuestion=null,selected=null,answered=false,flashIndex=0,flashList=[],flashTitle="";
function save(){localStorage.setItem("vocabia-state",JSON.stringify(state));$("#xp").textContent=state.xp;$("#streak").textContent=state.streak;}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function speak(word){if("speechSynthesis"in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang="es-ES";speechSynthesis.speak(u);}else toast("Přehrávání řeči není dostupné.");}
function reviewInfo(w){return state.reviews[w.es]||{box:0,due:todayKey,seen:0,correct:0};}
function dueWords(){return words.filter(w=>state.reviews[w.es]&&state.reviews[w.es].due<=todayKey);}
function markWord(w,quality){resetGameDay();state.game.actions.review=(state.game.actions.review||0)+1;const r=reviewInfo(w);r.seen++;if(quality){r.correct++;r.box=Math.min(5,r.box+1);if(r.box>=3){if(!state.known.includes(w.es))state.known.push(w.es);}else{state.known=state.known.filter(x=>x!==w.es);}}else{r.box=0;state.known=state.known.filter(x=>x!==w.es);}const days=[0,1,2,4,7,14];const d=new Date();d.setDate(d.getDate()+days[r.box]);r.due=dateKey(d);state.reviews[w.es]=r;save();}
function addXP(n){resetGameDay();state.xp+=n;state.daily+=n;const wk=weekKey();if(state.game.weekKey!==wk){state.game.weekKey=wk;state.game.weekXP=0;state.game.weekClaimed=false;}state.game.weekXP+=n;updateStreak();save();checkSecrets();}
function setTab(tab){document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));({home,learn,practice,progress,profile,grammar:grammarView}[tab]||home)();}
function home(){const pct=Math.min(100,Math.round(state.daily/state.goal*100)),due=dueWords().length;$("#view").innerHTML='<section class="hero"><div class="hero-row"><div><div class="eyebrow" style="color:#a7ead0">¡HOLA! · TVÁ ŠPANĚLŠTINA</div><h1>¡Hola, '+esc(state.name)+'!</h1><p>Krátká dávka slovíček každý den. Vocabia ti pomůže s Duolingem i bez něj.</p><button class="btn light" data-action="flash">Začít se slovíčky →</button></div><img class="hero-mascot" src="assets/mascot.svg" alt="Maskot Vocabie"></div></section><div class="section-head"><h2>Dnešní učení</h2><span class="pill">'+state.daily+' / '+state.goal+' XP</span></div><div class="grid-two"><div class="mini-stat"><strong>'+words.filter(w=>!state.reviews[w.es]).length+'</strong><span>Nová slovíčka</span></div><div class="mini-stat"><strong>'+due+'</strong><span>K opakování</span></div></div><section class="card" style="margin-top:13px"><div class="daily-card"><div class="daily-icon">🎯</div><div style="flex:1"><h3>Denní cíl</h3><p>Stačí pár minut každý den.</p></div><b>'+pct+' %</b></div><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div></section><div class="section-head"><h2>Tvá cesta</h2></div><div class="path-list"><div class="path-item" data-action="adventure"><div class="path-dot">🗺️</div><div><h3>Dobrodružná mapa</h3><p>Objevuj nové světy</p></div><span class="arrow">›</span></div><div class="path-item" data-action="game"><div class="path-dot">🎮</div><div><h3>Dnešní mise a odměny</h3><p>Plň úkoly, sbírej mince a upravuj maskota</p></div><span class="arrow">›</span></div></div><div class="section-head"><h2>Rychlý start</h2></div><div class="path-list"><div class="path-item" data-action="flash"><div class="path-dot">🃏</div><div><h3>Učit se nová slovíčka</h3><p>Kartičky, výslovnost a příklady</p></div><span class="arrow">›</span></div><div class="path-item" data-action="review"><div class="path-dot">🔁</div><div><h3>Opakovat slovíčka</h3><p>'+due+' slov čeká na zopakování</p></div><span class="arrow">›</span></div><div class="path-item" data-action="duo"><div class="path-dot">🦉</div><div><h3>Doplněk k Duolingu</h3><p>Nastav si úroveň a aktuální lekci</p></div><span class="arrow">›</span></div></div><div class="section-head"><h2>Tvůj přehled</h2><a data-tab-link="progress">Podrobnosti</a></div><div class="grid-two"><div class="mini-stat"><strong>'+state.xp+'</strong><span>Celkem XP</span></div><div class="mini-stat"><strong>'+state.known.length+'</strong><span>Zvládnutá slovíčka</span></div></div>';bind();}
function learn(){$("#view").innerHTML='<div class="eyebrow">HLAVNÍ UČENÍ</div><h1>Slovíčka jednoduše.</h1><p class="muted">Vyber si krátkou aktivitu. Vocabia si bude pamatovat, co už znáš a co je potřeba zopakovat.</p><div class="path-list"><div class="path-item" data-action="courses"><div class="path-dot">🗂️</div><div><h3>Tematické lekce</h3><p>Uč se po malých logických celcích podle úrovně A1–A2</p></div><span class="arrow">›</span></div><div class="path-item" data-action="flash"><div class="path-dot">🃏</div><div><h3>Všechna nová slovíčka</h3><p>Uč se pomocí přehledných kartiček</p></div><span class="arrow">›</span></div><div class="path-item" data-action="review"><div class="path-dot">🔁</div><div><h3>Chytré opakování</h3><p>'+dueWords().length+' slov je připraveno k opakování</p></div><span class="arrow">›</span></div><div class="path-item" data-action="vocab"><div class="path-dot">📚</div><div><h3>Celý slovník</h3><p>Hledej a procházej všechna dostupná slova</p></div><span class="arrow">›</span></div><div class="path-item grammar-entry" data-action="grammar"><div class="path-dot">📘</div><div><h3>Otevřít gramatickou cestu</h3><p>46 lekcí od A1 po B2 · vysvětlení a procvičování</p></div><span class="arrow">›</span></div><div class="path-item" data-action="sentences"><div class="path-dot">🧩</div><div><h3>Skládání vět</h3><p>Procvičuj slovosled a tvoření vět</p></div><span class="arrow">›</span></div><div class="path-item" data-action="adventure"><div class="path-dot">🗺️</div><div><h3>Dobrodružná mapa</h3><p>Odemkni další světy učením</p></div><span class="arrow">›</span></div><div class="path-item" data-action="game"><div class="path-dot">🎮</div><div><h3>Mise a odměny</h3><p>Maskot, mince, výzvy a tajné odznaky</p></div><span class="arrow">›</span></div><div class="path-item" data-action="placement"><div class="path-dot">🧭</div><div><h3>Zjistit moji úroveň</h3><p>Krátký rozřazovací test</p></div><span class="arrow">›</span></div></div>';bind();}
function practice(){$("#view").innerHTML='<div class="eyebrow">PROCVIČOVÁNÍ</div><h1>Vyzkoušej si slovíčka.</h1><p class="muted">Nejdřív se slovo nauč, potom si ověř, že ho dokážeš vybavit i bez nápovědy.</p><div class="path-list"><div class="path-item" data-action="quiz"><div class="path-dot">☝️</div><div><h3>Vyber správný překlad</h3><p>Španělsky → česky</p></div><span class="arrow">›</span></div><div class="path-item" data-action="write"><div class="path-dot">✍️</div><div><h3>Napiš překlad</h3><p>Česky → španělsky</p></div><span class="arrow">›</span></div><div class="path-item" data-action="sentences"><div class="path-dot">🧩</div><div><h3>Skládání vět</h3><p>Poskládej španělskou větu ze slov</p></div><span class="arrow">›</span></div><div class="path-item" data-action="grammar"><div class="path-dot">📘</div><div><h3>Gramatika podle úrovně</h3><p>Vysvětlení, příklady a postupné procvičování</p></div><span class="arrow">›</span></div></div><div class="card"><h3>Tvá slovní zásoba</h3><p class="muted">'+state.known.length+' z '+words.length+' slov máš zatím označených jako zvládnutá.</p></div>';bind();}
function progress(){const pct=Math.min(100,Math.round(state.daily/state.goal*100)),mastered=state.known.length,due=dueWords().length;$("#view").innerHTML='<div class="eyebrow">TVŮJ POKROK</div><h1>Každé slovíčko se počítá.</h1><div class="grid-two"><div class="mini-stat"><strong>'+state.xp+'</strong><span>Celkem XP</span></div><div class="mini-stat"><strong>'+mastered+'</strong><span>Zvládnutá slova</span></div><div class="mini-stat"><strong>'+due+'</strong><span>K opakování</span></div><div class="mini-stat"><strong>'+state.streak+'</strong><span>Denní série</span></div></div><div class="section-head"><h2>Dnešní cíl</h2><span class="pill">'+pct+' %</span></div><div class="card"><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div><p class="muted">'+state.daily+' z '+state.goal+' XP dnes</p></div><div class="section-head"><h2>Jak na tom jsi</h2></div><div class="card"><p class="muted">Zvládnutá slovíčka: <b>'+mastered+'</b> z '+words.length+'. Každé slovo se po správné odpovědi zařadí do opakování. Pokud ho zapomeneš, vrátí se dříve.</p></div><div class="section-head"><h2>Slova, která už znáš</h2></div><div class="card">'+(state.known.length?state.known.map(esc).join(" · "):'<p class="muted">Zatím žádná. Začni první sadou kartiček.</p>')+'</div>'; }
function profile(){$("#view").innerHTML='<div class="eyebrow">TVŮJ PROFIL</div><h1>Nastav si Vocabii.</h1><div class="card" style="text-align:center"><img src="assets/mascot.svg" style="width:92px" alt="Maskot Vocabie"><h2>'+esc(state.name)+'</h2><p class="muted">Úroveň: '+esc(state.level)+'</p></div><div class="card"><label for="nameField"><b>Jak ti máme říkat?</b></label><input class="field" id="nameField" value="'+esc(state.name)+'" maxlength="24"><button class="btn" data-action="saveName">Uložit jméno</button></div><div class="card"><h3>Denní cíl</h3><p class="muted">Kolik XP chceš získat každý den?</p><div class="badge-row">'+[10,20,30,50].map(n=>'<button class="btn '+(state.goal===n?'':'outline')+'" data-goal="'+n+'">'+n+' XP</button>').join("")+'</div></div><div class="card"><h3>Jak Vocabii používáš?</h3><p class="muted">Můžeš ji používat samostatně nebo jako doplněk k Duolingu.</p><button class="btn outline" data-action="duo">Nastavení Duolingo režimu</button></div><button class="btn outline" data-action="reset">Vymazat lokální pokrok</button>';bind();document.querySelectorAll("[data-goal]").forEach(b=>b.onclick=()=>{state.goal=Number(b.dataset.goal);save();profile();toast("Denní cíl změněn.");});}
function flashcards(review=false){flashTitle=review?"Opakování":"Nová slovíčka";flashList=(review?dueWords():words.filter(w=>!state.reviews[w.es])).slice(0,12);if(!flashList.length){$("#view").innerHTML='<div class="empty"><img src="assets/mascot.svg" alt=""><h1>'+(review?"Všechno zopakováno!":"Zatím umíš všechna dostupná slovíčka.")+'</h1><p class="muted">'+(review?"Zatím nemáš žádná slovíčka naplánovaná k opakování. Vrať se později.":"Můžeš si projít slovník nebo procvičit už naučená slova.")+'</p><button class="btn" data-action="home">Zpět na domů</button></div>';bind();return;}flashIndex=0;showFlash(false,review);}
function showFlash(revealed,review){const w=flashList[flashIndex];$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div style="flex:1"><div class="progress-track" style="margin:0"><div class="progress-fill" style="width:'+Math.round((flashIndex+1)/flashList.length*100)+'%"></div></div></div><span class="muted">'+(flashIndex+1)+'/'+flashList.length+'</span></div><div class="eyebrow">'+(review?"CHYTRÉ OPAKOVÁNÍ":esc(flashTitle||"NOVÁ SLOVÍČKA"))+'</div><div class="flash-card"><div class="flash-label">ŠPANĚLSKY</div><div class="word-big">'+esc(w.es)+'</div><button class="btn outline" data-speak="'+esc(w.es)+'">🔊 Poslechnout výslovnost</button>'+(revealed?'<div class="flash-divider"></div><div class="flash-label">ČESKY</div><h2>'+esc(w.cs)+'</h2><p class="muted">'+esc(w.type)+'</p><div class="word-detail"><b>'+esc(w.example)+'</b><br><span class="muted">'+esc(w.translation)+'</span></div>':'<p class="muted">Zkus si význam nejdřív vybavit. Potom otoč kartičku.</p>')+'</div>'+(revealed?'<p class="muted">Jak dobře sis slovíčko zapamatoval/a?</p><div class="flash-actions"><button class="btn outline" data-quality="0">Ještě neumím</button><button class="btn" data-quality="1">Už umím ✓</button></div>':'<button class="btn block" data-action="reveal">Zobrazit překlad</button>');bind();document.querySelectorAll("[data-quality]").forEach(b=>b.onclick=()=>{markWord(w,Number(b.dataset.quality));if(Number(b.dataset.quality))addXP(2);nextFlash(review);});}
function nextFlash(review){flashIndex++;if(flashIndex>=flashList.length){$("#view").innerHTML='<div class="empty"><img src="assets/mascot.svg" alt=""><div class="eyebrow">HOTOVO</div><h1>¡Muy bien!</h1><p class="muted">Prošel/prošla jsi '+flashList.length+' slovíček. Vocabia si zapamatovala, která máš zopakovat.</p><button class="btn" data-action="home">Zpět na domů</button>';bind();return;}showFlash(false,review);}
function startQuiz(mode,items){const pool=items||words;activeQuestion={mode,index:0,correct:0,items:pool.slice().sort(()=>Math.random()-.5).slice(0,Math.min(8,pool.length))};showQuestion();}
function showQuestion(){const q=activeQuestion,item=q.items[q.index];let choices=[item.cs];words.filter(w=>w.cs!==item.cs).sort(()=>Math.random()-.5).slice(0,3).forEach(w=>choices.push(w.cs));choices=choices.sort(()=>Math.random()-.5);selected=null;answered=false;$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div style="flex:1"><div class="progress-track" style="margin:0"><div class="progress-fill" style="width:'+Math.round(q.index/q.items.length*100)+'%"></div></div></div><span class="muted">'+(q.index+1)+'/'+q.items.length+'</span></div><div class="eyebrow">VYBER SPRÁVNÝ PŘEKLAD</div><div class="question">Co znamená toto slovo?</div><div class="word-big">'+esc(item.es)+'</div><button class="btn outline" data-speak="'+esc(item.es)+'">🔊 Poslechnout</button><div class="answer-list">'+choices.map(c=>'<button class="answer" data-answer="'+esc(c)+'">'+esc(c)+'</button>').join("")+'</div><div id="feedback"></div><div class="lesson-footer"><button class="btn" id="checkBtn" disabled>Vyhodnotit odpověď</button></div>';bind();document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{if(answered)return;selected=b.dataset.answer;document.querySelectorAll("[data-answer]").forEach(x=>x.classList.toggle("selected",x===b));$("#checkBtn").disabled=false;});$("#checkBtn").onclick=checkAnswer;}
function checkAnswer(){if(!selected||answered)return;answered=true;const q=activeQuestion,item=q.items[q.index],ok=selected===item.cs;document.querySelectorAll("[data-answer]").forEach(b=>{if(b.dataset.answer===item.cs)b.classList.add("correct");else if(b.dataset.answer===selected)b.classList.add("wrong");});$("#feedback").innerHTML='<div class="feedback '+(ok?"good":"bad")+'">'+(ok?"Výborně! Správná odpověď.":"Ještě ne. Správně je: "+esc(item.cs))+'<br><small>'+esc(item.example)+' – '+esc(item.translation)+'</small></div>';markWord(item,ok);if(ok)q.correct++;$("#checkBtn").textContent=q.index===q.items.length-1?"Dokončit":"Pokračovat";$("#checkBtn").disabled=false;$("#checkBtn").onclick=()=>{if(q.index<q.items.length-1){q.index++;showQuestion();}else finishQuiz(q);};}
function updateStreak(){const today=dateKey();if(state.lastDay===today)return;const y=new Date();y.setDate(y.getDate()-1);state.streak=state.lastDay===dateKey(y)?state.streak+1:1;state.lastDay=today;}
function finishQuiz(q){const earned=q.correct*5;addXP(earned);$("#view").innerHTML='<div class="empty"><img src="assets/mascot.svg" alt="Maskot Vocabie"><div class="eyebrow">PROCVIČOVÁNÍ DOKONČENO</div><h1>¡Muy bien!</h1><p class="muted">Máš za sebou další krok na cestě ke španělštině.</p><div class="grid-two" style="text-align:left;margin:20px 0"><div class="mini-stat"><strong>+'+earned+'</strong><span>Získané XP</span></div><div class="mini-stat"><strong>'+q.correct+'/'+q.items.length+'</strong><span>Správné odpovědi</span></div></div><button class="btn" data-action="home">Zpět na domů</button></div>';bind();toast("Zkušenosti přičteny!");}
function coursesView(){const html=courses.map(c=>{const list=words.filter(w=>w.topic===c.id);const learned=list.filter(w=>state.reviews[w.es]);return '<div class="path-item" data-course="'+esc(c.id)+'"><div class="path-dot">'+c.icon+'</div><div style="flex:1"><h3>'+esc(c.title)+'</h3><p>'+esc(c.desc)+'</p><small class="muted">'+list.length+' slov · '+learned.length+' procvičeno · '+c.level+'</small></div><span class="arrow">›</span></div>';}).join("");$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div><div class="eyebrow">TEMATICKÉ LEKCE</div><h2 style="margin:0">Vyber si téma</h2></div></div><p class="muted">Krátké sady slovíček, které spolu souvisí. Každé slovo má český význam, příklad a gramatickou poznámku.</p><div class="path-list">'+html+'</div>';bind();document.querySelectorAll("[data-course]").forEach(b=>b.onclick=()=>unitFlashcards(b.dataset.course));}
function unitFlashcards(id){const c=courses.find(x=>x.id===id);if(!c)return;const pool=words.filter(w=>w.topic===id);if(!pool.length){toast("Tato lekce zatím nemá slovíčka.");return;}const fresh=pool.filter(w=>!state.reviews[w.es]);flashTitle=c.title;flashList=(fresh.length?fresh:pool).slice(0,12);flashIndex=0;showFlash(false,false);}
function vocab(){renderDictionary(words);}
function renderDictionary(list){$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div><div class="eyebrow">SLOVNÍ ZÁSOBA</div><h2 style="margin:0">Tvůj slovník</h2></div></div><input class="field" id="wordSearch" placeholder="Hledat španělsky nebo česky…"><div class="word-list" id="wordList">'+list.map(w=>'<article class="card"><div class="daily-card"><div style="flex:1"><h3>'+esc(w.es)+'</h3><p class="muted" style="margin:0">'+esc(w.cs)+' · '+esc(w.type)+'</p></div><button class="btn outline" data-speak="'+esc(w.es)+'">🔊</button></div><div class="word-detail"><b>'+esc(w.example)+'</b><br><span class="muted">'+esc(w.translation)+'</span></div><small class="muted">'+(state.known.includes(w.es)?"✓ Zvládnuté":"V učebním seznamu")+'</small></article>').join("")+'</div>';bind();$("#wordSearch").oninput=()=>{const q=$("#wordSearch").value.toLocaleLowerCase("cs");const filtered=words.filter(w=>(w.es+" "+w.cs+" "+w.type).toLocaleLowerCase("cs").includes(q));$("#wordList").innerHTML=filtered.map(w=>'<article class="card"><div class="daily-card"><div style="flex:1"><h3>'+esc(w.es)+'</h3><p class="muted" style="margin:0">'+esc(w.cs)+' · '+esc(w.type)+'</p></div><button class="btn outline" data-speak="'+esc(w.es)+'">🔊</button></div><div class="word-detail"><b>'+esc(w.example)+'</b><br><span class="muted">'+esc(w.translation)+'</span></div></article>').join("")||'<p class="muted">Nic jsme nenašli.</p>';document.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>speak(b.dataset.speak));};}

const grammarPath=[
{level:"A1",title:"Členy a rod podstatných jmen",body:"Každé podstatné jméno se uč společně se členem. El a los jsou mužské, la a las ženské. Člen musí odpovídat rodu i číslu.",examples:["el libro – ta kniha (mužský rod)","la casa – dům (ženský rod)","los amigos / las amigas – přátelé / přítelkyně"],q:"Jaký člen patří ke slovu casa?",a:"la",opts:["el","la","los","un"],why:"Casa je ženského rodu, proto la casa."},
{level:"A1",title:"Jednotné a množné číslo",body:"Po samohlásce obvykle přidáme -s, po souhlásce -es. U slov končících na -z se z mění na c a přidá se -es.",examples:["libro → libros","papel → papeles","lápiz → lápices"],q:"Jak zní množné číslo od lápiz?",a:"lápices",opts:["lápizs","lápices","lápizes","lápiz"],why:"U koncového -z se píše -ces."},
{level:"A1",title:"Přítomný čas pravidelných sloves",body:"Od infinitivu odstraň -ar, -er nebo -ir a přidej koncovku podle osoby. Začni nejčastějšími tvary yo, tú, él/ella a nosotros.",examples:["hablar → hablo, hablas, habla","comer → como, comes, come","vivir → vivo, vives, vive"],q:"Doplň: Yo ___ español. (hablar)",a:"hablo",opts:["hablas","hablo","habla","hablamos"],why:"Pro yo u pravidelných sloves -ar používáme koncovku -o."},
{level:"A1",title:"Ser a estar",body:"Ser používáme například pro identitu, původ a povolání. Estar pro polohu a aktuální stav. Uč se je v celých větách.",examples:["Soy estudiante. – Jsem student.","Soy de Chequia. – Jsem z Česka.","Estoy en casa. – Jsem doma."],q:"Doplň: Madrid ___ en España.",a:"está",opts:["es","está","soy","estoy"],why:"Poloha místa se vyjadřuje slovesem estar."},
{level:"A1",title:"Tener, věk a potřeby",body:"Tener znamená mít. Používá se také pro věk a běžné potřeby: tener hambre, tener sed, tener sueño.",examples:["Tengo veinte años. – Je mi dvacet let.","Tengo hambre. – Mám hlad.","Tienes un libro. – Máš knihu."],q:"Jak řekneš „Je mi 15 let“?",a:"Tengo quince años.",opts:["Soy quince años.","Estoy quince años.","Tengo quince años.","Tengo quince año."],why:"Věk se ve španělštině vyjadřuje slovesem tener."},
{level:"A1",title:"Zápor a otázky",body:"Zápor no stojí před časovaným slovesem. Otázky mají ve španělštině úvodní i koncový otazník. Otázací slova často nesou přízvuk.",examples:["No hablo inglés. – Nemluvím anglicky.","¿Dónde vives? – Kde bydlíš?","¿Qué quieres? – Co chceš?"],q:"Která věta znamená „Nemluvím španělsky“?",a:"No hablo español.",opts:["Hablo no español.","No hablo español.","No habla español.","¿Hablo español?"],why:"No se klade před časovaný tvar slovesa."},
{level:"A2",title:"Zvratná slovesa a denní rutina",body:"Zvratná slovesa používají zájmena me, te, se, nos, os, se. Zájmeno stojí před časovaným slovesem.",examples:["Me levanto a las siete. – Vstávám v sedm.","Te duchas por la mañana. – Sprchuješ se ráno.","Nos acostamos tarde. – Chodíme spát pozdě."],q:"Doplň: Yo ___ levanto temprano.",a:"me",opts:["te","me","se","nos"],why:"Se slovesem v 1. osobě jednotného čísla patří zájmeno me."},
{level:"A2",title:"Pretérito perfecto",body:"Používá se pro minulý děj spojený s přítomností nebo časovým obdobím, které ještě neskončilo. Tvoří se haber + příčestí.",examples:["He comido. – Jedl/a jsem.","¿Has visto esta película? – Viděl/a jsi tento film?","Hoy hemos estudiado. – Dnes jsme se učili."],q:"Doplň: Hoy ___ estudiado español.",a:"he",opts:["soy","he","estoy","hago"],why:"Pretérito perfecto se tvoří pomocí haber: he estudiado."},
{level:"A2",title:"Pretérito indefinido",body:"Používá se pro dokončené děje v uzavřeném minulém čase. Nauč se nejprve pravidelné koncovky a nejčastější nepravidelná slovesa.",examples:["Ayer hablé con Ana. – Včera jsem mluvil/a s Anou.","Comimos a las dos. – Jedli jsme ve dvě.","Fui a Madrid. – Jel/a jsem do Madridu."],q:"Která věta říká „Včera jsem mluvil“?",a:"Ayer hablé.",opts:["Ayer hablo.","Ayer hablé.","Ayer hablaré.","Ayer hablaba."],why:"Hablé je 1. osoba jednotného čísla v indefinidu."},
{level:"A2",title:"Přímá a nepřímá zájmena",body:"Přímá zájmena nahrazují předmět (lo, la, los, las). Nepřímá zájmena označují příjemce (me, te, le, nos, os, les).",examples:["Veo el libro → Lo veo. – Vidím ho.","Doy el libro a Ana → Le doy el libro. – Dávám knihu Aně."],q:"Nahraď „Veo la casa“ správným zájmenem.",a:"La veo.",opts:["Lo veo.","La veo.","Le veo.","Las veo."],why:"Casa je ženského rodu a jednotného čísla, proto la."},
{level:"B1",title:"Imperfecto a indefinido",body:"Indefinido vypráví o dokončených událostech. Imperfecto popisuje okolnosti, opakované děje nebo průběh v minulosti. Rozhoduje kontext.",examples:["Ayer llovió. – Včera pršelo (uzavřená událost).","Cuando era niño, jugaba al fútbol. – Když jsem byl dítě, hrával jsem fotbal."],q:"Doplň: Cuando era pequeño, ___ al fútbol cada día.",a:"jugaba",opts:["jugué","jugaré","jugaba","juego"],why:"Opakovaný zvyk v minulosti se běžně vyjadřuje imperfectem."},
{level:"B1",title:"Podmiňovací způsob",body:"Condicional simple vyjadřuje zdvořilou žádost, hypotézu nebo budoucnost z pohledu minulosti. K infinitivu se přidávají koncovky -ía, -ías, -ía, -íamos, -íais, -ían.",examples:["Me gustaría un café. – Dal/a bych si kávu.","Viajaríamos más. – Cestovali bychom více."],q:"Jak řekneš „Chtěl/a bych vodu“?",a:"Querría agua.",opts:["Quiero agua.","Querría agua.","Quería agua.","Querré agua."],why:"Querría je condicional slovesa querer."},
{level:"B1",title:"Subjuntivo – přání a nejistota",body:"Subjuntivo se objevuje například po výrazech přání, emocí, pochybnosti a doporučení. Nejde o další minulý čas, ale o způsob vyjádření postoje mluvčího.",examples:["Quiero que vengas. – Chci, abys přišel/přišla.","Espero que estés bien. – Doufám, že se máš dobře."],q:"Doplň: Espero que tú ___ bien.",a:"estés",opts:["estás","estés","estarás","estuviste"],why:"Po espero que následuje v této větě subjuntivo estés."},
{level:"B2",title:"Subjuntivo v souvětích",body:"Na úrovni B2 rozlišuj indicativo a subjuntivo podle významu, jistoty a postoje. Všímej si spojek a časového vztahu mezi větami.",examples:["Aunque llueve, salgo. – I když prší (známý fakt), jdu ven.","Aunque llueva, saldré. – I kdyby pršelo, půjdu ven."],q:"Vyber větu s hypotetickou možností: „I kdyby pršelo, půjdu.“",a:"Aunque llueva, saldré.",opts:["Aunque llueve, salgo.","Aunque llueva, saldré.","Aunque llovió, salí.","Aunque llover, saldré."],why:"Subjuntivo llueva vyjadřuje hypotetickou možnost."},
{level:"B2",title:"Vztažné věty a přesné vyjadřování",body:"Vztažná zájmena que, quien, el que, lo que a cuyo propojují informace. Volba indicativa nebo subjuntiva závisí mimo jiné na tom, zda mluvíme o známé, nebo hledané/neexistující věci.",examples:["Busco el libro que tiene Ana. – Hledám knihu, kterou Ana má.","Busco un libro que sea fácil. – Hledám knihu, která by byla jednoduchá."],q:"Která věta hledá neurčitou knihu, která by byla snadná?",a:"Busco un libro que sea fácil.",opts:["Busco el libro que es fácil.","Busco un libro que sea fácil.","Busco un libro que fue fácil.","Busco el libro que será fácil."],why:"Neurčitý hledaný předmět často vyžaduje subjuntivo."}
];
function resetGameDay(){if(state.game.missionDate!==todayKey){state.game.missionDate=todayKey;state.game.actions={};state.game.dailyClaimed=[];}}
function weekKey(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()+4-(x.getDay()||7));const y=new Date(x.getFullYear(),0,1);return x.getFullYear()+"-"+Math.ceil((((x-y)/86400000)+1)/7);}
function missionData(){resetGameDay();const defs=[{id:"xp",name:"Rozjeď učení",desc:"Získej dnes 20 XP",goal:20,value:state.daily,reward:15},{id:"review",name:"Procvič slovíčka",desc:"Odpověz na 5 slovíček",goal:5,value:state.game.actions.review||0,reward:15},{id:"grammar",name:"Gramatický krok",desc:"Dokonči jednu gramatickou lekci",goal:1,value:state.game.actions.grammar||0,reward:20}];return defs.map(x=>({...x,done:x.value>=x.goal,claimed:(state.game.dailyClaimed||[]).includes(x.id)}));}
function checkSecrets(){const unlocked=[];if(state.xp>=100)unlocked.push("first100");if(state.known.length>=25)unlocked.push("word25");if((state.game.actions.grammar||0)>=5)unlocked.push("grammar5");if(state.streak>=7)unlocked.push("week");state.game.secret=Array.from(new Set([...(state.game.secret||[]),...unlocked]));save();}
const shopItems=[{id:"none",name:"Základní vzhled",cost:0,emoji:"🌿"},{id:"scarf",name:"Tyrkysová šála",cost:30,emoji:"🧣"},{id:"crown",name:"Zelená korunka",cost:60,emoji:"👑"},{id:"glasses",name:"Chytré brýle",cost:45,emoji:"🤓"},{id:"star",name:"Hvězdná aura",cost:90,emoji:"✨"}];
function gameHub(){const m=missionData(),wk=weekKey();if(state.game.weekKey!==wk){state.game.weekKey=wk;state.game.weekXP=0;state.game.weekClaimed=false;}const secrets=[["first100","První stovka","Získej celkem 100 XP"],["word25","Slovní sběratel","Zvládni 25 slov"],["grammar5","Gramatický tahoun","Dokonči 5 gramatických lekcí"],["week","Týdenní vytrvalec","Udrž sérii alespoň 7 dní"]];$("#view").innerHTML='<div class="eyebrow">VOCABIA QUEST</div><h1>Tvoje dobrodružství</h1><div class="grid-two"><div class="mini-stat"><strong>🪙 '+state.game.coins+'</strong><span>Mince</span></div><div class="mini-stat"><strong>⚡ '+state.game.weekXP+' XP</strong><span>Tento týden</span></div></div><div class="section-head"><h2>Dnešní mise</h2><span class="pill">'+m.filter(x=>x.done).length+'/'+m.length+' hotovo</span></div>'+m.map(x=>'<article class="card"><div class="daily-card"><div class="daily-icon">'+(x.done?"✅":"🎯")+'</div><div style="flex:1"><h3>'+x.name+'</h3><p class="muted">'+x.desc+' · '+Math.min(x.value,x.goal)+'/'+x.goal+'</p><div class="progress-track"><div class="progress-fill" style="width:'+Math.min(100,x.value/x.goal*100)+'%"></div></div></div></div>'+(x.done&&!x.claimed?'<button class="btn block" data-claim="'+x.id+'">Vyzvednout '+x.reward+' mincí</button>':x.claimed?'<p class="muted">Odměna vyzvednuta ✓</p>':'')+'</article>').join("")+'<div class="section-head"><h2>Týdenní výzva</h2></div><div class="card"><h3>Získej 150 XP za týden</h3><p class="muted">'+state.game.weekXP+' / 150 XP</p><div class="progress-track"><div class="progress-fill" style="width:'+Math.min(100,state.game.weekXP/150*100)+'%"></div></div>'+(state.game.weekXP>=150&&!state.game.weekClaimed?'<button class="btn block" data-claim="weekly">Vyzvednout 50 mincí</button>':state.game.weekClaimed?'Týdenní odměna vyzvednuta':'')+'</div><div class="section-head"><h2>Maskot a obchod</h2></div><div class="card mascot-shop"><div class="mascot-display"><img src="assets/mascot.svg" alt="Maskot Vocabie"><span>'+(shopItems.find(x=>x.id===state.game.equipped)?.emoji||"🌿")+'</span></div><p class="muted">Vybav maskota doplňky za mince získané učením.</p>'+shopItems.map(x=>'<div class="shop-row"><span>'+x.emoji+' '+x.name+'</span><span>'+(state.game.owned.includes(x.id)||x.id==="none"?(state.game.equipped===x.id?"<b>Nasazeno</b>":'<button class="btn outline" data-equip="'+x.id+'">Nasadit</button>'):'<button class="btn outline" data-buy="'+x.id+'">'+x.cost+' 🪙</button>')+'</span></div>').join("")+'</div><div class="section-head"><h2>Tajné výzvy</h2><span class="pill">'+state.game.secret.length+'/'+secrets.length+'</span></div><div class="card"><p class="muted">Některé odznaky se ukážou až po splnění skrytého úkolu.</p>'+secrets.map(x=>'<div class="shop-row"><span>'+(state.game.secret.includes(x[0])?"🏅":"🔒")+' '+(state.game.secret.includes(x[0])?x[1]:"Tajná výzva")+'</span><small class="muted">'+(state.game.secret.includes(x[0])?x[2]:"Splň skrytý úkol")+'</small></div>').join("")+'</div>';bind();document.querySelectorAll("[data-claim]").forEach(b=>b.onclick=()=>{const id=b.dataset.claim;if(id==="weekly"){if(state.game.weekXP<150||state.game.weekClaimed)return;state.game.coins+=50;state.game.weekClaimed=true;}else{const q=missionData().find(x=>x.id===id);if(!q||!q.done||q.claimed)return;state.game.coins+=q.reward;state.game.dailyClaimed.push(id);}save();gameHub();toast("Odměna přidána!");});document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{const x=shopItems.find(y=>y.id===b.dataset.buy);if(!x||state.game.coins<x.cost||state.game.owned.includes(x.id))return;state.game.coins-=x.cost;state.game.owned.push(x.id);state.game.equipped=x.id;save();gameHub();});document.querySelectorAll("[data-equip]").forEach(b=>b.onclick=()=>{state.game.equipped=b.dataset.equip;save();gameHub();});}
function adventureMap(){const worlds=[{name:"Zelený začátek",desc:"První kroky ve španělštině",xp:0,icon:"🌱",topic:"komunita"},{name:"Chuť Španělska",desc:"Jídlo, pití a restaurace",xp:50,icon:"🍊",topic:"jídlo"},{name:"Každodenní život",desc:"Domov, škola a rutina",xp:120,icon:"🏡",topic:"denní rutina"},{name:"Na cestách",desc:"Město, doprava a cestování",xp:220,icon:"🧭",topic:"cestování"},{name:"Svět bez hranic",desc:"Volný čas, příroda a další témata",xp:350,icon:"🌍",topic:"volný čas"}];$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div><div class="eyebrow">DOBRODRUŽNÁ CESTA</div><h2 style="margin:0">Mapa španělštiny</h2></div></div><p class="muted">Postupuj světy, plň lekce a odemykej další části cesty.</p><div class="adventure-path">'+worlds.map((w,i)=>{const open=state.xp>=w.xp;const count=words.filter(x=>x.topic===w.topic).length;return '<button class="adventure-node '+(open?"unlocked":"locked")+'" data-world="'+i+'" '+(!open?"disabled":"")+'><span class="node-icon">'+(open?w.icon:"🔒")+'</span><span><b>'+w.name+'</b><small>'+w.desc+' · '+(open?count+" slov":w.xp+" XP k odemčení")+'</small></span><span>›</span></button>';}).join("")+'</div><div class="card"><b>Další krok</b><p class="muted">Celkem '+state.xp+' XP. Každá dokončená aktivita tě posune blíž k dalšímu světu.</p></div>';bind();document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>{const w=worlds[Number(b.dataset.world)];if(w)unitFlashcards(w.topic);});}
const sentenceDeck=[{cs:"Já mluvím španělsky.",tokens:["Yo","hablo","español"],answer:"Yo hablo español."},{cs:"Máme malý dům.",tokens:["Tenemos","una","casa","pequeña"],answer:"Tenemos una casa pequeña."},{cs:"Ona pije vodu.",tokens:["Ella","bebe","agua"],answer:"Ella bebe agua."},{cs:"Chci se učit španělsky.",tokens:["Quiero","aprender","español"],answer:"Quiero aprender español."},{cs:"Dnes jdeme do školy.",tokens:["Hoy","vamos","a","la","escuela"],answer:"Hoy vamos a la escuela."},{cs:"Můj bratr hraje fotbal.",tokens:["Mi","hermano","juega","al","fútbol"],answer:"Mi hermano juega al fútbol."}];
let sentenceIndex=0,sentenceChosen=[];
function sentenceBuilder(){sentenceIndex=Math.floor(Math.random()*sentenceDeck.length);sentenceChosen=[];renderSentence();}
function renderSentence(){const q=sentenceDeck[sentenceIndex],tokens=q.tokens.slice().sort(()=>Math.random()-.5);$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="practice">‹</button><div class="eyebrow">SKLÁDÁNÍ VĚT</div></div><h1>Sestav španělskou větu.</h1><p class="muted">Přelož větu do španělštiny a poskládej slova ve správném pořadí.</p><div class="card"><span class="pill">ČESKY</span><div class="question">'+q.cs+'</div></div><div class="sentence-answer">'+(sentenceChosen.map((x,i)=>'<button class="answer selected" data-remove="'+i+'">'+x+'</button>').join(" ")||'<span class="muted">Vyber slova níže…</span>')+'</div><div class="sentence-tiles">'+tokens.map((x,i)=>'<button class="answer" data-token="'+x+'" '+(sentenceChosen.includes(x)?"disabled":"")+'>'+x+'</button>').join("")+'</div><div id="sentenceFeedback"></div><button class="btn block" id="sentenceCheck" '+(sentenceChosen.length!==q.tokens.length?"disabled":"")+'>Zkontrolovat větu</button><button class="btn outline block" id="sentenceNext" style="display:none;margin-top:10px">Další věta</button>';document.querySelectorAll("[data-token]").forEach(b=>b.onclick=()=>{if(sentenceChosen.length<q.tokens.length){sentenceChosen.push(b.dataset.token);renderSentence();}});document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{sentenceChosen.splice(Number(b.dataset.remove),1);renderSentence();});$("#sentenceCheck").onclick=()=>{const answer=sentenceChosen.join(" ");const ok=answer===q.answer;$("#sentenceFeedback").innerHTML='<div class="feedback '+(ok?"good":"bad")+'">'+(ok?"Výborně! +10 XP":"Správně: "+q.answer)+'</div>';if(ok){state.sentenceWins=(state.sentenceWins||0)+1;addXP(10);checkSecrets();}$("#sentenceCheck").disabled=true;$("#sentenceNext").style.display="block";};$("#sentenceNext").onclick=sentenceBuilder;}

grammarPath.push(...[{"level":"A1","title":"Přivlastňovací zájmena","body":"Mi, tu, su, nuestro a vuestro vyjadřují vlastnictví. Přizpůsobují se počtu vlastněných věcí; nuestro a vuestro také rodu.","examples":["mi libro · mis libros","nuestra casa · nuestros amigos"],"tasks":[{"q":"„Moje knihy“:","a":"mis libros","opts":["mi libros","mis libros","míos libro"],"why":"U množného čísla je přivlastňovací tvar mis."},{"q":"„Náš dům“ – správně španělsky:","a":"nuestra casa","opts":["nuestro casa","nuestra casa","nuestras casa"],"why":"Casa je ženského rodu, proto nuestra."}]},{"level":"A1","title":"Ukazovací zájmena","body":"Este označuje něco blízko mluvčího, ese něco blízko posluchače a aquel něco vzdálenějšího. Tvary se shodují v rodě a čísle.","examples":["este libro · esa mesa · aquellos coches"],"tasks":[{"q":"Tato kniha (u mě):","a":"este libro","opts":["esta libro","este libro","ese libros"],"why":"Libro je mužský rod jednotného čísla."},{"q":"Tyto domy:","a":"estas casas","opts":["estos casas","esta casas","estas casas"],"why":"Casas je ženský rod množného čísla."}]},{"level":"A1","title":"Číslovky, datum a čas","body":"Nauč se základní číslovky, dny a měsíce. Čas se vyjadřuje es la una, ale son las dos/tres…","examples":["Hoy es lunes. · Son las tres. · Tengo veinte años."],"tasks":[{"q":"Je 2:00:","a":"Son las dos.","opts":["Es las dos.","Son las dos.","Está dos."],"why":"U hodin kromě jedné se používá son las."},{"q":"Je pondělí:","a":"Es lunes.","opts":["Está lunes.","Son lunes.","Es lunes."],"why":"Den v týdnu se vyjadřuje es."}]},{"level":"A1","title":"Hay a estar","body":"Hay říká, že něco někde existuje nebo se nachází neurčitě. Estar určuje polohu konkrétní věci.","examples":["Hay un parque aquí. · El parque está cerca."],"tasks":[{"q":"„V ulici je banka“ (existuje):","a":"Hay un banco en la calle.","opts":["Está un banco en la calle.","Hay un banco en la calle.","Es un banco en la calle."],"why":"Existenci nové/neurčité věci vyjadřuje hay."},{"q":"„Banka je vedle hotelu“:","a":"El banco está al lado del hotel.","opts":["El banco hay al lado del hotel.","El banco es al lado del hotel.","El banco está al lado del hotel."],"why":"Poloha konkrétního podstatného jména: estar."}]},{"level":"A2","title":"Předložky a osobní vazby","body":"Některá slovesa vyžadují konkrétní předložku. Uč se celé vazby, například pensar en, soñar con, depender de.","examples":["Pienso en ti. · Depende de la situación. · Sueño con viajar."],"tasks":[{"q":"Pienso ___ mis amigos.","a":"en","opts":["de","en","con"],"why":"Správná vazba je pensar en."},{"q":"Depende ___ ti.","a":"de","opts":["a","por","de"],"why":"Sloveso depender se pojí s de."}]},{"level":"A2","title":"Zájmena po předložkách","body":"Po předložkách se používají tvary mí, ti, él, ella, nosotros… Výjimky conmigo a contigo znamenají se mnou a s tebou.","examples":["para mí · contigo · conmigo · de ella"],"tasks":[{"q":"„Se mnou“:","a":"conmigo","opts":["con mí","conmigo","mi con"],"why":"Con + mí tvoří zvláštní tvar conmigo."},{"q":"„Pro tebe“:","a":"para ti","opts":["para tú","para ti","por te"],"why":"Po předložce se používá ti, ne tú."}]},{"level":"A2","title":"Přivlastňovací tvary za podstatným jménem","body":"Mío, tuyo, suyo, nuestro a vuestro mohou stát za podstatným jménem nebo samostatně. Shodují se v rodě a čísle.","examples":["un amigo mío · una amiga tuya · los libros suyos"],"tasks":[{"q":"„Kamarádka moje“:","a":"una amiga mía","opts":["una amiga mío","una amiga mía","una amiga mi"],"why":"Amiga je ženský rod, proto mía."},{"q":"„Ty knihy jsou moje“:","a":"Los libros son míos.","opts":["Los libros son mía.","Los libros son míos.","Los libros son mío."],"why":"Los libros je mužský rod množného čísla."}]},{"level":"A2","title":"Zájmena lo, la, le – rozdíly","body":"Lo/la nahrazují přímý předmět; le označuje nepřímý předmět. V některých oblastech se užití liší, ale základní rozlišení je důležité.","examples":["Lo veo. · La conozco. · Le escribo a Ana."],"tasks":[{"q":"„Vidím Juana“ → ___ veo.","a":"Lo","opts":["Le","Lo","La"],"why":"Juan je přímý předmět mužského rodu."},{"q":"„Píšu Aně“ → ___ escribo.","a":"Le","opts":["La","Lo","Le"],"why":"Ana je příjemce děje, použij nepřímé le."}]},{"level":"A2","title":"Gerundium – nepravidelné tvary","body":"Některá gerundia mění kmen: leyendo, durmiendo, pidiendo. Používají se s estar pro právě probíhající děj.","examples":["leer → leyendo · dormir → durmiendo · decir → diciendo"],"tasks":[{"q":"Estoy ___ un libro. (leer)","a":"leyendo","opts":["leiendo","leyendo","leído"],"why":"Leer tvoří gerundium leyendo."},{"q":"El niño está ___. (dormir)","a":"durmiendo","opts":["dormiendo","durmiendo","dormido"],"why":"Dormir mění o na u: durmiendo."}]},{"level":"A2","title":"Rozkazovací způsob – běžné situace","body":"Kladné a záporné rozkazy se liší. Záporný rozkaz používá subjuntivo; u kladného tú se objevují nepravidelnosti jako di, haz, ve, pon, sal, sé, ten, ven.","examples":["Haz los deberes. · No hagas ruido. · Ven aquí."],"tasks":[{"q":"Kladný rozkaz tú od hacer:","a":"haz","opts":["hace","haz","hagas"],"why":"Nepravidelný kladný rozkaz tú je haz."},{"q":"Záporný rozkaz: No ___ eso. (hacer)","a":"hagas","opts":["haz","haces","hagas"],"why":"Záporný rozkaz používá subjuntivo."}]},{"level":"A2","title":"Pretérito perfecto vs. indefinido","body":"Perfecto často propojuje minulost s přítomností nebo otevřeným obdobím; indefinido popisuje uzavřený minulý čas. Regionální rozdíly existují.","examples":["Hoy he comido aquí. · Ayer comí allí."],"tasks":[{"q":"Hoy ___ café. (beber, yo)","a":"he bebido","opts":["bebí","he bebido","bebía"],"why":"Hoy je otevřené období, často se užije perfecto."},{"q":"Ayer ___ café. (beber, yo)","a":"bebí","opts":["he bebido","bebía","bebí"],"why":"Ayer je uzavřený minulý čas."}]},{"level":"A2","title":"Budoucnost – nepravidelné kmeny","body":"Futuro simple přidává koncovky k infinitivu, ale některá slovesa mění kmen: tendré, podré, saldré, haré, diré.","examples":["tener → tendré · poder → podré · hacer → haré"],"tasks":[{"q":"Mañana ___ tiempo. (tener, yo)","a":"tendré","opts":["teneré","tendré","tengo"],"why":"Nepravidelný budoucí kmen tener je tendr-."},{"q":"¿Qué ___ tú? (hacer)","a":"harás","opts":["hacerás","haces","harás"],"why":"Hacer má ve futuru kmen har-."}]},{"level":"B1","title":"Pretérito anterior a časová posloupnost","body":"V běžné řeči je pretérito anterior vzácné a převážně literární. Pro předčasnost v minulosti se běžně používá pluscuamperfecto.","examples":["Cuando hubo terminado, salió. · Cuando había terminado, salió."],"tasks":[{"q":"Běžnější neutrální varianta:","a":"Cuando había terminado, salió.","opts":["Cuando ha terminado, salió.","Cuando había terminado, salió.","Cuando terminará, salió."],"why":"Pluscuamperfecto je běžná volba pro děj před jiným minulým dějem."},{"q":"„Už odešel, když jsem dorazil“:","a":"Ya se había ido cuando llegué.","opts":["Ya se ha ido cuando llegué.","Ya se había ido cuando llegué.","Ya se irá cuando llegué."],"why":"Odchod nastal před příchodem v minulosti."}]},{"level":"B1","title":"Subjuntivo – nepravidelné tvary","body":"Nejčastější nepravidelné tvary přítomného subjuntivu: sea, esté, vaya, haya, sepa, dé. Nauč se je jako celek.","examples":["Espero que estés bien. · Quiero que vaya. · Ojalá haya tiempo."],"tasks":[{"q":"Espero que él ___ aquí. (estar)","a":"esté","opts":["está","esté","estará"],"why":"Subjuntivní tvar estar je esté."},{"q":"Ojalá ___ tiempo. (haber)","a":"haya","opts":["hay","haya","habrá"],"why":"Po ojalá se používá subjuntivo."}]},{"level":"B1","title":"Subjuntivo po neurčitých výrazech","body":"Výrazy jako quizá(s), tal vez a probablemente mohou podle míry jistoty následovat indicativo nebo subjuntivo.","examples":["Quizá viene hoy. · Quizá venga hoy."],"tasks":[{"q":"Nejistota: Quizá ___ mañana. (venir)","a":"venga","opts":["viene","venga","vendrá"],"why":"Subjuntivo zdůrazňuje nejistotu."},{"q":"Jistější předpoklad: Probablemente ___ tarde. (llegar)","a":"llegará","opts":["llegue","llegará","llegara"],"why":"Indicativo může vyjadřovat pravděpodobný předpoklad."}]},{"level":"B1","title":"Podmínkové věty – minulá hypotéza","body":"Nereálná minulá podmínka používá si + pluscuamperfecto de subjuntivo a v hlavní větě condicional compuesto.","examples":["Si hubiera estudiado, habría aprobado."],"tasks":[{"q":"Si ___ antes, habría llegado a tiempo. (salir)","a":"hubiera salido","opts":["salía","hubiera salido","saldría"],"why":"Minulá nereálná podmínka: hubiera + příčestí."},{"q":"Si lo hubiera sabido, te ___. (llamar)","a":"habría llamado","opts":["llamaba","llamaré","habría llamado"],"why":"Důsledek minulé hypotézy: habría + příčestí."}]},{"level":"B1","title":"Condicional compuesto","body":"Tvoří se condicional slovesa haber + příčestí. Vyjadřuje hypotetický minulý výsledek nebo domněnku o minulosti.","examples":["Habría venido, pero estaba enfermo. · Habrías ganado."],"tasks":[{"q":"Yo ___ más, pero no tuve tiempo. (estudiar)","a":"habría estudiado","opts":["estudiaría","había estudiado","habría estudiado"],"why":"Minulá hypotetická možnost: habría estudiado."},{"q":"¿Qué ___ tú? (hacer)","a":"habrías hecho","opts":["has hecho","harías","habrías hecho"],"why":"Condicional compuesto: habrías + hecho."}]},{"level":"B1","title":"Pasivum a opisné konstrukce","body":"Pasivum ser + příčestí klade důraz na děj; estar + příčestí na výsledný stav. Se pasivo je běžné pro obecná sdělení.","examples":["La ventana fue abierta. · La ventana está abierta. · Se habla español."],"tasks":[{"q":"Důraz na výsledek: La puerta ___ abierta.","a":"está","opts":["fue","está","es"],"why":"Estar + příčestí popisuje stav."},{"q":"„Zde se mluví španělsky“:","a":"Aquí se habla español.","opts":["Aquí habla se español.","Aquí se habla español.","Aquí es habla español."],"why":"Neosobní se + sloveso."}]},{"level":"B1","title":"Nepřímá řeč – rozkazy a žádosti","body":"Rozkazy a žádosti se v nepřímé řeči často převádějí pomocí pedir/decir + que + subjuntivo.","examples":["Me dijo: «Ven». → Me dijo que viniera."],"tasks":[{"q":"Me pidió: «Ayúdame». → Me pidió que le ___.","a":"ayudara","opts":["ayudo","ayudara","ayudaré"],"why":"Minulá žádost v nepřímé řeči: imperfecto de subjuntivo."},{"q":"Nos dijo: «No salgáis». → Nos dijo que no ___.","a":"saliéramos","opts":["salimos","saliéramos","saldremos"],"why":"Záporný rozkaz se převádí do subjuntivu."}]},{"level":"B1","title":"Výrazy množství a neurčitosti","body":"Alguno, ninguno, demasiado, bastante, poco a tanto se přizpůsobují podstatnému jménu. Před mužským jednotným podstatným jménem se alguno/ninguno krátí.","examples":["algún día · ningún problema · demasiadas cosas"],"tasks":[{"q":"No tengo ___ problema.","a":"ningún","opts":["ninguno","ningún","ninguna"],"why":"Před mužským jednotným podstatným jménem: ningún."},{"q":"Hay ___ personas. (příliš mnoho)","a":"demasiadas","opts":["demasiado","demasiadas","demasiados"],"why":"Personas je ženský rod množného čísla."}]},{"level":"B1","title":"Příslovce a tvoření -mente","body":"Mnohá příslovce se tvoří z ženského tvaru přídavného jména + -mente. Některé příslovce mají nepravidelné tvary.","examples":["rápida → rápidamente · fácil → fácilmente · bueno → bien"],"tasks":[{"q":"Příslovce od rápida:","a":"rápidamente","opts":["rápido","rápidamente","rapidez"],"why":"Přidá se -mente k ženskému tvaru."},{"q":"„Mluvím dobře“:","a":"Hablo bien.","opts":["Hablo bueno.","Hablo bien.","Hablo buena."],"why":"Bueno je přídavné jméno; bien je příslovce."}]},{"level":"B2","title":"Subjuntivo perfecto","body":"Pretérito perfecto de subjuntivo se tvoří haya/hayas/haya/hayamos/hayáis/hayan + příčestí. Vyjadřuje minulý děj spojený s přítomným postojem.","examples":["Me alegra que hayas venido. · Dudo que lo hayan visto."],"tasks":[{"q":"Me alegra que tú ___ venido.","a":"hayas","opts":["has","hayas","hubieras"],"why":"Přítomný postoj k minulému ději: perfecto de subjuntivo."},{"q":"Dudo que ellos lo ___. (ver)","a":"hayan visto","opts":["han visto","hayan visto","habían visto"],"why":"Po dudo que následuje subjuntivo."}]},{"level":"B2","title":"Pluscuamperfecto de subjuntivo","body":"Tvoří se hubiera/hubiese + příčestí. Používá se pro hypotetické minulé situace, lítost a podmínkové věty.","examples":["Ojalá hubiera venido. · Si lo hubiera sabido…"],"tasks":[{"q":"Ojalá ___ más tiempo. (tener)","a":"hubiera tenido","opts":["he tenido","tuviera","hubiera tenido"],"why":"Lítost nad minulostí: hubiera + příčestí."},{"q":"Si ___ antes, no habríamos perdido el tren.","a":"hubieras salido","opts":["sales","hubieras salido","saldrías"],"why":"Minulá nereálná podmínka."}]},{"level":"B2","title":"Subjuntivo futuro a právní/formální jazyk","body":"Budoucí subjuntiv je v současné běžné španělštině zastaralý, ale objevuje se v právních textech, příslovích a ustálených formulích.","examples":["Quien incumpliere… (formální/právní styl)"],"tasks":[{"q":"Kde se dnes futuro de subjuntivo objevuje nejčastěji?","a":"V právním a archaickém stylu","opts":["V běžné každodenní konverzaci","V právním a archaickém stylu","Jen v přítomném čase"],"why":"V běžné řeči je tento tvar téměř nahrazen jinými konstrukcemi."},{"q":"Ve větě „Quien lo hiciere…“ je hiciere:","a":"futuro de subjuntivo","opts":["presente de indicativo","futuro de subjuntivo","pretérito perfecto"],"why":"Hiciere je archaický budoucí subjunktiv."}]},{"level":"B2","title":"Předložkové vazby sloves a adjektiv","body":"Pokročilá přesnost vyžaduje znát vazby: insistir en, contar con, arrepentirse de, estar dispuesto a, ser consciente de.","examples":["Insiste en venir. · Estoy dispuesto a ayudar. · Se arrepiente de eso."],"tasks":[{"q":"Insisto ___ hablar contigo.","a":"en","opts":["de","a","en"],"why":"Správná vazba je insistir en."},{"q":"Estoy dispuesto ___ ayudarte.","a":"a","opts":["de","por","a"],"why":"Dispuesto se pojí s a + infinitiv."}]},{"level":"B2","title":"Nuance ser/estar s přídavnými jmény","body":"Některá přídavná jména mění význam podle ser/estar. Rozlišuj vlastnost, stav a výsledek podle kontextu.","examples":["Es aburrido – je nudný. · Está aburrido – nudí se. · Es listo – je chytrý. · Está listo – je připravený."],"tasks":[{"q":"„Film je nudný“:","a":"La película es aburrida.","opts":["La película está aburrida.","La película es aburrida.","La película es aburrido."],"why":"Vlastnost filmu: ser; shoda ženského rodu."},{"q":"„Jsem připraven“:","a":"Estoy listo.","opts":["Soy listo.","Estoy listo.","Estoy lista."],"why":"Estar listo znamená být připravený (mluvčí mužského rodu)."}]},{"level":"B2","title":"Kauzativní konstrukce hacer/dejar","body":"Hacer + infinitiv znamená přimět nebo způsobit, že někdo něco udělá. Dejar + infinitiv může znamenat dovolit něco udělat.","examples":["Me hizo reír. · No me dejan salir."],"tasks":[{"q":"„Rozesmál mě“:","a":"Me hizo reír.","opts":["Me hizo reído.","Me hizo reír.","Me dejó reír."],"why":"Hacer + infinitiv vyjadřuje způsobení děje."},{"q":"„Nedovolí mi odejít“:","a":"No me dejan salir.","opts":["No me hacen salir.","No me dejan salir.","No me dejan salido."],"why":"Dejar + infinitiv zde znamená dovolit."}]},{"level":"B2","title":"Výrazy důsledku a argumentace","body":"Pro přesné argumentování používej konektory: por consiguiente, de ahí que, de modo que, no obstante. Některé vyžadují subjuntivo.","examples":["De ahí que sea importante. · No obstante, seguimos."],"tasks":[{"q":"De ahí que ___ importante. (ser)","a":"sea","opts":["es","sea","será"],"why":"De ahí que uvádí důsledek a vyžaduje subjuntivo."},{"q":"„Nicméně“:","a":"no obstante","opts":["por consiguiente","no obstante","de ahí que"],"why":"No obstante vyjadřuje protiklad."}]},{"level":"B2","title":"Pokročilé vztažné věty a cuyo","body":"Cuyo vyjadřuje přivlastnění ve vztažné větě a shoduje se s vlastněnou věcí, nikoli s vlastníkem.","examples":["La autora cuyo libro leí. · Una empresa cuyas oficinas están aquí."],"tasks":[{"q":"El escritor ___ novela ganó el premio…","a":"cuya","opts":["cuyo","cuya","quien"],"why":"Novela je ženského rodu, proto cuya."},{"q":"La empresa ___ empleados trabajan aquí…","a":"cuyos","opts":["cuya","cuyos","quienes"],"why":"Empleados je mužský rod množného čísla."}]},{"level":"B2","title":"Přesné časové souslednosti","body":"Pokročilá časová souslednost rozlišuje současnost, předčasnost a následnost vzhledem k hlavnímu ději. Výběr času závisí na perspektivě mluvčího.","examples":["Dijo que vendría. · Dijo que había venido. · Dice que vendrá."],"tasks":[{"q":"Dijo que al día siguiente ___. (venir)","a":"vendría","opts":["vendrá","vino","vendría"],"why":"Budoucnost z pohledu minulosti: condicional."},{"q":"Dijo que ya ___. (salir)","a":"había salido","opts":["ha salido","saldrá","había salido"],"why":"Dřívější děj před minulým sdělením: pluscuamperfecto."}]},{"level":"B2","title":"Styl a registr: formální žádosti","body":"Formální žádosti často používají podmiňovací způsob, subjuntivo a zdvořilé obraty. Volba zájmena usted/ustedes ovlivňuje časování.","examples":["¿Podría indicarme…? · Le agradecería que…"],"tasks":[{"q":"Zdvořilá žádost:","a":"¿Podría ayudarme?","opts":["Ayúdame ya.","¿Podría ayudarme?","¿Puedes ayudarme, tío?"],"why":"Podría je zdvořilejší kondicionál."},{"q":"Le agradecería que me ___ la información. (enviar)","a":"enviara","opts":["envía","enviara","enviará"],"why":"Po minulém zdvořilém přání následuje imperfecto de subjuntivo."}]}]);


const legacyGrammarPractice={
"Členy a rod podstatných jmen":{q:"Vyber správný člen: ___ problema.",a:"el",opts:["la","el","los"],why:"Problema je výjimka mužského rodu: el problema."},
"Jednotné a množné číslo":{q:"Doplň: tres ___ (papel).",a:"papeles",opts:["papels","papeles","papelas"],why:"Po souhlásce přidáme -es."},
"Přítomný čas pravidelných sloves":{q:"Ellas ___ en Madrid. (vivir)",a:"viven",opts:["vivimos","vive","viven"],why:"Pro ellas u -ir používáme koncovku -en."},
"Ser a estar":{q:"Doplň: La sopa ___ caliente.",a:"está",opts:["es","está","son"],why:"Aktuální stav polévky vyjadřuje estar."},
"Tener, věk a potřeby":{q:"Doplň: Nosotros ___ sed.",a:"tenemos",opts:["somos","tenemos","estamos"],why:"Ustálené spojení tener sed."},
"Zápor a otázky":{q:"Jak správně řekneš „Kde bydlíš?“",a:"¿Dónde vives?",opts:["Dónde vives?","¿Dónde vives?","¿Dónde vives."],why:"Otázka má úvodní i koncový otazník."},
"Zvratná slovesa a denní rutina":{q:"Mi hermano ___ ducha por la mañana.",a:"se",opts:["me","se","te"],why:"Pro třetí osobu je zvratné zájmeno se."},
"Pretérito perfecto":{q:"Esta mañana ___ desayunado. (yo)",a:"he",opts:["ha","he","has"],why:"Haber pro yo je he."},
"Pretérito indefinido":{q:"Anoche nosotros ___ una película. (ver)",a:"vimos",opts:["vemos","vimos","veíamos"],why:"Vimos je indefinido od ver."},
"Přímá a nepřímá zájmena":{q:"Compro las flores → ___ compro.",a:"Las",opts:["Los","Le","Las"],why:"Flores je ženský rod množného čísla."},
"Imperfecto a indefinido":{q:"Mientras yo ___, sonó el teléfono. (leer)",a:"leía",opts:["leí","leo","leía"],why:"Probíhající děj na pozadí: imperfecto."},
"Podmiňovací způsob":{q:"¿___ abrir la ventana? (poder, usted)",a:"Podría",opts:["Puede","Podría","Pudo"],why:"Podría je zdvořilá žádost v condicional."},
"Subjuntivo – přání a nejistota":{q:"Espero que ellos ___ pronto. (llegar)",a:"lleguen",opts:["llegan","lleguen","llegarán"],why:"Po espero que následuje subjuntivo."},
"Subjuntivo v souvětích":{q:"Aunque ___ difícil, lo intentaré. (ser – hypotéza)",a:"sea",opts:["es","fue","sea"],why:"Hypotetická možnost po aunque: subjuntivo."},
"Vztažné věty a přesné vyjadřování":{q:"Busco un hotel que ___ piscina. (tener)",a:"tenga",opts:["tiene","tenga","tendrá"],why:"Neurčitý hledaný hotel: subjuntivo."}
};
grammarPath.forEach(g=>{if(!g.tasks){g.tasks=[{q:g.q,a:g.a,opts:g.opts,why:g.why},legacyGrammarPractice[g.title]];}});
grammarPath.sort((a,b)=>["A1","A2","B1","B2"].indexOf(a.level)-["A1","A2","B1","B2"].indexOf(b.level));
function grammarView(){
 const levels=["A1","A2","B1","B2"],total=grammarPath.length,done=state.grammarDone.length,progress=done/total*100;
 const html=levels.map(level=>{
  const list=grammarPath.filter(g=>g.level===level),previous=grammarPath.filter(g=>levels.indexOf(g.level)<levels.indexOf(level));
  const levelOpen=level==="A1"||previous.every(g=>state.grammarDone.includes(g.title)),count=list.filter(g=>state.grammarDone.includes(g.title)).length;
  return '<section class="grammar-level"><div class="grammar-level-head"><div><span class="grammar-kicker">CEFR · '+level+'</span><h2>'+level+' · '+({A1:"Začátečník",A2:"Mírně pokročilý",B1:"Středně pokročilý",B2:"Pokročilý"}[level])+'</h2><p>'+count+' / '+list.length+' lekcí dokončeno</p></div><div class="grammar-ring">'+count+'/'+list.length+'</div></div><div class="grammar-track">'+list.map(g=>{const i=grammarPath.indexOf(g),prev=i===0||state.grammarDone.includes(grammarPath[i-1].title),open=levelOpen&&(prev||state.grammarDone.includes(g.title));return '<button class="grammar-node '+(state.grammarDone.includes(g.title)?"is-done":open?"is-open":"is-locked")+'" data-grammar="'+i+'" '+(!open?"disabled":"")+'><span class="grammar-node-dot">'+(state.grammarDone.includes(g.title)?"✓":open?"▶":"🔒")+'</span><span class="grammar-node-copy"><b>'+esc(g.title)+'</b><small>'+(state.grammarDone.includes(g.title)?"Dokončeno · můžeš opakovat":open?"Vysvětlení a procvičování · "+(g.tasks||[g]).length+" úkoly":"Nejdřív dokonči předchozí lekce")+'</small></span><span class="grammar-node-arrow">›</span></button>';}).join("")+'</div></section>';
 }).join("");
 $("#view").innerHTML='<div class="grammar-hero"><div class="grammar-kicker">TVŮJ SYSTEMATICKÝ KURZ</div><h1>Gramatická cesta</h1><p>Od úplných základů až po pokročilou španělštinu. Každý uzel je samostatná lekce s vysvětlením, příklady a procvičováním.</p><div class="grammar-total"><strong>'+done+' / '+total+'</strong><span>lekcí dokončeno</span></div><div class="progress-track"><div class="progress-fill" style="width:'+progress+'%"></div></div><div class="grammar-level-chips">'+levels.map(x=>'<span>'+x+'</span>').join("")+'</div></div><div class="grammar-toolbar"><div><b>Učební mapa</b><small>Postupuj shora dolů. Další lekce se odemyká po dokončení předchozí.</small></div></div>'+html;
 document.querySelectorAll("[data-grammar]").forEach(b=>b.onclick=()=>grammarLesson(Number(b.dataset.grammar)));
}
function grammarLesson(index){
 const g=grammarPath[index],tasks=g.tasks||[{q:g.q,a:g.a,opts:g.opts,why:g.why}];if(!g)return;
 let step=0,correct=0;
 function renderTask(){
  const task=tasks[step],pct=step/tasks.length*100;
  $("#view").innerHTML='<div class="lesson-head"><button class="back" id="grammarBack">‹</button><div><div class="eyebrow">GRAMATIKA · '+g.level+'</div><h2 style="margin:0">'+esc(g.title)+'</h2></div></div><div class="grammar-step-progress"><span>Úkol '+(step+1)+' z '+tasks.length+'</span><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div></div><article class="card grammar-explain"><span class="pill">VYSVĚTLENÍ</span><p>'+esc(g.body)+'</p><div class="grammar-examples">'+g.examples.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div></article><article class="card"><span class="pill">PROCVIČOVÁNÍ</span><div class="question">'+esc(task.q)+'</div><div class="answer-list">'+task.opts.map(o=>'<button class="answer" data-grammar-answer="'+esc(o)+'">'+esc(o)+'</button>').join("")+'</div><div id="grammarFeedback"></div><button class="btn block" id="grammarContinue" disabled>' +(step===tasks.length-1?"Dokončit lekci":"Další úkol")+'</button></article>';
  $("#grammarBack").onclick=grammarView;
  document.querySelectorAll("[data-grammar-answer]").forEach(b=>b.onclick=()=>{
   document.querySelectorAll("[data-grammar-answer]").forEach(x=>x.disabled=true);
   const ok=b.dataset.grammarAnswer===task.a;if(ok)correct++;
   b.classList.add(ok?"correct":"wrong");
   if(!ok)document.querySelectorAll("[data-grammar-answer]").forEach(x=>{if(x.textContent===task.a)x.classList.add("correct");});
   $("#grammarFeedback").innerHTML='<div class="feedback '+(ok?"good":"bad")+'">'+(ok?"Správně!":"Správná odpověď: "+esc(task.a))+'<br>'+esc(task.why)+'</div>';
   $("#grammarContinue").disabled=false;
  });
  $("#grammarContinue").onclick=()=>{
   if(step<tasks.length-1){step++;renderTask();return;}
   if(correct<tasks.length){$("#view").innerHTML='<div class="empty"><h1>Ještě to zkusíme.</h1><p class="muted">Správně jsi vyřešil '+correct+' z '+tasks.length+' úkolů. Pro dokončení lekce je potřeba zvládnout všechny.</p><button class="btn" id="grammarRetry">Zopakovat lekci</button><button class="btn outline block" id="grammarMap">Zpět na mapu</button></div>';$("#grammarRetry").onclick=()=>grammarLesson(index);$("#grammarMap").onclick=grammarView;return;}
   if(!state.grammarDone.includes(g.title)){state.grammarDone.push(g.title);state.game.actions.grammar=(state.game.actions.grammar||0)+1;addXP(10);checkSecrets();toast("Gramatická lekce dokončena!");}
   $("#view").innerHTML='<div class="empty"><div class="grammar-complete">✓</div><div class="eyebrow">LEKCE DOKONČENA</div><h1>'+esc(g.title)+'</h1><p class="muted">Zvládl jsi všechny '+tasks.length+' úkoly. +10 XP</p><button class="btn block" id="grammarNext">Pokračovat další lekcí</button><button class="btn outline block" id="grammarMap">Zpět na mapu</button></div>';
   $("#grammarNext").onclick=()=>{if(grammarPath[index+1])grammarLesson(index+1);else grammarView();};$("#grammarMap").onclick=grammarView;
  };
 }
 renderTask();
}
function legacyGrammarView(){$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="learn">‹</button><div><div class="eyebrow">GRAMATIKA</div><h2 style="margin:0">Základy španělštiny</h2></div></div>'+grammar.map(g=>'<article class="card"><span class="pill">Základy</span><h2 style="margin-top:12px">'+esc(g.title)+'</h2><p class="muted">'+esc(g.body)+'</p><div class="word-detail" style="text-align:left">'+g.examples.map(x=>'<p style="margin:7px 0">'+esc(x)+'</p>').join("")+'</div></article>').join("");}
function writeMode(){const w=words[Math.floor(Math.random()*words.length)];$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="practice">‹</button><div class="eyebrow">AKTIVNÍ VYBAVOVÁNÍ</div></div><div class="question">Jak se řekne španělsky…</div><div class="word-big">'+esc(w.cs)+'</div><input class="field" id="writeAnswer" placeholder="Napiš španělský překlad" autocomplete="off"><button class="btn" id="writeCheck">Zkontrolovat</button><div id="writeFeedback"></div>';$("#writeCheck").onclick=()=>{const val=$("#writeAnswer").value.trim().toLocaleLowerCase("es");const ok=val===w.es.toLocaleLowerCase("es");$("#writeFeedback").innerHTML='<div class="feedback '+(ok?"good":"bad")+'">'+(ok?"Správně! +5 XP":"Správná odpověď: "+esc(w.es))+'</div>';markWord(w,ok);if(ok)addXP(5);$("#writeCheck").textContent="Další slovíčko";$("#writeCheck").onclick=writeMode;};}
function listenMode(){const w=words[Math.floor(Math.random()*words.length)];let opts=[w,...words.filter(x=>x.es!==w.es).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="practice">‹</button><div class="eyebrow">POSLECH</div></div><h1>Co právě slyšíš?</h1><p class="muted">Poslechni si španělské slovo a vyber jeho význam.</p><div class="card" style="text-align:center"><button class="btn" id="playListen">🔊 Přehrát slovo</button></div><div class="answer-list">'+opts.map(x=>'<button class="answer" data-listen="'+esc(x.es)+'">'+esc(x.cs)+'</button>').join("")+'</div><div id="listenFeedback"></div>';$("#playListen").onclick=()=>speak(w.es);document.querySelectorAll("[data-listen]").forEach(b=>b.onclick=()=>{const ok=b.dataset.listen===w.es;$("#listenFeedback").innerHTML='<div class="feedback '+(ok?"good":"bad")+'">'+(ok?"Správně!":"Správná odpověď: "+esc(w.es))+'</div>';markWord(w,ok);if(ok)addXP(5);document.querySelectorAll("[data-listen]").forEach(x=>x.disabled=true);});}
function duoSetup(){
const topicOptions=courses.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.title)+'</option>').join("");
const currentCourse=state.duoCourse||"";
const currentTopic=state.duoTopic||"";
const countFor=(topic,level)=>words.filter(w=>(!topic||w.topic===topic)&&(level==="A0–A1"?w.level==="A1":true)).length;
const count=countFor(currentTopic,state.level);
$("#view").innerHTML='<div class="lesson-head"><button class="back" data-action="home">‹</button><div><div class="eyebrow">RUČNÍ DUOLINGO PROPOJENÍ</div><h2 style="margin:0">Tvůj studijní plán</h2></div></div><div class="card" style="background:linear-gradient(135deg,#e9f8ef,#eefbfa)"><div class="daily-card"><div class="daily-icon">🦉</div><div><h3>Duolingo + Vocabia</h3><p>Po lekci v Duolingu si zde nastavíš, co právě probíráš. Vocabia ti k tomu připraví vlastní slovíčka a procvičování.</p></div></div></div><div class="card"><h3>1. Kde právě jsi v Duolingu?</h3><label for="duoCourse" class="muted">Kurz / sekce / jednotka (nepovinné)</label><input class="field" id="duoCourse" maxlength="90" placeholder="Např. Španělština – Sekce 2, Jednotka 4" value="'+esc(currentCourse)+'"><label for="duoUnit" class="muted">Konkrétní lekce nebo gramatika</label><input class="field" id="duoUnit" maxlength="90" placeholder="Např. Objednávání jídla, sloveso tener" value="'+esc(state.duoUnit||"")+'"><h3>2. Jaké téma procvičuješ?</h3><select class="field" id="duoTopic"><option value="">Všechna témata</option>'+topicOptions+'</select><h3>3. Jaká je tvoje úroveň?</h3><select class="field" id="duoLevel"><option value="A0–A1">Začátečník (A0–A1)</option><option value="A2">Mírně pokročilý (A2)</option><option value="B1">Středně pokročilý (B1)</option><option value="B2">Pokročilý (B2)</option></select><p class="muted" id="duoCount" style="font-size:12px">'+count+' dostupných slovíček v této kombinaci.</p><button class="btn block" id="saveDuo">Uložit můj studijní plán</button><button class="btn outline block" id="startDuo" style="margin-top:12px">▶ Spustit procvičování podle Duolinga</button></div><div class="card"><h3>Jak to používat</h3><ol class="muted" style="padding-left:20px;line-height:1.7"><li>Dokonči lekci ve své aplikaci Duolingo.</li><li>Sem si ručně zapiš sekci, jednotku a téma.</li><li>Spusť procvičování – Vocabia vybere související vlastní slovíčka.</li><li>Pokrok a zvládnutá slova si Vocabia uloží v tomto zařízení.</li></ol><p class="muted" style="font-size:12px">Toto je ruční studijní propojení, nikoli synchronizace účtu. Nepotřebujeme tvoje heslo ani přístup k Duolingu. Pro úrovně B1–B2 je současná slovní zásoba zatím omezená převážně na A1–A2.</p></div><div class="card"><h3>Neznáš svou úroveň?</h3><p class="muted">Orientační test ti pomůže vybrat vhodný začátek.</p><button class="btn outline" data-action="placement">Spustit rozřazovací test</button></div>';
$("#duoLevel").value=state.level||"A0–A1";
$("#duoTopic").value=currentTopic;
const refreshCount=()=>{const n=countFor($("#duoTopic").value,$("#duoLevel").value);$("#duoCount").textContent=n+" dostupných slovíček v této kombinaci.";};
$("#duoTopic").onchange=refreshCount;$("#duoLevel").onchange=refreshCount;
const persist=()=>{state.level=$("#duoLevel").value;state.duoCourse=$("#duoCourse").value.trim();state.duoUnit=$("#duoUnit").value.trim();state.duoTopic=$("#duoTopic").value;state.duoUpdated=dateKey();save();};
$("#saveDuo").onclick=()=>{persist();toast("Studijní plán uložen.");duoSetup();};
$("#startDuo").onclick=()=>{persist();startDuoLesson();};
bind();
}
function startDuoLesson(){
const topic=state.duoTopic||"";
let pool=words.filter(w=>(!topic||w.topic===topic)&&(state.level==="A0–A1"?w.level==="A1":true));
if(!pool.length){toast("Pro toto téma zatím nemáme dost slovíček. Zkus jiné téma.");return;}
const unseen=pool.filter(w=>!state.reviews[w.es]);
const due=pool.filter(w=>state.reviews[w.es]&&state.reviews[w.es].due<=todayKey);
const selectedWords=[...due,...unseen.filter(w=>!due.includes(w)),...pool.filter(w=>!due.includes(w)&&!unseen.includes(w))].slice(0,12);
const topicName=courses.find(c=>c.id===topic)?.title||"všechna témata";
flashTitle="DUOLINGO · "+topicName;
flashList=selectedWords;flashIndex=0;
showFlash(false,false);
}
function placement(){const qs=[["hola","ahoj",["dobrou noc","děkuji","na shledanou"]],["la casa","dům",["škola","kniha","pes"]],["comer","jíst",["pít","mluvit","žít"]],["tengo","mám",["jsem","chci","mluvím"]],["ayer","včera",["zítra","dnes","ráno"]],["hablamos","mluvíme",["mluvím","mluví","mluvili"]]];let i=0,score=0;function ask(){if(i>=qs.length){state.level=score<2?"A0–A1":score<4?"A2":"B1";save();$("#view").innerHTML='<div class="empty"><img src="assets/mascot.svg" alt=""><h1>Tvůj orientační výsledek</h1><div class="word-big">'+state.level+'</div><p class="muted">Výsledek je pouze orientační, ne oficiální certifikace CEFR.</p><button class="btn" data-action="duo">Nastavit Duolingo režim</button></div>';bind();return;}const q=qs[i],opts=[q[1],...q[2]].sort(()=>Math.random()-.5);$("#view").innerHTML='<div class="eyebrow">ROZŘAZOVACÍ TEST</div><div class="progress-track"><div class="progress-fill" style="width:'+i/qs.length*100+'%"></div></div><p class="muted">'+(i+1)+' / '+qs.length+'</p><div class="question">Co znamená „'+q[0]+'“?</div><div class="answer-list">'+opts.map(o=>'<button class="answer" data-place="'+esc(o)+'">'+esc(o)+'</button>').join("")+'</div>';document.querySelectorAll("[data-place]").forEach(b=>b.onclick=()=>{if(b.dataset.place===q[1])score++;i++;ask();});}ask();}
function bind(){document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.action;if(a==="flash")flashcards(false);else if(a==="review")flashcards(true);else if(a==="reveal")showFlash(true,false);else if(a==="quiz")startQuiz("practice");else if(a==="write")writeMode();else if(a==="listen")listenMode();else if(a==="practice")setTab("practice");else if(a==="learn")setTab("learn");else if(a==="home")setTab("home");else if(a==="vocab")vocab();else if(a==="courses")coursesView();else if(a==="grammar")grammarView();else if(a==="sentences")sentenceBuilder();else if(a==="adventure")adventureMap();else if(a==="game")gameHub();else if(a==="duo")duoSetup();else if(a==="duoStart")startDuoLesson();else if(a==="placement")placement();else if(a==="exit")setTab("learn");else if(a==="saveName"){state.name=$("#nameField").value.trim()||"Student";save();profile();toast("Jméno uloženo.");}else if(a==="reset"){if(confirm("Opravdu chceš vymazat veškerý pokrok?")){state={...defaults,reviews:{}};save();setTab("home");}}}));document.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>speak(b.dataset.speak));document.querySelectorAll("[data-tab-link]").forEach(b=>b.onclick=()=>setTab(b.dataset.tabLink));}
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
$(".brand").addEventListener("click",e=>{e.preventDefault();setTab("home");});
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
save();home();
