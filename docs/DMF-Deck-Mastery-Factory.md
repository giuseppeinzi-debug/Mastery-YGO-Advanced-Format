# DMF — Deck Mastery Factory
Versione: 1.0 · Manuale operativo ufficiale
Repository: `giuseppeinzi-debug/Mastery-YGO-Advanced-Format`

## Scopo
DMF è il processo standard per trasformare una decklist in una sezione completa, coerente e utilizzabile in YGO Advanced Mastery. L'input minimo è la decklist; l'output è un deck documentato, allenabile e pronto per la revisione. La pubblicazione nell'app richiede sempre l'approvazione dell'utente.

## Principi non negoziabili
- Accuratezza prima della velocità: verificare testi, requisiti, materiali, HOPT, lock, condizioni e ruling.
- Specificità: ogni ruolo, combo, interazione ed End Board deve riflettere il deck e la versione esatti.
- Separazione rigorosa tra deck e versioni. Non riutilizzare linee o ruoli incompatibili.
- Nessuna modifica alle versioni già approvate, salvo richiesta esplicita.
- Distinguere contenuto verificato, teorico e da testare; non presentare una linea non testata come verificata.
- Nessuna pubblicazione senza approvazione dell'utente.

## Fase 1 — Decklist Intelligence
1. Acquisire Main, Extra e Side Deck con quantità esatte.
2. Verificare conteggi, nomi ufficiali e duplicati.
3. Identificare archetipo, motori, sottopacchetti, starter, extender, payoff, interazioni e staple.
4. Registrare formato e Banlist di riferimento, con data di pubblicazione/efficacia quando documentata.
5. Segnalare ambiguità prima di costruire contenuti.

## Fase 2 — Deck Placement
1. Identificare famiglia, prodotto o collezione di appartenenza.
2. Riutilizzare una collezione esistente quando appropriato.
3. Se non esiste, proporre una nuova collezione; se non ci sono legami, proporre un deck indipendente.
4. Assegnare un `collectionId` e un `sortOrder` espliciti.
5. Mostrare in Home anche le collezioni con un solo deck.
6. Sottoporre collocazione e ordine all'approvazione dell'utente.

## Fase 3 — Deck Anatomy e Card Knowledge
Documentare Main, Extra e Side distinguendo engine e non-engine. Ogni scheda carta deve contenere informazioni utili: quantità, statistiche rilevanti, effetto/condizioni, sinergie, limiti e ruolo specifico nel deck. Evitare testo generico o puramente descrittivo quando non aiuta il giocatore.

## Fase 4 — Strategic Lines
Organizzare le linee strategiche con una struttura comune e label coerenti tra tutti i deck, preservando la peculiarità dell'archetipo:
- A — Going First / Control
- B — Going Second / Break & Pressure
- C — Grind Game / Recovery
Adattare o omettere una categoria solo se non pertinente, spiegandolo nel report di QA. Ogni linea deve indicare prerequisiti, mano/materiali, sequenza, risultato, risorse residue, restrizioni e punti vulnerabili.

## Fase 5 — Extra Deck Mastery
Per ogni carta Extra Deck chiarire requisiti, materiali, ruolo, condizioni di accesso, sinergie, alternative e limiti. Le schede devono distinguere payoff primari, ponti, estensioni, interazioni e opzioni situazionali.

## Fase 6 — Combo Library
Creare combo ID stabili e univoci per deck/versione. Ogni combo include:
- mano iniziale e requisiti;
- sequenza numerata e zone;
- effetti attivati e condizioni;
- risultato e interazioni generate;
- risorse residue e vulnerabilità;
- stato: VERIFIED, THEORETICAL o TO TEST.
Le combo devono essere raggruppate secondo le linee strategiche A/B/C, non raccolte in un elenco indifferenziato. Le combo e il simulatore devono seguire sempre il deck/versione selezionati.

## Fase 7 — End Board Mastery
Definire End Board realistiche, non soltanto payoff teorici. Per ciascuna: prerequisiti, linea di accesso, campo finale, interazioni nel turno avversario, risorse residue, condizioni e limiti. Separare board primarie, estensioni condizionate e linee di recovery. Non attribuire negazioni o interazioni che il testo delle carte non concede.

