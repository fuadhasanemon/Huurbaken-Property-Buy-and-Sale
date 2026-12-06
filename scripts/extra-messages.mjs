// Adds strings the design prototype did not contain (privacy, 404, form errors,
// SEO descriptions, NL brand page). Existing keys are never overwritten.
import fs from "node:fs";
const extra = {
  nl: {
    nav: { home: "Huurbaken, naar de homepage", main: "Hoofdmenu", lang: "Taal / Language", langNl: "Nederlands", langEn: "English" },
    seo: {
      home: "Huurbaken koopt verhuurde woningen en panden rechtstreeks van eigenaren. De huurder blijft. Vrijblijvend bod binnen vijf werkdagen.",
      sell: "Vraag in drie korte stappen een vrijblijvend bod aan op uw verhuurde woning of pand. We bellen u binnen één werkdag terug.",
      thx: "Uw aanvraag is verstuurd. Uw aankoper belt u binnen één werkdag.",
      how: "Zo koopt Huurbaken uw verhuurde pand: vier stappen van aanmelding tot notaris, waar we naar kijken en welke stukken u nodig heeft.",
      about: "Huurbaken koopt alleen panden met huurders en beheert ze daarna zelf. Lees wie we zijn en wie u spreekt.",
      brand: "Merk en huisstijl van Huurbaken: logo, kleuren, typografie en toon.",
      privacy: "Hoe Huurbaken omgaat met de gegevens die u via deze testwebsite invult."
    },
    form: {
      email: "Vul een geldig e-mailadres in.",
      phone: "Vul een geldig telefoonnummer in.",
      number: "Vul een geldig getal in.",
      tooLong: "Deze tekst is te lang.",
      step: "Stap {n} van {total}",
      sending: "Bezig met versturen…",
      error: "Het versturen is niet gelukt. Probeer het opnieuw of bel ons op 020 123 45 67.",
      rateLimited: "U heeft in korte tijd veel aanvragen verstuurd. Probeer het over tien minuten opnieuw.",
      invalid: "Niet alle velden zijn goed ingevuld. Controleer de gemarkeerde velden.",
      rejected: "Deze aanvraag kon niet worden verwerkt.",
      back: "Terug naar het formulier"
    },
    privacy: {
      title: "Privacy | Huurbaken",
      h1: "Privacy en voorwaarden",
      lead: "Dit is een testwebsite voor een fictief bedrijf. Vul alleen testgegevens in, geen echte persoonsgegevens.",
      h2a: "Welke gegevens we opslaan",
      pa: "Als u het formulier verstuurt, slaan we de ingevulde gegevens op over het pand en hoe we u kunnen bereiken, plus de taal van de site en eventuele campagnecodes uit de link (utm). Uw IP-adres slaan we nooit op. We bewaren alleen een onomkeerbare, gezouten hash ervan om misbruik te beperken.",
      h2b: "Waarvoor we ze gebruiken",
      pb: "Alleen om deze demo te laten werken: de aanvraag tonen en het formulier beschermen tegen spam. We delen niets met derden en gebruiken geen trackingcookies.",
      h2c: "Bewaren en verwijderen",
      pc: "Testaanvragen worden periodiek verwijderd. Wilt u dat iets eerder verdwijnt, neem dan contact op via het testadres aankoop@huurbaken.example.",
      h2d: "Voorwaarden",
      pd: "Huurbaken bestaat niet. Er worden geen biedingen gedaan en er ontstaan geen afspraken of verplichtingen door het gebruik van deze site."
    },
    notFound: {
      title: "Pagina niet gevonden | Huurbaken",
      h1: "Deze pagina bestaat niet.",
      p: "Misschien is de link verouderd of zit er een typfout in. Het bod aanvragen werkt gewoon.",
      home: "Naar de homepage"
    },
    brand: {
      h1: "Het merk Huurbaken",
      lead: "Een grachtenpandgevel met één verlicht raam. <em>Huur</em> is huur, een <em>baken</em> is een vast punt waar een eigenaar op kan koersen bij de verkoop van een verhuurde woning.",
      logoH: "Logo",
      logoP: "Het woordmerk is gezet in Bricolage Grotesque Bold op 88% breedte en omgezet naar contouren. Houd rondom vrije ruimte gelijk aan de breedte van het raam. Minimale grootte: 96 px breed voor het volledige logo, 16 px voor het beeldmerk.",
      logoAlt1: "Huurbaken-logo op lichte achtergrond",
      logoAlt2: "Huurbaken-logo, negatief",
      logoAlt3: "Huurbaken-favicon",
      files: "Bestanden",
      colourH: "Kleur",
      colourP: "Grachtgroen draagt het merk. Bakengeel gebruiken we voor één ding: de actie die we van een eigenaar vragen, en het verlichte raam. Zet nooit gele tekst op een lichte achtergrond.",
      use1: "Primair, donkere secties", use2: "Alleen voor acties", use3: "Paginaachtergrond", use4: "Broodtekst, footer", use5: "Secundaire tekst", use6: "Randen, lijnen",
      contrast: "Contrast: Inkt op Kalk 14,6:1. Kalk op Gracht 10,8:1. Inkt op Baken 9,1:1. Steen op Kalk 4,6:1. Alle combinaties voldoen aan WCAG AA.",
      typeH: "Typografie",
      typeDisplay: "Display: Bricolage Grotesque, 700, breedte 88",
      typeH3: "Kop 3: Bricolage Grotesque, 700",
      typeBody: "Broodtekst: Public Sans, 400, 18/29",
      typeUi: "Interface: Public Sans, 600, 15",
      typeNote: "Beide families zijn open source (SIL OFL) en worden met de site zelf meegeleverd. Schaalverhouding 1,25 op een basis van 18 px.",
      voiceH: "Toon",
      v1h: "Gewoon", v1p: "Schrijf zoals een aankoper aan de telefoon: korte zinnen, echte getallen, geen jargon tenzij de eigenaar het zelf gebruikt.",
      v2h: "Rustig", v2p: "Eigenaren zijn vaak moe of in de rouw. Geen haasttrucs, geen afteltimers, geen uitroeptekens.",
      v3h: "Concreet", v3p: "Zeg wanneer iets gebeurt en wie het doet. ‘Binnen één werkdag belt uw aankoper u.’"
    }
  },
  en: {
    nav: { home: "Huurbaken, go to the homepage", main: "Main", lang: "Language / Taal", langNl: "Nederlands", langEn: "English" },
    seo: {
      home: "Huurbaken buys rented homes and buildings directly from owners. Your tenant stays. A no-obligation offer within five working days.",
      sell: "Request a no-obligation offer for your rented home or building in three short steps. We call you back within one working day.",
      thx: "Your request has been sent. Your buyer will call you within one working day.",
      how: "How Huurbaken buys your rented property: four steps from sign-up to notary, what we look at and which documents you need.",
      about: "Huurbaken only buys properties with tenants and manages them itself. Find out who we are and who you will speak to.",
      brand: "Huurbaken brand guidelines: logo, colours, typography and voice.",
      privacy: "How Huurbaken handles the details you enter on this test website."
    },
    form: {
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number.",
      number: "Enter a valid number.",
      tooLong: "This text is too long.",
      step: "Step {n} of {total}",
      sending: "Sending…",
      error: "Your request could not be sent. Please try again or call us on +31 20 123 45 67.",
      rateLimited: "You have sent several requests in a short time. Please try again in ten minutes.",
      invalid: "Some fields are not filled in correctly. Please check the highlighted fields.",
      rejected: "This request could not be processed.",
      back: "Back to the form"
    },
    privacy: {
      title: "Privacy | Huurbaken",
      h1: "Privacy and terms",
      lead: "This is a test website for a fictional company. Only enter test data, never real personal details.",
      h2a: "What we store",
      pa: "When you send the form, we store the details you entered about the property and how to reach you, plus the site language and any campaign codes from the link (utm). We never store your IP address. We only keep an irreversible, salted hash of it to limit abuse.",
      h2b: "What we use it for",
      pb: "Only to make this demo work: to show the request and to protect the form against spam. We share nothing with third parties and use no tracking cookies.",
      h2c: "Retention and deletion",
      pc: "Test requests are deleted periodically. If you want something removed sooner, contact the test address aankoop@huurbaken.example.",
      h2d: "Terms",
      pd: "Huurbaken does not exist. No offers are made and using this site creates no agreements or obligations."
    },
    notFound: {
      title: "Page not found | Huurbaken",
      h1: "This page does not exist.",
      p: "The link may be out of date or contain a typo. Requesting an offer still works.",
      home: "Go to the homepage"
    },
    brand: {
      h1: "Huurbaken brand",
      lead: "A canal-house gable with one lit window. <em>Huur</em> is rent, <em>baken</em> is a beacon: a fixed point an owner can steer towards when selling a rented home.",
      logoH: "Logo",
      logoP: "The wordmark is set in Bricolage Grotesque Bold at 88% width and converted to outlines. Keep clear space equal to the window's width on every side. Minimum size: 96 px wide for the full logo, 16 px for the mark.",
      logoAlt1: "Huurbaken logo on light background",
      logoAlt2: "Huurbaken logo, inverse",
      logoAlt3: "Huurbaken favicon",
      files: "Files",
      colourH: "Colour",
      colourP: "Canal green carries the brand. Beacon yellow is used for one thing only: the action we want an owner to take, and the lit window. Never set yellow text on a light background.",
      use1: "Primary, dark sections", use2: "Calls to action only", use3: "Page background", use4: "Body text, footer", use5: "Secondary text", use6: "Borders, rules",
      contrast: "Contrast: Inkt on Kalk 14.6:1. Kalk on Gracht 10.8:1. Inkt on Baken 9.1:1. Steen on Kalk 4.6:1. All meet WCAG AA.",
      typeH: "Type",
      typeDisplay: "Display: Bricolage Grotesque, 700, width 88",
      typeH3: "Heading 3: Bricolage Grotesque, 700",
      typeBody: "Body: Public Sans, 400, 18/29",
      typeUi: "Interface: Public Sans, 600, 15",
      typeNote: "Both families are open source (SIL OFL) and self-hosted with the site. Scale ratio 1.25 on an 18 px base.",
      voiceH: "Voice",
      v1h: "Plain", v1p: "Write like a buyer on the phone: short sentences, real numbers, no jargon unless the owner uses it.",
      v2h: "Calm", v2p: "Owners are often tired or grieving. No urgency tricks, no countdowns, no exclamation marks.",
      v3h: "Specific", v3p: "Say when something happens and who does it. \"Within one working day, your buyer calls you.\""
    }
  }
};
const merge = (target, src, path = "") => {
  for (const [k, v] of Object.entries(src)) {
    if (typeof v === "object") merge((target[k] ??= {}), v, `${path}${k}.`);
    else if (target[k] === undefined) target[k] = v;
    else throw new Error(`Refusing to overwrite ${path}${k}`);
  }
};
for (const lang of ["nl", "en"]) {
  const file = `messages/${lang}.json`;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  merge(data, extra[lang]);
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}
console.log("ok");
