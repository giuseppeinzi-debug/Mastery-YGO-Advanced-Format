# ARC-V Pendulum — Registro didattico delle sessioni

> **Criterio di accuratezza.** Questo registro raccoglie i contenuti che risultano documentati nelle conversazioni e nei riepiloghi di progetto disponibili al momento della compilazione. Non è una trascrizione integrale delle chat. Dove sono noti soltanto l'argomento o il nome delle carte, non vengono inventati effetti, ruling o sequenze. Gli stati "studiato", "analizzato" e "verificato nel simulatore" sono tenuti separati.

## Stato generale del percorso

- Deck: **ARC-V Pendulum**.
- Formato: **Advanced**.
- Lista di riferimento: 40 carte Main Deck + 15 carte Extra Deck.
- Simulatore di riferimento per i test: **Dueling Nexus** (in precedenza il progetto aveva menzionato anche YGO Omega).
- Studio generale del Main Deck: dichiarato completato.
- Studio dell'Extra Deck: dichiarato completato.
- Sessione 14: interazioni Main Deck affrontate.
- Sessione 16: Extra Deck Mastery.
- Sessione 17: analisi tattica di End Board 01.
- Prossimo obiettivo: sviluppare End Board 02 e verificare integralmente le linee in simulatore.

## Sessione 01 — Deck Anatomy

**Stato: completata.**

È stata impostata la struttura del deck e la lista di riferimento. Il deck è composto da 40 carte Main Deck e 15 carte Extra Deck. La lista è conservata nel file `data/decks.json`; questo registro non la sostituisce.

La lista deve restare il riferimento di partenza e non va modificata senza una decisione esplicita.

## Sessioni 02–05 — Main Deck Mastery

**Stato: studio del Main Deck dichiarato completato.**

Le sessioni sono state dedicate allo studio delle carte del Main Deck. Nel riepilogo disponibile non è presente una trascrizione affidabile, carta per carta, di tutte le spiegazioni e dei ruling affrontati: perciò non vengono ricostruiti a memoria effetti, costi, condizioni o combo non documentati.

Carte e gruppi presenti nella lista di riferimento:
- **Performapal / Pendulum:** Performapal Pendulum Sorcerer, Performapal Skullcrobat Joker, Performapal Monkeyboard, Performapal Odd-Eyes Dissolver, Performapal Odd-Eyes Synchron, Performapal Odd-Eyes Butler, Performapal Odd-Eyes Valet, Performapal Gentrude, Performapal Ladyange, Performapal Odd-Eyes Seer.
- **Odd-Eyes:** Odd-Eyes Persona Dragon, Odd-Eyes Mirage Dragon, Astrograph Sorcerer, Odd-Eyes Arc Pendulum Dragon, Odd-Eyes Revolution Dragon.
- **Primite:** Primite Lordly Lode, Primite Roar, Primite Drillbeam.
- **Non-engine / utility:** Droll & Lock Bird, Ash Blossom & Joyous Spring, Mulcharmy Purulia, Sky Iris, Called by the Grave.

**Nota di metodo:** una carta studiata non equivale automaticamente a una linea di combo verificata.

## Sessioni 07–08 — Primite engine e non-engine

**Stato: argomenti affrontati; dettaglio delle singole linee non disponibile nel riepilogo.**

È documentato lo studio del pacchetto Primite e della componente non-engine. Le carte Primite presenti nella lista sono:
- Primite Lordly Lode ×3
- Primite Roar ×2
- Primite Drillbeam ×2

Non sono riportate qui sequenze operative o ruling specifici non recuperabili con certezza.

## Sessione 14 — Main Deck Interactions

**Stato: interazioni affrontate; non tutte le linee sono certificate come combo complete.**

Il perimetro di studio registrato comprende le interazioni tra:
- Sky Iris e Odd-Eyes Arc Pendulum Dragon;
- Performapal Odd-Eyes Butler;
- Performapal Pendulum Sorcerer;
- Performapal Odd-Eyes Seer;
- Astrograph Sorcerer;
- Performapal Gentrude e Performapal Ladyange;
- Performapal Odd-Eyes Valet;
- Performapal Odd-Eyes Dissolver;
- Performapal Monkeyboard e Performapal Skullcrobat Joker;
- Called by the Grave e Ash Blossom & Joyous Spring;
- Droll & Lock Bird;
- Odd-Eyes Persona Dragon;
- Mulcharmy Purulia;
- Odd-Eyes Mirage Dragon;
- Odd-Eyes Vortex Dragon e Odd-Eyes Absolute Dragon;
- I:P Masquerena e S:P Little Knight;
- carte Primite.

