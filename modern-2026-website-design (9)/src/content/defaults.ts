// Valores por defecto del contenido del sitio.
// Deben coincidir con los archivos public/content/*.json
// Si el CMS no ha guardado cambios, el sitio usa estos valores.

export const defaultHome = {
  hero_linea1: "PLANIFICAMOS HOY,",
  hero_destacado: "TRANSFORMAMOS",
  hero_linea2: "MAÑANA",
  hero_descripcion:
    "Consultoría especializada para gobiernos, municipios y empresas que buscan eficiencia, transparencia y mejores resultados para su comunidad.",
  hero_imagen: "/images/hero-city.jpg",
  servicios_titulo: "Soluciones integrales para tu municipio o empresa",
  servicios: [
    { icon: "📋", title: "Planes de Desarrollo Municipal", desc: "Elaboración de planes estratégicos alineados a las necesidades de tu municipio." },
    { icon: "🛡️", title: "Seguridad y Gobierno", desc: "Elaboración de bandos de policía, gobierno y estrategias para una gestión eficiente." },
    { icon: "📝", title: "Manuales Administrativos", desc: "Diseñamos manuales que optimizan procesos y mejoran la operación institucional." },
    { icon: "👥", title: "Capacitación y Asesoría", desc: "Asesoría técnica y capacitación para fortalecer las capacidades de tu equipo." },
    { icon: "📄", title: "Documentos Institucionales", desc: "Elaboración de documentos oficiales que garantizan transparencia y cumplimiento." },
    { icon: "🌐", title: "Páginas Web Institucionales", desc: "Desarrollo de sitios web modernos, accesibles y enfocados en la comunicación ciudadana." },
  ],
  stats: [
    { icon: "👥", value: "2+", label: "Municipios asesorados" },
    { icon: "📈", value: "100%", label: "Compromiso legal" },
    { icon: "🛡️", value: "10+", label: "Años de experiencia" },
  ],
  clientes: [
    { name: "San Sebastián Coatlán", sub: "Municipio de" },
    { name: "Santa María Lachixío", sub: "Municipio de" },
  ],
  testimonios: [
    { quote: "PRAXIS nos acompañó en la elaboración de nuestros instrumentos normativos con profesionalismo y resultados claros.", name: "Autoridad Municipal", role: "San Sebastián Coatlán" },
    { quote: "El equipo de PRAXIS fortaleció nuestra gestión con asesoría técnica y documentos oficiales de calidad.", name: "Autoridad Municipal", role: "Santa María Lachixío" },
  ],
  articulos: [
    {
      slug: "plan-de-desarrollo-municipal",
      img: "/images/article-1.jpg",
      title: "¿Qué es un Plan de Desarrollo Municipal y por qué es clave?",
      date: "Junio 5, 2024",
      tag: "Planificación",
      excerpt: "Conoce los elementos esenciales para construir un plan efectivo y alineado a tu comunidad.",
      content:
        "El Plan de Desarrollo Municipal (PDM) es el instrumento rector de la administración pública municipal. En él se establecen los objetivos, estrategias y líneas de acción que guiarán el trabajo del gobierno durante todo su periodo.\n\n## ¿Por qué es tan importante?\n\nUn buen Plan de Desarrollo Municipal permite ordenar las prioridades, distribuir de manera eficiente los recursos y rendir cuentas a la ciudadanía. Sin él, la administración corre el riesgo de improvisar y desperdiciar recursos públicos.\n\n## Elementos esenciales de un PDM\n\nUn Plan de Desarrollo Municipal sólido debe contener al menos:\n\n- Un diagnóstico claro de la situación actual del municipio.\n- Objetivos medibles y alcanzables.\n- Estrategias y líneas de acción concretas.\n- Indicadores de seguimiento y evaluación.\n- Alineación con los planes estatal y nacional de desarrollo.\n\n## El acompañamiento de PRAXIS\n\nEn PRAXIS Consultoría Municipal y Empresarial acompañamos a los ayuntamientos en cada etapa: desde el diagnóstico participativo hasta la publicación del plan, garantizando que cumpla con la normatividad vigente y que responda a las verdaderas necesidades de la comunidad.\n\nUn plan bien elaborado no es solo un requisito legal: es la hoja de ruta que permite transformar un municipio y generar mejores resultados para su gente.",
    },
    {
      slug: "claves-gestion-publica",
      img: "/images/article-2.jpg",
      title: "5 claves para mejorar la gestión pública en tu municipio",
      date: "Mayo 20, 2024",
      tag: "Gestión",
      excerpt: "Estrategias prácticas que generan impacto real en la administración pública municipal.",
      content:
        "Mejorar la gestión pública no siempre requiere grandes presupuestos. Muchas veces, pequeños cambios en la organización y en los procesos generan un impacto enorme en la calidad de los servicios que recibe la ciudadanía.\n\n## 1. Planeación estratégica\n\nTodo comienza con un plan claro. Definir objetivos, metas e indicadores permite que cada área del gobierno sepa hacia dónde se dirige y cómo se medirá su desempeño.\n\n## 2. Marco normativo actualizado\n\nContar con bandos de policía y gobierno, reglamentos y manuales administrativos vigentes evita conflictos legales y ordena la operación diaria del ayuntamiento.\n\n## 3. Profesionalización del personal\n\nLa capacitación continua del equipo de trabajo fortalece las capacidades institucionales y mejora la atención a la ciudadanía.\n\n## 4. Transparencia y rendición de cuentas\n\nPublicar información de manera clara y accesible genera confianza y cumple con las obligaciones legales de transparencia.\n\n## 5. Uso de tecnología\n\nDesde páginas web institucionales hasta sistemas de gestión, la tecnología permite hacer más con menos y acercar el gobierno a la gente.\n\n## Conclusión\n\nEn PRAXIS ayudamos a los municipios a implementar estas cinco claves de forma ordenada y a la medida, generando una gestión más eficiente y mejores resultados para la comunidad.",
    },
  ],
};