## Fase 8 — Interactions, META Staples e Ruling
Documentare interazioni in apertura e interazioni generate dall'End Board. Per ogni interazione indicare trigger, finestra, costo, bersagli, risposta possibile e limiti. Le sezioni META STAPLES e RULING devono essere pertinenti al formato e aggiornate con fonti affidabili. Le informazioni non confermate devono essere marcate come tali.

## Fase 9 — Duel Lab Card Role QA (gate obbligatorio)
Per ogni deck e per ogni versione:
1. Confrontare ogni carta di Main, Extra e Side con le schede carta.
2. Verificare che il campo **Ruolo nel deck** sia compilato per tutte le carte.
3. Il ruolo deve essere contestuale a quella specifica versione e coerente con la strategia dell'archetipo.
4. Le carte senza scheda dedicata devono comunque ricevere un ruolo verificato e specifico; non basta un fallback generico.
5. Verificare coerenza con combo, linee strategiche ed End Board.
6. Verificare che la scheda carta nel Duel Lab mostri ruolo e spiegazione corretti per la versione selezionata.
7. Controllare mismatch di nomi, carte mancanti, ruoli copiati da altre versioni e testi segnaposto.
**Gate:** una sola carta senza ruolo contestuale valido blocca l'approvazione.

## Fase 10 — Thumbnail QA (gate obbligatorio)
Per ogni miniatura prevista:
- verificare presenza, associazione alla carta corretta e caricamento effettivo;
- controllare URL/asset raggiungibili, immagini rotte, vuote o placeholder;
- verificare ingrandimento al tocco;
- verificare leggibilità su mobile.
Non basta trovare un riferimento immagine nel codice: la miniatura deve essere realmente caricata e visibile. Se un controllo live non è tecnicamente eseguibile, dichiararlo come non verificato e non certificare il gate.

## Fase 11 — Zero Noise UI
Ogni elemento UI deve aiutare a conoscere il deck, prendere una decisione o eseguire/valutare una strategia. Rimuovere note generiche, conteggi ridondanti, didascalie ripetitive, box decorativi e placeholder. Conservare condizioni, restrizioni, costi, ruling e avvertenze operative.
Lo stile visuale approvato:
- miniature orizzontali, leggibili e compatte;
- scorrimento laterale quando necessario;
- testo strategico a tutta larghezza;
- ingrandimento delle carte al tocco;
- nessun riquadro IMG vuoto e nessuna colonna verticale di miniature.

## Fase 12 — Banlist e formato
Associare a ogni versione una sigla di formato e un riferimento Banlist esplicito, con data. Verificare la legalità di Main, Extra e Side rispetto alla lista applicabile. Separare lista pubblicata, data di efficacia e annunci futuri. Non modificare automaticamente una decklist in seguito a un aggiornamento: preparare un report e chiedere approvazione.

## Fase 13 — Congruenza e Quality Control
Verificare che tutti i deck abbiano le stesse sezioni e label standard, mantenendo contenuti e strategie specifici dell'archetipo. Controllare:
- struttura, ordine e denominazione delle sezioni;
- coerenza deck/versione in dati, Combo Library e simulatore;
- corrispondenza delle carte tra decklist e schede;
- riferimenti incrociati e link;
- assenza di contenuti di altri deck o versioni;
- distinzione tra verificato, teorico e da testare;
- Zero Noise UI, Thumbnail QA e Duel Lab Card Role QA.

## Fase 14 — Approval & Publication
Consegnare un report con: decklist recepita, collocazione proposta, sezioni create, stato delle verifiche, anomalie residue e gate superati/non superati. Chiedere approvazione prima della pubblicazione. Dopo l'approvazione:
1. aggiornare i dati e i file necessari;
2. preservare le versioni esistenti non coinvolte;
3. aggiornare cache-busting degli asset quando necessario;
4. verificare commit e GitHub Actions;
5. distinguere chiaramente tra salvato su GitHub, deploy completato e comportamento effettivamente testato nell'app.
Non dichiarare il lavoro completato sulla sola base del commit o del deploy.

## Input e comando
Comando: **Avvia DMF**
Input minimo: decklist Main / Extra / Side. Se alcuni dati mancano, chiedere solo quelli indispensabili o segnalarli come non verificati.
Output: deck completo secondo questo manuale, report QA e proposta di collocazione. La pubblicazione resta subordinata all'approvazione dell'utente.

