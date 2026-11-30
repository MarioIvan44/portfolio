export const projects = [
  {
    title: 'Gestión GG y LIMS',
    description:
      'Proyecto colaborativo en el que participé, incluido como parte de mi portafolio personal. Dos sistemas web empresariales con inicio de sesión único: Gestión GG, para el seguimiento de proyectos técnicos por etapas con plazos, alertas y app móvil con notificaciones push; y un LIMS para laboratorio de materiales, con recepción de muestras, calendario de ensayos, flujo de revisión y aprobación, e informes PDF bajo normas ASTM. Proyecto privado de la empresa; el código no es público.',
    stack: [
      'Python',
      'Django',
      'PostgreSQL',
      'React',
      'Vite',
      'Tailwind CSS',
      'Expo',
      'Supabase',
      'GitHub Actions',
    ],
    repo: '',
    demo: '',
    image: '',
  },
  {
    title: 'Élaris de Élite',
    description:
      'Proyecto colaborativo en el que participé, incluido como parte de mi portafolio personal. Tienda en línea de maquillaje premium con catálogo, autenticación, carrito persistente, checkout, pedidos, reseñas y panel de administración; el repositorio pertenece al equipo.',
    stack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    repo: 'https://github.com/Ayala-Carlos/Elaris-De-Elite.git',
    demo: '',
    image: '/images/projects/elaris-de-elite.jpg',
  },
  {
    title: 'Jupaca Proyecta',
    description:
      'Proyecto colaborativo en el que participé, incluido como parte de mi portafolio personal. Plataforma para centralizar la gestión de talento humano, nóminas, contratos, horas extras, cuentas por cobrar y facturas proforma; el repositorio pertenece al equipo.',
    stack: ['React', 'Node.js', 'MongoDB', 'React Native'],
    repo: "",
    image: '/images/projects/jupaca-proyecta.jpg',
  },
  {
    title: 'Gastos Mensuales',
    description: 'Aplicación de escritorio para control de gastos, hecha en C# WinForms.',
    stack: ['C#', 'WinForms'],
    repo: "",
    demo: '',
    image: '/images/projects/gastos-mensuales.jpg',
  },
  {
    title: 'PackLens',
    description:
      'Sistema de rastreo de paquetes en tiempo real, multi-tenant, pensado para negocios de logística y envíos. Los clientes siguen su pedido en un mapa en vivo mientras los conductores reportan su ubicación. Monorepo con backend REST, app Android para clientes (sin login, por código de tracking o deep link) y app Android para conductores (con Foreground Service que transmite GPS cada 5 segundos). Proyecto privado, todos los derechos reservados.',
    stack: [
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Kotlin',
      'Android',
      'Google Maps SDK',
      'Retrofit',
      'Docker',
    ],
    repo: '',
    demo: '',
    image: '/images/projects/packlens.jpg',
  },
  {
    title: 'Api Trackline',
    description:
      'API REST para "Trackline", sistema de rastreo de paquetes. Maneja autenticación con JWT, seguridad por roles, validación de datos, acceso a base de datos Oracle y envío de correos para la recuperación de contraseña.',
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JPA',
      'Oracle',
      'JWT',
      'Maven',
    ],
    repo: 'https://github.com/MarioIvan44/ApiTrackline.git',
    demo: '',
    image: '',
  },
  {
    title: 'Trackline App Routes',
    description:
      'Aplicación Android para conductores de "Trackline", que consume la API ApiTrackline. Permite trazar rutas y transmitir la ubicación en tiempo real sobre Google Maps.',
    stack: [
      'Kotlin',
      'Android',
      'Retrofit',
      'Google Maps SDK',
      'Google Play Services (Location)',
    ],
    repo: 'https://github.com/MarioIvan44/TracklineAppRoutes.git',
    demo: '',
    image: '/images/projects/tracklineapproutes.png',
  },
]
