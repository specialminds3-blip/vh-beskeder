# VH Beskeder 1.2.9

Upload de ændrede filer index.html og sw.js til roden af vh-beskeder. Bevar øvrige filer.
Kalenderlink, adgangsnøgle og hentning af beskeder via POST er uændret.

Administration → Oplæsning:
- Læs automatisk ved åbning: oplæser de hentede beskeder én gang, næste gang appen åbnes.
- Fremhæv tekst under oplæsning: markerer den aktuelle besked. Browserens Web Speech API markerer også ord, når den sender ordpositionssignaler. Fully Kiosk markerer én besked ad gangen med sin eksisterende afslutningssignal-bro.
- Gem oplæsningsindstillinger.
- Begge er slået fra som standard. Læs op / Stop oplæsning fungerer stadig manuelt.

Test på Fully Kiosk og almindelig browser. Automatisk oplæsning kan være blokeret på nogle browsere, især ved manglende brugerinteraktion; tryk i så fald Læs op.
