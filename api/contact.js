// Envoie le message du formulaire par mail avec Resend. Rien n'est stocké.
// Réglages dans Vercel, jamais dans le code :
//   RESEND_API_KEY  la clé Resend
//   CONTACT_TO      l'adresse qui reçoit les messages
//   CONTACT_FROM    l'expéditeur (par défaut l'adresse d'essai de Resend)

const DUREE_MINIMUM = 2500;

export async function POST(request) {
  const enJson = (request.headers.get('accept') ?? '').includes('application/json');
  const repondre = (ok, statut) =>
    enJson
      ? Response.json({ ok }, { status: statut, headers: { 'Cache-Control': 'no-store' } })
      : new Response(null, { status: 303, headers: { Location: ok ? '/merci' : '/oups', 'Cache-Control': 'no-store' } });

  const origine = request.headers.get('origin');
  if (origine && origine !== 'null') {
    const hote = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    if (!URL.canParse(origine) || new URL(origine).host !== hote) return repondre(false, 403);
  }
  if (Number(request.headers.get('content-length') ?? 0) > 50_000) return repondre(false, 413);

  let champs;
  try {
    champs = await request.formData();
  } catch {
    return repondre(false, 400);
  }
  const lire = (nom, max) => {
    const valeur = champs.get(nom);
    return typeof valeur === 'string' && valeur.length <= max ? valeur.trim() : '';
  };

  // Robots : champ caché rempli, ou formulaire envoyé trop vite. On fait comme si tout allait bien.
  const duree = champs.get('duree');
  if (champs.get('site') || (duree && Number(duree) < DUREE_MINIMUM)) return repondre(true, 200);

  const nom = lire('nom', 100).replace(/\s+/g, ' ');
  const mail = lire('mail', 200);
  const message = lire('message', 4000);
  if (!nom || !message || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(mail)) return repondre(false, 400);

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('Formulaire : RESEND_API_KEY ou CONTACT_TO manque dans Vercel.');
    return repondre(false, 503);
  }

  try {
    const envoi = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM || 'Site Au Pot Hamois <onboarding@resend.dev>',
        to: [CONTACT_TO],
        reply_to: mail,
        subject: `Message du site, de ${nom}`,
        text: `${message}\n\n${nom}\n${mail}\n\nEnvoyé depuis le formulaire du site. Pour répondre, il suffit de répondre à ce mail.`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!envoi.ok) {
      console.error('Formulaire : Resend a répondu', envoi.status);
      return repondre(false, 502);
    }
  } catch (erreur) {
    console.error('Formulaire : envoi impossible,', erreur.name);
    return repondre(false, 502);
  }
  return repondre(true, 200);
}
