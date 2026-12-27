import { LEGAL_CONTACT_EMAIL, LEGAL_OPERATOR_NAME, type LegalDocument } from './types'

// Spanish version of privacy.en.ts. Keep both in sync.
const privacyEs: LegalDocument = {
  title: 'Política de privacidad',
  lastUpdatedLabel: 'Última actualización',
  lastUpdated: '27 de diciembre de 2026',
  intro: [
    `Spendro es una app de finanzas personales para iPhone y la web. La opera ${LEGAL_OPERATOR_NAME}, persona natural con domicilio en Colombia ("nosotros"), responsable del tratamiento de tus datos personales.`,
    'Esta política explica qué datos recolectamos, para qué, quién los procesa por nosotros y qué puedes hacer al respecto. No vendemos tus datos y no mostramos anuncios en la app.',
  ],
  sections: [
    {
      heading: 'Datos que recolectamos',
      bullets: [
        'Datos de cuenta: tu correo, tu nombre y, si usas Iniciar sesión con Apple, el identificador que Apple nos entrega (que puede ser un correo privado de reenvío).',
        'Datos financieros que ingresas o importas: cuentas, activos, pasivos, saldos, transacciones, categorías, presupuestos y recordatorios, incluidos los archivos CSV que importes.',
        'Texto que nos envías para crear transacciones: SMS del banco o notificaciones de Apple Wallet compartidos con Atajos y texto dictado (la voz se transcribe en tu dispositivo, solo recibimos el texto).',
        'Los mensajes que escribes en el chat con IA.',
        'Registros de uso de la IA: cada vez que usas una función de IA, guardamos qué función y qué modelo de IA fue, cuánto texto se procesó, su costo estimado para nosotros y la fecha. Estos registros están vinculados a tu cuenta y no incluyen el texto.',
        'Datos del dispositivo: un token de notificaciones para enviarte los recordatorios que configures.',
        'Datos del sitio web: el correo que nos das para la lista de espera y datos de uso que recogen las herramientas de analítica listadas abajo.',
      ],
    },
    {
      heading: 'Para qué los usamos',
      bullets: [
        'Para que la app funcione: guardar tus finanzas, calcular saldos y mostrar tu patrimonio.',
        'Para convertir SMS, notificaciones y texto dictado en transacciones, y responder tus preguntas en el chat con IA.',
        'Para enviarte los recordatorios y notificaciones que actives.',
        'Para saber cuánto se usan las funciones de IA y cuánto nos cuestan.',
        'Para mantener el servicio seguro, corregir errores y entender cómo se usa el sitio web.',
        'Para contactarte sobre tu cuenta o la lista de espera.',
      ],
    },
    {
      heading: 'Procesamiento con IA',
      paragraphs: [
        'Para leer SMS, notificaciones, texto dictado y archivos importados, y para el chat con IA, enviamos el texto necesario (y, en el chat, los datos financieros necesarios para responder) a OpenAI y Anthropic. Ellos lo procesan solo para devolvernos un resultado.',
        'No enviamos tu nombre, correo, ID de usuario ni ningún otro identificador de tu cuenta en estas solicitudes, así que los proveedores no pueden saber a qué usuario de Spendro pertenecen los datos. Sin embargo, no eliminamos los datos que ya vienen dentro del texto: por ejemplo, un SMS del banco puede incluir el nombre de la persona a quien le pagaste, y el chat con IA recibe lo que escribas.',
        'Según sus términos de API, OpenAI y Anthropic no usan los datos enviados por API para entrenar sus modelos y los guardan solo por un tiempo limitado para detectar abusos. La IA puede equivocarse, así que revisa las transacciones que la app crea por ti.',
      ],
    },
    {
      heading: 'Quién procesa tus datos por nosotros',
      bullets: [
        'Supabase: base de datos, autenticación y funciones del servidor, alojados en Estados Unidos (AWS us-east-1).',
        'OpenAI y Anthropic: procesamiento con IA, como se describe arriba.',
        'Apple: Iniciar sesión con Apple y notificaciones push.',
        'Resend: envía los correos de tu cuenta (como la confirmación de registro y el cambio de contraseña), así que recibe tu correo electrónico y el contenido de esos mensajes.',
        'Vercel: aloja el sitio web, con Vercel Analytics.',
        'Solo en el sitio web: Google Tag Manager y Google Analytics, Meta Pixel y Microsoft Clarity, para medir visitas y campañas.',
      ],
      paragraphs: [
        'Estos proveedores pueden guardar datos fuera de Colombia, principalmente en Estados Unidos. Al usar Spendro autorizas esta transferencia internacional, que solo hacemos a proveedores que protegen los datos según sus propios términos.',
      ],
    },
    {
      heading: 'Seguridad',
      paragraphs: [
        'Los datos viajan por conexiones cifradas (HTTPS) y cada usuario solo puede ver sus propios datos, algo que impone la base de datos. Ningún sistema es perfectamente seguro; si sabemos de una brecha que te afecte, te lo diremos.',
      ],
    },
    {
      heading: 'Cuánto tiempo los guardamos',
      paragraphs: [
        // NOTA: 30 días es nuestra meta, no un ajuste de Supabase. Mantenerlo cierto.
        'Guardamos tus datos mientras tu cuenta esté activa. Si eliminas tu cuenta, borramos tus datos personales y financieros en un plazo de 30 días, salvo las copias de respaldo, que expiran solas, y los datos que la ley nos obligue a conservar.',
      ],
    },
    {
      heading: 'Eliminar tu cuenta',
      paragraphs: [
        // NOTA: el borrado en la app llega con FI-200; mientras tanto, el correo lo cubre.
        `Puedes eliminar tu cuenta y todos sus datos desde Ajustes en la app. También puedes pedirlo escribiendo a ${LEGAL_CONTACT_EMAIL} desde el correo de tu cuenta.`,
      ],
    },
    {
      heading: 'Tus derechos',
      paragraphs: [
        `Según la Ley 1581 de 2012 y leyes similares en otros países, puedes conocer, actualizar, rectificar y suprimir tus datos, preguntar para qué se usan y revocar tu autorización. Escribe a ${LEGAL_CONTACT_EMAIL} y responderemos en los plazos legales (10 días hábiles para consultas, 15 para reclamos). También puedes presentar una queja ante la Superintendencia de Industria y Comercio.`,
      ],
    },
    {
      heading: 'Menores de edad',
      paragraphs: [
        'Spendro no está dirigida a menores de 13 años y no recolectamos sus datos a sabiendas. Si crees que un menor nos dio sus datos, contáctanos y los borraremos.',
      ],
    },
    {
      heading: 'Cambios a esta política',
      paragraphs: [
        'Si hacemos cambios importantes, actualizaremos la fecha de arriba y te avisaremos en la app o por correo antes de que apliquen.',
      ],
    },
    {
      heading: 'Contacto',
      paragraphs: [`${LEGAL_OPERATOR_NAME}, Colombia. Correo: ${LEGAL_CONTACT_EMAIL}`],
    },
  ],
}

export default privacyEs
