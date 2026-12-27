import { LEGAL_CONTACT_EMAIL, type LegalDocument } from '../legal/types'

// Spanish version of support.en.ts. Keep both in sync.
const supportEs: LegalDocument = {
  title: 'Soporte de Spendro',
  intro: [
    `¿Necesitas ayuda o encontraste un problema? Escríbenos a ${LEGAL_CONTACT_EMAIL}, en español o en inglés.`,
    'Nunca te vamos a pedir tu contraseña ni tus datos del banco. Abajo están las respuestas a las preguntas más comunes.',
  ],
  sections: [
    {
      heading: 'Qué incluir en tu mensaje',
      bullets: [
        'Qué estabas intentando hacer y qué pasó. Una captura de pantalla ayuda, pero por favor oculta los saldos y los números de tarjeta.',
        'La versión de la app, que aparece al final de Ajustes en Spendro.',
        'El modelo de tu iPhone y la versión de iOS.',
      ],
    },
    {
      heading: 'Registrar compras con los SMS de tu banco',
      paragraphs: [
        'Spendro no se conecta a tu banco ni puede leer tus mensajes. Tú creas una automatización en la app Atajos de Apple, y ella le pasa el mensaje a Spendro:',
      ],
      bullets: [
        'En Atajos, abre Automatización, toca + y elige Mensaje.',
        'Elige a tu banco como remitente, o una palabra que sus mensajes siempre incluyan, como su nombre.',
        'Elige que se ejecute de inmediato, para que no te pregunte cada vez.',
        'Agrega la acción “Registrar transacción por SMS” de Spendro y pásale el mensaje (la entrada del atajo).',
      ],
    },
    {
      heading: 'Registrar pagos con Apple Wallet',
      paragraphs: [
        'Esto funciona con los pagos que haces con tu iPhone. Para la tarjeta física, usa la automatización de los SMS de arriba.',
      ],
      bullets: [
        'En Atajos, abre Automatización, toca + y elige Wallet (en algunas versiones de iOS se llama Transacción).',
        'Elige tus tarjetas y elige que se ejecute de inmediato.',
        'Agrega la acción “Registrar transacción de Wallet” de Spendro y llena el monto, el comercio y la tarjeta con la entrada del atajo.',
      ],
    },
    {
      heading: 'Una compra no se registró',
      paragraphs: [
        'Siempre puedes agregarla a mano. Para saber por qué pasó, revisa esto, y escríbenos si sigue pasando:',
      ],
      bullets: [
        'Revisa que tu banco haya enviado un SMS por esa compra. No siempre lo envían.',
        'Revisa en Atajos que la automatización esté activa y que se ejecute sin preguntar.',
        'Abre Spendro y revisa que tu sesión esté iniciada.',
        'En Spendro, revisa en Ajustes que “Usar funciones de IA” esté activado. El registro automático lo necesita.',
        'Revisa que tu iPhone tuviera internet en ese momento.',
      ],
    },
    {
      heading: 'Una transacción tiene mal el monto, la categoría o la cuenta',
      paragraphs: [
        'Spendro usa IA para leer los mensajes y lo que dictas, y puede equivocarse. Toca la transacción y luego Editar para corregirla.',
      ],
    },
    {
      heading: 'Registrar un gasto con Siri',
      paragraphs: [
        'Di “Oye Siri, registra un gasto en Spendro”, espera a que Siri te pregunte y luego di en qué gastaste. Siri solo reconoce esa frase, así que dila sola primero.',
      ],
    },
    {
      heading: 'Activar o desactivar la IA',
      paragraphs: [
        'Ve a Ajustes en Spendro y usa el interruptor “Usar funciones de IA”. Si lo desactivas, se detienen el chat con IA, Siri y el registro automático. Puedes seguir agregando todo a mano.',
      ],
    },
    {
      heading: 'Olvidé mi contraseña',
      paragraphs: [
        'En la pantalla de inicio de sesión, toca “¿Olvidaste tu contraseña?” y te enviaremos un código por correo para crear una nueva. Si usas Iniciar sesión con Apple, no tienes una contraseña de Spendro.',
      ],
    },
    {
      heading: 'Eliminar tu cuenta',
      paragraphs: [
        `En Spendro, ve a Ajustes y toca “Eliminar cuenta”. Esto borra tu cuenta y todos sus datos, y no se puede deshacer. Si no puedes abrir la app, escribe a ${LEGAL_CONTACT_EMAIL} desde el correo de tu cuenta.`,
      ],
    },
  ],
}

export default supportEs
