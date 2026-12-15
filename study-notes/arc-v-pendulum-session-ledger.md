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
