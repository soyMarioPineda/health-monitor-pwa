import emailjs from '@emailjs/browser';

// Configuración de EmailJS
const SERVICE_ID = 'service_j4tkowr'; // Reemplazar
const TEMPLATE_ID = 'template_4gr6gwk'; // Reemplazar
const PUBLIC_KEY = '76gu4W7qhRQ0RCt2c'; // Reemplazar

export const sendAlertEmail = async (bpm, spo2, contactEmails) => {
  const templateParams = {
    patient_name: 'Paciente', // Puedes hacerlo dinámico después
    bpm: bpm,
    spo2: spo2,
    timestamp: new Date().toLocaleString('es-MX'),
    to_email: contactEmails.join('marioppineda.2901@gmail.com') // "email1@x.com, email2@x.com"
  };

  try {
    const result = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY
    );
    console.log('✅ Email enviado:', result.text);
    return { success: true };
  } catch (error) {
    console.error('❌ Error al enviar email:', error);
    return { success: false, error: error.text };
  }
};