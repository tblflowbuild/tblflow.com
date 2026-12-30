import type { Locale } from "@/config";

/**
 * Page « Devenir partenaire » (programme d'affiliation et de certification).
 * Le programme est encore derrière un drapeau éteint dans l'application : la page n'annonce
 * aucun taux, aucune durée ni aucune date de versement, et la candidature passe par un courriel.
 * Quand le formulaire de l'application sera ouvert, remplacer PARTNERS_APPLY_EMAIL par son URL.
 */
export const PARTNERS_APPLY_EMAIL = "contact@tblflow.com";

export interface PartnersTexts {
  title: string;
  description: string;
  intro: string;
  status: string;
  promiseTitle: string;
  promise: string;
  profilesTitle: string;
  profiles: { name: string; text: string }[];
  qualityTitle: string;
  quality: string;
  clientTitle: string;
  client: string[];
  stepsTitle: string;
  steps: string[];
  stepsNote: string;
  rulesTitle: string;
  rules: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  mailSubject: string;
}

export const PARTNERS: Record<Locale, PartnersTexts> = {
  fr: {
    title: "Devenir partenaire",
    description:
      "Agences et freelances : déployez TblFlow chez vos clients et touchez une commission mensuelle récurrente. Profils, certification, candidature.",
    intro:
      "Vous mettez en place des outils chez vos clients ? Avec TblFlow, vous gardez vos honoraires de maintenance, facturés par vous, et vous touchez en plus une commission mensuelle récurrente sur l'abonnement de chaque client que vous apportez.",
    status:
      "Le programme s'ouvre progressivement. Les candidatures sont examinées au cas par cas par courriel ; les conditions détaillées vous sont communiquées avant toute signature. Le parcours de candidature en ligne arrive, sans date annoncée.",
    promiseTitle: "Ce que vous y gagnez",
    promise:
      "Une commission mensuelle récurrente tant que votre client est actif, en plus de vos propres honoraires de maintenance. Ces honoraires restent entre vous et votre client, en dehors de TblFlow.",
    profilesTitle: "Trois profils",
    profiles: [
      {
        name: "Intégrateur certifié",
        text: "Pour les agences et freelances qui déploient TblFlow chez leurs clients. Commission la plus élevée, badge public à trois niveaux (Certifié, Confirmé, Expert), parcours de certification.",
      },
      {
        name: "Parrain simple",
        text: "Pour recommander TblFlow autour de vous. Inscription libre, lien de parrainage, commission limitée dans le temps.",
      },
      {
        name: "Influenceur validé",
        text: "Pour celles et ceux qui présentent TblFlow à leur audience. Candidature, validation manuelle par TblFlow et signature d'une charte.",
      },
    ],
    qualityTitle: "La qualité, vérifiable",
    quality:
      "Chaque semestre, un rapport de retour sur investissement est confirmé par le client, avec une note de satisfaction. Sans confirmation ou avec une satisfaction insuffisante, la commission est gelée. Le badge est limité dans le temps, vérifiable publiquement et révocable.",
    clientTitle: "Travailler chez votre client",
    client: [
      "Votre client reste propriétaire de son espace : c'est lui qui vous invite.",
      "Votre accès a une date de fin, 90 jours par défaut. Il se renouvelle ou se retire en un clic, et s'arrête tout seul à la date prévue.",
      "Vous voyez la structure et les données de l'espace pour travailler, mais vous ne pouvez ni exporter les données, ni inviter quelqu'un.",
      "Ce que vous avez construit reste au client après votre départ. Les routines d'agents que vous avez créées sont conservées, mais ne s'exécutent plus.",
    ],
    stepsTitle: "Candidater comme intégrateur",
    steps: [
      "Candidature : société, numéro SIREN, secteurs, références.",
      "Validation de votre dossier par TblFlow.",
      "Signature du contrat partenaire.",
      "Formation en ligne.",
      "Examen de certification.",
      "Un projet réel validé, puis attribution du badge Certifié.",
    ],
    stepsNote:
      "Parrain simple : inscription libre. Influenceur validé : candidature puis signature de la charte.",
    rulesTitle: "Des règles simples",
    rules: [
      "Un client n'a qu'un seul apporteur.",
      "Le rattachement n'est jamais automatique : il passe par un lien à l'inscription ou par une invitation acceptée par le propriétaire de l'espace, qui peut le retirer à tout moment.",
      "Aucune commission en cas d'auto-parrainage.",
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Qui peut candidater ?",
        a: "Les agences, freelances et intégrateurs qui accompagnent des entreprises, ainsi que toute personne souhaitant recommander TblFlow comme parrain ou influenceur.",
      },
      {
        q: "Sous quel délai répondez-vous ?",
        a: "Nous répondons à chaque candidature par courriel. Le programme s'ouvre progressivement, le délai peut varier.",
      },
      {
        q: "Comment la commission est-elle versée ?",
        a: "Les modalités de versement, le montant et la durée sont précisés dans le contrat partenaire, avant toute signature.",
      },
      {
        q: "Qu'est-ce qui gèle une commission ?",
        a: "Un rapport semestriel non confirmé par le client, ou une satisfaction insuffisante. La commission reprend lorsque la situation est rétablie.",
      },
      {
        q: "Puis-je facturer mes propres prestations ?",
        a: "Oui. Vos honoraires de maintenance et de mise en place sont facturés par vous, en dehors de TblFlow.",
      },
    ],
    ctaTitle: "Devenir partenaire",
    ctaBody:
      "Écrivez-nous en indiquant votre profil, votre société et quelques références. Nous revenons vers vous par courriel.",
    ctaButton: "Devenir partenaire",
    mailSubject: "Candidature partenaire",
  },
  en: {
    title: "Become a partner",
    description:
      "Agencies and freelancers: set up TblFlow for your clients and earn a recurring monthly commission. Profiles, certification and how to apply.",
    intro:
      "You set up tools for your clients? With TblFlow you keep your own maintenance fees, billed by you, and you also earn a recurring monthly commission on the subscription of each client you bring.",
    status:
      "The program is opening gradually. Applications are reviewed one by one by email, and the detailed terms are shared with you before anything is signed. The online application path is coming, with no date announced.",
    promiseTitle: "What you get",
    promise:
      "A recurring monthly commission as long as your client stays active, on top of your own maintenance fees. Those fees stay between you and your client, outside TblFlow.",
    profilesTitle: "Three profiles",
    profiles: [
      {
        name: "Certified integrator",
        text: "For agencies and freelancers who deploy TblFlow for their clients. The highest commission, a public three-level badge (Certified, Confirmed, Expert) and a certification path.",
      },
      {
        name: "Simple referrer",
        text: "To recommend TblFlow around you. Open sign-up, a referral link and a time-limited commission.",
      },
      {
        name: "Approved influencer",
        text: "For people who present TblFlow to their audience. Application, manual approval by TblFlow and a signed charter.",
      },
    ],
    qualityTitle: "Quality you can verify",
    quality:
      "Every six months, a return-on-investment report is confirmed by the client, with a satisfaction score. Without confirmation, or with insufficient satisfaction, the commission is frozen. The badge is time-limited, publicly verifiable and revocable.",
    clientTitle: "Working in your client's workspace",
    client: [
      "Your client remains the owner of their workspace, and they are the one who invites you.",
      "Your access has an end date, 90 days by default. It can be renewed or removed in one click, and it stops by itself on the set date.",
      "You see the structure and data of the workspace so you can work, but you can neither export the data nor invite anyone.",
      "What you built stays with the client after you leave. Agent routines you created are kept, but no longer run.",
    ],
    stepsTitle: "Applying as an integrator",
    steps: [
      "Application: company, company registration number, sectors, references.",
      "TblFlow reviews your application.",
      "You sign the partner contract.",
      "Online training.",
      "Certification exam.",
      "One real project approved, then the Certified badge is granted.",
    ],
    stepsNote:
      "Simple referrer: open sign-up. Approved influencer: application, then a signed charter.",
    rulesTitle: "Simple rules",
    rules: [
      "A client has only one referrer.",
      "Attachment is never automatic. It goes through a link at sign-up or an invitation accepted by the workspace owner, who can remove it at any time.",
      "No commission on self-referral.",
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Who can apply?",
        a: "Agencies, freelancers and integrators who support companies, as well as anyone who wants to recommend TblFlow as a referrer or influencer.",
      },
      {
        q: "How fast do you reply?",
        a: "We reply to every application by email. The program is opening gradually, so the delay can vary.",
      },
      {
        q: "How is the commission paid?",
        a: "Payment terms, amount and duration are set out in the partner contract, before anything is signed.",
      },
      {
        q: "What freezes a commission?",
        a: "A six-month report that the client has not confirmed, or insufficient satisfaction. The commission resumes once the situation is back in order.",
      },
      {
        q: "Can I bill my own services?",
        a: "Yes. Your maintenance and setup fees are billed by you, outside TblFlow.",
      },
    ],
    ctaTitle: "Become a partner",
    ctaBody:
      "Write to us with your profile, your company and a few references. We will get back to you by email.",
    ctaButton: "Become a partner",
    mailSubject: "Partner application",
  },
  de: {
    title: "Partner werden",
    description:
      "Agenturen und Freelancer: Richten Sie TblFlow bei Ihren Kunden ein und erhalten Sie eine wiederkehrende Provision. Profile, Zertifizierung, Bewerbung.",
    intro:
      "Sie richten Tools bei Ihren Kunden ein? Mit TblFlow behalten Sie Ihre eigenen Wartungshonorare, die Sie selbst abrechnen, und erhalten zusätzlich eine wiederkehrende monatliche Provision auf das Abonnement jedes Kunden, den Sie vermitteln.",
    status:
      "Das Programm öffnet schrittweise. Bewerbungen werden einzeln per E-Mail geprüft, die genauen Bedingungen erhalten Sie vor jeder Unterschrift. Der Online-Bewerbungsweg kommt, ein Termin steht noch nicht fest.",
    promiseTitle: "Ihr Vorteil",
    promise:
      "Eine wiederkehrende monatliche Provision, solange Ihr Kunde aktiv bleibt, zusätzlich zu Ihren eigenen Wartungshonoraren. Diese Honorare bleiben zwischen Ihnen und Ihrem Kunden, außerhalb von TblFlow.",
    profilesTitle: "Drei Profile",
    profiles: [
      {
        name: "Zertifizierter Integrator",
        text: "Für Agenturen und Freelancer, die TblFlow bei ihren Kunden einführen. Höchste Provision, öffentliches Abzeichen in drei Stufen (Zertifiziert, Bestätigt, Experte) und ein Zertifizierungsweg.",
      },
      {
        name: "Einfacher Empfehler",
        text: "Um TblFlow in Ihrem Umfeld zu empfehlen. Freie Anmeldung, Empfehlungslink und zeitlich begrenzte Provision.",
      },
      {
        name: "Geprüfter Influencer",
        text: "Für alle, die TblFlow ihrer Reichweite vorstellen. Bewerbung, manuelle Prüfung durch TblFlow und unterschriebene Charta.",
      },
    ],
    qualityTitle: "Qualität, die sich prüfen lässt",
    quality:
      "Alle sechs Monate bestätigt der Kunde einen Bericht zum Return on Investment samt Zufriedenheitswert. Ohne Bestätigung oder bei zu geringer Zufriedenheit wird die Provision eingefroren. Das Abzeichen ist befristet, öffentlich überprüfbar und widerrufbar.",
    clientTitle: "Beim Kunden arbeiten",
    client: [
      "Ihr Kunde bleibt Inhaber seines Bereichs, und er lädt Sie ein.",
      "Ihr Zugang hat ein Enddatum, standardmäßig nach 90 Tagen. Er lässt sich mit einem Klick verlängern oder entziehen und endet zum festgelegten Datum von selbst.",
      "Sie sehen Struktur und Daten des Bereichs, um arbeiten zu können, können aber weder Daten exportieren noch jemanden einladen.",
      "Was Sie aufgebaut haben, bleibt nach Ihrem Ausscheiden beim Kunden. Von Ihnen angelegte Agenten-Routinen bleiben erhalten, werden aber nicht mehr ausgeführt.",
    ],
    stepsTitle: "Als Integrator bewerben",
    steps: [
      "Bewerbung: Unternehmen, Handelsregisternummer, Branchen, Referenzen.",
      "TblFlow prüft Ihre Unterlagen.",
      "Unterzeichnung des Partnervertrags.",
      "Online-Schulung.",
      "Zertifizierungsprüfung.",
      "Ein reales Projekt wird abgenommen, danach erhalten Sie das Abzeichen Zertifiziert.",
    ],
    stepsNote:
      "Einfacher Empfehler: freie Anmeldung. Geprüfter Influencer: Bewerbung, dann unterschriebene Charta.",
    rulesTitle: "Einfache Regeln",
    rules: [
      "Ein Kunde hat nur einen Vermittler.",
      "Die Zuordnung erfolgt nie automatisch. Sie läuft über einen Link bei der Anmeldung oder eine Einladung, die der Inhaber des Bereichs annimmt und jederzeit widerrufen kann.",
      "Keine Provision bei Eigenvermittlung.",
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Wer kann sich bewerben?",
        a: "Agenturen, Freelancer und Integratoren, die Unternehmen begleiten, sowie alle, die TblFlow als Empfehler oder Influencer weiterempfehlen möchten.",
      },
      {
        q: "Wie schnell antworten Sie?",
        a: "Wir antworten auf jede Bewerbung per E-Mail. Das Programm öffnet schrittweise, die Dauer kann variieren.",
      },
      {
        q: "Wie wird die Provision ausgezahlt?",
        a: "Auszahlungsmodalitäten, Höhe und Dauer stehen vor jeder Unterschrift im Partnervertrag.",
      },
      {
        q: "Was friert eine Provision ein?",
        a: "Ein Halbjahresbericht, den der Kunde nicht bestätigt hat, oder zu geringe Zufriedenheit. Die Provision läuft weiter, sobald das geklärt ist.",
      },
      {
        q: "Kann ich meine eigenen Leistungen abrechnen?",
        a: "Ja. Ihre Wartungs- und Einrichtungshonorare rechnen Sie selbst ab, außerhalb von TblFlow.",
      },
    ],
    ctaTitle: "Partner werden",
    ctaBody:
      "Schreiben Sie uns mit Ihrem Profil, Ihrem Unternehmen und einigen Referenzen. Wir melden uns per E-Mail.",
    ctaButton: "Partner werden",
    mailSubject: "Partnerbewerbung",
  },
  es: {
    title: "Ser socio",
    description:
      "Agencias y freelances: implante TblFlow en sus clientes y reciba una comisión mensual recurrente. Perfiles, certificación y cómo presentar su candidatura.",
    intro:
      "¿Implanta herramientas en sus clientes? Con TblFlow conserva sus honorarios de mantenimiento, que factura usted, y además recibe una comisión mensual recurrente sobre la suscripción de cada cliente que aporte.",
    status:
      "El programa se abre de forma progresiva. Las candidaturas se estudian una a una por correo, y las condiciones detalladas se le comunican antes de firmar nada. El proceso de candidatura en línea llegará, sin fecha anunciada.",
    promiseTitle: "Lo que obtiene",
    promise:
      "Una comisión mensual recurrente mientras su cliente siga activo, además de sus propios honorarios de mantenimiento. Esos honorarios quedan entre usted y su cliente, fuera de TblFlow.",
    profilesTitle: "Tres perfiles",
    profiles: [
      {
        name: "Integrador certificado",
        text: "Para agencias y freelances que implantan TblFlow en sus clientes. Comisión más alta, insignia pública de tres niveles (Certificado, Confirmado, Experto) y un itinerario de certificación.",
      },
      {
        name: "Prescriptor simple",
        text: "Para recomendar TblFlow a su alrededor. Registro libre, enlace de recomendación y comisión limitada en el tiempo.",
      },
      {
        name: "Influencer validado",
        text: "Para quienes presentan TblFlow a su audiencia. Candidatura, validación manual por TblFlow y firma de una carta de conducta.",
      },
    ],
    qualityTitle: "Una calidad verificable",
    quality:
      "Cada semestre, el cliente confirma un informe de retorno de la inversión con una nota de satisfacción. Sin confirmación o con una satisfacción insuficiente, la comisión se congela. La insignia tiene vigencia limitada, es verificable públicamente y revocable.",
    clientTitle: "Trabajar en el espacio de su cliente",
    client: [
      "Su cliente sigue siendo el propietario de su espacio, y es él quien le invita.",
      "Su acceso tiene una fecha de fin, 90 días por defecto. Se renueva o se retira con un clic y termina solo en la fecha prevista.",
      "Usted ve la estructura y los datos del espacio para poder trabajar, pero no puede exportar los datos ni invitar a nadie.",
      "Lo que ha construido se queda con el cliente cuando usted se va. Las rutinas de agentes que haya creado se conservan, pero dejan de ejecutarse.",
    ],
    stepsTitle: "Candidatura como integrador",
    steps: [
      "Candidatura: empresa, número de registro, sectores, referencias.",
      "TblFlow valida su expediente.",
      "Firma del contrato de socio.",
      "Formación en línea.",
      "Examen de certificación.",
      "Un proyecto real validado y, después, la insignia Certificado.",
    ],
    stepsNote:
      "Prescriptor simple: registro libre. Influencer validado: candidatura y firma de la carta.",
    rulesTitle: "Reglas sencillas",
    rules: [
      "Un cliente tiene un único prescriptor.",
      "La asignación nunca es automática. Pasa por un enlace al registrarse o por una invitación aceptada por el propietario del espacio, que puede retirarla en cualquier momento.",
      "Sin comisión en caso de autorrecomendación.",
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Quién puede presentar su candidatura?",
        a: "Agencias, freelances e integradores que acompañan a empresas, y cualquier persona que quiera recomendar TblFlow como prescriptor o influencer.",
      },
      {
        q: "¿En cuánto tiempo responden?",
        a: "Respondemos a cada candidatura por correo. El programa se abre de forma progresiva, por lo que el plazo puede variar.",
      },
      {
        q: "¿Cómo se paga la comisión?",
        a: "Las condiciones de pago, el importe y la duración figuran en el contrato de socio, antes de firmar.",
      },
      {
        q: "¿Qué congela una comisión?",
        a: "Un informe semestral que el cliente no ha confirmado, o una satisfacción insuficiente. La comisión se reanuda cuando se corrige la situación.",
      },
      {
        q: "¿Puedo facturar mis propios servicios?",
        a: "Sí. Sus honorarios de mantenimiento y de implantación los factura usted, fuera de TblFlow.",
      },
    ],
    ctaTitle: "Ser socio",
    ctaBody:
      "Escríbanos indicando su perfil, su empresa y algunas referencias. Le responderemos por correo.",
    ctaButton: "Ser socio",
    mailSubject: "Candidatura de socio",
  },
  it: {
    title: "Diventare partner",
    description:
      "Agenzie e freelance: avviate TblFlow presso i vostri clienti e ricevete una commissione mensile ricorrente. Profili, certificazione e come candidarsi.",
    intro:
      "Avviate strumenti presso i vostri clienti? Con TblFlow mantenete i vostri onorari di manutenzione, fatturati da voi, e ricevete in più una commissione mensile ricorrente sull'abbonamento di ogni cliente che portate.",
    status:
      "Il programma si apre gradualmente. Le candidature sono esaminate una a una via e-mail e le condizioni dettagliate vi vengono comunicate prima di qualsiasi firma. Il percorso di candidatura online arriverà, senza una data annunciata.",
    promiseTitle: "Cosa ottenete",
    promise:
      "Una commissione mensile ricorrente finché il cliente resta attivo, oltre ai vostri onorari di manutenzione. Quegli onorari restano tra voi e il cliente, al di fuori di TblFlow.",
    profilesTitle: "Tre profili",
    profiles: [
      {
        name: "Integratore certificato",
        text: "Per agenzie e freelance che introducono TblFlow presso i propri clienti. Commissione più alta, badge pubblico a tre livelli (Certificato, Confermato, Esperto) e percorso di certificazione.",
      },
      {
        name: "Segnalatore semplice",
        text: "Per consigliare TblFlow nella vostra cerchia. Iscrizione libera, link di segnalazione e commissione limitata nel tempo.",
      },
      {
        name: "Influencer approvato",
        text: "Per chi presenta TblFlow al proprio pubblico. Candidatura, approvazione manuale da parte di TblFlow e firma di una carta di condotta.",
      },
    ],
    qualityTitle: "Una qualità verificabile",
    quality:
      "Ogni semestre il cliente conferma un rapporto sul ritorno dell'investimento, con un voto di soddisfazione. Senza conferma o con soddisfazione insufficiente, la commissione viene congelata. Il badge ha durata limitata, è verificabile pubblicamente e revocabile.",
    clientTitle: "Lavorare nello spazio del cliente",
    client: [
      "Il cliente resta proprietario del suo spazio ed è lui a invitarti.",
      "Il tuo accesso ha una data di fine, 90 giorni per impostazione predefinita. Si rinnova o si revoca con un clic e termina da solo alla data prevista.",
      "Vedi la struttura e i dati dello spazio per poter lavorare, ma non puoi esportare i dati né invitare nessuno.",
      "Quello che hai costruito resta al cliente dopo la tua uscita. Le routine degli agenti che hai creato vengono conservate, ma non vengono più eseguite.",
    ],
    stepsTitle: "Candidarsi come integratore",
    steps: [
      "Candidatura: società, numero di registrazione, settori, referenze.",
      "TblFlow valida il vostro dossier.",
      "Firma del contratto di partner.",
      "Formazione online.",
      "Esame di certificazione.",
      "Un progetto reale validato, poi assegnazione del badge Certificato.",
    ],
    stepsNote:
      "Segnalatore semplice: iscrizione libera. Influencer approvato: candidatura e firma della carta.",
    rulesTitle: "Regole semplici",
    rules: [
      "Un cliente ha un solo segnalatore.",
      "L'assegnazione non è mai automatica. Passa da un link all'iscrizione o da un invito accettato dal proprietario dello spazio, che può revocarlo in qualsiasi momento.",
      "Nessuna commissione in caso di auto-segnalazione.",
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Chi può candidarsi?",
        a: "Agenzie, freelance e integratori che accompagnano le aziende, e chiunque voglia consigliare TblFlow come segnalatore o influencer.",
      },
      {
        q: "In quanto tempo rispondete?",
        a: "Rispondiamo a ogni candidatura via e-mail. Il programma si apre gradualmente, quindi i tempi possono variare.",
      },
      {
        q: "Come viene pagata la commissione?",
        a: "Modalità di pagamento, importo e durata sono indicati nel contratto di partner, prima di qualsiasi firma.",
      },
      {
        q: "Cosa congela una commissione?",
        a: "Un rapporto semestrale non confermato dal cliente o una soddisfazione insufficiente. La commissione riprende quando la situazione è ripristinata.",
      },
      {
        q: "Posso fatturare le mie prestazioni?",
        a: "Sì. I vostri onorari di manutenzione e di avvio sono fatturati da voi, al di fuori di TblFlow.",
      },
    ],
    ctaTitle: "Diventare partner",
    ctaBody:
      "Scriveteci indicando il vostro profilo, la società e alcune referenze. Vi risponderemo via e-mail.",
    ctaButton: "Diventare partner",
    mailSubject: "Candidatura partner",
  },
  ja: {
    title: "パートナーになる",
    description:
      "代理店・フリーランスの皆さまへ。お客様に TblFlow を導入し、継続的な月額コミッションを受け取れます。プロフィール、認定、応募方法をご案内します。",
    intro:
      "お客様にツールを導入されていますか。TblFlow なら、ご自身で請求する保守料金はそのままに、紹介したお客様の契約ごとに継続的な月額コミッションを受け取れます。",
    status:
      "プログラムは段階的に開始しています。応募はメールで一件ずつ確認し、詳しい条件は署名の前にお伝えします。オンラインの応募手続きは準備中で、時期は未定です。",
    promiseTitle: "得られるもの",
    promise:
      "お客様が利用を続ける限り継続する月額コミッションを、ご自身の保守料金に加えて受け取れます。保守料金はあなたとお客様の間のもので、TblFlow は関与しません。",
    profilesTitle: "3つのプロフィール",
    profiles: [
      {
        name: "認定インテグレーター",
        text: "お客様に TblFlow を導入する代理店・フリーランス向け。最も高いコミッション、3段階の公開バッジ（認定・確認済み・エキスパート）、認定プログラムがあります。",
      },
      {
        name: "シンプル紹介者",
        text: "身近な方に TblFlow を紹介したい方向け。自由に登録でき、紹介リンクと期間限定のコミッションがあります。",
      },
      {
        name: "承認済みインフルエンサー",
        text: "ご自身の読者や視聴者に TblFlow を紹介する方向け。応募、TblFlow による手動承認、憲章への署名が必要です。",
      },
    ],
    qualityTitle: "確認できる品質",
    quality:
      "半年ごとに、お客様が投資対効果のレポートと満足度を確認します。確認がない場合や満足度が不十分な場合、コミッションは凍結されます。バッジには有効期間があり、公開で確認でき、取り消すこともできます。",
    clientTitle: "お客様のスペースで作業する",
    client: [
      "スペースの所有者はお客様のままで、お客様があなたを招待します。",
      "アクセスには終了日があり、初期設定は90日です。ワンクリックで更新または解除でき、予定の日に自動で終了します。",
      "作業のためにスペースの構成とデータを閲覧できますが、データのエクスポートや他の人の招待はできません。",
      "あなたが作ったものは、離れた後もお客様のもとに残ります。あなたが作成したエージェントのルーティンは保存されますが、実行されなくなります。",
    ],
    stepsTitle: "インテグレーターとして応募する",
    steps: [
      "応募：会社名、登記番号、対象業種、実績。",
      "TblFlow が内容を確認します。",
      "パートナー契約に署名します。",
      "オンライン研修。",
      "認定試験。",
      "実案件を1件検証し、「認定」バッジを付与します。",
    ],
    stepsNote:
      "シンプル紹介者は自由に登録できます。承認済みインフルエンサーは応募後、憲章に署名します。",
    rulesTitle: "シンプルなルール",
    rules: [
      "お客様の紹介者は1人だけです。",
      "紐づけは自動では行われません。登録時のリンク、またはスペースの所有者が承認した招待で行われ、所有者はいつでも解除できます。",
      "自己紹介にはコミッションは発生しません。",
    ],
    faqTitle: "よくある質問",
    faq: [
      {
        q: "誰が応募できますか。",
        a: "企業を支援する代理店・フリーランス・インテグレーター、および紹介者やインフルエンサーとして TblFlow を紹介したい方です。",
      },
      {
        q: "返答までどのくらいかかりますか。",
        a: "すべての応募にメールで返信します。プログラムは段階的に開始しているため、時間がかかる場合があります。",
      },
      {
        q: "コミッションはどのように支払われますか。",
        a: "支払い方法、金額、期間は、署名の前にパートナー契約でお伝えします。",
      },
      {
        q: "コミッションが凍結されるのはどんなときですか。",
        a: "お客様が半年ごとのレポートを確認していない場合や、満足度が不十分な場合です。状況が改善すれば再開します。",
      },
      {
        q: "自分のサービスを請求できますか。",
        a: "はい。保守や導入の料金はご自身で請求でき、TblFlow は関与しません。",
      },
    ],
    ctaTitle: "パートナーになる",
    ctaBody:
      "プロフィール、会社名、いくつかの実績を添えてご連絡ください。メールでお返事します。",
    ctaButton: "パートナーになる",
    mailSubject: "パートナー応募",
  },
  ru: {
    title: "Стать партнёром",
    description:
      "Агентства и фрилансеры: внедряйте TblFlow у клиентов и получайте регулярную ежемесячную комиссию. Профили, сертификация и порядок подачи заявки.",
    intro:
      "Вы внедряете инструменты у клиентов? С TblFlow вы сохраняете свои гонорары за сопровождение, которые выставляете сами, и дополнительно получаете регулярную ежемесячную комиссию с подписки каждого приведённого клиента.",
    status:
      "Программа открывается постепенно. Заявки рассматриваются по одной по электронной почте, подробные условия сообщаются до подписания. Онлайн-процесс подачи заявки появится, дата пока не объявлена.",
    promiseTitle: "Что вы получаете",
    promise:
      "Регулярную ежемесячную комиссию, пока клиент остаётся активным, сверх ваших гонораров за сопровождение. Эти гонорары остаются между вами и клиентом, вне TblFlow.",
    profilesTitle: "Три профиля",
    profiles: [
      {
        name: "Сертифицированный интегратор",
        text: "Для агентств и фрилансеров, которые внедряют TblFlow у клиентов. Самая высокая комиссия, публичный значок трёх уровней (Сертифицирован, Подтверждён, Эксперт) и путь сертификации.",
      },
      {
        name: "Простой рекомендатель",
        text: "Чтобы рекомендовать TblFlow знакомым. Свободная регистрация, реферальная ссылка и комиссия, ограниченная по времени.",
      },
      {
        name: "Одобренный инфлюенсер",
        text: "Для тех, кто представляет TblFlow своей аудитории. Заявка, ручное одобрение TblFlow и подписание хартии.",
      },
    ],
    qualityTitle: "Качество, которое можно проверить",
    quality:
      "Раз в полгода клиент подтверждает отчёт о возврате инвестиций с оценкой удовлетворённости. Без подтверждения или при недостаточной удовлетворённости комиссия замораживается. Значок действует ограниченное время, публично проверяется и может быть отозван.",
    clientTitle: "Работа в пространстве клиента",
    client: [
      "Клиент остаётся владельцем своего пространства, и именно он вас приглашает.",
      "У вашего доступа есть дата окончания, по умолчанию 90 дней. Его можно продлить или отозвать одним щелчком, а в назначенную дату он прекращается сам.",
      "Вы видите структуру и данные пространства, чтобы работать, но не можете ни экспортировать данные, ни приглашать кого-либо.",
      "Всё, что вы построили, остаётся у клиента после вашего ухода. Созданные вами расписания агентов сохраняются, но больше не выполняются.",
    ],
    stepsTitle: "Заявка интегратора",
    steps: [
      "Заявка: компания, регистрационный номер, отрасли, примеры работ.",
      "TblFlow проверяет вашу заявку.",
      "Подписание партнёрского договора.",
      "Онлайн-обучение.",
      "Экзамен на сертификацию.",
      "Один реальный проект принят, затем выдаётся значок «Сертифицирован».",
    ],
    stepsNote:
      "Простой рекомендатель: свободная регистрация. Одобренный инфлюенсер: заявка и подписание хартии.",
    rulesTitle: "Простые правила",
    rules: [
      "У клиента только один рекомендатель.",
      "Привязка никогда не происходит автоматически. Она оформляется ссылкой при регистрации или приглашением, которое принимает владелец пространства и может отозвать в любой момент.",
      "Комиссии за самостоятельное привлечение нет.",
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Кто может подать заявку?",
        a: "Агентства, фрилансеры и интеграторы, работающие с компаниями, а также все, кто хочет рекомендовать TblFlow как рекомендатель или инфлюенсер.",
      },
      {
        q: "Как быстро вы отвечаете?",
        a: "Мы отвечаем на каждую заявку по электронной почте. Программа открывается постепенно, поэтому сроки могут отличаться.",
      },
      {
        q: "Как выплачивается комиссия?",
        a: "Порядок выплат, размер и срок указаны в партнёрском договоре, до подписания.",
      },
      {
        q: "Что приводит к заморозке комиссии?",
        a: "Полугодовой отчёт, не подтверждённый клиентом, или недостаточная удовлетворённость. Комиссия возобновляется, когда ситуация исправлена.",
      },
      {
        q: "Могу ли я выставлять счета за свои услуги?",
        a: "Да. Гонорары за сопровождение и внедрение вы выставляете сами, вне TblFlow.",
      },
    ],
    ctaTitle: "Стать партнёром",
    ctaBody:
      "Напишите нам, указав ваш профиль, компанию и несколько примеров работ. Мы ответим по электронной почте.",
    ctaButton: "Стать партнёром",
    mailSubject: "Заявка партнёра",
  },
  tr: {
    title: "İş ortağı olun",
    description:
      "Ajanslar ve serbest çalışanlar: TblFlow'u müşterilerinizde kurun, yinelenen aylık komisyon kazanın. Profiller, sertifikasyon ve başvuru yöntemi.",
    intro:
      "Müşterilerinizde araç kurulumu mu yapıyorsunuz? TblFlow ile kendi faturaladığınız bakım ücretlerinizi korursunuz ve getirdiğiniz her müşterinin aboneliği üzerinden ayrıca yinelenen aylık komisyon kazanırsınız.",
    status:
      "Program kademeli olarak açılıyor. Başvurular e-postayla tek tek incelenir, ayrıntılı koşullar imzadan önce size iletilir. Çevrimiçi başvuru yolu geliyor, tarih henüz açıklanmadı.",
    promiseTitle: "Ne kazanırsınız",
    promise:
      "Müşteriniz aktif kaldığı sürece yinelenen aylık komisyon; kendi bakım ücretlerinize ek olarak. Bu ücretler sizinle müşteriniz arasında kalır, TblFlow'un dışındadır.",
    profilesTitle: "Üç profil",
    profiles: [
      {
        name: "Sertifikalı entegratör",
        text: "TblFlow'u müşterilerinde devreye alan ajanslar ve serbest çalışanlar için. En yüksek komisyon, üç seviyeli herkese açık rozet (Sertifikalı, Onaylı, Uzman) ve sertifikasyon yolu.",
      },
      {
        name: "Basit yönlendiren",
        text: "TblFlow'u çevrenize önermek için. Serbest kayıt, yönlendirme bağlantısı ve süresi sınırlı komisyon.",
      },
      {
        name: "Onaylı fenomen",
        text: "TblFlow'u kitlesine tanıtanlar için. Başvuru, TblFlow tarafından elle onay ve bir tüzüğün imzalanması.",
      },
    ],
    qualityTitle: "Doğrulanabilir kalite",
    quality:
      "Her altı ayda bir müşteri, memnuniyet puanıyla birlikte bir yatırım getirisi raporunu onaylar. Onay yoksa ya da memnuniyet yetersizse komisyon dondurulur. Rozet süreli, herkese açık olarak doğrulanabilir ve geri alınabilir.",
    clientTitle: "Müşterinizin çalışma alanında çalışmak",
    client: [
      "Müşteriniz çalışma alanının sahibi olarak kalır ve sizi davet eden odur.",
      "Erişiminizin bir bitiş tarihi vardır; varsayılan süre 90 gündür. Tek tıkla yenilenir ya da kaldırılır ve belirlenen tarihte kendiliğinden sona erer.",
      "Çalışabilmeniz için alanın yapısını ve verilerini görürsünüz, ancak verileri dışa aktaramaz ve kimseyi davet edemezsiniz.",
      "Kurduklarınız siz ayrıldıktan sonra müşteride kalır. Oluşturduğunuz ajan rutinleri saklanır, ancak artık çalışmaz.",
    ],
    stepsTitle: "Entegratör olarak başvuru",
    steps: [
      "Başvuru: şirket, sicil numarası, sektörler, referanslar.",
      "TblFlow dosyanızı inceler.",
      "İş ortaklığı sözleşmesinin imzalanması.",
      "Çevrimiçi eğitim.",
      "Sertifikasyon sınavı.",
      "Gerçek bir projenin onaylanması, ardından Sertifikalı rozetinin verilmesi.",
    ],
    stepsNote:
      "Basit yönlendiren: serbest kayıt. Onaylı fenomen: başvuru, ardından tüzüğün imzalanması.",
    rulesTitle: "Basit kurallar",
    rules: [
      "Bir müşterinin tek bir yönlendireni olur.",
      "Eşleştirme asla otomatik değildir. Kayıtta bir bağlantı ya da çalışma alanı sahibinin kabul ettiği bir davet üzerinden yapılır; sahibi bunu istediği zaman kaldırabilir.",
      "Kendini yönlendirmede komisyon yoktur.",
    ],
    faqTitle: "Sık sorulan sorular",
    faq: [
      {
        q: "Kimler başvurabilir?",
        a: "Şirketlere destek veren ajanslar, serbest çalışanlar ve entegratörler ile TblFlow'u yönlendiren ya da fenomen olarak önermek isteyen herkes.",
      },
      {
        q: "Ne kadar sürede yanıt veriyorsunuz?",
        a: "Her başvuruya e-postayla yanıt veriyoruz. Program kademeli açıldığı için süre değişebilir.",
      },
      {
        q: "Komisyon nasıl ödenir?",
        a: "Ödeme koşulları, tutar ve süre, imzadan önce iş ortaklığı sözleşmesinde belirtilir.",
      },
      {
        q: "Komisyonu ne dondurur?",
        a: "Müşterinin onaylamadığı altı aylık bir rapor ya da yetersiz memnuniyet. Durum düzeldiğinde komisyon yeniden başlar.",
      },
      {
        q: "Kendi hizmetlerimi faturalayabilir miyim?",
        a: "Evet. Bakım ve kurulum ücretlerinizi kendiniz faturalarsınız, TblFlow'un dışında.",
      },
    ],
    ctaTitle: "İş ortağı olun",
    ctaBody:
      "Profilinizi, şirketinizi ve birkaç referansınızı belirterek bize yazın. E-postayla dönüş yapacağız.",
    ctaButton: "İş ortağı olun",
    mailSubject: "İş ortağı başvurusu",
  },
  uk: {
    title: "Стати партнером",
    description:
      "Агенції та фрилансери: впроваджуйте TblFlow у клієнтів і отримуйте регулярну щомісячну комісію. Профілі, сертифікація та порядок подання заявки.",
    intro:
      "Ви впроваджуєте інструменти у клієнтів? З TblFlow ви зберігаєте власні гонорари за супровід, які виставляєте самі, і додатково отримуєте регулярну щомісячну комісію з підписки кожного приведеного клієнта.",
    status:
      "Програма відкривається поступово. Заявки розглядаються по одній електронною поштою, детальні умови повідомляються до підписання. Онлайн-процес подання заявки з'явиться, дату поки не оголошено.",
    promiseTitle: "Що ви отримуєте",
    promise:
      "Регулярну щомісячну комісію, доки клієнт залишається активним, понад ваші гонорари за супровід. Ці гонорари залишаються між вами та клієнтом, поза TblFlow.",
    profilesTitle: "Три профілі",
    profiles: [
      {
        name: "Сертифікований інтегратор",
        text: "Для агенцій і фрилансерів, які впроваджують TblFlow у клієнтів. Найвища комісія, публічний значок трьох рівнів (Сертифікований, Підтверджений, Експерт) і шлях сертифікації.",
      },
      {
        name: "Простий рекомендувач",
        text: "Щоб рекомендувати TblFlow знайомим. Вільна реєстрація, реферальне посилання та комісія, обмежена в часі.",
      },
      {
        name: "Схвалений інфлюенсер",
        text: "Для тих, хто представляє TblFlow своїй аудиторії. Заявка, ручне схвалення TblFlow і підписання хартії.",
      },
    ],
    qualityTitle: "Якість, яку можна перевірити",
    quality:
      "Раз на пів року клієнт підтверджує звіт про віддачу від інвестицій з оцінкою задоволеності. Без підтвердження або за недостатньої задоволеності комісія заморожується. Значок діє обмежений час, публічно перевіряється і може бути відкликаний.",
    clientTitle: "Робота в просторі клієнта",
    client: [
      "Клієнт залишається власником свого простору, і саме він вас запрошує.",
      "Ваш доступ має дату завершення, типово 90 днів. Його можна поновити або скасувати одним клацанням, а в призначену дату він припиняється сам.",
      "Ви бачите структуру й дані простору, щоб працювати, але не можете ні експортувати дані, ні запрошувати будь-кого.",
      "Усе, що ви побудували, залишається клієнтові після вашого відходу. Створені вами розклади агентів зберігаються, але більше не виконуються.",
    ],
    stepsTitle: "Заявка інтегратора",
    steps: [
      "Заявка: компанія, реєстраційний номер, галузі, приклади робіт.",
      "TblFlow перевіряє вашу заявку.",
      "Підписання партнерського договору.",
      "Онлайн-навчання.",
      "Іспит на сертифікацію.",
      "Один реальний проєкт прийнято, потім видається значок «Сертифікований».",
    ],
    stepsNote:
      "Простий рекомендувач: вільна реєстрація. Схвалений інфлюенсер: заявка та підписання хартії.",
    rulesTitle: "Прості правила",
    rules: [
      "У клієнта лише один рекомендувач.",
      "Прив'язка ніколи не відбувається автоматично. Вона оформлюється посиланням під час реєстрації або запрошенням, яке приймає власник простору і може скасувати будь-коли.",
      "Комісії за самостійне залучення немає.",
    ],
    faqTitle: "Часті запитання",
    faq: [
      {
        q: "Хто може подати заявку?",
        a: "Агенції, фрилансери та інтегратори, які працюють із компаніями, а також усі, хто хоче рекомендувати TblFlow як рекомендувач або інфлюенсер.",
      },
      {
        q: "Як швидко ви відповідаєте?",
        a: "Ми відповідаємо на кожну заявку електронною поштою. Програма відкривається поступово, тому строки можуть різнитися.",
      },
      {
        q: "Як виплачується комісія?",
        a: "Порядок виплат, розмір і строк зазначені в партнерському договорі, до підписання.",
      },
      {
        q: "Що призводить до заморожування комісії?",
        a: "Піврічний звіт, не підтверджений клієнтом, або недостатня задоволеність. Комісія відновлюється, коли ситуацію виправлено.",
      },
      {
        q: "Чи можу я виставляти рахунки за свої послуги?",
        a: "Так. Гонорари за супровід і впровадження ви виставляєте самі, поза TblFlow.",
      },
    ],
    ctaTitle: "Стати партнером",
    ctaBody:
      "Напишіть нам, указавши ваш профіль, компанію та кілька прикладів робіт. Ми відповімо електронною поштою.",
    ctaButton: "Стати партнером",
    mailSubject: "Заявка партнера",
  },
  zh: {
    title: "成为合作伙伴",
    description:
      "代理机构与自由职业者：为客户部署 TblFlow，获得持续的月度佣金。了解合作伙伴类型、认证与申请方式。",
    intro:
      "您为客户部署工具吗？使用 TblFlow，您自行收取的维护费用完全归您，同时还能就您带来的每位客户的订阅获得持续的月度佣金。",
    status:
      "该计划正在逐步开放。申请将通过电子邮件逐一审核，详细条款会在签署前告知您。在线申请流程即将推出，暂无具体日期。",
    promiseTitle: "您将获得",
    promise:
      "只要客户保持活跃，就能持续获得月度佣金，另加您自己的维护费用。这些费用由您与客户直接结算，与 TblFlow 无关。",
    profilesTitle: "三种类型",
    profiles: [
      {
        name: "认证集成商",
        text: "适合为客户部署 TblFlow 的代理机构和自由职业者。佣金最高，公开的三级徽章（已认证、已确认、专家），并有认证路径。",
      },
      {
        name: "普通推荐人",
        text: "适合向身边的人推荐 TblFlow。自由注册，提供推荐链接，佣金有时间限制。",
      },
      {
        name: "已审核的达人",
        text: "适合向自己的受众介绍 TblFlow 的人。需提交申请，由 TblFlow 人工审核，并签署行为准则。",
      },
    ],
    qualityTitle: "可验证的质量",
    quality:
      "每半年，客户会确认一份投资回报报告并给出满意度评分。未经确认或满意度不足时，佣金将被冻结。徽章有有效期，可公开验证，也可被撤销。",
    clientTitle: "在客户的空间中工作",
    client: [
      "空间仍归客户所有，由客户邀请您加入。",
      "您的访问权限设有结束日期，默认为 90 天。可一键续期或撤销，到期自动停止。",
      "为完成工作，您可以看到空间的结构和数据，但不能导出数据，也不能邀请他人。",
      "您搭建的内容在您离开后仍归客户所有。您创建的智能体定时任务会保留，但不再运行。",
    ],
    stepsTitle: "以集成商身份申请",
    steps: [
      "提交申请：公司、注册号、行业、案例。",
      "TblFlow 审核您的材料。",
      "签署合作伙伴合同。",
      "在线培训。",
      "认证考试。",
      "完成一个经验证的真实项目后，授予“已认证”徽章。",
    ],
    stepsNote:
      "普通推荐人：自由注册。已审核的达人：提交申请后签署准则。",
    rulesTitle: "简单的规则",
    rules: [
      "一位客户只有一位推荐人。",
      "绑定绝不会自动发生，需通过注册时的链接，或经空间所有者接受的邀请，所有者可随时解除。",
      "自我推荐不产生佣金。",
    ],
    faqTitle: "常见问题",
    faq: [
      {
        q: "谁可以申请？",
        a: "为企业提供服务的代理机构、自由职业者和集成商，以及希望以推荐人或达人身份推荐 TblFlow 的任何人。",
      },
      {
        q: "多久回复？",
        a: "我们会通过电子邮件回复每一份申请。计划正在逐步开放，因此时间可能有所不同。",
      },
      {
        q: "佣金如何发放？",
        a: "发放方式、金额和期限会在签署前写明于合作伙伴合同中。",
      },
      {
        q: "什么情况会冻结佣金？",
        a: "客户未确认半年度报告，或满意度不足。情况恢复后，佣金继续发放。",
      },
      {
        q: "我可以自行收费吗？",
        a: "可以。维护和部署费用由您自行开具，与 TblFlow 无关。",
      },
    ],
    ctaTitle: "成为合作伙伴",
    ctaBody: "请写信告诉我们您的类型、公司和一些案例，我们会通过电子邮件回复。",
    ctaButton: "成为合作伙伴",
    mailSubject: "合作伙伴申请",
  },
};
