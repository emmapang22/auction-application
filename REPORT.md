# 📌 Rättningsrapport – fed25s-the-auction-retry-auctiongroup5

## 🎯 Uppgiftens Krav:
# Gruppuppgift - Auktionsapplikation

Ni skall skapa en auktion-applikation med hjälp av websockets. En användare skall kunna registrera sig på sidan och sedan kunna skapa en (eller flera) auktion(er). En auktion är en sida som använder sig av websockets för att skicka bud och hålla reda på när auktionen går ut. 

En användare måste vara inloggad för att kunna använda någon del av systemet.

## Api:t

Ni skall bygga ett api med hjälp av node.js och express. Denna gång skall ni implementera websocket för att skapa en realtidskommunikation mellan servern och klienten. 

Api:t skall ta emot anrop för att skapa en auktion och kunna ta emot bud samt hålla reda på när auktionen är slut och vem som vann.  

En användare skall kunna logga in. Detta betyder att ni behöver lagra användare i databasen så att ni kan slå upp dessa och logga in vid behov. 

Ni behöver även kunna registrera användare. 

## Klienten

Det finns ett projekt för er frontend i denna mall. Ni behöver göra det minsta möjliga i detta projekt för att få er auktions-site att fungera. 

Klienten behöver även ha funktioner för att registrera användare och logga in användare. 

## Betyg G

- Ett api med node.js och express
- Websockets är implementerat
- Bra kodstruktur för websockets
- Hantering av rum för websockets
- En användare kan skapa en auktion
- En användare kan lägga bud på en auktion (inte sin egen dock)
- En användare kan se information om pågående auktion genom att gå in på auktions-sidan.
- Inloggning av användare med hjälp av cookies
- Registering av användare

Om ca 85% av kraven är uppfyllda anses uppgiften vara godkänd. 
Om ett bra försök har gjorts för att implementera inloggning räcker det. Denna klass är frontendutvecklare, inte backendutvecklare. 

## 🔍 ESLint-varningar:
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/createAuction.ts - no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/register.ts - no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/service/auctionService.ts - no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.,no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/service/itemService.ts - no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/service/loginService.ts - no-console - Unexpected console statement.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/service/userService.ts - no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-auction-retry-auctiongroup5/frontend/src/socket.ts - no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-console - Unexpected console statement.

## 🏆 **Betyg: G**
📌 **Motivering:** Backend-projektet uppfyller huvuddelen av G-kraven: ni har ett Node.js/Express-API med MongoDB (Mongoose), registrering och inloggning som sätter httpOnly-cookie, samt Socket.IO för realtidsfunktionalitet. Websockets används för bud och timeruppdateringar, och ni hanterar rum (joinRoom per item/auktion), vilket gör att uppdateringar kan skickas till rätt auktion. Det går att skapa auktion (/auction POST), lista auktioner (/auction GET), hämta item (/item/:itemId GET) och lägga bud både via REST och websocket. Sammantaget är detta ett fungerande system som når ungefär den nivå av kravuppfyllelse som krävs för godkänt (≈85%+), och ni har gjort ett tydligt “bra försök” på inloggning (cookies + verify), vilket enligt instruktionen kan räcka.

Det finns dock brister som gör att lösningen inte är helt kravtät: kravet “En användare måste vara inloggad för att kunna använda någon del av systemet” är inte konsekvent genomdrivet i backend (flera endpoints verkar sakna auth-middleware), och websocket-auth/regler är svagare (t.ex. jwt.decode istället för jwt.verify och saknar paritet med REST-regler). Dessutom finns en viktig inkonsekvens i budpersistens mellan REST och websocket (Bid-kollektion vs item.bids) som kan påverka logik för vinnare/auktionens slut. Trots dessa problem bedöms helheten fortfarande nå G enligt kursens tolerans för auth och den samlade kravuppfyllelsen.

💡 **Förbättringsförslag:**  
1) Genomdriv inloggningskravet: skapa en auth-middleware som kör jwt.verify och skydda alla routes som ska kräva inloggning (t.ex. /auction, /item, /user). Säkerställ även att websocket-anslutning verifieras och att userId lagras i socket.data.
2) Websocket-regelparitet: lägg samma affärsregler i websocket-flödet som i REST (auktion måste vara active, minsta bud, och “inte buda på egen auktion”) så att man inte kan kringgå validering.
3) Fixa budmodellen (kritisk): välj en enda källa för bud. Antingen spara allt inbäddat i item.bids, eller spara allt i Bid-kollektionen och referera konsekvent (t.ex. bidIds). Se till att både REST och websocket uppdaterar samma struktur så att vinnarlogik/timer alltid hittar rätt bud.
4) Förbättra auktionstider: undvik att sätta endDate till Date.now()+20000 oavsett startDate. Sätt endDate baserat på startDate+duration eller låt timern sätta endDate först när auktionen aktiveras och lagra bara duration.
5) Robust felhantering och svar: returnera konsekvent error.message, använd tydliga statuskoder, och säkerställ att alla catch-grenar faktiskt skickar ett svar (inga “hängande” requests).
6) Validering på servern: validera amount/startingBid/startDate (typ, min/max, rimlighet) på backend även om frontend redan gör viss validering.
7) Struktur/konfig: flytta hårdkodade origins/URL:er till env/config och bryt ut socket-logik i egen modul för tydligare och mer “bra kodstruktur för websockets”.

Bra jobbat med att få ihop både REST och realtid med rum och events—det är en svår kombination första gången. Med lite mer konsekvent auth och en enhetlig budmodell kommer detta bli riktigt stabilt.

## 👥 Gruppbidrag

| Deltagare | Antal commits | Commit % | Uppgiftskomplettering | Totalt bidrag |
| --------- | -------------- | -------- | ---------------------- | ------------- |
| Emma Pang | 44 | 56.4% | 0.33 | 0.43 |
| Wille | 25 | 32.1% | 0.33 | 0.33 |
| Ola Forssblad | 9 | 11.5% | 0.33 | 0.25 |


### 📊 Förklaring
- **Antal commits**: Antalet commits som personen har gjort
- **Commit %**: Procentuell andel av totala commits
- **Uppgiftskomplettering**: Poäng baserad på mappning av README-krav mot kodbidrag 
- **Totalt bidrag**: Viktad bedömning av personens totala bidrag (40% commits, 60% uppgiftskomplettering)
