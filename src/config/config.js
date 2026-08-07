require('dotenv').config();

function parseEnvBoolean(value, defaultValue = false) {
  if (value === undefined || value === null) return defaultValue;
  if (typeof value === 'boolean') return value;
  
  const str = String(value).trim().toLowerCase();
  if (str === 'true' || str === '1' || str === 'yes') return true;
  if (str === 'false' || str === '0' || str === 'no') return false;
  
  return defaultValue;
}

function normalizeWhatsappNumber(value) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return null;

  let normalized = value.trim();
  if (!normalized) return null;

  if ((normalized.startsWith('"') && normalized.endsWith('"')) || 
      (normalized.startsWith("'") && normalized.endsWith("'"))) {
    normalized = normalized.slice(1, -1).trim();
  }

  if (!normalized) return null;
  if (normalized.includes('@')) return normalized;
  
  return `${normalized}@c.us`;
}

function parseAdminNumbers(raw) {
  if (typeof raw !== 'string') return [];
  
  return raw
    .split(',')
    .map((entry) => normalizeWhatsappNumber(entry))
    .filter((entry) => typeof entry === 'string' && entry.length > 0);
}

const config = {
  mistral: {
    apiKey: process.env.MISTRAL_API_KEY,
    agentId: process.env.MISTRAL_AGENT_ID,
  },
  bot: {
    name: process.env.BOT_NAME || 'WhatsApp AI Bot',
    maxContextMessages: parseInt(process.env.MAX_CONTEXT_MESSAGES) || 20,
    messageSplitLength: parseInt(process.env.MESSAGE_SPLIT_LENGTH) || 1500,
  },
  env: {
    nodeEnv: process.env.NODE_ENV || 'development',
    debug: parseEnvBoolean(process.env.DEBUG, false),
  },
  whatsapp: {
    provider: process.env.WHATSAPP_PROVIDER?.trim() || 'baileys',
    sessionPath: process.env.WHATSAPP_SESSION_PATH || './session',
  },
  admin: {
    whatsappNumbers: parseAdminNumbers(process.env.ADMIN_WHATSAPP_NUMBER),
    whatsappNumber: normalizeWhatsappNumber(process.env.ADMIN_WHATSAPP_NUMBER) || '551234567890@c.us'
  },
  resend: {
    apiKey: process.env.RESEND_API_KEY || null,
    fromName: process.env.RESEND_FROM_NAME || '',
    fromEmail: process.env.RESEND_FROM_EMAIL || '',
  },
  cal: {
    defaultTimeZone: process.env.CAL_DEFAULT_TIMEZONE || 'America/Sao_Paulo',
  },
  tts: {
    provider: process.env.TTS_PROVIDER || 'google',
    maxChars: parseInt(process.env.TTS_MAX_CHARS) || 5000,
    mimeType: process.env.TTS_MIME_TYPE || 'audio/ogg',
    google: {
      languageCode: process.env.TTS_GOOGLE_LANGUAGE_CODE || 'pt-BR',
      voiceName: process.env.TTS_GOOGLE_VOICE_NAME || 'pt-BR-Standard-A',
      speakingRate: parseFloat(process.env.TTS_GOOGLE_SPEAKING_RATE) || 1.0,
      pitch: parseFloat(process.env.TTS_GOOGLE_PITCH) || 0.0,
    },
  },
};

module.exports = config;
