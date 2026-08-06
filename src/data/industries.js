export const industries = [
  {
    id: 'restaurantes',
    name: 'Restaurantes',
    title: 'Restaurantes & Gastronomía',
    iconName: 'Utensils',
    goalId: 'automatizar',
    shortDesc: 'Menús digitales interactivos, comandas automatizadas y reservas online.',
    fullDesc: 'Digitalizamos la experiencia gastronómica de tu negocio. Desde cartas digitales interactivas QR hasta sistemas integrados de pedidos en mesa, reservas automáticas y fidelización de comensales.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    colorClass: 'restaurante',
    colorTheme: '#EF4444',
    metric: {
      value: '+25%',
      label: 'En ticket promedio'
    },
    benefits: [
      'Menú auto-gestionable por QR en tiempo real',
      'Pedidos directos a cocina sin esperas',
      'Base de datos integrada de clientes recurrentes',
      'Sistema de reservas integrado libre de comisiones'
    ],
    features: ['Carta Digital QR', 'Módulo de Comandas', 'Gestor de Reservas', 'Cupones de Fidelidad']
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    title: 'E-commerce & Tiendas Online',
    iconName: 'ShoppingCart',
    goalId: 'vender',
    shortDesc: 'Tiendas online optimizadas para conversión, stocks y pasarelas de pago.',
    fullDesc: 'Impulsa tus ventas al siguiente nivel con una plataforma de comercio electrónico diseñada para vender 24/7. Integración con pasarelas de pago locales, gestión automática de stock y panel administrativo ultra-intuitivo.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    colorClass: 'fitness', // Will map to beautiful blue
    colorTheme: '#3B82F6',
    metric: {
      value: '24/7',
      label: 'Ventas automatizadas'
    },
    benefits: [
      'Carga ultra rápida optimizada para móviles',
      'Pasarela de pagos encriptada y segura',
      'Cálculo automático de envíos e impuestos',
      'Historial de compras y carritos abandonados'
    ],
    features: ['Carrito de Compras', 'Pagos Seguros (Stripe/PayPal)', 'Control de Stock', 'Cupones y Descuentos']
  },
  {
    id: 'gimnasios',
    name: 'Gimnasios',
    title: 'Gimnasios & Centros Fitness',
    iconName: 'Dumbbell',
    goalId: 'gestionar',
    shortDesc: 'Membresías, reservas de clases grupales y planes de entrenamiento.',
    fullDesc: 'Automatiza por completo la administración de tu gimnasio o club deportivo. Permite a tus alumnos reservar sus clases, comprar membresías recurrentes y consultar sus planes de entrenamiento desde cualquier dispositivo.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    colorClass: 'fitness',
    colorTheme: '#10B981',
    metric: {
      value: '+40%',
      label: 'Retención de alumnos'
    },
    benefits: [
      'Cobros recurrentes automatizados sin fricciones',
      'Agenda de clases y cupos en tiempo real',
      'Fichas de progreso y rutinas digitales',
      'Control de accesos rápido mediante QR'
    ],
    features: ['Gestor de Membresías', 'Reserva de Clases', 'Rutinas Digitales', 'Control de Accesos']
  },
  {
    id: 'finanzas',
    name: 'Finanzas',
    title: 'Finanzas & Dashboards SaaS',
    iconName: 'TrendingUp',
    goalId: 'controlar',
    shortDesc: 'Dashboards financieros, facturación electrónica y reportes en tiempo real.',
    fullDesc: 'Toma el control absoluto de tus números. Diseñamos herramientas analíticas y de administración financiera que centralizan tus ingresos, automatizan la facturación electrónica y proyectan tu flujo de caja de manera interactiva.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800',
    colorClass: 'finance',
    colorTheme: '#F59E0B',
    metric: {
      value: '0%',
      label: 'Fugas de capital'
    },
    benefits: [
      'Dashboards visuales de ingresos y egresos',
      'Facturación electrónica certificada en segundos',
      'Predicción del flujo de caja mensual',
      'Exportación automática de reportes contables'
    ],
    features: ['Gráficos Interactivos', 'Facturación Integrada', 'Conciliación de Cuentas', 'Módulo de Egresos']
  },
  {
    id: 'envios-ya',
    name: 'Mensajería local',
    title: 'Sistema de mensajería local escalable',
    iconName: 'Truck',
    goalId: 'automatizar',
    shortDesc: 'Una solución para recibir pedidos, atender empresas, gestionar ventas mayoristas y coordinar entregas.',
    fullDesc: 'Este sistema reúne lo que necesita una operación de mensajería local: un marketplace para negocios y restaurantes, un portal para empresas afiliadas, un portal para mayoristas y una app móvil para los pilotos de entrega.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800',
    colorClass: 'pedidos',
    colorTheme: '#8B5CF6',
    metric: {
      value: '4',
      label: 'Módulos conectados'
    },
    benefits: [
      'Marketplace para negocios y restaurantes afiliados',
      'Portal para empresas afiliadas y seguimiento de pedidos',
      'Portal para gestionar ventas y pedidos mayoristas',
      'App móvil para pilotos, rutas y entregas'
    ],
    features: ['Marketplace', 'Empresas afiliadas', 'Mayoristas', 'App para el piloto']
  },
  {
    id: 'agropecuaria',
    name: 'Agro',
    title: 'Agro & Sistemas Internos',
    iconName: 'Sprout',
    goalId: 'controlar',
    shortDesc: 'Monitoreo de cultivos, stock agropecuario y logística agrícola.',
    fullDesc: 'Llevamos la transformación digital al campo. Sistemas robustos para controlar insumos, trazabilidad de cultivos, registro ganadero e integraciones con sensores de clima y suelo para optimizar tus recursos agrícolas.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
    colorClass: 'agro',
    colorTheme: '#10B981',
    metric: {
      value: '-18%',
      label: 'Costos operativos'
    },
    benefits: [
      'Registro histórico y trazabilidad de lotes',
      'Gestión de stock de semillas y fertilizantes',
      'Control de sanidad y ciclos de cría animal',
      'Planificación inteligente de cosechas'
    ],
    features: ['Control de Insumos', 'Trazabilidad de Cosechas', 'Ficha Técnica Animal', 'Alertas Climáticas']
  }
];