## Checklist finale
- [ ] Decklist Main/Extra/Side verificata
- [ ] Deck Placement approvato
- [ ] Sezioni e label uniformi
- [ ] Strategie A/B/C pertinenti
- [ ] Extra Deck Mastery completa
- [ ] Combo Library raggruppata per strategia
- [ ] End Board realistiche e contestuali
- [ ] Interactions / META Staples / Ruling
- [ ] Banlist e formato indicati
- [ ] Duel Lab Card Role QA superato su tutte le versioni
- [ ] Thumbnail QA superato
- [ ] Zero Noise UI applicato
- [ ] Congruenza e versioning verificati
- [ ] Approvazione utente ottenuta
- [ ] Deploy verificato e stato comunicato correttamente


## Regola DMF — Duel Lab entry flow
L'accesso al simulatore deve aprire prima una schermata di selezione, mai una combo preselezionata o il campo già predisposto:
1. L'utente seleziona deck e versione dalla Home.
2. Cliccando Duel Lab / Simulatore atterra sulla schermata iniziale di selezione, coerente con il layout approvato: intestazione deck, formato e conteggi, indicatore versione, schede Campo di duello / Linee strategiche e selettore delle strategie/ combo raggruppate per Going First, Going Second e Grind Game quando pertinenti.
3. Nessuna combo viene avviata automaticamente. La schermata iniziale non deve preparare la mano, spostare carte o inizializzare una sessione di test.
4. Solo dopo il tocco su una combo viene preparata la mano/scenario e aperto il campo di duello operativo.
5. Dal simulatore operativo deve essere possibile tornare alla selezione combo senza cambiare deck o versione.
6. La selezione e le combo mostrate devono essere filtrate sulla versione attiva. Le label e la struttura restano uniformi tra deck, mantenendo le peculiarità dell'archetipo.
Questa sequenza è obbligatoria per tutti i deck presenti e futuri e va verificata in QA prima dell'approvazione.


## Prima esecuzione completa documentale — Speedroid V02 · ARC-V 3x

Questa esecuzione introduce un requisito vincolante: le versioni dello stesso deck devono avere contenuti e training separati. La V02 non deve riutilizzare automaticamente il dataset combo V01. Il selettore Duel Lab deve leggere la versione selezionata e mostrare il relativo set di scenari.

### Output prodotto
- Decklist V02 registrata separatamente in `data/decks.json`: Main 40, Extra 15, Side 0.
- Deck Anatomy: ruoli registrati per 20 voci Main Deck e 13 voci Extra Deck.
- Capitoli V02 distinti: Deck Anatomy, Engine & Sub-engine, Strategic Lines A/B/C, Extra Deck Mastery, Combo Library, End Board Mastery, Interactions.
- Duel Lab: 8 scenari di training dedicati a Speedroid V02; dataset V01 preservato.
- Banlist: etichetta versione e anomalie esplicitate.
- DMF RUN STATUS aggiornato con contenuti prodotti, controlli completati e blocchi residui.

### Gate normativo obbligatorio
Riferimento controllato: Yu-Gi-Oh! TCG EU Advanced Format, Forbidden & Limited List efficace dal 19 ottobre 2026.
Anomalie sulla decklist ricevuta:
1. Called by the Grave ×1 — Forbidden, non utilizzabile.
2. Triple Tactics Talent ×1 — Forbidden, non utilizzabile.
3. Droll & Lock Bird ×2 — Limited a 1 copia, una copia eccedente.
La DMF non deve sostituire automaticamente le carte. Deve segnalare le anomalie, mantenere la lista fornita come input originale e richiedere una decisione prima di dichiarare la versione tournament legal.

### Stato e QA
Il contenuto documentale e gli scenari sono stati prodotti. Non dichiarare conclusi i test live delle miniature, il test end-to-end del Duel Lab o l'approvazione torneo finché non siano effettivamente verificati. La pubblicazione e l'abilitazione definitiva della versione restano bloccate finché la decklist non viene resa conforme e i QA live non sono superati.


## Regola vincolante — Versioni archivio V01/V02 e versione META V03

