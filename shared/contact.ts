export function buildContactWhatsAppUrl(baseUrl: string, name: string, email: string, message: string) {
  const text = `Olá, KingsTech. Meu nome é ${name}. E-mail: ${email}. Interesse: ${message}`;
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}