Il riepilogo delle conversazioni certifica che questi accoppiamenti/interazioni sono stati esaminati, ma non conserva l'esito tecnico completo di ciascun caso. Non si devono quindi dedurre da questo elenco timing, chain link, costi o risultati specifici.

## Sessioni 10–13 e 16 — Extra Deck Mastery

**Stato: studio generale dell'Extra Deck dichiarato completato.**

L'Extra Deck comprende 15 carte:
- Fusion: 1
- Synchro: 2
- Xyz: 6
- Link: 6

Ruoli strategici registrati durante la classificazione:
- **Negazione / interruzione:** Odd-Eyes Vortex Dragon; linea I:P Masquerena verso S:P Little Knight.
- **Rimozione:** Chaos Angel, S:P Little Knight, Accesscode Talker.
- **Estensione / recupero:** Odd-Eyes Absolute Dragon, Odd-Eyes Solblaze Dragon, Exceed the Pendulum.
- **Ricerca / supporto Pendulum:** Beyond the Pendulum, Odd-Eyes Override Dragon.
- **Chiusura / pressione offensiva:** Arc Rebellion Xyz Dragon, Odd-Eyes Raging Dragon, Odd-Eyes Rebellion Dragon Overlord.
- **Accesso Xyz:** Raider's Knight.

### Checkpoint e correzioni documentate

- **Odd-Eyes Absolute Dragon → Odd-Eyes Vortex Dragon:** access line registrata come verificata.
- **Beyond the Pendulum:** checkpoint registrato come verificato.
- **Correzione importante su Odd-Eyes Absolute Dragon:** il suo requisito rilevante è essere mandato dal Terreno al Cimitero; non basta staccarlo come materiale Xyz. È stata corretta una precedente interpretazione errata.
- **Odd-Eyes Vortex Dragon:** il suo effetto di negazione rimette nel Deck un Pendulum scoperto nell'Extra Deck come costo/risorsa prevista dall'effetto (verificare sempre il testo ufficiale aggiornato per la formulazione completa).

Lo studio di Chaos Angel come singola carta è stato affrontato, ma questo non significa che sia stata validata una linea per evocarlo come parte di una End Board.

## Sessione 17 — End Board 01

**Stato: analisi tattica completata; access line complessiva non ancora verificata dall'inizio alla fine nel simulatore.**

End Board 01 analizzata:
1. Odd-Eyes Vortex Dragon
2. I:P Masquerena

Temi tattici esaminati:
- effetto di negazione di Odd-Eyes Vortex Dragon;
- timing dell'effetto di I:P Masquerena;
- conversione di I:P Masquerena in S:P Little Knight;
- vulnerabilità e possibilità di interazione durante la Battle Phase.

**Distinzione fondamentale:** la board è stata analizzata, ma la linea che vi conduce resta teorica finché non viene eseguita integralmente in Dueling Nexus. Non registrare End Board 01 come combo testata/completata.

## End Board 02

**Stato: da sviluppare.**

Non è ancora definita né verificata. Chaos Angel è stata studiata come carta singola, ma non deve essere considerata una End Board già costruita o validata.

## Combo Mastery — protocollo di verifica

Una linea può essere marcata **verificata** solo dopo l'esecuzione integrale nel simulatore. Per ogni test registrare:
1. mano iniziale;
2. sequenza esatta delle azioni;
3. stato delle zone e delle carte;
4. carte in mano, Cimitero, bandite e Extra Deck scoperto;
5. costi pagati e condizioni soddisfatte;
6. restrizioni applicate;
7. board finale e interazioni effettivamente disponibili.

Etichette da mantenere distinte:
- **Studiata:** effetto o interazione esaminati.
- **Analizzata:** linea o board ragionata teoricamente.
- **Verificata nel simulatore:** eseguita integralmente e confermata.
- **Da verificare:** ipotesi o access line non ancora testata.
- **Da sviluppare:** contenuto non ancora costruito.

## Prossimo checkpoint didattico

Riprendere da **End Board 02**, partendo dalla lista ARC-V Pendulum effettiva. Non assumere che Chaos Angel faccia già parte di una board. Costruire la linea passo per passo e verificarne requisiti, materiali, costi, timing, zone e restrizioni prima di promuoverla a combo verificata.

## Limiti documentali

Questo documento è un registro strutturato dei fatti recuperabili dai riepiloghi e dai dati attualmente disponibili. Non contiene il testo integrale di tutte le conversazioni né tutti i dettagli tecnici delle singole lezioni. Le parti mancanti dovranno essere reintegrate consultando le chat originali o riprendendo la specifica lezione; non vanno colmate con supposizioni.


