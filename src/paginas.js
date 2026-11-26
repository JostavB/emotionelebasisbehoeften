// Tekstpagina's van de site (privacyverklaring en disclaimer). De tekst staat hier, niet in de editor.
// Pas je iets aan, werk dan ook "datum" bij.
const MAIL = 'emotionelebasisbehoeften@gmail.com';

export const PAGINAS = {
  '/privacy': {
    titel: 'Privacyverklaring',
    beschrijving: 'Hoe het Centrum voor Emotionele Basisbehoeften omgaat met je e-mailadres en andere gegevens.',
    datum: '26 november 2026',
    inhoud: `
<p>Het Centrum voor Emotionele Basisbehoeften (Josta van Brouwershaven, Amersfoort) is verantwoordelijk voor de verwerking van persoonsgegevens op deze website. Vragen over privacy stuur je naar <a href="mailto:${MAIL}">${MAIL}</a>.</p>

<h2>Welke gegevens ik verwerk</h2>
<ul>
<li>Nieuwsbrief: je e-mailadres, als je je inschrijft.</li>
<li>Aanvraag voor een lezing: je naam, je organisatie, je e-mailadres en je bericht. Als je ze invult ook je telefoonnummer, de gewenste datum of periode, het aantal aanwezigen, de locatie en de doelgroep.</li>
<li>Bezoek aan de site: je IP-adres, kort en alleen om de site te laten werken en misbruik tegen te gaan.</li>
</ul>
<p>Ik vraag niet om gevoelige gegevens, zoals gegevens over gezondheid. Die hoef je dus niet in je bericht te zetten.</p>

<h2>Waarvoor</h2>
<ul>
<li>Je e-mailadres voor de nieuwsbrief: om je nieuws te sturen rond emotionele basisbehoeften, zoals een lezing, een nieuwe cursus, een nieuw stuk of een andere publicatie. Voor niets anders.</li>
<li>Je aanvraag voor een lezing: om contact met je op te nemen, je vraag te beantwoorden en de lezing voor te bereiden. Je komt daarmee niet op de nieuwsbrieflijst.</li>
</ul>

<h2>Op welke grond</h2>
<p>De nieuwsbrief stuur ik op basis van jouw toestemming. Je geeft die door het vakje aan te vinken en je inschrijving te bevestigen in de mail die je daarna krijgt. Je kunt je toestemming op elk moment intrekken.</p>
<p>Een aanvraag voor een lezing verwerk ik omdat dat nodig is om op jouw verzoek te reageren en afspraken met je te maken. De beveiliging tegen misbruik is nodig om de site veilig te houden. Dat is mijn gerechtvaardigd belang.</p>

<h2>Hoe lang ik het bewaar</h2>
<p>Je e-mailadres voor de nieuwsbrief bewaar ik tot je je afmeldt. Na je afmelding krijg je geen berichten meer. Wil je dat ik je gegevens helemaal verwijder, mail me dan.</p>
<p>Een aanvraag voor een lezing bewaar ik zolang dat nodig is om hem af te handelen en, als er een lezing uit voortkomt, om die te verzorgen en te administreren. Je kunt me altijd vragen je gegevens eerder te verwijderen.</p>

<h2>Wie er meekijkt</h2>
<ul>
<li>MailerLite (Litouwen) beheert de nieuwsbrieflijst en verstuurt de mails. Zij leggen vast wanneer je je hebt ingeschreven en bevestigd. De afspraken over gegevensverwerking staan in hun verwerkersovereenkomst, die onderdeel is van hun voorwaarden. Volgens MailerLite zitten hun onderverwerkers in de EU.</li>
<li>Cloudflare (Verenigde Staten) laat de website draaien. Een aanvraag voor een lezing wordt bij Cloudflare opgeslagen en via Cloudflare naar mijn mailbox gestuurd. Om misbruik tegen te gaan, wordt je IP-adres kort verwerkt. De formulieren bewaren een versleutelde afkorting daarvan maximaal een uur, zodat niemand ze massaal kan gebruiken.</li>
<li>Cloudflare Turnstile controleert bij het aanvraagformulier voor een lezing of het door een mens wordt ingevuld. Die controle wordt pas geladen als je het formulier opent. Cloudflare verwerkt daarvoor je IP-adres en technische gegevens van je browser en toestel. Meer daarover lees je in de <a href="https://www.cloudflare.com/turnstile-privacy-policy/" target="_blank" rel="noopener">privacytoelichting van Turnstile</a>.</li>
<li>Google (Verenigde Staten) levert mijn mailbox. Een aanvraag voor een lezing en de mails die je mij stuurt, komen daar binnen.</li>
</ul>
<p>Ik verkoop je gegevens niet en deel ze met niemand anders. De lettertypen van de site staan op de site zelf. Bij een bezoek aan de site gaan er daardoor geen gegevens naar Google.</p>

<h2>Cookies en meting</h2>
<p>De site gebruikt geen tracking- of advertentiecookies en geen statistieken. Het e-mailadres dat je in het nieuwsbriefveld typt, onthoudt je eigen browser tot je het tabblad sluit. Zo blijft het staan als je tussendoor deze verklaring leest. Alleen voor het beheer van de site wordt een inlogcookie gebruikt, en dat geldt alleen voor mij.</p>

<h2>Jouw rechten</h2>
<p>Je kunt vragen om inzage, correctie of verwijdering van je gegevens, of bezwaar maken tegen de verwerking. Stuur daarvoor een mail naar <a href="mailto:${MAIL}">${MAIL}</a>. Ik reageer binnen vier weken. Ben je het niet eens met hoe ik met je gegevens omga, dan kun je een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener">Autoriteit Persoonsgegevens</a>.</p>

<h2>Afmelden</h2>
<p>Onderaan elke nieuwsbrief staat een afmeldlink. Je kunt me ook mailen, dan meld ik je af.</p>`,
  },
  '/disclaimer': {
    titel: 'Disclaimer',
    beschrijving: 'Wat de informatie op deze website wel en niet is.',
    datum: '3 november 2026',
    inhoud: `
<h2>Wat deze site is</h2>
<p>De informatie op deze website is bedoeld als voorlichting en educatie over de emotionele basisbehoeften van kinderen. Ze komt voort uit mijn werk met schematherapie en is algemeen van aard.</p>

<h2>Wat deze site niet is</h2>
<p>Wat je hier leest is geen medisch advies, diagnose of behandeling, en vervangt geen gesprek met een professional. Heb je zorgen over een kind of over jezelf, neem dan contact op met je huisarts of een hulpverlener. In een acute noodsituatie bel je 112.</p>

<h2>Juistheid van de informatie</h2>
<p>Ik doe mijn best om de informatie zorgvuldig en actueel te houden. Ik kan niet garanderen dat alles volledig of foutloos is. Gebruik van de informatie is op eigen verantwoordelijkheid. Het Centrum is niet aansprakelijk voor schade die voortvloeit uit het gebruik van de site.</p>

<h2>Links naar andere sites</h2>
<p>Op deze site staan links naar websites van anderen. Ik ben niet verantwoordelijk voor hun inhoud of privacybeleid.</p>

<h2>Auteursrecht</h2>
<p>De teksten, beelden en het logo op deze site zijn van het Centrum, tenzij anders vermeld. Je mag ze niet overnemen of verspreiden zonder mijn toestemming. Delen via de deelknoppen op de site is welkom.</p>

<h2>Wijzigingen</h2>
<p>Ik kan deze teksten aanpassen. De datum bovenaan laat zien wanneer dat voor het laatst gebeurde.</p>`,
  },
};