### Identità delle versioni
- **V01 = Structure Deck originale.** Conservare la decklist originale del prodotto, senza aggiornamenti o sostituzioni retroattive.
- **V02 = configurazione 3x del prodotto.** Costruire la lista usando esclusivamente le carte contenute nelle tre copie del prodotto/collezione dichiarata. Non aggiungere carte acquistate separatamente o provenienti da altri prodotti.
- **V03 = versione META.** È la prima versione destinata a essere ottimizzata per il metagame e per la legalità Advanced Format corrente. Sarà sottoposta a revisione continua quando cambiano Banlist, meta e card pool.

### Gestione Forbidden / Limited nelle V01 e V02
La presenza di carte oggi Forbidden o Limited **non autorizza la DMF a modificare V01 o V02**. Queste versioni documentano rispettivamente il prodotto originale e la configurazione 3x, non sono necessariamente liste da torneo. La decklist fornita va mantenuta intatta.
- La DMF deve controllare la lista rispetto alla Banlist TCG EU corrente e registrare data di efficacia e anomalie.
- Non rimuovere, sostituire o ridurre copie in V01/V02 senza una richiesta esplicita dell'utente.
- Mostrare un badge ben visibile **CONTIENE CARTE FORBIDDEN** se almeno una carta della versione risulta Forbidden alla data di riferimento.
- Mostrare separatamente un badge **QUANTITÀ NON CONFORMI** se una carta Limited/Semi-Limited supera il numero consentito. Non confondere questo caso con Forbidden.
- Il badge deve indicare o rendere consultabile la data della Banlist usata. Non chiamare V01/V02 "torneo-legali" se contengono anomalie.
- La presenza di Forbidden/Limited in V01/V02 non blocca la conservazione, la documentazione o il completamento didattico della versione; blocca soltanto l'eventuale dichiarazione di legalità torneo.

### V03 META — ciclo di aggiornamento
V03 deve essere mantenuta come versione separata e aggiornata nel tempo. Ogni revisione deve controllare la Banlist ufficiale TCG EU, la data di efficacia, le carte diventate Forbidden/Limited/Semi-Limited, i cambiamenti del metagame e le sostituzioni necessarie. Ogni modifica va documentata in Deck Evolution; V01 e V02 restano immutate.


## Regola visuale obbligatoria — quantità e miniature nei capitoli

- In **Deck Anatomy**, ogni carta che compone la versione deve mostrare la quantità effettiva della decklist come badge breve e leggibile: `1x`, `2x`, `3x` ecc. Il dato va letto dalla decklist della versione selezionata, mai scritto manualmente nel testo e mai dedotto dal numero di occorrenze.
- Il badge deve comparire accanto al nome della carta nella testata della relativa scheda; deve aggiornarsi quando si cambia deck o versione.
- In **Engine & Sub-engine**, le schede e i blocchi strategici che citano carte devono mostrare miniature reali delle carte citate, recuperate dal database immagini e con fallback di risoluzione. Non lasciare sezioni di engine puramente testuali quando si parla di carte specifiche.
- In **Combo Library**, ogni combo deve mostrare le miniature delle carte coinvolte, ricavate dai nomi delle carte presenti nel contenuto della singola combo. Mostrare un gruppo compatto (massimo 4 miniature per riga/blocco), senza duplicare la stessa carta.
- Le miniature devono essere cliccabili per l'anteprima ingrandita e avere alt/title accessibili. Se un'immagine non è disponibile, eseguire il recupero automatico e mostrare un fallback esplicito, non uno spazio vuoto.
- Il QA DMF deve controllare quantità corrette per Main/Extra/Side, presenza dei badge in Deck Anatomy, miniature in Engine & Sub-engine e miniature per ciascuna Combo Library. Il controllo deve essere ripetuto per ogni deck e ogni versione.


### Correzione QA Combo Library — mapping esplicito per linea
Il matching automatico dei nomi nel testo non è sufficiente per combo scritte con nomi abbreviati o alias. Per ogni combo la DMF deve associare esplicitamente le carte starter, extender/materiali e payoff tramite mapping per ID della linea; poi deve renderizzare le miniature reali con `enhanceInteractionMaps`. Il QA deve aprire ogni linea (non solo il primo pannello) e verificare che il gruppo di miniature sia visibile e corretto. Per Speedroid V02 sono mappate individualmente le linee SRV2-01…SRV2-07.
