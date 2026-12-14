const nodemailer = require('nodemailer');

const NOTIFY_TO = process.env.NOVA_LEADS_TO_EMAIL || 'nova@gruposoto.es';
const SMTP_HOST = process.env.NOVA_SMTP_HOST || process.env.SMTP_HOST || 'smtp.ionos.es';
const SMTP_PORT = Number(process.env.NOVA_SMTP_PORT || process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.NOVA_SMTP_USER || process.env.SMTP_USER || 'nova@gruposoto.es';
const SMTP_PASS = process.env.NOVA_SMTP_PASS || process.env.SMTP_PASS || '';

async function notifyNewWebLead(lead) {
  if (!SMTP_PASS) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  const subject = `Nuevo Lead Web NOVA · ${lead.fullName} (${lead.city || 'Sin ciudad'})`;
  const text = [
    'Nueva solicitud recibida desde novaventanasypuertas.com:',
    '',
    `• Cliente / Empresa: ${lead.fullName}`,
    `• Teléfono: ${lead.phone || 'No indicado'}`,
    `• Email: ${lead.email || 'No indicado'}`,
    `• Municipio: ${lead.city || 'No indicado'}`,
    `• Tipología: ${lead.projectType || 'OBRA_NUEVA'}`,
    `• Sistema recomendado: ${lead.recommendedSystem || 'Consulta general'}`,
    `• Fecha: ${new Date().toISOString()}`,
    '',
    'Lead registrado automáticamente en el Portal CRM NOVA (db_nova).'
  ].join('\n');

  await transporter.sendMail({
    from: `"NOVA Web · Formularios" <${SMTP_USER}>`,
    to: NOTIFY_TO,
    replyTo: lead.email || undefined,
    subject,
    text
  });
  return { sent: true, to: NOTIFY_TO };
}

module.exports = { notifyNewWebLead, NOTIFY_TO };