## Combo 06 — Beyond the Pendulum → Exceed the Pendulum → Accesscode Talker

**Stato: linea costruita e resa testabile nel Duel Lab; non ancora verificata in Dueling Nexus.**

**Tipo di linea:** go-second / Link climb / rimozione.

**Mano iniziale essenziale (4 carte):**
- Performapal Ladyange (Scala 1)
- Odd-Eyes Arc Pendulum Dragon (Scala 8)
- Performapal Skullcrobat Joker (Livello 4)
- Performapal Odd-Eyes Seer (Livello 6)

La quinta carta della mano è libera. Performapal Pendulum Sorcerer è protetto nel Deck come target di ricerca di Beyond the Pendulum.

**Sequenza teorica registrata:**
1. Attivare Ladyange e Arc Pendulum nelle Pendulum Zone.
2. Pendulum Summon di Joker e Seer dalla mano.
3. Link Summon di Beyond the Pendulum nella Extra Monster Zone usando Joker e Seer; entrambi i materiali Pendulum vanno scoperti nell'Extra Deck.
4. Attivare Beyond, pagare 1200 LP e aggiungere Performapal Pendulum Sorcerer dal Deck alla mano.
5. Pendulum Summon di Joker e Seer dall'Extra Deck scoperto nelle due zone puntate da Beyond. Questa Pendulum Summon soddisfa la condizione richiesta da Beyond per riattivare gli effetti e rende disponibile anche il suo effetto opzionale di distruzione, dato che i Livelli originali 4 e 6 sono diversi.
6. Link Summon di Exceed the Pendulum usando Beyond (Link-2) e Joker (Pendulum Effect Monster), per un Link Rating totale di 3.
7. L'effetto di Exceed aggiunge Joker dall'Extra Deck scoperto alla mano.
8. Il secondo effetto di Exceed Evoca Specialmente Joker dalla mano in Difesa, essendo il Livello 4 compreso tra le Scale 1 e 8.
9. Link Summon di Accesscode Talker usando Exceed (Link-3) e Joker, per un Link Rating totale di 4.
10. Accesscode può guadagnare 3000 ATK (totale 5300) scegliendo Exceed come Link Monster usato come materiale. Può poi bandire Exceed (LUCE) e Beyond (OSCURITÀ) dal Cimitero per distruggere fino a due carte avversarie, una per attivazione.

**Outcome teorico:** Accesscode Talker a 5300 ATK, Seer sul Terreno, Ladyange e Arc Pendulum nelle Pendulum Zone, Performapal Pendulum Sorcerer in mano; Beyond ed Exceed nel Cimitero.

**Punti da verificare in Dueling Nexus:** collocazione di Beyond nell'Extra Monster Zone; Pendulum Summon dei due materiali dall'Extra Deck nelle zone puntate; risoluzione dell'effetto di Beyond; Link rating e materiali per Exceed; recupero e successiva evocazione di Joker tramite Exceed; Link Summon di Accesscode e sequenza delle due rimozioni. L'effetto di distruzione di Beyond è opzionale e richiede due bersagli validi.

La linea è stata aggiunta al Combo Coach e alla Combo Library come **testabile**, non come **validata**. Non modificare lo stato a VERIFIED finché la sequenza non è stata completata integralmente su Dueling Nexus.


## Custom Combo 01 — Seer + Revolution → Vortex + I:P + Persona

**Stato: inserita nel Duel Lab come custom line; da validare integralmente in Dueling Nexus.**

**Fonte:** sequenza individuata online e fornita dall'utente; adattata alla lista ARC-V Pendulum V01.

**Mano essenziale:** Performapal Odd-Eyes Seer + Odd-Eyes Revolution Dragon. Le altre tre carte iniziali sono libere; i target della linea devono restare nel Deck.