export const goals = [
  {
    id: 'vender',
    emoji: '💰',
    title: 'Vender más',
    desc: 'Atrae prospectos, optimiza conversiones y multiplica tus canales de facturación 24/7.',
    metric: 'Aumento promedio de ventas: 35%',
    industriesAssociated: ['ecommerce', 'restaurantes']
  },
  {
    id: 'automatizar',
    emoji: '⚙️',
    title: 'Automatizar procesos',
    desc: 'Reduce tareas manuales repetitivas, disminuye el error humano y acelera tus tiempos de respuesta.',
    metric: 'Horas administrativas ahorradas: 12h/semana',
    industriesAssociated: ['restaurantes', 'agropecuaria', 'envios-ya']
  },
  {
    id: 'controlar',
    emoji: '📊',
    title: 'Controlar tu negocio',
    desc: 'Obtén visibilidad absoluta con reportes en tiempo real, inventarios inteligentes y análisis financiero.',
    metric: 'Precisión contable y de stock: 99.8%',
    industriesAssociated: ['finanzas', 'agropecuaria', 'envios-ya']
  },
  {
    id: 'gestionar',
    emoji: '🏋️',
    title: 'Gestionar clientes',
    desc: 'Optimiza la retención de tus comensales o alumnos mediante suscripciones, agendas y fidelización.',
    metric: 'Incremento en retención de usuarios: +40%',
    industriesAssociated: ['gimnasios', 'restaurantes', 'envios-ya']
  }
];
