/** WhatsApp URL builder. Set DISKGAMING_WHATSAPP_NUMBER in .env.local (international digits, no +). */
const phone = process.env.NEXT_PUBLIC_DISKGAMING_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

export function whatsappUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);
  return phone ? `https://wa.me/${phone}?text=${encodedMessage}` : `https://wa.me/?text=${encodedMessage}`;
}

export const contactMessages = {
  general: 'Bonjour DiskGaming, je souhaite obtenir des informations sur vos jeux, produits ou services.',
  installation: 'Bonjour DiskGaming, je souhaite demander une installation de jeu PC. Pouvez-vous me renseigner ?',
  support: 'Bonjour DiskGaming, j’ai besoin d’aide pour mon PC gaming. Pouvez-vous me conseiller ?',
};
