/* Huurbaken design prototype: shared header/footer, NL/EN switch, small interactions.
   In the real build this dictionary moves to messages/nl.json + messages/en.json. */
(function () {
  const T = {
    nl: {
      "meta.flag": "Testwebsite. Huurbaken is een fictief bedrijf en alle gegevens op deze site zijn testdata.",
      "nav.how": "Werkwijze", "nav.about": "Over ons", "nav.faq": "Vragen", "nav.cta": "Vraag een bod aan",
      "nav.menu": "Menu", "nav.skip": "Naar inhoud",
      "foot.about": "Huurbaken koopt verhuurde woningen en panden rechtstreeks van eigenaren in Nederland. Een onderdeel van Huurbaken GmbH, Düsseldorf.",
      "foot.company": "Bedrijf", "foot.sell": "Verkopen", "foot.contact": "Contact",
      "foot.process": "Werkwijze", "foot.about2": "Over ons", "foot.brand": "Merk en huisstijl",
      "foot.request": "Bod aanvragen", "foot.types": "Wat wij kopen", "foot.faq": "Veelgestelde vragen",
      "foot.hours": "Ma t/m vr, 9.00 tot 17.30 uur",
      "foot.rights": "© 2026 Huurbaken GmbH. Testwebsite.", "foot.privacy": "Privacy", "foot.terms": "Voorwaarden",

      /* home */
      "home.title": "Huurbaken | Wij kopen uw verhuurde woning",
      "home.h1": "Wij kopen uw verhuurde woning. De huurder blijft.",
      "home.lead": "Huurbaken koopt woningen en hele panden met huurders erin, rechtstreeks van de eigenaar. Geen makelaar, geen bezichtigingen bij uw huurders thuis. Binnen vijf werkdagen een vrijblijvend bod.",
      "home.t1": "Koop met eigen vermogen, geen financieringsvoorbehoud",
      "home.t2": "Bestaande huurcontracten blijven gewoon gelden",
      "home.t3": "U kiest de notaris en de datum",
      "quick.h": "Wat is uw verhuurde pand waard?",
      "quick.p": "Begin met het adres. Het duurt twee minuten.",
      "quick.pc": "Postcode", "quick.nr": "Huisnummer", "quick.type": "Soort pand",
      "quick.opt0": "Kies een soort", "quick.opt1": "Appartement", "quick.opt2": "Eengezinswoning", "quick.opt3": "Heel pand of complex", "quick.opt4": "Winkel met bovenwoning",
      "quick.btn": "Vraag een bod aan",
      "quick.note": "Vrijblijvend. We bellen u binnen één werkdag terug.",
      "quick.err": "Vul een geldige postcode in, bijvoorbeeld 1015 AB.",

      "sit.h": "Wanneer eigenaren aan ons verkopen",
      "sit.p": "Een verhuurde woning verkoopt slecht op de open markt. Kopers willen er zelf in, banken financieren lastig en de prijs zakt. Wij kopen juist panden met huurders.",
      "sit.1h": "Verhuren kost te veel tijd", "sit.1p": "Reparaties, huurverhogingen, mutaties. U wilt ervan af zonder uw huurder op straat te zetten.",
      "sit.2h": "Een erfenis of verdeling", "sit.2p": "Een verhuurde woning in een nalatenschap is lastig te verdelen. Wij kopen snel, zodat de erfgenamen kunnen afronden.",
      "sit.3h": "Nieuwe huurregels", "sit.3p": "Door de puntentelling en de Wet betaalbare huur rendeert uw woning minder. Wij nemen dat risico over.",
      "sit.4h": "Uw portefeuille herschikken", "sit.4p": "Van één appartement tot veertig woningen in één transactie. U krijgt één aanspreekpunt en één bod.",

      "steps.h": "Van aanmelding tot notaris",
      "steps.p": "Vier stappen. U weet bij elke stap wat er gebeurt en wanneer.",
      "steps.1w": "Twee minuten", "steps.1h": "U meldt uw pand aan", "steps.1p": "Adres, soort pand en de huidige huur. Meer hoeven we nog niet te weten.",
      "steps.2w": "Binnen één werkdag", "steps.2h": "Wij bellen u", "steps.2p": "Een vaste aankoper bespreekt uw situatie en vraagt de huurcontracten op.",
      "steps.3w": "Binnen vijf werkdagen", "steps.3h": "U krijgt een schriftelijk bod", "steps.3p": "Met de onderbouwing erbij. De bezichtiging plannen we in overleg met uw huurder.",
      "steps.4w": "Op de datum die u kiest", "steps.4h": "Overdracht bij de notaris", "steps.4p": "Wij betalen de kosten koper. Het geld staat dezelfde dag op uw rekening.",

      "cmp.h": "Drie manieren om een verhuurde woning te verkopen",
      "cmp.col0": "", "cmp.us": "Aan Huurbaken", "cmp.agent": "Via een makelaar", "cmp.empty": "Eerst leeg laten komen",
      "cmp.r1": "Uw huurder", "cmp.r1a": "Blijft wonen, contract loopt door", "cmp.r1b": "Blijft, maar schrikt kopers af", "cmp.r1c": "Moet vertrekken, vaak jaren wachten",
      "cmp.r2": "Doorlooptijd", "cmp.r2a": "Gemiddeld vier tot zes weken", "cmp.r2b": "Drie tot negen maanden", "cmp.r2c": "Onzeker, afhankelijk van de huurder",
      "cmp.r3": "Kosten voor u", "cmp.r3a": "Geen. Wij betalen de notaris", "cmp.r3b": "Courtage van 1 tot 2 procent", "cmp.r3c": "Leegstand en eventuele vergoeding",
      "cmp.r4": "Bezichtigingen", "cmp.r4a": "Eén keer, in overleg", "cmp.r4b": "Meerdere, bij de huurder thuis", "cmp.r4c": "Na vertrek van de huurder",
      "cmp.r5": "Zekerheid", "cmp.r5a": "Geen financieringsvoorbehoud", "cmp.r5b": "Afhankelijk van de koper", "cmp.r5c": "Laag tot de woning leeg is",

      "types.h": "Wat wij kopen",
      "types.p": "In heel Nederland, van een enkel appartement tot een compleet wooncomplex. Ook met achterstallig onderhoud.",
      "types.1h": "Appartementen", "types.1p": "Ook in een VvE, met of zonder lopende huur.",
      "types.2h": "Eengezinswoningen", "types.2p": "Tussen, hoek of vrijstaand. Sociale of vrije sector.",
      "types.3h": "Hele panden", "types.3p": "Meerdere woningen of kamers in één gebouw.",
      "types.4h": "Gemengd vastgoed", "types.4p": "Winkel of praktijk met woningen erboven.",

      "ten.h": "Koop breekt geen huur",
      "ten.p": "Dat staat in de wet. Uw huurders behouden hun contract, hun huurprijs en hun rechten. Wij sturen ze samen met u een nette brief en blijven daarna hun aanspreekpunt.",

      "faq.h": "Vragen van eigenaren",
      "faq.1q": "Moet mijn huurder toestemming geven voor de verkoop?", "faq.1a": "Nee. U mag uw woning verkopen terwijl hij verhuurd is. Het huurcontract gaat automatisch over op ons. We informeren de huurder wel samen met u.",
      "faq.2q": "Hoe bepalen jullie het bod?", "faq.2a": "We kijken naar de huidige huur, de staat van het pand, de ligging en de leegwaarde. In het bod ziet u hoe we tot het bedrag komen.",
      "faq.3q": "Zit ik ergens aan vast als ik een bod aanvraag?", "faq.3a": "Nee. Het bod is vrijblijvend. Pas als u de koopovereenkomst tekent, is de verkoop definitief.",
      "faq.4q": "Kopen jullie ook panden met achterstallig onderhoud?", "faq.4a": "Ja. Het onderhoud nemen we mee in het bod. U hoeft vooraf niets op te knappen.",
      "faq.5q": "Wie betaalt de notaris en de overdrachtsbelasting?", "faq.5a": "Wij. De kosten koper zijn voor Huurbaken. U betaalt alleen uw eigen fiscale of juridische advies, als u dat wilt.",
      "faq.more": "Alle vragen bekijken",

      "cta.h": "Benieuwd wat uw pand oplevert?",
      "cta.p": "Meld uw pand aan. U zit nergens aan vast.",
      "cta.btn": "Vraag een bod aan", "cta.call": "Of bel 020 123 45 67",

      /* sell */
      "sell.title": "Bod aanvragen | Huurbaken",
      "sell.h1": "Vraag een bod aan",
      "sell.lead": "Drie korte stappen. We bellen u binnen één werkdag terug.",
      "sell.p1": "Het pand", "sell.p2": "De verhuur", "sell.p3": "Uw gegevens",
      "sell.s1h": "Over welk pand gaat het?",
      "sell.street": "Straat", "sell.city": "Plaats",
      "sell.units": "Aantal woningen of eenheden", "sell.unitsHint": "Een appartement of huis is 1.",
      "sell.year": "Bouwjaar (ongeveer)", "sell.yearHint": "Een schatting is goed.",
      "sell.next": "Volgende stap", "sell.back": "Terug",
      "sell.s2h": "Hoe is het pand verhuurd?",
      "sell.status": "Is het pand nu verhuurd?",
      "sell.st1": "Volledig verhuurd", "sell.st2": "Deels verhuurd", "sell.st3": "Nu leeg",
      "sell.sector": "Huursector",
      "sell.sec1": "Sociale huur", "sell.sec2": "Middenhuur", "sell.sec3": "Vrije sector", "sell.sec4": "Weet ik niet",
      "sell.rent": "Totale huur per maand (€)", "sell.rentHint": "Kale huur, zonder servicekosten.",
      "sell.when": "Wanneer wilt u verkopen?",
      "sell.w1": "Zo snel mogelijk", "sell.w2": "Binnen 6 maanden", "sell.w3": "Ik oriënteer me",
      "sell.s3h": "Hoe bereiken we u?",
      "sell.name": "Naam", "sell.email": "E-mailadres", "sell.phone": "Telefoonnummer",
      "sell.role": "U bent", "sell.r1": "Eigenaar", "sell.r2": "Mede-eigenaar of erfgenaam", "sell.r3": "Adviseur of makelaar",
      "sell.msg": "Wilt u nog iets kwijt? (optioneel)",
      "sell.consent": "Ik ga akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen over dit pand.",
      "sell.submit": "Verstuur aanvraag",
      "sell.privacy": "We delen uw gegevens met niemand. U kunt ze altijd laten verwijderen.",
      "sell.req": "Dit veld is verplicht.",
      "sell.aside.h": "Wat er na het versturen gebeurt",
      "sell.aside.1": "U krijgt direct een bevestiging per e-mail.",
      "sell.aside.2": "Binnen één werkdag belt uw vaste aankoper.",
      "sell.aside.3": "Binnen vijf werkdagen ligt er een schriftelijk bod.",
      "sell.aside.who": "Sanne de Vries, aankoper regio Randstad (testpersoon)",

      /* thank you */
      "thx.title": "Bedankt | Huurbaken",
      "thx.h1": "Uw aanvraag is verstuurd.",
      "thx.p": "We hebben een bevestiging gestuurd naar uw e-mailadres. Uw aankoper belt u binnen één werkdag. Houd de huurcontracten bij de hand als dat kan.",
      "thx.home": "Terug naar de homepage", "thx.how": "Lees hoe het verder gaat",

      /* how */
      "how.title": "Werkwijze | Huurbaken",
      "how.h1": "Zo kopen wij uw verhuurde pand",
      "how.lead": "Wat er gebeurt, wie u spreekt en wat u van ons kunt verwachten. Van de eerste aanmelding tot de sleutel bij de notaris.",
      "how.crit.h": "Waar we naar kijken",
      "how.crit.1": "De huidige huur en het type huurcontract",
      "how.crit.2": "De WWS-punten van de woning",
      "how.crit.3": "De staat van onderhoud en het energielabel",
      "how.crit.4": "De ligging en de leegwaarde",
      "how.crit.5": "Lopende afspraken met de VvE of de gemeente",
      "how.docs.h": "Wat u bij de hand houdt",
      "how.docs.1": "Huurcontracten en de laatste huurverhoging",
      "how.docs.2": "Eigendomsbewijs of erfrechtverklaring",
      "how.docs.3": "Stukken van de VvE, als die er is",
      "how.docs.4": "Energielabel, als u het heeft",

      /* about */
      "about.title": "Over ons | Huurbaken",
      "about.h1": "Een vaste koper voor verhuurde woningen",
      "about.lead": "Huurbaken is opgericht omdat verhuurde woningen op de gewone markt slecht verkopen. Wij doen niets anders dan panden met huurders kopen, en ze daarna goed beheren.",
      "about.f1": "woningen gekocht sinds 2019", "about.f2": "gemiddelde doorlooptijd tot notaris", "about.f3": "eigen vermogen, geen bankfinanciering",
      "about.f1v": "1.240", "about.f2v": "34 dagen", "about.f3v": "100%",
      "about.story.h": "Hoe we werken",
      "about.story.p1": "We zijn een Duits bedrijf met een kantoor in Amsterdam. Onze aankopers kennen de Nederlandse huurregels en spreken uw taal.",
      "about.story.p2": "Wat we kopen houden we zelf aan. We verkopen niet door en zetten huurders niet uit. Zo blijft het voor uw huurders rustig, en voor u ook.",
      "about.time.h": "Onze geschiedenis",
      "about.t1": "Opgericht in Düsseldorf. Eerste aankopen in Noordrijn-Westfalen.",
      "about.t2": "Kantoor in Amsterdam geopend. Eerste Nederlandse portefeuille van 18 woningen.",
      "about.t3": "Duizendste woning gekocht. Eigen beheerteam voor huurders.",
      "about.t4": "Actief in alle twaalf provincies.",
      "about.team.h": "Wie u spreekt",
      "about.team.p": "Testpersonen, alleen voor deze demo.",
      "about.team.1": "Aankoper Randstad", "about.team.2": "Aankoper Noord en Oost", "about.team.3": "Aankoper Zuid", "about.team.4": "Huurdersbeheer",

      /* brand */
      "brand.title": "Merk en huisstijl | Huurbaken"
    },
    en: {
      "meta.flag": "Test website. Huurbaken is a fictional company and all information on this site is test data.",
      "nav.how": "How it works", "nav.about": "About us", "nav.faq": "Questions", "nav.cta": "Request an offer",
      "nav.menu": "Menu", "nav.skip": "Skip to content",
      "foot.about": "Huurbaken buys rented homes and buildings directly from owners in the Netherlands. Part of Huurbaken GmbH, Düsseldorf.",
      "foot.company": "Company", "foot.sell": "Selling", "foot.contact": "Contact",
      "foot.process": "How it works", "foot.about2": "About us", "foot.brand": "Brand guidelines",
      "foot.request": "Request an offer", "foot.types": "What we buy", "foot.faq": "Frequently asked questions",
      "foot.hours": "Mon to Fri, 9:00 to 17:30",
      "foot.rights": "© 2026 Huurbaken GmbH. Test website.", "foot.privacy": "Privacy", "foot.terms": "Terms",

      "home.title": "Huurbaken | We buy your rented home",
      "home.h1": "We buy your rented home. Your tenant stays.",
      "home.lead": "Huurbaken buys homes and whole buildings with tenants in place, directly from the owner. No estate agent, no viewings in your tenants' living room. A no-obligation offer within five working days.",
      "home.t1": "Paid from our own capital, no financing condition",
      "home.t2": "Existing rental contracts stay in force",
      "home.t3": "You choose the notary and the date",
      "quick.h": "What is your rented property worth?",
      "quick.p": "Start with the address. It takes two minutes.",
      "quick.pc": "Postcode", "quick.nr": "House number", "quick.type": "Property type",
      "quick.opt0": "Choose a type", "quick.opt1": "Apartment", "quick.opt2": "House", "quick.opt3": "Whole building or complex", "quick.opt4": "Shop with flat above",
      "quick.btn": "Request an offer",
      "quick.note": "No obligation. We call you back within one working day.",
      "quick.err": "Enter a valid Dutch postcode, for example 1015 AB.",

      "sit.h": "When owners sell to us",
      "sit.p": "A rented home sells poorly on the open market. Buyers want to live in it themselves, banks are reluctant to lend and the price drops. We buy precisely the properties that have tenants.",
      "sit.1h": "Letting takes too much time", "sit.1p": "Repairs, rent reviews, tenant changes. You want out without putting your tenant on the street.",
      "sit.2h": "An inheritance or division", "sit.2p": "A rented home in an estate is hard to divide. We buy quickly so the heirs can settle.",
      "sit.3h": "New rental rules", "sit.3p": "The points system and the Affordable Rent Act lower your returns. We take that risk off your hands.",
      "sit.4h": "Restructuring a portfolio", "sit.4p": "From one apartment to forty homes in a single transaction. One contact person and one offer.",

      "steps.h": "From sign-up to notary",
      "steps.p": "Four steps. At each one you know what happens and when.",
      "steps.1w": "Two minutes", "steps.1h": "You register your property", "steps.1p": "Address, property type and current rent. That is all we need for now.",
      "steps.2w": "Within one working day", "steps.2h": "We call you", "steps.2p": "A dedicated buyer talks through your situation and asks for the rental contracts.",
      "steps.3w": "Within five working days", "steps.3h": "You receive a written offer", "steps.3p": "With the reasoning attached. We plan the viewing together with your tenant.",
      "steps.4w": "On the date you choose", "steps.4h": "Transfer at the notary", "steps.4p": "We pay the buyer's costs. The money reaches your account the same day.",

      "cmp.h": "Three ways to sell a rented home",
      "cmp.col0": "", "cmp.us": "To Huurbaken", "cmp.agent": "Through an estate agent", "cmp.empty": "Wait until it is vacant",
      "cmp.r1": "Your tenant", "cmp.r1a": "Stays, contract continues", "cmp.r1b": "Stays, but puts buyers off", "cmp.r1c": "Has to leave, often after years",
      "cmp.r2": "Time to sale", "cmp.r2a": "Four to six weeks on average", "cmp.r2b": "Three to nine months", "cmp.r2c": "Uncertain, depends on the tenant",
      "cmp.r3": "Your costs", "cmp.r3a": "None. We pay the notary", "cmp.r3b": "Agent fee of 1 to 2 percent", "cmp.r3c": "Vacancy and possible compensation",
      "cmp.r4": "Viewings", "cmp.r4a": "One, arranged with the tenant", "cmp.r4b": "Several, in the tenant's home", "cmp.r4c": "After the tenant has left",
      "cmp.r5": "Certainty", "cmp.r5a": "No financing condition", "cmp.r5b": "Depends on the buyer", "cmp.r5c": "Low until the home is vacant",

      "types.h": "What we buy",
      "types.p": "Across the Netherlands, from a single apartment to a complete residential complex. Overdue maintenance is fine.",
      "types.1h": "Apartments", "types.1p": "Including those in an owners' association, rented or not.",
      "types.2h": "Houses", "types.2p": "Terraced, corner or detached. Social or private sector.",
      "types.3h": "Whole buildings", "types.3p": "Several homes or rooms in one building.",
      "types.4h": "Mixed-use property", "types.4p": "A shop or practice with homes above.",

      "ten.h": "A sale does not end a lease",
      "ten.p": "Dutch law says so. Your tenants keep their contract, their rent and their rights. We write to them together with you and remain their point of contact afterwards.",

      "faq.h": "Questions from owners",
      "faq.1q": "Does my tenant have to agree to the sale?", "faq.1a": "No. You may sell your home while it is rented. The rental contract transfers to us automatically. We do inform the tenant together with you.",
      "faq.2q": "How do you set the offer?", "faq.2a": "We look at the current rent, the condition of the property, the location and the vacant value. The offer shows how we arrived at the amount.",
      "faq.3q": "Am I committed if I request an offer?", "faq.3a": "No. The offer carries no obligation. The sale is only final once you sign the purchase agreement.",
      "faq.4q": "Do you buy properties with overdue maintenance?", "faq.4a": "Yes. We factor the maintenance into the offer. You do not need to fix anything first.",
      "faq.5q": "Who pays the notary and transfer tax?", "faq.5a": "We do. Huurbaken covers the buyer's costs. You only pay for your own tax or legal advice, if you want it.",
      "faq.more": "See all questions",

      "cta.h": "Curious what your property is worth?",
      "cta.p": "Register your property. There is no obligation.",
      "cta.btn": "Request an offer", "cta.call": "Or call +31 20 123 45 67",

      "sell.title": "Request an offer | Huurbaken",
      "sell.h1": "Request an offer",
      "sell.lead": "Three short steps. We call you back within one working day.",
      "sell.p1": "The property", "sell.p2": "The tenancy", "sell.p3": "Your details",
      "sell.s1h": "Which property is it about?",
      "sell.street": "Street", "sell.city": "City",
      "sell.units": "Number of homes or units", "sell.unitsHint": "One apartment or house counts as 1.",
      "sell.year": "Year built (roughly)", "sell.yearHint": "An estimate is fine.",
      "sell.next": "Next step", "sell.back": "Back",
      "sell.s2h": "How is the property let?",
      "sell.status": "Is the property currently rented?",
      "sell.st1": "Fully rented", "sell.st2": "Partly rented", "sell.st3": "Currently vacant",
      "sell.sector": "Rental sector",
      "sell.sec1": "Social housing", "sell.sec2": "Mid-rent", "sell.sec3": "Private sector", "sell.sec4": "I don't know",
      "sell.rent": "Total monthly rent (€)", "sell.rentHint": "Base rent, excluding service charges.",
      "sell.when": "When would you like to sell?",
      "sell.w1": "As soon as possible", "sell.w2": "Within 6 months", "sell.w3": "I'm exploring",
      "sell.s3h": "How can we reach you?",
      "sell.name": "Name", "sell.email": "Email address", "sell.phone": "Phone number",
      "sell.role": "You are", "sell.r1": "The owner", "sell.r2": "Co-owner or heir", "sell.r3": "Adviser or agent",
      "sell.msg": "Anything else we should know? (optional)",
      "sell.consent": "I agree that Huurbaken may use my details to contact me about this property.",
      "sell.submit": "Send request",
      "sell.privacy": "We never share your details. You can have them deleted at any time.",
      "sell.req": "This field is required.",
      "sell.aside.h": "What happens after you send it",
      "sell.aside.1": "You receive a confirmation by email straight away.",
      "sell.aside.2": "Your dedicated buyer calls within one working day.",
      "sell.aside.3": "A written offer follows within five working days.",
      "sell.aside.who": "Sanne de Vries, buyer for the Randstad region (test persona)",

      "thx.title": "Thank you | Huurbaken",
      "thx.h1": "Your request has been sent.",
      "thx.p": "We've emailed you a confirmation. Your buyer will call you within one working day. If you can, keep the rental contracts at hand.",
      "thx.home": "Back to the homepage", "thx.how": "Read what happens next",

      "how.title": "How it works | Huurbaken",
      "how.h1": "How we buy your rented property",
      "how.lead": "What happens, who you speak to and what you can expect from us. From the first sign-up to the keys at the notary.",
      "how.crit.h": "What we look at",
      "how.crit.1": "The current rent and type of rental contract",
      "how.crit.2": "The home's rental points score (WWS)",
      "how.crit.3": "Maintenance condition and energy label",
      "how.crit.4": "Location and vacant value",
      "how.crit.5": "Existing arrangements with the owners' association or municipality",
      "how.docs.h": "What to keep at hand",
      "how.docs.1": "Rental contracts and the latest rent increase",
      "how.docs.2": "Proof of ownership or certificate of inheritance",
      "how.docs.3": "Owners' association documents, if there is one",
      "how.docs.4": "Energy label, if you have it",

      "about.title": "About us | Huurbaken",
      "about.h1": "A dependable buyer for rented homes",
      "about.lead": "Huurbaken was founded because rented homes sell poorly on the regular market. We do one thing: buy properties with tenants in them, and manage them well afterwards.",
      "about.f1": "homes bought since 2019", "about.f2": "average time to notary", "about.f3": "own capital, no bank financing",
      "about.f1v": "1,240", "about.f2v": "34 days", "about.f3v": "100%",
      "about.story.h": "How we work",
      "about.story.p1": "We are a German company with an office in Amsterdam. Our buyers know Dutch rental law and speak your language.",
      "about.story.p2": "We hold on to what we buy. We don't resell and we don't evict tenants. That keeps things calm for your tenants, and for you.",
      "about.time.h": "Our history",
      "about.t1": "Founded in Düsseldorf. First purchases in North Rhine-Westphalia.",
      "about.t2": "Amsterdam office opened. First Dutch portfolio of 18 homes.",
      "about.t3": "Thousandth home bought. In-house tenant management team.",
      "about.t4": "Active in all twelve provinces.",
      "about.team.h": "Who you'll speak to",
      "about.team.p": "Test personas, for this demo only.",
      "about.team.1": "Buyer, Randstad", "about.team.2": "Buyer, North and East", "about.team.3": "Buyer, South", "about.team.4": "Tenant management",

      "brand.title": "Brand guidelines | Huurbaken"
    }
  };

  const header = () => `
  <div class="test-flag" data-i18n="meta.flag"></div>
  <a class="skip" href="#main" data-i18n="nav.skip"></a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="Huurbaken home"><img src="assets/logo.svg" alt="Huurbaken" width="168" height="36"></a>
      <nav class="nav" id="nav" aria-label="Main">
        <a href="werkwijze.html" data-i18n="nav.how"></a>
        <a href="over-ons.html" data-i18n="nav.about"></a>
        <a href="index.html#vragen" data-i18n="nav.faq"></a>
      </nav>
      <div class="header-actions">
        <div class="lang" role="group" aria-label="Language / Taal">
          <button type="button" data-lang="nl" aria-pressed="false">NL</button>
          <button type="button" data-lang="en" aria-pressed="false">EN</button>
        </div>
        <a class="btn btn-primary" href="verkopen.html" data-i18n="nav.cta"></a>
        <button class="menu-btn" type="button" aria-controls="nav" aria-expanded="false">
          <span class="sr" data-i18n="nav.menu" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></span>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 7h20M3 13h20M3 19h20" stroke="#13211F" stroke-width="2"/></svg>
        </button>
      </div>
    </div>
  </header>`;

  const footer = () => `
  <footer class="site-footer">
    <div class="wrap">
      <div class="foot-grid">
        <div><img src="assets/logo-inverse.svg" alt="Huurbaken" width="168" height="36" style="height:32px;width:auto;margin-bottom:1.25rem"><p data-i18n="foot.about"></p></div>
        <div><h3 data-i18n="foot.sell"></h3><ul>
          <li><a href="verkopen.html" data-i18n="foot.request"></a></li>
          <li><a href="werkwijze.html" data-i18n="foot.process"></a></li>
          <li><a href="index.html#wat-wij-kopen" data-i18n="foot.types"></a></li>
          <li><a href="index.html#vragen" data-i18n="foot.faq"></a></li></ul></div>
        <div><h3 data-i18n="foot.company"></h3><ul>
          <li><a href="over-ons.html" data-i18n="foot.about2"></a></li>
          <li><a href="merk.html" data-i18n="foot.brand"></a></li></ul></div>
        <div><h3 data-i18n="foot.contact"></h3><ul>
          <li><a href="tel:+31201234567">020 123 45 67</a></li>
          <li><a href="mailto:aankoop@huurbaken.example">aankoop@huurbaken.example</a></li>
          <li data-i18n="foot.hours"></li>
          <li>Herengracht 100, 1015 BS Amsterdam</li></ul></div>
      </div>
      <div class="legal"><span data-i18n="foot.rights"></span><span><a href="#" data-i18n="foot.privacy"></a> &nbsp; <a href="#" data-i18n="foot.terms"></a></span></div>
    </div>
  </footer>`;

  const h = document.querySelector("[data-header]"); if (h) h.outerHTML = header();
  const f = document.querySelector("[data-footer]"); if (f) f.outerHTML = footer();

  function getLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "nl" || q === "en") return q;
    try { return localStorage.getItem("hb-lang") || "nl"; } catch (e) { return "nl"; }
  }
  function apply(lang) {
    const d = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (d[k] != null) el.innerHTML = d[k]; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; if (d[k] != null) el.placeholder = d[k]; });
    const tk = document.body.dataset.title; if (tk && d[tk]) document.title = d[tk];
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("hb-lang", lang); } catch (e) {}
    window.__hbLang = lang;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".lang button"); if (b) apply(b.dataset.lang);
    const m = e.target.closest(".menu-btn");
    if (m) { const n = document.getElementById("nav"); const open = n.classList.toggle("open"); m.setAttribute("aria-expanded", String(open)); }
  });
  apply(getLang());
  window.hbT = k => T[window.__hbLang][k];

  /* hero: typing a valid postcode lights "your" window in the skyline */
  const pc = document.getElementById("q-pc");
  if (pc) {
    const re = /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/;
    pc.addEventListener("input", () => {
      const ok = re.test(pc.value.trim());
      document.querySelectorAll(".skyline .mine").forEach(w => w.classList.toggle("lit", ok));
      document.querySelectorAll(".skyline .glow").forEach(g => g.classList.toggle("on", ok));
    });
    document.getElementById("quick").addEventListener("submit", e => {
      const field = pc.closest(".field");
      if (!re.test(pc.value.trim())) { e.preventDefault(); field.classList.add("invalid"); field.querySelector(".err").hidden = false; pc.focus(); }
    });
  }

  /* multi-step form */
  const form = document.getElementById("sell");
  if (form) {
    const qs = new URLSearchParams(location.search);
    ["pc", "nr", "type"].forEach(k => { const el = form.elements[k]; if (el && qs.get(k)) el.value = qs.get(k); });
    const panels = [...form.querySelectorAll(".step-panel")];
    const prog = [...document.querySelectorAll(".progress li")];
    let i = 0;
    const show = n => {
      panels.forEach((p, j) => p.hidden = j !== n);
      prog.forEach((p, j) => { p.className = j < n ? "done" : j === n ? "current" : ""; p.toggleAttribute("aria-current", j === n); });
      i = n; panels[n].querySelector("h2").focus();
    };
    const valid = p => {
      let ok = true;
      p.querySelectorAll("[required]").forEach(el => {
        const fld = el.closest(".field, fieldset, .check-wrap"); const bad = el.type === "checkbox" ? !el.checked : (el.type === "radio" ? !p.querySelector(`[name="${el.name}"]:checked`) : !el.checkValidity());
        if (fld) { fld.classList.toggle("invalid", bad); const er = fld.querySelector(".err"); if (er) er.hidden = !bad; }
        if (bad && ok) { ok = false; el.focus(); }
      });
      return ok;
    };
    form.addEventListener("click", e => {
      if (e.target.closest("[data-next]")) { if (valid(panels[i])) show(i + 1); }
      if (e.target.closest("[data-back]")) show(i - 1);
    });
    form.addEventListener("submit", e => { e.preventDefault(); if (valid(panels[i])) location.href = "bedankt.html"; });
  }
})();