export const defaultAbout = {
  titulo: "Quiénes Somos",
  subtitulo: "Transformando municipios y empresas hacia el futuro",
  historia_titulo: "Nuestra Historia",
  historia_texto:
    "PRAXIS Consultoría Municipal y Empresarial nació con la convicción de que los gobiernos municipales y las empresas merecen consultoría de primer nivel. Acompañamos a las administraciones en la elaboración de instrumentos normativos, planeación estratégica y fortalecimiento institucional. Combinamos experiencia jurídica, metodología y una genuina vocación de servicio para lograr transformaciones reales y duraderas.",
  historia_stats: [
    { icon: "🏛️", value: "10+", label: "Años de experiencia" },
    { icon: "🤝", value: "2+", label: "Municipios atendidos" },
    { icon: "📊", value: "100%", label: "Compromiso legal" },
  ],
  mision:
    "Fortalecer la gestión de los gobiernos municipales y las empresas mediante soluciones a la medida, éticas y eficientes, que generen mejores resultados para la comunidad.",
  vision:
    "Ser la firma de consultoría municipal y empresarial de referencia, reconocida por su profesionalismo, innovación y compromiso con el desarrollo institucional.",
  valores: [
    { icon: "💡", title: "Innovación", desc: "Aplicamos ideas y herramientas modernas a la gestión pública." },
    { icon: "🤝", title: "Compromiso", desc: "Nos involucramos con los resultados de cada municipio." },
    { icon: "🔍", title: "Transparencia", desc: "Actuamos con ética, claridad y apego a la legalidad." },
    { icon: "⭐", title: "Excelencia", desc: "Entregamos productos de la más alta calidad profesional." },
    { icon: "👥", title: "Colaboración", desc: "Trabajamos de la mano con los equipos de gobierno." },
    { icon: "🌍", title: "Impacto Social", desc: "Buscamos generar valor real para las comunidades." },
  ],
  equipo: [
    { name: "Lic. Saúl Elías Loaeza Jiménez", role: "Fundador · Consultor · Cel. 220 114 4643", initials: "SL" },
    { name: "Lic. Mario Hernández García", role: "Fundador · Consultor · Cel. 951 579 5735", initials: "MH" },
  ],
};

export const defaultServices = {
  titulo: "Nuestros Servicios",
  subtitulo: "Soluciones integrales para fortalecer cada área de tu administración municipal y empresarial.",
  servicios: [
    { icon: "📋", title: "Planes de Desarrollo Municipal", desc: "Elaboración de planes estratégicos alineados a la normatividad y a las prioridades reales del municipio, con objetivos claros y medibles." },
    { icon: "🛡️", title: "Bandos de Policía y Gobierno", desc: "Redacción y actualización del marco normativo que ordena la convivencia y la vida en comunidad conforme a la ley." },
    { icon: "📝", title: "Manuales Administrativos", desc: "Manuales de organización y de procedimientos que ordenan, profesionalizan y hacen más eficiente la operación institucional." },
    { icon: "📰", title: "Gacetas Municipales", desc: "Diseño, integración y publicación de gacetas oficiales, garantizando la difusión legal de los actos de gobierno." },
    { icon: "👥", title: "Asesoría Técnica y Capacitación", desc: "Formación y acompañamiento continuo al personal para fortalecer las capacidades del equipo de gobierno." },
    { icon: "📄", title: "Documentos de la Secretaría General", desc: "Elaboración de documentos oficiales, actas y acuerdos con validez jurídica para la Secretaría General." },
    { icon: "🎨", title: "Identidad Institucional", desc: "Generación de imagen, manuales de marca y lineamientos de identidad para una comunicación institucional coherente." },
    { icon: "🌐", title: "Páginas Web Institucionales", desc: "Desarrollo de sitios web modernos, accesibles y transparentes, enfocados en la comunicación con la ciudadanía." },
  ],
  proceso: [
    { n: "1", title: "Diagnóstico", desc: "Analizamos la situación actual y el marco normativo vigente." },
    { n: "2", title: "Planeación", desc: "Diseñamos una estrategia y plan de trabajo a la medida." },
    { n: "3", title: "Ejecución", desc: "Elaboramos los instrumentos acompañando a tu equipo." },
    { n: "4", title: "Resultados", desc: "Entregamos productos con validez legal y damos seguimiento." },
  ],
};

export const defaultGeneral = {
  descripcion:
    "PRAXIS Consultoría Municipal y Empresarial. Consultoría especializada para gobiernos, municipios y empresas que buscan eficiencia, transparencia y mejores resultados.",
  telefono: "220 114 4643",
  telefono_link: "+522201144643",
  telefono2: "951 579 5735",
  telefono2_link: "+529515795735",
  correo: "contacto@praxiscm.com",
  direccion: "Oaxaca, México.",
  horario: "Lunes a Viernes 9:00 - 18:00 hrs",
  facebook: "#",
  linkedin: "#",
  youtube: "#",
};