**Sequenza registrata:**
1. Revolution viene scartato pagando 500 LP per cercare Odd-Eyes Arc Pendulum Dragon.
2. Seer e Arc vengono attivati nelle Pendulum Zone. Seer recupera Revolution dal Cimitero e si distrugge; Arc evoca Valet dal Deck.
3. Valet manda Butler dal Deck al Cimitero. Revolution viene scartato una seconda volta pagando altri 500 LP per cercare Persona.
4. Persona viene attivata nella Pendulum Zone; Butler si evoca dal Cimitero bersagliando Persona e poi la distrugge.
5. Valet + Butler diventano materiali per Beyond the Pendulum. Beyond paga 1200 LP e cerca Monkeyboard.
6. Monkeyboard viene attivato come Scala 1; Seer viene Pendulum Evocato in Difesa nella zona puntata da Beyond. Seer manda Gentrude dal Deck all'Extra Deck scoperto.
7. Seer + Beyond diventano materiali per Odd-Eyes Override Dragon (Link-3).
8. Monkeyboard cerca Skullcrobat Joker; Joker viene Evocato Normalmente e cerca Dissolver.
9. Override distrugge Monkeyboard nella Pendulum Zone, fa pescare 1 carta e concede la Pendulum Summon aggiuntiva del turno.
10. Dissolver (Scala 4) + Arc (Scala 8) consentono la Pendulum Summon di Persona dalla Pendulum Zone e di Seer + Monkeyboard dall'Extra Deck scoperto, nelle zone puntate da Override.
11. Seer + Monkeyboard diventano materiali per I:P Masquerena, evocata in una zona puntata da Override.
12. L'effetto Pendulum di Dissolver fonde Override (mostro Odd-Eyes) + Skullcrobat Joker (mostro Pendulum) per evocare Odd-Eyes Vortex Dragon.

**End Board attesa:** Odd-Eyes Vortex Dragon in Difesa; I:P Masquerena in Attacco; Odd-Eyes Persona Dragon in Difesa; Dissolver + Arc Pendulum nelle Pendulum Zone.

**Costi noti:** 500 LP + 500 LP per Revolution; 1200 LP per Beyond; totale 2200 LP. La pesca di Override è un vantaggio aggiuntivo, non una carta specifica garantita.

**Punti da verificare:** collocazione dei materiali Pendulum nell'Extra Deck scoperto; zone di Pendulum Summon puntate da Beyond e Override; validità della Pendulum Summon aggiuntiva di Override; destinazione di Seer e Monkeyboard dopo Link Summon di I:P; materiali di Fusione richiesti da Vortex e uso di Override + Joker tramite Dissolver; risorse residue e board finale. Non marcare VERIFIED prima dell'esecuzione integrale.


## Revisione coerenza Combo Library / Duel Lab — 21 dicembre 2026

**Correzioni applicate al repository:**
- Il contatore della Combo Library partiva da `COMBO 01 / 06` pur mostrando sette schede. Corretto il valore iniziale a `COMBO 01 / 07`; la navigazione dinamica usa il numero effettivo delle schede.
- Custom Combo 01: corretto un errore sostanziale nella provenienza di Seer. Dopo essere stato distrutto nella Pendulum Zone, Seer si trova scoperto nell'Extra Deck; la successiva Pendulum Summon avviene quindi **dall'Extra Deck scoperto**, non dalla mano.
- Custom Combo 01: allineata la numerazione della Combo Library ai 14 passaggi del Combo Coach, separando l'Evocazione di Valet dall'invio di Butler al Cimitero.
- Combo 04: allineata la scheda della Library ai 5 passaggi del Coach, aggiungendo un passaggio esplicito di controllo delle risorse finali.
- Custom Combo 01 outcome: esplicitata la destinazione dei Pendulum usati come materiali o distrutti. Nell'Extra Deck scoperto devono risultare Gentrude, Valet, Butler, Seer, Monkeyboard e Skullcrobat Joker; Beyond e Override sono nel Cimitero. L'outcome resta teorico fino alla verifica completa su Dueling Nexus.

**Commit:** app.js `2f5de2831b747d874c101fc73f9ca8e698dd25b5`; data/decks.json `be5a089f2c69fd13b33bbaa09408678240aea514` (con aggiornamento precedente `a4ed4f46dd3f7c781d1b0432d7af3606f5541696`).

**Nota:** la revisione ha corretto incoerenze editoriali e una provenienza di zona errata nella sequenza. Non equivale a validazione delle combo in Dueling Nexus; gli stati di verifica restano invariati.


### Integrazione alla revisione del 21 dicembre 2026

Il controllo finale dei file ha richiesto un'ulteriore correzione della scheda Custom Combo 01 in `data/decks.json`:
- corretta anche nella Combo Library la Pendulum Summon di Seer: proviene dall'Extra Deck scoperto, non dalla mano;
- la sequenza della Library ora conta 14 passaggi, come il Combo Coach;
- aggiunta una sezione esplicita sulle risorse residue attese: sei Pendulum nell'Extra Deck scoperto (Gentrude, Valet, Butler, Seer, Monkeyboard e Skullcrobat Joker), Beyond e Override nel Cimitero, Vortex + I:P + Persona sul Terreno e le due scale;
- Combo 04 ora ha 5 passaggi, allineati al Coach.

