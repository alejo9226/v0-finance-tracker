import { LEGAL_CONTACT_EMAIL, LEGAL_OPERATOR_NAME, type LegalDocument } from './types'

// Spanish version of terms.en.ts. Keep both in sync.
const termsEs: LegalDocument = {
  title: 'Términos de uso',
  lastUpdatedLabel: 'Última actualización',
  lastUpdated: '10 de diciembre de 2026', // CHECK: poner la fecha de publicación
  intro: [
    `Estos términos regulan el uso de Spendro, la app para iPhone y el sitio web que opera ${LEGAL_OPERATOR_NAME}, persona natural con domicilio en Colombia ("nosotros"). Al crear una cuenta o usar Spendro los aceptas. Si no estás de acuerdo, por favor no la uses.`,
  ],
  sections: [
    {
      heading: 'Tu cuenta',
      bullets: [
        'Debes tener al menos 13 años. Si eres menor de 18, necesitas permiso de tu padre, madre o tutor.',
        'Cuida tus datos de acceso. Eres responsable de lo que pase en tu cuenta.',
        'Danos información correcta y mantén tu correo actualizado.',
      ],
    },
    {
      heading: 'Qué es Spendro y qué no es',
      paragraphs: [
        'Spendro te ayuda a llevar tus finanzas: cuentas, transacciones, presupuestos, patrimonio y recordatorios. Es una herramienta para tus propios registros.',
        'Spendro no es un banco, no mueve dinero y no da asesoría financiera, tributaria ni de inversión. Las decisiones que tomes con la información de la app son tuyas.',
      ],
    },
    {
      heading: 'Funciones con IA',
      paragraphs: [
        'Algunas funciones usan IA para leer mensajes del banco, texto dictado y archivos importados, y para responder preguntas en el chat. La IA puede equivocarse: revisa las transacciones que crea y no tomes sus respuestas como asesoría profesional. Cómo tratamos estos datos se explica en la Política de privacidad.',
      ],
    },
    {
      heading: 'Tus datos',
      paragraphs: [
        'Tus datos financieros son tuyos. Nos das permiso para guardarlos y procesarlos solo para prestarte el servicio, como explica la Política de privacidad. Puedes borrarlos cuando quieras eliminando tu cuenta o escribiéndonos.',
      ],
    },
    {
      heading: 'Uso aceptable',
      bullets: [
        'No uses Spendro para nada ilegal, ni para guardar datos de otras personas sin derecho a hacerlo.',
        'No intentes acceder a datos de otros usuarios, vulnerar nuestra seguridad, sobrecargar el servicio ni hacerle ingeniería inversa.',
        'No revendas ni copies el servicio.',
      ],
    },
    {
      heading: 'Planes pagos',
      paragraphs: [
        // CHECK: confirmar cómo se venden los planes (compra en la App Store o en la web) antes del lanzamiento.
        'Algunas funciones pueden requerir un plan pago. Los precios y lo que incluye cada plan se muestran antes de comprar. Las compras hechas en la App Store las cobra Apple, y se cancelan o reembolsan con Apple, según sus términos.',
      ],
    },
    {
      heading: 'Disponibilidad y cambios',
      paragraphs: [
        'Spendro es un producto joven hecho por una persona. Trabajamos para que funcione y tus datos estén seguros, pero no podemos prometer que siempre esté disponible o libre de errores. Podemos cambiar, agregar o quitar funciones. Si algún día cerramos Spendro, te avisaremos con tiempo y te daremos una forma de exportar tus datos.',
      ],
    },
    {
      heading: 'Terminación',
      paragraphs: [
        'Puedes dejar de usar Spendro y eliminar tu cuenta cuando quieras. Podemos suspender o cerrar cuentas que incumplan estos términos, explicando el motivo cuando sea posible.',
      ],
    },
    {
      heading: 'Exención y límite de responsabilidad',
      paragraphs: [
        'Spendro se ofrece "tal cual". En la medida en que la ley lo permita, no respondemos por pérdidas indirectas, lucro cesante ni decisiones tomadas con base en los datos de la app, y nuestra responsabilidad total se limita a lo que nos hayas pagado en los 12 meses anteriores al reclamo. Nada en estos términos limita tus derechos como consumidor según la Ley 1480 de 2011 o la ley de tu país.',
      ],
    },
    {
      heading: 'Apple',
      paragraphs: [
        'Estos términos son entre tú y nosotros, no con Apple. Apple no es responsable de Spendro ni de su contenido, no tiene obligación de darle soporte y no responde por reclamos sobre la app. Apple y sus subsidiarias son terceros beneficiarios de estos términos y pueden hacerlos cumplir.',
      ],
    },
    {
      heading: 'Ley aplicable y disputas',
      paragraphs: [
        'Estos términos se rigen por las leyes de Colombia. Si tenemos un problema, escríbenos primero para intentar resolverlo. Si no es posible, decidirán los jueces competentes de Colombia, sin afectar tu derecho a acudir a los jueces de tu país.',
      ],
    },
    {
      heading: 'Cambios a estos términos',
      paragraphs: [
        'Si hacemos cambios importantes, actualizaremos la fecha de arriba y te avisaremos en la app o por correo antes de que apliquen. Si sigues usando Spendro después, aceptas los nuevos términos.',
      ],
    },
    {
      heading: 'Contacto',
      paragraphs: [`${LEGAL_OPERATOR_NAME}, Colombia. Correo: ${LEGAL_CONTACT_EMAIL}`],
    },
  ],
}

export default termsEs
