import { contactMessages, whatsappUrl } from '../../lib/whatsapp';

const contactOptions = [
  { title: 'Jeux PC et installation', description: 'Demandez un jeu, une installation ou vérifiez la disponibilité.', message: contactMessages.installation },
  { title: 'Produits et commandes', description: 'Posez vos questions sur les disques, accessoires, prix ou stock.', message: 'Bonjour DiskGaming, je souhaite poser une question sur vos produits et commandes.' },
  { title: 'Conseils et assistance PC', description: 'Besoin de conseils pour votre configuration ou votre setup ?', message: contactMessages.support },
  { title: 'Autre demande', description: 'Envoyez-nous votre question générale.', message: contactMessages.general },
];

export default function ContactPage() {
  return (
    <main className="contact-main">
      <section className="contact-heading"><p className="eyebrow">DISKGAMING / CONTACT</p><h1>Parlons gaming.</h1><p>Choisissez votre sujet. WhatsApp s’ouvrira avec un message prérempli que vous pourrez modifier avant de l’envoyer.</p></section>
      <section className="contact-grid">
        {contactOptions.map((option) => (
          <article className="contact-card" key={option.title}>
            <h2>{option.title}</h2><p>{option.description}</p>
            <a className="button" href={whatsappUrl(option.message)} target="_blank" rel="noopener noreferrer">Contacter via WhatsApp ↗</a>
          </article>
        ))}
      </section>
    </main>
  );
}