**Commit finale dati:** `791e8d51e8e16b06d006899c5364a7f9e21fa6a5`.

Queste risorse sono l'outcome teorico da controllare durante il test, non una conferma che la linea sia già stata eseguita correttamente.


## Custom Combo 02 — Monkeyboard + Joker + Seer → Vortex + I:P + Butler

- Mano iniziale definita: Performapal Monkeyboard + Performapal Skullcrobat Joker + Performapal Odd-Eyes Seer.
- Skullcrobat Joker cerca Butler; Monkeyboard in Pendulum Zone cerca Ladyange.
- Butler si evoca dalla mano bersagliando Monkeyboard nella Pendulum Zone; Monkeyboard viene distrutto e va scoperto nell'Extra Deck.
- Butler + Joker → Beyond the Pendulum. Beyond cerca Arc; Ladyange + Arc diventano le Scale 1–8.
- Prima Pendulum Summon: Butler dall'Extra Deck scoperto + Seer dalla mano. Seer + Beyond → Odd-Eyes Override Dragon.
- Override distrugge Butler e fa pescare 1. Butler distrutto con entrambe le Pendulum Zone occupate va scoperto nell'Extra Deck; la distruzione attiva Arc, che evoca Dissolver dal Deck. La distruzione di Butler Pendulum concede la Pendulum Summon aggiuntiva di Override.
- Pendulum Summon aggiuntiva: Butler + Seer + Monkeyboard dall'Extra Deck scoperto. Seer + Monkeyboard → I:P Masquerena.
- Dissolver usa Arc Pendulum + sé stesso dalle Pendulum Zone per Fusion Summon Odd-Eyes Vortex Dragon.
- End Board attesa: Vortex + I:P + Butler; 1 carta pescata da Override. Arc e Dissolver vanno scoperti nell'Extra Deck come materiali Fusion.
- Costi noti: 1.200 LP per Beyond. La linea è inserita come **CUSTOM · TESTABILE NEL DUEL LAB · DA VALIDARE IN DUELING NEXUS**. Non segnare VERIFIED prima del test completo.
- Verifiche prioritarie: legalità della distruzione di Monkeyboard nella Pendulum Zone tramite Butler; destinazione di Butler distrutto da Override con Scale occupate; trigger di Arc; concessione e risoluzione della Pendulum Summon aggiuntiva; materiali Fusion Arc + Dissolver.


## Custom Combo 03 — Sky Iris + Monkeyboard → Vortex + I:P + Persona

- Mano iniziale: Sky Iris + Performapal Monkeyboard.
- Monkeyboard cerca Gentrude; Gentrude viene attivato come Scala 8; Sky Iris lo distrugge e cerca Valet. Gentrude colloca Seer dal Deck nella Pendulum Zone.
- Normal Summon Valet: manda Butler dal Deck al Cimitero. Butler si evoca dal Cimitero bersagliando Seer nella Pendulum Zone e distrugge Seer.
- Valet + Butler → Beyond. Beyond cerca Arc; Scale 1–8 con Monkeyboard + Arc.
- Pendulum Summon di Seer + Butler dall'Extra Deck scoperto nelle zone puntate da Beyond. Seer in Difesa manda Persona dal Deck all'Extra Deck scoperto.
- Seer + Beyond → Odd-Eyes Override Dragon. Override distrugge Butler e pesca 1; non attivare l'effetto opzionale di Butler che lo collocherebbe nella Pendulum Zone. La distruzione di Butler attiva Arc, che evoca Dissolver dal Deck. Override concede la Pendulum Summon aggiuntiva perché ha distrutto un Pendulum Monster.
- Pendulum Summon aggiuntiva di Persona, Butler e Seer dall'Extra Deck scoperto. Butler + Seer → I:P Masquerena.
- Dissolver usa Monkeyboard dalla Pendulum Zone e sé stesso dal Terreno come materiali Fusion per Odd-Eyes Vortex Dragon: Dissolver soddisfa il requisito Odd-Eyes; Monkeyboard quello Pendulum.
- End Board attesa: Vortex + I:P + Persona; Sky Iris nella Field Zone; Arc nella Pendulum Zone; una carta pescata da Override.
- Costo noto: 1.200 LP per Beyond. Stato: **CUSTOM · TESTABILE NEL DUEL LAB · DA VALIDARE IN DUELING NEXUS**.
- Verifiche: destinazione di Butler distrutto da Override (declinare il suo trigger opzionale), risoluzione di Arc, Pendulum Summon aggiuntiva, destinazione di Persona scelta da Seer, zone puntate e Fusion Materials di Vortex.
