import type { Locale } from '@/i18n/dictionaries'

export type PullState = 'merged' | 'open' | 'closed'

// What each pull request fixed, in plain words. Titles, status and star counts
// come from GitHub at build time (see lib/github.ts); this file only holds the
// part GitHub can't tell: why the change mattered.
export type PullNote = {
  repo: string
  number: number
  // Used only when GitHub can't be reached during the build.
  fallback: { title: string; state: PullState; stars: number }
  summary: Record<Locale, string>
}

export const pullNotes: PullNote[] = [
  {
    repo: 'The-PR-Agent/pr-agent',
    number: 4425,
    fallback: { title: 'fix(litellm): make the handler the only retry layer', state: 'merged', stars: 13645 },
    summary: {
      en: 'Rate limits and server errors were retried by two layers at once, so attempts multiplied and waits were unpredictable. Retries now live in one place, honour Retry-After up to 30 s and are measured per error type.',
      it: 'Limiti di richieste ed errori del server venivano ritentati da due livelli insieme, così i tentativi si moltiplicavano e le attese erano imprevedibili. Ora i tentativi stanno in un solo punto, rispettano Retry-After fino a 30 s e sono misurati per ogni tipo di errore.',
    },
  },
  {
    repo: 'doobidoo/mcp-memory-service',
    number: 1648,
    fallback: { title: 'feat(codex): report memory load and save status through systemMessage', state: 'merged', stars: 2046 },
    summary: {
      en: 'Codex users had no way to tell whether memories loaded or saved. The hooks now report one status line per run, including the cached fallback.',
      it: 'Chi usa Codex non poteva sapere se le memorie venivano caricate o salvate. Ora gli hook mostrano una riga di stato a ogni esecuzione, compreso il ripiego sulla cache.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 2776,
    fallback: { title: 'Test the two sig_ops boundaries no case reached', state: 'merged', stars: 113 },
    summary: {
      en: 'Two boundaries in Bitcoin signature-operation counting had no test reaching them. Each new case fails if its boundary moves by one opcode.',
      it: 'Due confini nel conteggio delle operazioni di firma Bitcoin non erano raggiunti da nessun test. Ogni nuovo caso fallisce se il suo confine si sposta di un opcode.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 2821,
    fallback: { title: 'assert_p2tr’s refusal names witness version 1, and test_p2tr covers four bad shapes', state: 'merged', stars: 113 },
    summary: {
      en: 'The Taproot check refused bad scripts with a message naming the wrong witness version. The message is fixed, and four malformed scripts, including one Bitcoin Core just started rejecting, are now tested.',
      it: 'Il controllo Taproot rifiutava gli script errati con un messaggio che indicava la versione witness sbagliata. Il messaggio è corretto, e ora sono testati quattro script malformati, compreso uno che Bitcoin Core ha appena iniziato a rifiutare.',
    },
  },
  {
    repo: 'doobidoo/mcp-memory-service',
    number: 1676,
    fallback: { title: 'fix(web): save the dashboard’s Quality tab settings', state: 'merged', stars: 2046 },
    summary: {
      en: 'The dashboard’s Quality tab looked editable but saved nothing. It now has an admin-only endpoint, writes the settings and shows the real values.',
      it: 'La scheda Quality della dashboard sembrava modificabile ma non salvava niente. Ora ha un endpoint riservato agli admin, scrive le impostazioni e mostra i valori reali.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 865,
    fallback: { title: 'fix(lcom): don’t count inherited calls as variables', state: 'merged', stars: 1096 },
    summary: {
      en: 'The LCOM4 cohesion metric gave different answers for self.m() and super().m(). Inherited calls are now treated the same way in both spellings.',
      it: 'La metrica di coesione LCOM4 dava risultati diversi per self.m() e super().m(). Ora le chiamate ereditate sono trattate allo stesso modo in entrambe le forme.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 7886,
    fallback: { title: 'test(zotero): cover the inline collection picker behaviour', state: 'merged', stars: 9409 },
    summary: {
      en: 'Behaviour tests for the Zotero collection picker, run against the real page runtime: restoring saved keys, autosave and the “entire library” option.',
      it: 'Test di comportamento per il selettore di collezioni Zotero, sul vero runtime della pagina: ripristino delle chiavi salvate, salvataggio automatico e l’opzione “intera libreria”.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 866,
    fallback: { title: 'fix(srp): count sibling modules as one concern', state: 'merged', stars: 1097 },
    summary: {
      en: 'The single-responsibility rule flagged a facade importing four sibling modules as mixing four concerns, while the same imports raised the package’s cohesion. Siblings now count as one concern.',
      it: 'La regola di singola responsabilità segnalava una facciata che importa quattro moduli fratelli come se mescolasse quattro responsabilità, mentre gli stessi import alzavano la coesione del pacchetto. Ora i fratelli contano come una sola.',
    },
  },
  {
    repo: 'RailtownAI/railtracks',
    number: 1734,
    fallback: { title: 'fix(llm): accept local .avif attachments like base64 AVIF', state: 'merged', stars: 234 },
    summary: {
      en: 'A local .avif file was rejected while the same image as base64 was accepted. Local files, URLs and base64 now agree on the type.',
      it: 'Un file .avif locale veniva rifiutato, mentre la stessa immagine in base64 era accettata. Ora file locali, URL e base64 riconoscono lo stesso tipo.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8124,
    fallback: { title: 'fix(pdf): render a table that directly follows text as a table', state: 'merged', stars: 9451 },
    summary: {
      en: 'A table written right under a line of text showed up in the PDF export as raw pipe text, while the report view drew it as a table. The PDF now renders it as a table too, without touching pipes inside code blocks.',
      it: 'Una tabella scritta subito sotto una riga di testo finiva nel PDF esportato come testo con le barre verticali, mentre la vista del report la mostrava come tabella. Ora anche il PDF la rende come tabella, senza toccare le barre dentro i blocchi di codice.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 874,
    fallback: { title: 'fix(complexity): point the nesting suggestion at the deepest block', state: 'merged', stars: 1100 },
    summary: {
      en: 'For deeply nested functions, the hint “identify the deepest nested block at line N” always pointed at the def line. It now points at the block that is actually nested deepest.',
      it: 'Per le funzioni molto annidate, il suggerimento “identifica il blocco più annidato alla riga N” indicava sempre la riga del def. Ora indica il blocco davvero più annidato.',
    },
  },
  {
    repo: 'RailtownAI/railtracks',
    number: 1765,
    fallback: { title: 'fix(retrieval): replace Chroma records on upsert so stale metadata is dropped', state: 'merged', stars: 235 },
    summary: {
      en: 'Rewriting an entry in a Chroma vector store kept chunk metadata the new version no longer had, so old values came back on read. The record is now replaced as a whole.',
      it: 'Riscrivendo una voce in un vector store Chroma restavano i metadati che la nuova versione non aveva più, e i valori vecchi ricomparivano in lettura. Ora il record viene sostituito per intero.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8212,
    fallback: { title: 'fix(settings): save only edited keys when hiding the raw JSON editor', state: 'merged', stars: 9451 },
    summary: {
      en: 'Hiding the settings JSON editor resent its whole text, which could be older than a field change still being saved, and silently undid it. It now saves only when the editor was edited, and only the keys that changed.',
      it: 'Chiudendo l’editor JSON delle impostazioni veniva reinviato tutto il suo testo, che poteva essere più vecchio di una modifica a un campo ancora in salvataggio, annullandola senza avvisi. Ora salva solo se l’editor è stato modificato, e solo le chiavi cambiate.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8213,
    fallback: { title: 'fix(theme): put the previous theme back when a header save fails', state: 'merged', stars: 9451 },
    summary: {
      en: 'When saving a theme picked from the header failed, the page kept it until the next load quietly switched back. It now puts the previous theme back right away, unless a newer one was chosen in the meantime.',
      it: 'Se il salvataggio di un tema scelto dall’header falliva, la pagina lo teneva finché il caricamento successivo non tornava indietro senza spiegazioni. Ora rimette subito il tema precedente, a meno che nel frattempo non ne sia stato scelto un altro.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 2908,
    fallback: { title: 'obfuscate’s negative-offset refusal quotes the offset through _message_text', state: 'merged', stars: 118 },
    summary: {
      en: 'A huge negative offset made obfuscate raise Python’s own digit-limit ValueError instead of btclib’s error. The message now quotes the offset safely, with a regression test.',
      it: 'Un offset negativo enorme faceva sollevare a obfuscate il ValueError di Python sul limite di cifre invece dell’errore di btclib. Ora il messaggio cita l’offset in modo sicuro, con un test di regressione.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 2909,
    fallback: { title: 'imports_test keeps btclib free of bip32_descriptors imports', state: 'merged', stars: 118 },
    summary: {
      en: 'The import test guarded btclib against importing btclib_wallet but not bip32_descriptors, which also depends on it. It now catches that cycle too.',
      it: 'Il test sugli import impediva a btclib di importare btclib_wallet ma non bip32_descriptors, che dipende anch’esso da btclib. Ora intercetta anche quel ciclo.',
    },
  },
  {
    repo: 'spring-projects/spring-session',
    number: 4150,
    fallback: { title: 'RedisIndexedSessionRepository should remove original session id from expirations on changeSessionId', state: 'open', stars: 1942 },
    summary: {
      en: 'After a session id change, the old id stayed in the Redis expirations set, because it was looked up after the session key had already been renamed. It is now removed before the rename.',
      it: 'Dopo un cambio di id della sessione, il vecchio id restava nell’insieme delle scadenze su Redis, perché veniva cercato dopo aver già rinominato la chiave. Ora viene rimosso prima della rinomina.',
    },
  },
  {
    repo: 'pmd/pmd',
    number: 7280,
    fallback: { title: '[java] Fix #7279: InternalApiUsage false positive in records and enums', state: 'merged', stars: 5524 },
    summary: {
      en: 'The InternalApiUsage rule flagged @VisibleForTesting members used inside their own record or enum, because it only looked for an enclosing class. It now recognises any enclosing type.',
      it: 'La regola InternalApiUsage segnalava i membri @VisibleForTesting usati dentro il loro stesso record o enum, perché cercava solo una classe contenitore. Ora riconosce qualsiasi tipo contenitore.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8238,
    fallback: { title: 'fix(auth): send the same 503 body from the middleware and require_auth', state: 'merged', stars: 9487 },
    summary: {
      en: 'When the session could not be checked, the request was refused with a 503 whose body depended on which check refused it, so a client retrying had to look for two different fields. Both checks now send the same body.',
      it: 'Quando non si riusciva a verificare la sessione, la richiesta veniva rifiutata con un 503 il cui contenuto dipendeva da quale controllo la rifiutava, e un client che riprovava doveva cercare due campi diversi. Ora i due controlli mandano la stessa risposta.',
    },
  },
  {
    repo: 'mojohaus/flatten-maven-plugin',
    number: 562,
    fallback: { title: 'Resolve parent and imported POMs from repositories declared in the POM chain', state: 'merged', stars: 224 },
    summary: {
      en: 'The plugin ignored the repositories that a parent POM or an imported BOM declares, so it failed on projects that Maven itself builds fine. Those repositories are now used to resolve the rest of the chain.',
      it: 'Il plugin ignorava i repository dichiarati da un POM padre o da un BOM importato, e falliva su progetti che Maven compila senza problemi. Ora quei repository vengono usati per risolvere il resto della catena.',
    },
  },
  {
    repo: 'haydenbleasel/ultracite',
    number: 864,
    fallback: { title: 'Keep core first and anti-slop last when init updates oxlint extends', state: 'merged', stars: 3367 },
    summary: {
      en: 'Re-running init after the imports had been sorted put the core preset after anti-slop in the oxlint config, so core turned back on rules anti-slop disables. init now keeps core first and anti-slop last.',
      it: 'Rilanciare init dopo l’ordinamento degli import metteva il preset core dopo anti-slop nella config di oxlint, e core riattivava le regole che anti-slop disattiva. Ora init lascia core per primo e anti-slop per ultimo.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8274,
    fallback: { title: 'fix(security): run the added log patterns on bytes and keys in extra', state: 'merged', stars: 9501 },
    summary: {
      en: 'A credential passed to a log call as bytes or as a dictionary key in extra was checked against fewer patterns than the message itself, so some shapes reached the logs unredacted. Bytes and keys now go through the same redaction as the message.',
      it: 'Una credenziale passata a una chiamata di log come bytes o come chiave di un dizionario in extra veniva controllata con meno pattern del messaggio stesso, e alcune forme finivano nei log in chiaro. Ora bytes e chiavi passano per la stessa redazione del messaggio.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8275,
    fallback: { title: 'fix(security): run the added log patterns on stripped exception text', state: 'merged', stars: 9501 },
    summary: {
      en: 'An API key in an exception message stayed visible in the logged traceback when a control or invisible character followed it. The exception text is now checked both with and without those characters.',
      it: 'Una chiave API nel messaggio di un’eccezione restava visibile nel traceback registrato quando era seguita da un carattere di controllo o invisibile. Ora il testo dell’eccezione viene controllato sia con sia senza quei caratteri.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 2915,
    fallback: { title: 'conf.py’s BLOB names main, the default branch', state: 'merged', stars: 121 },
    summary: {
      en: 'The source links in the documentation pointed at the master branch, which the repository no longer uses. They now point at main.',
      it: 'I link al sorgente nella documentazione puntavano al branch master, che il repository non usa più. Ora puntano a main.',
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 630,
    fallback: { title: 'fix(containerapps): report a managed environment’s customDomainVerificationId', state: 'merged', stars: 846 },
    summary: {
      en: 'The emulator’s Container Apps environments had no customDomainVerificationId, a field Azure clients read after creating one. Each environment now reports a stable value for it.',
      it: 'Gli ambienti Container Apps dell’emulatore non avevano customDomainVerificationId, un campo che i client Azure leggono dopo averne creato uno. Ora ogni ambiente riporta un valore stabile.',
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 631,
    fallback: { title: 'fix(blob): answer Append Block with Last-Modified and x-ms-request-server-encrypted', state: 'merged', stars: 846 },
    summary: {
      en: 'Appending to a blob in the emulator returned a response without the Last-Modified and x-ms-request-server-encrypted headers that Azure Storage sends. They are now included, with the same time the blob stores.',
      it: 'Aggiungere dati a un blob nell’emulatore dava una risposta senza le intestazioni Last-Modified e x-ms-request-server-encrypted che Azure Storage invia. Ora ci sono, con lo stesso orario salvato nel blob.',
    },
  },
  {
    repo: 'The-PR-Agent/pr-agent',
    number: 4810,
    fallback: { title: 'fix(security): redact generic password and token assignments', state: 'merged', stars: 15684 },
    summary: {
      en: 'Before CI logs reach the model, PR-Agent hides credentials in them, but a plain DB_PASSWORD=…, password: …, secret=… or token=… went through untouched. These assignments are now redacted too.',
      it: 'Prima di passare i log della CI al modello, PR-Agent nasconde le credenziali, ma un semplice DB_PASSWORD=…, password: …, secret=… o token=… passava così com’era. Ora anche queste assegnazioni vengono oscurate.',
    },
  },
  {
    repo: 'open-constructs/cdk-terrain',
    number: 592,
    fallback: { title: 'fix(lib): render replaceTriggeredBy references without interpolation', state: 'merged', stars: 284 },
    summary: {
      en: 'A resource listed in replaceTriggeredBy was written as "${…}", which Terraform rejects in that field, so the generated configuration failed to validate. References are now written the way Terraform expects.',
      it: 'Una risorsa indicata in replaceTriggeredBy veniva scritta come "${…}", che Terraform rifiuta in quel campo, quindi la configurazione generata non passava la validazione. Ora i riferimenti sono scritti come Terraform se li aspetta.',
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 649,
    fallback: { title: 'fix(containerapps): drop an empty keyVaultUrl from a plain secret', state: 'merged', stars: 896 },
    summary: {
      en: 'Terraform sends an empty Key Vault URL with every plain Container Apps secret, and the emulator stored it as sent, so the secret read back without its value and every plan tried to set it again. Blank Key Vault fields are now dropped, while real Key Vault references are kept.',
      it: 'Terraform manda un URL Key Vault vuoto con ogni secret normale delle Container Apps, e l’emulatore lo salvava così, quindi il secret tornava indietro senza valore e ogni plan provava a reimpostarlo. Ora i campi Key Vault vuoti vengono tolti, mentre i riferimenti Key Vault veri restano.',
    },
  },
  {
    repo: 'doobidoo/mcp-memory-service',
    number: 1932,
    fallback: { title: 'fix(startup): accept the ONNX backend in the dependency check (#1930)', state: 'merged', stars: 2103 },
    summary: {
      en: 'Every start of the lightweight ONNX install warned that PyTorch was missing, doubled the startup timeout and suggested an install script that pip users do not have. The check now accepts either embedding backend and points at the right pip command.',
      it: 'Ogni avvio del pacchetto leggero basato su ONNX avvisava che mancava PyTorch, raddoppiava il timeout di avvio e suggeriva uno script di installazione che chi usa pip non ha. Ora il controllo accetta entrambi i backend di embedding e indica il comando pip giusto.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8511,
    fallback: { title: 'fix(search): warn once per research about a blocked SearXNG URL and log engine construction at DEBUG', state: 'merged', stars: 9556 },
    summary: {
      en: 'A research run with SearXNG pointed at a blocked private URL repeated the same warning, and the engine construction lines, at every search step. The warning now appears once per research and URL, and the construction details moved to DEBUG.',
      it: 'Una ricerca con SearXNG puntato a un URL privato bloccato ripeteva lo stesso avviso, e le righe di costruzione del motore, a ogni passo di ricerca. Ora un solo avviso per ricerca e URL, e i dettagli di costruzione sono passati a DEBUG.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8532,
    fallback: { title: 'fix(search): describe what clearing the warned-URL set costs, and test it', state: 'merged', stars: 9670 },
    summary: {
      en: 'Follow-up to #8511: the code comment and the changelog now say that after 256 blocked URLs the warning can appear once more for each of them, and new tests pin that limit, the behaviour outside a research run and the DEBUG level of the construction line.',
      it: 'Seguito della #8511: il commento nel codice e il changelog ora dicono che dopo 256 URL bloccati l’avviso può ricomparire una volta per ciascuno, e nuovi test fissano quel limite, il comportamento fuori da una ricerca e il livello DEBUG della riga di costruzione.',
    },
  },
  {
    repo: 'pmd/pmd',
    number: 7312,
    fallback: { title: '[java] Fix #7310: UnusedAssignment false positive for increment in do-while condition', state: 'merged', stars: 5527 },
    summary: {
      en: 'The UnusedAssignment rule reported the i++ in a do-while condition as never used, while the same increment in a while loop was fine. The condition of a do-while is now checked again after the body, so the increment counts as read.',
      it: 'La regola UnusedAssignment segnalava come mai usato l’i++ nella condizione di un do-while, mentre lo stesso incremento in un while andava bene. Ora la condizione del do-while viene ricontrollata dopo il corpo, e l’incremento risulta letto.',
    },
  },
  {
    repo: 'Pari030/get-ip-by-anydesk',
    number: 4,
    fallback: { title: 'Linux support and a few fixes', state: 'open', stars: 28 },
    summary: {
      en: 'The script only ran on Windows, crashed on a missing requests package and only ignored 192.168.x.x as a local address. It now runs on Linux too, installs everything it needs and skips every private range.',
      it: 'Lo script girava solo su Windows, si bloccava per il pacchetto requests mancante e ignorava come indirizzo locale solo 192.168.x.x. Ora gira anche su Linux, installa tutto quello che serve e salta tutti gli intervalli privati.',
    },
  },
  {
    repo: 'KaotoIO/kaoto',
    number: 4417,
    fallback: { title: 'fix(forms): render the properties count tag as an inline element', state: 'merged', stars: 133 },
    summary: {
      en: 'The count badge next to a properties field was a block element placed inside a label and a paragraph, which is invalid HTML and made React warn on every render. It is now an inline element and looks the same.',
      it: 'Il contatore accanto a un campo di proprietà era un elemento di blocco dentro un’etichetta e un paragrafo, HTML non valido che faceva comparire un avviso di React a ogni render. Ora è un elemento inline e si vede uguale.',
    },
  },
  {
    repo: 'ArcadeData/arcadedb',
    number: 11515,
    fallback: { title: "fix(#11506): render CREATE EDGE's UNIDIRECTIONAL after the SET/CONTENT body, in the order the grammar accepts", state: 'merged', stars: 1251 },
    summary: {
      en: 'A CREATE EDGE statement with UNIDIRECTIONAL and a SET or CONTENT body was printed back, for example in EXPLAIN, with its clauses in an order the SQL parser rejects. The clauses now come out in the order the grammar accepts.',
      it: 'Un CREATE EDGE con UNIDIRECTIONAL e un corpo SET o CONTENT veniva riscritto, per esempio in EXPLAIN, con le clausole in un ordine che il parser SQL rifiuta. Ora le clausole escono nell’ordine accettato dalla grammatica.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8567,
    fallback: { title: 'fix(queue): leave a completed research alone when a late error_update arrives', state: 'merged', stars: 9564 },
    summary: {
      en: 'Pressing Cancel just as a research finished could leave the finished report marked as suspended, with its completion time overwritten. A completed research now stays completed.',
      it: 'Premere Annulla proprio mentre una ricerca finiva poteva lasciare il report concluso segnato come sospeso, con l’orario di completamento sovrascritto. Ora una ricerca completata resta completata.',
    },
  },
  {
    repo: 'pmd/pmd',
    number: 7330,
    fallback: { title: '[java] Fix #7329: Resolve this-qualified fields in InsecureCryptoIv and HardCodedCryptoKey', state: 'merged', stars: 5529 },
    summary: {
      en: 'InsecureCryptoIv and HardCodedCryptoKey missed a hard-coded key or IV when the field was passed as this.field, though they caught the same field written without this. Both forms are now reported.',
      it: 'InsecureCryptoIv e HardCodedCryptoKey non vedevano una chiave o un IV fissi nel codice quando il campo era passato come this.field, mentre lo stesso campo scritto senza this veniva segnalato. Ora vengono segnalate entrambe le forme.',
    },
  },
  {
    repo: 'equinor/ert',
    number: 14968,
    fallback: { title: 'Close shared client before stopping ert server', state: 'merged', stars: 167 },
    summary: {
      en: 'Closing ERT made its storage server wait out a 3-second timeout and log an error, because the GUI kept idle encrypted connections open. The client now closes them first, so the server stops right away.',
      it: 'Alla chiusura di ERT il server di storage aspettava un timeout di 3 secondi e scriveva un errore nei log, perché la GUI teneva aperte connessioni cifrate inattive. Ora il client le chiude prima e il server si ferma subito.',
    },
  },
  {
    repo: 'open-constructs/cdk-terrain',
    number: 609,
    fallback: { title: "fix(lib): reuse a bundled asset's artifact when its hash is unchanged", state: 'merged', stars: 284 },
    summary: {
      en: 'Every synth rebuilt every bundled asset, even when its source had not changed. An asset whose hash is unchanged now reuses the artifact it already built, and a failed build no longer leaves a half-built folder behind.',
      it: 'Ogni synth ricostruiva tutti gli asset con bundler, anche se il sorgente non era cambiato. Ora un asset con lo stesso hash riusa l’artefatto già costruito, e una build fallita non lascia più una cartella a metà.',
    },
  },
  {
    repo: 'EvoScientist/EvoScientist',
    number: 810,
    fallback: { title: 'fix(files): reach a folder named like the workspace and refuse deleting the workspace root', state: 'merged', stars: 4964 },
    summary: {
      en: 'In a project folder that holds a package with the same name, the agent could not read or list that package, and deleting it would have deleted the whole workspace. The package is now reachable, and deleting the workspace root is refused.',
      it: 'In una cartella di progetto che contiene un pacchetto con lo stesso nome, l’agente non riusciva a leggere né a elencare quel pacchetto, e cancellarlo avrebbe cancellato tutto il workspace. Ora il pacchetto è raggiungibile e la cancellazione della root del workspace viene rifiutata.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 889,
    fallback: { title: 'fix(srp): skip package __init__ modules that only re-export submodules', state: 'merged', stars: 1109 },
    summary: {
      en: 'A package __init__.py that only re-exports its submodules was reported as mixing one concern per submodule, even when the package was already split cleanly. Such files are no longer flagged, while an __init__.py with its own code still is.',
      it: 'Un __init__.py che si limita a riesportare i suoi sottomoduli veniva segnalato come se mescolasse un compito per ogni sottomodulo, anche quando il pacchetto era già diviso bene. Ora questi file non vengono più segnalati, mentre un __init__.py con codice proprio sì.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 890,
    fallback: { title: 'fix(lcom): treat a computed getattr over a class-level name table as stateless', state: 'merged', stars: 1109 },
    summary: {
      en: 'A method that reaches its fields through a computed name, such as getattr(self, self._names[i]), was counted as a separate cohesion component, so the class looked like it should be split. Such a method is now left out of the LCOM4 graph, like one that uses a literal getattr.',
      it: 'Un metodo che accede ai campi tramite un nome calcolato, come getattr(self, self._names[i]), veniva contato come un componente di coesione a sé, e la classe sembrava da dividere. Ora un metodo così resta fuori dal grafo LCOM4, come uno che usa un getattr con nome letterale.',
    },
  },
  {
    repo: 'open-constructs/cdk-terrain-docs',
    number: 41,
    fallback: { title: 'docs(concepts): explain when a bundled asset is rebuilt', state: 'merged', stars: 0 },
    summary: {
      en: 'The assets page did not say when a bundled asset gets rebuilt, or what to do when a build depends on inputs the hash can’t see. It now explains both, with extraHash and the ways to force a rebuild.',
      it: 'La pagina sugli asset non diceva quando un asset bundled viene ricostruito, né cosa fare quando la build dipende da input che l’hash non vede. Ora spiega entrambe le cose, con extraHash e i modi per forzare la ricostruzione.',
    },
  },
  {
    repo: 'ciscoheat/sveltekit-superforms',
    number: 707,
    fallback: { title: 'Only read search params in the schema when validating a URL', state: 'open', stars: 2784 },
    summary: {
      en: 'Validating a form from the page URL read every search parameter, so SvelteKit reran the page’s load function whenever any of them changed, even ones the form doesn’t use. Now only the form’s own parameters are read.',
      it: 'Validare un form a partire dall’URL della pagina leggeva tutti i parametri di ricerca, quindi SvelteKit rieseguiva il caricamento della pagina a ogni loro cambio, anche per parametri che il form non usa. Ora vengono letti solo quelli del form.',
    },
  },
  {
    repo: 'apache/maven',
    number: 13988,
    fallback: { title: 'Fix #13985: Do not reuse imported dependency management cached without locations', state: 'merged', stars: 5377 },
    summary: {
      en: 'When a build extension imported a BOM first, Maven cached it without source locations and reused that copy for the project, so managed dependency versions lost the information on which POM they came from. Builds that track locations now get their own cached copy.',
      it: 'Quando un’estensione della build importava per prima un BOM, Maven lo metteva in cache senza le posizioni nei sorgenti e riusava quella copia per il progetto, così le versioni delle dipendenze gestite perdevano l’informazione su da quale POM arrivassero. Ora le build che tracciano le posizioni hanno una copia in cache tutta loro.',
    },
  },
  {
    repo: 'apache/maven-mvnd',
    number: 1944,
    fallback: { title: 'Cancel on Ctrl+C before the client is connected to a daemon', state: 'open', stars: 3450 },
    summary: {
      en: 'Pressing Ctrl+C while mvnd was still starting or connecting to a daemon did nothing until the build had already been sent. The client now reads the terminal from the start, so Ctrl+C cancels right away, also inside prompts.',
      it: 'Premere Ctrl+C mentre mvnd stava ancora avviando o collegandosi a un daemon non faceva nulla finché la build non era già partita. Ora il client legge il terminale fin dall’inizio, quindi Ctrl+C annulla subito, anche dentro i prompt.',
    },
  },
  {
    repo: 'btclib-org/btclib',
    number: 3131,
    fallback: { title: "Read utreexo's _int value as a plain int (closes #3129)", state: 'merged', stars: 124 },
    summary: {
      en: 'An int subclass with its own comparisons could pass the range check of utreexo’s leaf counts and positions, so values like -1 or 2**64 were accepted. The value is now read as a plain int before it is checked.',
      it: 'Una sottoclasse di int con confronti propri poteva superare il controllo di intervallo sui conteggi e le posizioni delle foglie di utreexo, quindi valori come -1 o 2**64 venivano accettati. Ora il valore viene letto come un int normale prima del controllo.',
    },
  },
  {
    repo: 'doobidoo/mcp-memory-service',
    number: 2043,
    fallback: { title: 'fix(dashboard): report a finished consolidation on the status island (#2006)', state: 'merged', stars: 2131 },
    summary: {
      en: 'When a scheduled memory consolidation finished, the dashboard only refreshed its numbers, so a failed run was shown nowhere. Its status island now confirms a finished run for a few seconds and keeps a failure on screen until it is closed.',
      it: 'Quando una consolidation schedulata delle memorie finiva, la dashboard aggiornava solo i numeri, quindi una run fallita non compariva da nessuna parte. Ora il pannello di stato conferma per qualche secondo una run finita e tiene in vista un errore finché non viene chiuso.',
    },
  },
  {
    repo: 'Cotal-AI/Cotal',
    number: 7113,
    fallback: { title: "fix(cli): say doctor auth --fix has nothing to repair in an open space's root", state: 'merged', stars: 397 },
    summary: {
      en: 'In the root of an open space, `cotal doctor auth --fix` refused with AUTH_REQUIRED and told the user to run the same command again in the folder they were already in. It now says there is nothing to repair, like the check without --fix.',
      it: "Nella cartella principale di uno spazio aperto, `cotal doctor auth --fix` rifiutava con AUTH_REQUIRED e diceva di rilanciare lo stesso comando nella cartella in cui ci si trovava già. Ora dice che non c'è niente da riparare, come il controllo senza --fix.",
    },
  },
  {
    repo: 'rollerderby/scoreboard',
    number: 1033,
    fallback: { title: 'keep the 5 second warning after undoing a timeout', state: 'merged', stars: 194 },
    summary: {
      en: 'After an undone timeout, the lineup never showed the 5 second warning and the jam started on the wrong timer. Undo now restores the setting the timeout had turned off.',
      it: "Dopo aver annullato un timeout, la formazione non mostrava più l'avviso dei 5 secondi e il jam partiva col timer sbagliato. Ora Annulla ripristina l'impostazione che il timeout aveva spento.",
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 8825,
    fallback: { title: 'fix(settings): return the default for unrecognized boolean setting strings', state: 'merged', stars: 9619 },
    summary: {
      en: 'Setting the Wayback agent or URL quality checks to "disabled" turned them on, because any word the parser did not know counted as true. These settings now read "disabled" and "enabled" like the rest of the app, and an unknown value falls back to the default.',
      it: "Impostare l'agente Wayback o il controllo qualità degli URL su \"disabled\" li accendeva, perché ogni parola sconosciuta valeva come vero. Ora queste impostazioni leggono \"disabled\" ed \"enabled\" come il resto dell'app, e un valore sconosciuto torna al default.",
    },
  },
  {
    repo: 'EvoScientist/EvoScientist',
    number: 861,
    fallback: { title: 'fix(deploy): stop the deploy server when its output pipe is gone', state: 'merged', stars: 5052 },
    summary: {
      en: 'With its output piped to a log (`EvoSci deploy | tee`), Ctrl+C ended deploy but left its server running. The server is now stopped even when the stop message can no longer be printed.',
      it: "Con l'output inviato a un log (`EvoSci deploy | tee`), Ctrl+C chiudeva deploy ma lasciava acceso il suo server. Ora il server viene fermato anche quando il messaggio di arresto non si può più stampare.",
    },
  },
  {
    repo: 'open-constructs/cdk-terrain',
    number: 636,
    fallback: { title: 'fix(provider-generator): make bindings for nested collections of objects type-check', state: 'merged', stars: 285 },
    summary: {
      en: 'A provider attribute holding a list of lists of objects, or a map of lists, produced TypeScript bindings that did not compile. The generated types now match on both sides, and a test type-checks all six nested shapes.',
      it: 'Un attributo di un provider che contiene una lista di liste di oggetti, o una mappa di liste, generava binding TypeScript che non compilavano. Ora i tipi generati coincidono da entrambe le parti, e un test controlla i tipi di tutte e sei le forme annidate.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 905,
    fallback: { title: 'fix(parser): keep the expression after yield from', state: 'merged', stars: 1126 },
    summary: {
      en: 'Everything after `yield from` was invisible to the analyzer, so generator-style classes looked split into unrelated parts and their complexity was undercounted. The expression after `yield from` is now analyzed like the one after `return`.',
      it: 'Tutto ciò che seguiva `yield from` era invisibile all’analizzatore, così le classi scritte con generatori sembravano divise in parti scollegate e la loro complessità risultava più bassa. Ora l’espressione dopo `yield from` viene analizzata come quella dopo `return`.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 11055,
    fallback: { title: 'fix(citations): keep a URL with a backslash in its authority unchanged in canonical_url_key', state: 'open', stars: 9803 },
    summary: {
      en: 'A source link like http://ex.com\\@evil.com/ was grouped and shown under evil.com, a host the reader’s browser would not open. Such links are now kept as written instead of being merged with another site’s pages.',
      it: 'Un link come http://ex.com\\@evil.com/ veniva raggruppato e mostrato sotto evil.com, un host che il browser del lettore non aprirebbe. Ora questi link restano come sono scritti, senza essere uniti alle pagine di un altro sito.',
    },
  },
  {
    repo: 'open-constructs/cdk-terrain',
    number: 671,
    fallback: { title: 'fix(cli): keep the version probes quiet when terraform is missing', state: 'merged', stars: 289 },
    summary: {
      en: 'With no terraform installed, every command, even synth, printed error lines and a link to HashiCorp’s install page before the real “Could not find terraform” message. Those lines now go to the debug log, and the real error comes first.',
      it: 'Senza terraform installato, ogni comando, anche synth, stampava righe di errore e un link alla pagina di installazione di HashiCorp prima del vero messaggio “Could not find terraform”. Ora quelle righe finiscono nel log di debug e l’errore vero arriva subito.',
    },
  },
  {
    repo: 'mliebelt/pgn-viewer',
    number: 827,
    fallback: { title: 'fix: publish the TypeScript declarations (#826)', state: 'merged', stars: 188 },
    summary: {
      en: 'The package promised TypeScript types but shipped none, so projects importing it got “could not find a declaration file”. The build now generates the declarations, and CI checks they are in the package.',
      it: 'Il pacchetto dichiarava i tipi TypeScript ma non li pubblicava, quindi chi lo importava riceveva “could not find a declaration file”. Ora il build genera le dichiarazioni e la CI controlla che siano nel pacchetto.',
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 1006,
    fallback: { title: 'fix(aks): return disableLocalAccounts, aadProfile and nodeProvisioningProfile', state: 'merged', stars: 996 },
    summary: {
      en: 'The Azure emulator dropped three AKS cluster settings (local accounts, Entra ID, node provisioning), so a cluster read back without them. They are now kept and returned, with Azure\'s documented defaults.',
      it: 'L\'emulatore Azure perdeva tre impostazioni dei cluster AKS (account locali, Entra ID, provisioning dei nodi), che tornavano vuote in lettura. Ora vengono salvate e restituite, con i default documentati da Azure.',
    },
  },
  {
    repo: 'repowise-dev/repowise',
    number: 7449,
    fallback: { title: "fix(serve): put the web tarball name before a mirror URL's query", state: 'merged', stars: 8619 },
    summary: {
      en: 'A mirror folder URL with a query string (like ?ref=main) got the web bundle file name appended after the query, so the download asked for the folder. The name now goes on the path and the query is kept.',
      it: 'Un URL di cartella del mirror con una query string (tipo ?ref=main) riceveva il nome del file del bundle web dopo la query, quindi il download chiedeva la cartella. Ora il nome va nel percorso e la query resta.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 11062,
    fallback: { title: "fix(web): log a failed source save's URL through redact_url_for_log", state: 'merged', stars: 9803 },
    summary: {
      en: 'When saving a research source failed, the error log printed its full URL, so a token in the path or in a signed link reached every log sink. The log now shows only the scheme and host.',
      it: 'Quando il salvataggio di una fonte falliva, il log d\'errore stampava l\'URL completo, quindi un token nel percorso o in un link firmato finiva in tutti i log. Ora il log mostra solo schema e host.',
    },
  },
  {
    repo: 'repowise-dev/repowise',
    number: 7458,
    fallback: { title: "fix(core): read pytest 9's pytest.toml, .pytest.toml and [tool.pytest]", state: 'merged', stars: 8619 },
    summary: {
      en: "Test classification ignored pytest 9's new TOML config files, so a test-shaped production module outside the configured test paths was indexed as a test. It now reads them with pytest 9's precedence.",
      it: 'La classificazione dei test ignorava i nuovi file di configurazione TOML di pytest 9, quindi un modulo di produzione con nome da test fuori dai percorsi configurati veniva indicizzato come test. Ora li legge con la stessa precedenza di pytest 9.',
    },
  },
  {
    repo: 'ModelTC/LightLLM',
    number: 1872,
    fallback: { title: 'fix(cache): bound offload queue writes and skip disk offload when full', state: 'open', stars: 4385 },
    summary: {
      en: 'When the disk offload queue of the CPU KV cache filled up, a new batch was half-written and its pages stayed pinned forever, or the queue size itself got overwritten. A batch that does not fit is now skipped, and the queue refuses writes past its capacity.',
      it: 'Quando la coda di scrittura su disco della cache KV in CPU si riempiva, un nuovo gruppo veniva scritto a metà e le sue pagine restavano bloccate per sempre, oppure si sovrascriveva la dimensione della coda. Ora un gruppo che non ci sta viene saltato e la coda rifiuta le scritture oltre la capienza.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7185,
    fallback: { title: '[bugfix] Put attributes of constructed documents in document order', state: 'merged', stars: 474 },
    summary: {
      en: 'A union of elements and attributes of a document built in a query returned all the attributes first. Each attribute now comes right after its element and before its children, as in a stored document.',
      it: 'L\'unione di elementi e attributi di un documento costruito in una query restituiva prima tutti gli attributi. Ora ogni attributo viene subito dopo il suo elemento e prima dei figli, come in un documento salvato.',
    },
  },
  {
    repo: 'DIGI-UW/OpenELIS-Global-2',
    number: 5564,
    fallback: { title: 'fix(qc): keep the rolling window size when a control lot is saved and reopened (#5210)', state: 'merged', stars: 311 },
    summary: {
      en: 'A QC control lot with the Rolling Window method always reopened with a window of 20 and was saved with the wrong value. The form now shows and saves the window size the lot was set up with.',
      it: 'Un lotto di controllo QC con il metodo Rolling Window si riapriva sempre con una finestra di 20 e veniva salvato con il valore sbagliato. Ora il modulo mostra e salva la dimensione con cui il lotto era stato impostato.',
    },
  },
  {
    repo: 'open-constructs/cdk-terrain',
    number: 675,
    fallback: { title: 'fix(cli): restore the starting log level after convert', state: 'merged', stars: 289 },
    summary: {
      en: 'After convert silenced the logger, the CLI did not go back to the level it started with: an unknown CDKTF_LOG_LEVEL left it showing only errors, and the file log lost its debug messages. It now restores the original level.',
      it: 'Dopo che convert zittiva il logger, la CLI non tornava al livello di partenza: un CDKTF_LOG_LEVEL sconosciuto la lasciava a mostrare solo gli errori, e il file di log perdeva i messaggi di debug. Ora torna al livello originale.',
    },
  },
  {
    repo: 'chocoteam/choco-solver',
    number: 1318,
    fallback: { title: 'Fix cumulative losing solutions with tasks of duration 0', state: 'open', stars: 783 },
    summary: {
      en: 'The cumulative constraint threw away valid solutions when a task could last zero time, so an optimization could report the wrong best value. A task of length 0 is now allowed to start or end inside a busy period.',
      it: 'Il vincolo cumulative scartava soluzioni valide quando un\'attività poteva durare zero, quindi un\'ottimizzazione poteva restituire il valore migliore sbagliato. Ora un\'attività di durata 0 può iniziare o finire dentro un periodo occupato.',
    },
  },
  {
    repo: 'ludo-technologies/pyscn',
    number: 906,
    fallback: { title: 'feat(deps): report the import line of layer violations and cycle edges', state: 'merged', stars: 1127 },
    summary: {
      en: 'Layer violations and import cycles named only the modules involved, so you had to hunt for the import yourself, and `pyscn check` pointed at line 1. Each one now carries the file and line of the import that causes it.',
      it: 'Le violazioni dei livelli e i cicli di import indicavano solo i moduli coinvolti, quindi l\'import andava cercato a mano, e `pyscn check` segnalava la riga 1. Ora ognuno riporta il file e la riga dell\'import che lo causa.',
    },
  },
  {
    repo: 'unicef/adt-studio',
    number: 1390,
    fallback: { title: 'fix(studio): translate image upload refusals (#1388)', state: 'merged', stars: 87 },
    summary: {
      en: 'When an image was refused on upload, Studio showed the reason in English whatever language the interface was in. The refusal now carries a code, and Studio shows the message in all six interface languages.',
      it: 'Quando un\'immagine veniva rifiutata al caricamento, Studio mostrava il motivo in inglese, in qualunque lingua fosse l\'interfaccia. Ora il rifiuto porta un codice e Studio mostra il messaggio in tutte e sei le lingue dell\'interfaccia.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7188,
    fallback: { title: '[bugfix] Put stored nodes of a sequence path step in document order', state: 'merged', stars: 474 },
    summary: {
      en: 'On a document stored in the database, a path step listing several expressions, such as a/(b, @n), returned the nodes in the order they were written. It now returns them in document order, as it already did for documents built in a query.',
      it: 'Su un documento salvato nel database, un passo di percorso con più espressioni, come a/(b, @n), restituiva i nodi nell\'ordine in cui erano scritti. Ora li restituisce nell\'ordine del documento, come già succedeva per i documenti costruiti in una query.',
    },
  },
  {
    repo: 'unovue/reka-ui',
    number: 3652,
    fallback: { title: 'fix(DateRangePicker): keep the month of the picked end date in view', state: 'merged', stars: 7013 },
    summary: {
      en: 'In the date range picker, picking the end date in a later month sent the calendar back to the start month and lost focus. The calendar now stays on the month where the end date was picked.',
      it: 'Nel selettore di intervalli di date, scegliere la data di fine in un mese successivo riportava il calendario al mese di inizio e perdeva il focus. Ora il calendario resta sul mese in cui si è scelta la data di fine.',
    },
  },
  {
    repo: 'bootstrap-vue-next/bootstrap-vue-next',
    number: 3404,
    fallback: { title: 'fix(useCountdown): stop BAlert and BToast hiding themselves with @vueuse/core 15', state: 'merged', stars: 1299 },
    summary: {
      en: 'In apps using VueUse 15, alerts and toasts shown with a plain on/off value hid themselves right away, because the countdown ignored options that VueUse 15 removed. The countdown now sets up its timer itself, so they stay visible on VueUse 14 and 15.',
      it: 'Nelle app con VueUse 15, avvisi e toast mostrati con un semplice valore acceso/spento si nascondevano subito, perché il conto alla rovescia ignorava opzioni rimosse in VueUse 15. Ora il conto alla rovescia imposta da sé il proprio timer, e restano visibili sia con VueUse 14 sia con la 15.',
    },
  },
  {
    repo: 'apache/nullaway',
    number: 2267,
    fallback: { title: 'Do not trust array-element null checks inside lambdas and anonymous classes', state: 'open', stars: 4152 },
    summary: {
      en: 'NullAway trusted a null check on an element of a final array inside a lambda or anonymous class that ran later, so it missed a null dereference when the element or the index had changed in between. The check is no longer carried over, as was already the case for non-final arrays.',
      it: 'NullAway si fidava di un controllo sui null fatto su un elemento di un array final anche dentro una lambda o una classe anonima eseguita dopo, e così non segnalava la dereferenziazione di un null se nel frattempo l\'elemento o l\'indice erano cambiati. Ora il controllo non viene più portato dentro, come già succedeva per gli array non final.',
    },
  },
  {
    repo: 'workadventure/workadventure',
    number: 7273,
    fallback: { title: 'fix(map-editor): let a colliding entity be placed over a meeting or desk area', state: 'merged', stars: 5996 },
    summary: {
      en: 'In the map editor, an object that blocks movement could not be placed or moved onto a meeting or personal desk area, because the tiles marked to steer pathfinding around those areas counted as occupied. They now count as free, while walls, other objects and locked areas still block.',
      it: 'Nell\'editor delle mappe, un oggetto che blocca il passaggio non si poteva posare o spostare sopra un\'area riunione o una scrivania personale, perché le celle segnate per far girare il percorso intorno a quelle aree contavano come occupate. Ora contano come libere, mentre muri, altri oggetti e aree bloccate continuano a bloccare.',
    },
  },
  {
    repo: 'DSheirer/sdrtrunk',
    number: 3025,
    fallback: { title: '#3020 NXDN channel editor loads and saves the talker alias encoding', state: 'merged', stars: 2273 },
    summary: {
      en: 'In the NXDN channel editor, the talker alias encoding choice was never saved and the box kept showing the last channel\'s choice, so the setting looked shared by every channel. The editor now shows each channel\'s own encoding and saves the choice with the other settings.',
      it: 'Nell\'editor dei canali NXDN la scelta della codifica dei nomi di chi parla non veniva mai salvata e la casella mostrava la scelta dell\'ultimo canale aperto, così l\'impostazione sembrava valere per tutti i canali. Ora l\'editor mostra la codifica di ciascun canale e la salva insieme alle altre impostazioni.',
    },
  },
  {
    repo: 'unicef/adt-studio',
    number: 1391,
    fallback: { title: 'fix(api): walk JPEG segments and check IHDR when reading upload sizes (#1387)', state: 'open', stars: 88 },
    summary: {
      en: 'Uploading an image could store a wrong or nonsense size: a JPEG\'s size was taken from the first matching bytes anywhere in the file, such as inside an EXIF thumbnail, and a PNG\'s without checking its header. The size is now read from the real image header, and a file whose size can\'t be read is refused.',
      it: 'Caricando un\'immagine poteva essere salvata una dimensione sbagliata o senza senso: per i JPEG veniva presa dai primi byte compatibili trovati nel file, anche dentro una miniatura EXIF, e per i PNG senza controllarne l\'intestazione. Ora la dimensione viene letta dalla vera intestazione dell\'immagine, e un file di cui non si riesce a leggerla viene rifiutato.',
    },
  },
  {
    repo: 'docling-project/docling',
    number: 6041,
    fallback: { title: 'fix(xlsx): round percentages the same way at any Decimal precision', state: 'open', stars: 72155 },
    summary: {
      en: 'When converting Excel files, a percentage could be rounded differently depending on the number precision set by the program using docling: 12.345% became 12.34% instead of 12.35%. Percentages are now rounded the same way at any precision.',
      it: 'Convertendo file Excel, una percentuale poteva essere arrotondata in modo diverso a seconda della precisione numerica impostata dal programma che usa docling: 12,345% diventava 12,34% invece di 12,35%. Ora le percentuali vengono arrotondate sempre allo stesso modo.',
    },
  },
  {
    repo: 'ioBroker/ioBroker.admin',
    number: 3826,
    fallback: { title: 'Admin no longer stops when the answer for a closed tab cannot be delivered', state: 'merged', stars: 299 },
    summary: {
      en: 'The ioBroker admin adapter crashed when an answer from the assistant, the log search or the health check arrived for a browser tab that had just been closed or reloaded. Now the answer is dropped with a warning and admin keeps running.',
      it: 'L\'adattatore admin di ioBroker si chiudeva quando una risposta dell\'assistente, della ricerca nei log o del controllo di salute arrivava per una scheda del browser appena chiusa o ricaricata. Ora la risposta viene scartata con un avviso e admin resta attivo.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7193,
    fallback: { title: '[bugfix] Make a simple map in a predicate select its context nodes', state: 'merged', stars: 474 },
    summary: {
      en: 'On documents stored in the database, a filter that used the simple map operator, such as wrap/*[t ! .], also returned the nodes the map produced, or only those. It now selects the same nodes as on the same XML in memory.',
      it: 'Sui documenti salvati nel database, un filtro che usava l\'operatore di mappa semplice, come wrap/*[t ! .], restituiva anche i nodi prodotti dalla mappa, o solo quelli. Ora seleziona gli stessi nodi che si ottengono sullo stesso XML in memoria.',
    },
  },
  {
    repo: 'sirkirby/unifi-mcp',
    number: 1324,
    fallback: { title: 'fix(core): connect to Protect when a device reports a malformed anonymousDeviceId', state: 'merged', stars: 1319 },
    summary: {
      en: 'If one UniFi Intercom Viewer reported an anonymous device id that is not a UUID, the Protect server could not connect at all and every refresh failed. That id is now ignored, so the console connects and everything else keeps working.',
      it: 'Se un solo UniFi Intercom Viewer riportava un identificativo anonimo che non è un UUID, il server Protect non riusciva proprio a collegarsi e ogni aggiornamento falliva. Ora quell\'identificativo viene ignorato, e la console si collega e tutto il resto funziona.',
    },
  },
  {
    repo: 'DSheirer/sdrtrunk',
    number: 3033,
    fallback: { title: '#3021 Web server Aliases tab uses Category instead of Group', state: 'merged', stars: 2276 },
    summary: {
      en: 'The desktop app had started calling an alias group a category, but the web server\'s Aliases tab still said Group in the table, the editor and the search box. It now says Category, like the desktop app.',
      it: 'L\'app desktop aveva iniziato a chiamare categoria il gruppo di un alias, ma la scheda Alias del server web diceva ancora Group nella tabella, nell\'editor e nella ricerca. Ora dice Category, come l\'app desktop.',
    },
  },
  {
    repo: 'workadventure/workadventure',
    number: 7278,
    fallback: { title: "fix(play): don't keep the megaphone role of an area left before its space is joined", state: 'merged', stars: 5998 },
    summary: {
      en: 'Leaving a megaphone podium or audience area before its space was joined left the role on: the "Waiting for speaker" box stayed and no bubble could start until a reload. The join is now cancelled when the area is left.',
      it: 'Uscendo da un palco o da un\'area pubblico del megafono prima che lo spazio fosse raggiunto, il ruolo restava attivo: il riquadro "Waiting for speaker" non spariva e non si poteva avviare nessuna bolla fino a ricaricare la pagina. Ora l\'ingresso viene annullato quando si lascia l\'area.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 11407,
    fallback: { title: 'ci: stop the standalone SBOM workflow from uploading release assets', state: 'merged', stars: 9836 },
    summary: {
      en: 'On every published release the SBOM workflow tried to attach a file to the release without permission to do so, and stopped before producing its reports. It now only keeps the SBOMs as workflow artifacts, since the release workflow already publishes the signed ones.',
      it: 'A ogni release pubblicata, il workflow degli SBOM provava ad allegare un file alla release senza averne il permesso, e si fermava prima di produrre i suoi report. Ora tiene gli SBOM solo come artifact del workflow, perché quelli firmati li pubblica già il workflow di release.',
    },
  },
  {
    repo: 'unicef/adt-studio',
    number: 1392,
    fallback: { title: 'fix(studio): name the output on each Speech review chip (#1382)', state: 'open', stars: 88 },
    summary: {
      en: 'In the Speech view, the audio and word-timing review chips on a row both read just "Needs review", so you could not tell which was which. Each chip now names its output, such as "Audio: Needs review".',
      it: 'Nella vista Speech, i chip di revisione dell\'audio e dei tempi delle parole di una riga dicevano entrambi solo "Needs review", e non si capiva quale fosse quale. Ora ogni chip indica il suo output, per esempio "Audio: Needs review".',
    },
  },
  {
    repo: 'apache/maven-surefire',
    number: 3689,
    fallback: { title: 'Fix #3687: resolve the module path for the Java version running the tests', state: 'open', stars: 471 },
    summary: {
      en: 'When the tests ran on an older JDK than Maven, a dependency shipping its module descriptor only for newer Java versions was left off the module path, and the tests failed to start. Surefire now resolves the module path for the Java version that actually runs the tests.',
      it: 'Quando i test giravano su un JDK più vecchio di quello di Maven, una dipendenza con il descrittore di modulo solo per le versioni di Java più recenti restava fuori dal module path, e i test non partivano. Ora Surefire risolve il module path per la versione di Java che esegue davvero i test.',
    },
  },
  {
    repo: 'econ-ark/HARK',
    number: 1950,
    fallback: { title: 'Draw MarkovProcess\'s iid transitions with one call to the RNG', state: 'merged', stars: 409 },
    summary: {
      en: 'Simulating agents that switch between Markov states drew each agent\'s next state with a separate random-number call, which made a 10,000-agent simulation take about 20 seconds. The draws now happen in one batch, about 30 times faster overall, and give exactly the same numbers as before.',
      it: 'Nelle simulazioni con agenti che passano da uno stato di Markov all\'altro, lo stato successivo di ogni agente veniva estratto con una chiamata separata al generatore casuale, e una simulazione con 10.000 agenti richiedeva circa 20 secondi. Ora le estrazioni avvengono in un solo blocco, circa 30 volte più veloce nel complesso, con esattamente gli stessi numeri di prima.',
    },
  },
  {
    repo: 'kubevela/kubevela',
    number: 8093,
    fallback: { title: 'Fix(apply): count the last-applied time as written in the size check', state: 'merged', stars: 7943 },
    summary: {
      en: 'Before saving the last-applied record used for three-way diffs, KubeVela checked whether it fit under the annotation limit, but counted the timestamp beside it as 25 bytes when it is 20 in UTC. Objects just under the limit lost their record for no reason; the check now counts the timestamp as it is written.',
      it: 'Prima di salvare il record last-applied usato per i diff a tre vie, KubeVela controllava che stesse sotto il limite delle annotazioni, ma contava il timestamp accanto come 25 byte quando in UTC sono 20. Gli oggetti appena sotto il limite perdevano il record senza motivo; ora il controllo conta il timestamp come viene scritto.',
    },
  },
  {
    repo: 'repowise-dev/repowise',
    number: 7870,
    fallback: { title: 'fix(calls): let the receiver pick a Kotlin extension declared in several files', state: 'merged', stars: 8667 },
    summary: {
      en: 'A Kotlin import of a name declared in several files of a package kept only the first file, so a call to the extension for another receiver got no edge in the call graph. The import now keeps every file and the receiver picks the right one; when two fit, the call stays unresolved.',
      it: "Un import Kotlin di un nome dichiarato in più file di un pacchetto teneva solo il primo file, quindi una chiamata all'extension di un altro receiver restava senza arco nel grafo delle chiamate. Ora l'import tiene tutti i file e sceglie il receiver giusto; se ne vanno bene due, la chiamata resta irrisolta.",
    },
  },
  {
    repo: 'neilotoole/sq',
    number: 2111,
    fallback: { title: 'Keep a percent-escaped Databricks host escaped when classifying', state: 'merged', stars: 2589 },
    summary: {
      en: 'sq rewrote a Databricks location in canonical form with the host decoded, so a percent-escaped host lost one level of escaping each time it was read back, and a third pass failed. The host is now escaped again, so reading the canonical form returns the same location.',
      it: "sq riscriveva una location Databricks in forma canonica con l'host decodificato, quindi un host con escape percentuale perdeva un livello di escape a ogni rilettura, e al terzo passaggio falliva. Ora l'host viene riescapato e rileggere la forma canonica dà la stessa location.",
    },
  },
  {
    repo: 'study8677/awesome-architecture',
    number: 76,
    fallback: { title: "fix(search): don't open a result while Enter confirms IME text", state: 'merged', stars: 2631 },
    summary: {
      en: 'In the site search, the Enter that confirms a character with a Chinese input method also opened the first result. Enter now waits until the input method has finished composing.',
      it: "Nella ricerca del sito, l'Invio che conferma un carattere con un metodo di input cinese apriva anche il primo risultato. Ora l'Invio aspetta che il metodo di input abbia finito di comporre.",
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 11611,
    fallback: { title: 'fix(web): keep attachment uploads open until the worker finishes', state: 'merged', stars: 9872 },
    summary: {
      en: 'When the browser disconnected during an attachment preview, the server closed the uploaded files while a background worker was still reading them. The worker now keeps them open until it is done and then closes them itself.',
      it: "Se il browser si disconnetteva durante l'anteprima di un allegato, il server chiudeva i file caricati mentre un processo in background li stava ancora leggendo. Ora i file restano aperti finché la lettura non è finita, e poi vengono chiusi.",
    },
  },
  {
    repo: 'FPGA-Research/FABulous',
    number: 1317,
    fallback: { title: 'fix: leave UserCLK out of the top wrapper when it is disabled', state: 'open', stars: 326 },
    summary: {
      en: 'With the user clock disabled, the generated top wrapper still connected a clock port the FPGA fabric no longer had, so the design did not elaborate. The wrapper now leaves that connection out.',
      it: "Con il clock utente disattivato, il modulo principale generato collegava comunque una porta di clock che l'FPGA non aveva più, e il progetto non si compilava. Ora quel collegamento viene omesso.",
    },
  },
  {
    repo: 'FPGA-Research/FABulous',
    number: 1318,
    fallback: { title: 'fix: configure the border rows in the top wrapper when they hold config bits', state: 'open', stars: 326 },
    summary: {
      en: 'When the top or bottom row of the FPGA fabric needed configuration, the generated top wrapper skipped it while the bitstream included it, so the configuration did not load correctly. Both now follow the same rule.',
      it: "Quando la prima o l'ultima riga dell'FPGA andava configurata, il modulo principale generato la saltava mentre il bitstream la includeva, e la configurazione non veniva caricata correttamente. Ora seguono la stessa regola.",
    },
  },
  {
    repo: 'lfnovo/esperanto',
    number: 479,
    fallback: { title: 'docs: align provider matrices with the registry', state: 'merged', stars: 231 },
    summary: {
      en: 'The provider tables said some capabilities were missing when the library already had them, such as text-to-speech for Mistral. They now match the code, and a test fails if they drift apart again.',
      it: 'Le tabelle dei fornitori davano per mancanti funzioni che la libreria aveva già, come la sintesi vocale di Mistral. Ora corrispondono al codice, e un test fallisce se tornano a divergere.',
    },
  },
  {
    repo: 'lfnovo/esperanto',
    number: 480,
    fallback: { title: 'docs: make examples match the code', state: 'merged', stars: 231 },
    summary: {
      en: 'Many examples in the docs failed when copied, because they used imports and return values that do not exist. They now match the code, and a test runs every import shown in the docs.',
      it: "Molti esempi della documentazione davano errore se copiati, perché usavano import e valori di ritorno inesistenti. Ora corrispondono al codice, e un test esegue ogni import mostrato nella documentazione.",
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 1061,
    fallback: { title: 'fix(servicebus): refuse entity names longer than Azure allows', state: 'merged', stars: 996 },
    summary: {
      en: 'The Azure emulator accepted Service Bus names of any length, so a rule that worked locally could be refused by the real service. It now applies Azure’s limits: 50 characters for rules and subscriptions, 260 for queues and topics.',
      it: 'L’emulatore Azure accettava nomi Service Bus di qualsiasi lunghezza, così una regola che funzionava in locale poteva essere rifiutata dal servizio vero. Ora applica i limiti di Azure: 50 caratteri per regole e sottoscrizioni, 260 per code e topic.',
    },
  },
  {
    repo: 'ArcadeData/arcadedb',
    number: 15896,
    fallback: { title: 'fix(#15894): lazy load repositions the buffer when a read listener returns the same record', state: 'merged', stars: 1317 },
    summary: {
      en: 'When a listener read a property while a document was being loaded, the first value the application asked for came back empty even though it was stored. The first read is now correct.',
      it: 'Se un listener leggeva una proprietà mentre un documento veniva caricato, il primo valore chiesto dall’applicazione tornava vuoto anche se era salvato. Ora la prima lettura è corretta.',
    },
  },
  {
    repo: 'floci-io/floci-gcp',
    number: 1050,
    fallback: { title: 'fix(lifecycle): log why startup failed before shutting down', state: 'merged', stars: 616 },
    summary: {
      en: 'When the Google Cloud emulator could not start, for example because of a mistake in its startup file, it sometimes closed without saying why. The reason is now written to the log before it shuts down.',
      it: 'Quando l’emulatore di Google Cloud non riusciva a partire, per esempio per un errore nel file di avvio, a volte si chiudeva senza dire perché. Ora il motivo viene scritto nel log prima dell’arresto.',
    },
  },
  {
    repo: 'web-fragments/web-fragments',
    number: 494,
    fallback: { title: 'fix(reframed): support the is option of createElement() in fragments', state: 'merged', stars: 500 },
    summary: {
      en: 'Web Fragments runs independent apps inside one page. An app that extended a built-in element, such as a button, got a plain one back, or the one of the page around it. It now gets its own.',
      it: 'Web Fragments fa girare app indipendenti nella stessa pagina. Un’app che estendeva un elemento del browser, per esempio un pulsante, ne riceveva uno normale o quello della pagina che la ospita. Ora riceve il proprio.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7209,
    fallback: { title: '[bugfix] Look for the legacy root controller in the base directory', state: 'merged', stars: 474 },
    summary: {
      en: 'eXist-db sends web requests through a controller file. The main one was only found for the home page when it had its older name, controller.xql, so every other address without its own controller skipped it. It is now found for those too.',
      it: 'eXist-db fa passare le richieste web da un file controller. Quello principale, se aveva il vecchio nome controller.xql, veniva trovato solo per la pagina iniziale, e gli altri indirizzi senza un proprio controller lo saltavano. Ora viene trovato anche per quelli.',
    },
  },
  {
    repo: 'floci-io/floci-az',
    number: 1069,
    fallback: { title: 'fix(keyvault): name the called host\'s domain in the challenge of a local vault', state: 'merged', stars: 1010 },
    summary: {
      en: 'Apps could reach a secret vault in the Azure emulator by a local name only after switching off a safety check in Microsoft\'s libraries. The emulator now answers with the name that was called, and its certificate covers it, so the check can stay on.',
      it: 'Un\'app poteva usare un archivio di segreti dell\'emulatore di Azure con un nome locale solo disattivando un controllo di sicurezza delle librerie Microsoft. Ora l\'emulatore risponde con il nome chiamato e il suo certificato lo comprende, quindi il controllo può restare attivo.',
    },
  },
  {
    repo: 'TurboDocx/html-to-docx',
    number: 308,
    fallback: { title: 'fix(table): keep the text of blocks in a <div> in a table cell', state: 'open', stars: 240 },
    summary: {
      en: 'When a web page was turned into a Word file, paragraphs, lists and headings grouped inside a table cell disappeared without any warning. They now all show up in the document, in the right order.',
      it: 'Trasformando una pagina web in un file Word, i paragrafi, gli elenchi e i titoli raggruppati dentro la cella di una tabella sparivano senza alcun avviso. Ora compaiono tutti nel documento, nell\'ordine giusto.',
    },
  },
  {
    repo: 'DresdenGman/EPSILON-trading-simulator',
    number: 61,
    fallback: { title: 'fix(cli): reject unknown options, missing values and extra files', state: 'merged', stars: 293 },
    summary: {
      en: 'This tool tests whether a trading strategy really holds up, and can block a release when it does not. A typo in the command used to switch that check off silently. Now it stops with a clear error.',
      it: 'Questo strumento verifica se una strategia di trading regge davvero e può bloccare una pubblicazione quando non regge. Un errore di battitura nel comando disattivava il controllo senza dirlo. Ora si ferma con un errore chiaro.',
    },
  },
  {
    repo: 'igerber/diff-diff',
    number: 1157,
    fallback: { title: 'fix(dml): zero-weight PSUs no longer count for the cross-fitting folds', state: 'merged', stars: 420 },
    summary: {
      en: 'This library measures whether a policy or a change really had an effect. With survey data, if one whole group of people had no answers, the calculation could stop with an unclear error. Now it uses the groups that do have data.',
      it: 'Questa libreria misura se una politica o un cambiamento ha avuto davvero un effetto. Con i dati dei sondaggi, se un intero gruppo di persone non aveva risposte, il calcolo poteva fermarsi con un errore poco chiaro. Ora usa i gruppi che hanno dati.',
    },
  },
  {
    repo: 'igerber/diff-diff',
    number: 1159,
    fallback: { title: 'fix(survey): cluster= warns about a single-cluster stratum, as psu= does', state: 'merged', stars: 420 },
    summary: {
      en: 'When a part of the survey data was too small to be used, this library left it out of the margin of error without saying so. Now it always tells you.',
      it: 'Quando una parte dei dati di un sondaggio era troppo piccola per essere usata, questa libreria la escludeva dal margine di errore senza dirlo. Ora avvisa sempre.',
    },
  },
  {
    repo: 'casid/jte',
    number: 616,
    fallback: { title: 'Fix unnamed template parameters that contain =', state: 'merged', stars: 1153 },
    summary: {
      en: 'This tool builds web pages from reusable pieces. Passing a small bit of page with an equals sign in it, such as a colored label, stopped everything with a confusing error. Now it just works.',
      it: 'Questo strumento costruisce pagine web a partire da pezzi riutilizzabili. Se si passava un pezzetto di pagina che conteneva un segno di uguale, come un\'etichetta colorata, tutto si fermava con un errore poco chiaro. Ora funziona.',
    },
  },
  {
    repo: 'ustaxes/UsTaxes',
    number: 2804,
    fallback: { title: 'Fix EIC values for Y2020-Y2024', state: 'merged', stars: 1696 },
    summary: {
      en: 'This app fills in US tax returns. For the years 2020 to 2024 it got a tax credit for low-income workers wrong, sometimes by thousands of dollars. The amounts now match the official tables.',
      it: 'Questa app compila la dichiarazione dei redditi americana. Per gli anni dal 2020 al 2024 sbagliava un credito fiscale per chi ha redditi bassi, a volte di migliaia di dollari. Ora gli importi coincidono con le tabelle ufficiali.',
    },
  },
  {
    repo: 'matsim-org/matsim-libs',
    number: 5393,
    fallback: { title: 'fix(core): set config and iteration number on modules from installOverridingQSimModule', state: 'open', stars: 659 },
    summary: {
      en: 'This tool simulates how thousands of people move around a city. One of the ways to plug in your own rules did not receive the simulation settings, so the run stopped with an error. Now it gets them like all the others.',
      it: 'Questo strumento simula come si spostano migliaia di persone in una città. Uno dei modi per aggiungere regole proprie non riceveva le impostazioni della simulazione, che si fermava con un errore. Ora le riceve come tutti gli altri.',
    },
  },
  {
    repo: 'UniversalMediaServer/UniversalMediaServer',
    number: 6608,
    fallback: { title: 'Fix range requests for converted images', state: 'open', stars: 2691 },
    summary: {
      en: 'This program sends photos, music and videos from your computer to the TV. When it converted a photo, some players received it cut off at the bottom or could not open it. Now the whole photo arrives.',
      it: 'Questo programma manda foto, musica e video dal computer alla TV. Quando convertiva una foto, alcuni lettori la ricevevano tagliata in basso o non riuscivano ad aprirla. Ora arriva intera.',
    },
  },
  {
    repo: 'LearningCircuit/local-deep-research',
    number: 11966,
    fallback: { title: 'fix(zotero): count the auto-sync interval from the last sync', state: 'open', stars: 9896 },
    summary: {
      en: 'This research tool can copy your Zotero library by itself every few days. The wait started over each time you signed in, so with long intervals the copy never happened. Now it counts from the last copy.',
      it: 'Questo strumento di ricerca può copiare da solo la tua libreria Zotero ogni tot giorni. L\'attesa ripartiva da zero a ogni accesso, quindi con intervalli lunghi la copia non avveniva mai. Ora si conta dall\'ultima copia.',
    },
  },
  {
    repo: 'gptme/gptme',
    number: 7446,
    fallback: { title: "fix(cli): GPTME_MODEL no longer replaces a resumed conversation's saved model", state: 'merged', stars: 4591 },
    summary: {
      en: 'This is an AI assistant for the terminal. One of its settings changed the AI model of every old conversation you reopened, for good. Now each conversation keeps its own.',
      it: 'Questo è un assistente AI per il terminale. Una sua impostazione cambiava per sempre il modello di ogni vecchia conversazione che riaprivi. Ora ogni conversazione tiene il suo.',
    },
  },
  {
    repo: 'gptme/gptme',
    number: 7448,
    fallback: { title: "fix(cli): a resumed conversation uses its own workspace's gptme.toml", state: 'merged', stars: 4591 },
    summary: {
      en: 'If you reopened a conversation of this AI assistant from another folder, it used the settings of that folder instead of the project it was working on. Now it uses the right ones.',
      it: 'Se riaprivi una conversazione di questo assistente AI da un\'altra cartella, usava le impostazioni di quella cartella e non del progetto su cui stava lavorando. Ora usa quelle giuste.',
    },
  },
  {
    repo: 'mucommander/mucommander',
    number: 1559,
    fallback: { title: "fix #1527: don't block when opening a named pipe for reading", state: 'merged', stars: 1300 },
    summary: {
      en: 'This file manager froze when you copied or opened a special kind of Linux and Mac file that never finishes loading. Now it shows an error, and you can skip that file and copy the rest.',
      it: 'Questo gestore di file si bloccava quando copiavi o aprivi un tipo speciale di file di Linux e Mac che non finisce mai di caricarsi. Ora mostra un errore, e puoi saltare quel file e copiare gli altri.',
    },
  },
  {
    repo: 'igerber/diff-diff',
    number: 1299,
    fallback: { title: 'fix(bacon, lwdid, prep): warn when every unit misses the same number of periods', state: 'merged', stars: 420 },
    summary: {
      en: 'This library measures whether a policy or a change really had an effect. It warns you when some data is missing, but not when everyone was missing the same amount. Now it warns you then too.',
      it: 'Questa libreria misura se una politica o un cambiamento ha avuto davvero un effetto. Avvisa quando mancano dei dati, ma non lo faceva se a tutti ne mancava la stessa quantità. Ora avvisa anche in quel caso.',
    },
  },
  {
    repo: 'AppliedEnergistics/Applied-Energistics-2',
    number: 9162,
    fallback: { title: 'Fix stock amounts overflowing when an external storage reports Long.MAX_VALUE', state: 'open', stars: 1863 },
    summary: {
      en: 'This Minecraft mod stores items and liquids in one network and crafts things for you. If you connected an endless water source, the total could become negative and the mod thought there was no water. Now it counts it correctly.',
      it: 'Questa mod di Minecraft raccoglie oggetti e liquidi in una sola rete e costruisce le cose al posto tuo. Se collegavi una fonte d\'acqua infinita, il totale poteva diventare negativo e la mod credeva che l\'acqua mancasse. Ora la conta nel modo giusto.',
    },
  },
  {
    repo: 'sepinf-inc/IPED',
    number: 3348,
    fallback: { title: 'Close the standard input of external tools after sending the file (#3340)', state: 'merged', stars: 3148 },
    summary: {
      en: 'The police use this program to search seized computers for evidence. You can add your own tools to read more kinds of files, but some of them kept waiting because nobody told them the file was over. Now they do get told.',
      it: 'La polizia usa questo programma per cercare prove nei computer sequestrati. Puoi aggiungere altri strumenti per leggere più tipi di file, ma alcuni restavano in attesa perché nessuno diceva loro che il file era finito. Ora lo sanno.',
    },
  },
  {
    repo: 'malloydata/malloy',
    number: 3390,
    fallback: { title: 'SQL Server: NULL sorts last in ascending order', state: 'open', stars: 2648 },
    summary: {
      en: 'Malloy is a language for asking questions to databases. When you sorted a list on SQL Server, the empty values came first, so a short list could leave out the real ones. Now the empty values go to the end.',
      it: 'Malloy è un linguaggio per fare domande ai database. Quando ordinavi un elenco su SQL Server, i valori vuoti finivano in cima, e un elenco corto poteva lasciare fuori quelli veri. Ora i valori vuoti vanno in fondo.',
    },
  },
  {
    repo: 'DSheirer/sdrtrunk',
    number: 3103,
    fallback: { title: '#3022 Clone an alias with its Listen priority', state: 'open', stars: 2291 },
    summary: {
      en: 'Cloning an alias kept its record and follow settings but not its listening priority, so the clone of a muted alias could be heard again. The clone now has the same priority as the original.',
      it: 'Clonando un alias si conservavano le impostazioni di registrazione e di inseguimento ma non la priorità di ascolto, così il clone di un alias silenziato si sentiva di nuovo. Ora il clone ha la stessa priorità dell\'originale.',
    },
  },
  {
    repo: 'chocoteam/choco-solver',
    number: 1327,
    fallback: { title: 'Fix FlatZinc lex2 and strict_lex2 ignoring the columns', state: 'open', stars: 784 },
    summary: {
      en: 'A rule that keeps the rows and columns of a table in order only checked the rows, and it read every table as a square. The solver could accept wrong answers and reject right ones. It now checks both, on tables of any shape.',
      it: 'Una regola che tiene in ordine le righe e le colonne di una tabella controllava solo le righe, e leggeva ogni tabella come quadrata. Il risolutore poteva accettare risposte sbagliate e scartarne di giuste. Ora controlla entrambe, su tabelle di qualsiasi forma.',
    },
  },
  {
    repo: 'apache/nullaway',
    number: 2300,
    fallback: { title: 'Check @Nullable type arguments that have type arguments of their own', state: 'open', stars: 4158 },
    summary: {
      en: 'NullAway finds places in Java code where a missing value could crash the program. It warned about a possibly empty text where none is allowed, but not about a possibly empty list of texts. Now it warns about both.',
      it: 'NullAway trova i punti del codice Java in cui un valore mancante può far bloccare il programma. Avvisava per un testo che poteva mancare dove non è permesso, ma non per una lista di testi. Ora avvisa in entrambi i casi.',
    },
  },
  {
    repo: 'kepano/defuddle',
    number: 632,
    fallback: { title: 'Markdown: Match embeds by host', state: 'open', stars: 10609 },
    summary: {
      en: 'Defuddle takes a web page and keeps only the article. Pictures stored on Dropbox or Xbox went missing, because it read "dropbox.com" as "x.com" and thought they were tweets. Now it checks the whole site name.',
      it: 'Defuddle prende una pagina web e tiene solo l\'articolo. Le immagini ospitate su Dropbox o Xbox sparivano, perché leggeva "dropbox.com" come "x.com" e le credeva dei tweet. Ora controlla il nome intero del sito.',
    },
  },
  {
    repo: 'igerber/diff-diff',
    number: 1348,
    fallback: { title: 'fix(synthetic_control): leave_one_out() keeps integer donor ids', state: 'merged', stars: 425 },
    summary: {
      en: 'diff-diff measures the effect of a change, such as a new law, by comparing who had it with who did not. One of its tables turned whole-number ids into decimals, and very large ids got mixed up. Now the ids stay as they are.',
      it: 'diff-diff misura l\'effetto di un cambiamento, per esempio una nuova legge, confrontando chi l\'ha avuto con chi no. Una sua tabella trasformava i codici interi in numeri con la virgola, e quelli molto grandi si confondevano. Ora i codici restano come sono.',
    },
  },
  {
    repo: 'quint-co/quint',
    number: 2163,
    fallback: { title: 'Fix the stack overflow when hovering over generic types', state: 'open', stars: 2465 },
    summary: {
      en: 'Quint is a language for describing how a system should behave and checking it for mistakes. In VS Code, pointing at some definitions showed an error instead of their type. Now the type shows up.',
      it: 'Quint è un linguaggio per descrivere come deve comportarsi un sistema e cercarne gli errori. In VS Code, passando il mouse su alcune definizioni compariva un errore invece del loro tipo. Ora il tipo si vede.',
    },
  },
  {
    repo: 'modem-dev/hunk',
    number: 1574,
    fallback: { title: 'Step keyboard selections line by line in unified view', state: 'open', stars: 10109 },
    summary: {
      en: 'Hunk shows code changes in the terminal. Selecting lines with the keyboard skipped the line right below a removed one, so you could not pick just the old line and its replacement. Now it moves one line at a time.',
      it: 'Hunk mostra le modifiche al codice nel terminale. Selezionando le righe da tastiera, quella subito sotto una riga rimossa veniva saltata, e non si potevano scegliere solo la riga vecchia e la sua sostituta. Ora si muove una riga alla volta.',
    },
  },
  {
    repo: 'duriantaco/skylos',
    number: 1451,
    fallback: { title: 'Keep private methods that a subclass calls through self', state: 'merged', stars: 1025 },
    summary: {
      en: 'Skylos looks for code that nobody uses any more. When two classes had an internal function with the same name, it could call both unused even though they were in use. Now it works out which one each call reaches.',
      it: 'Skylos cerca il codice che nessuno usa più. Se due classi avevano una funzione interna con lo stesso nome, poteva dire che erano inutili tutte e due anche se venivano usate. Ora capisce quale delle due raggiunge ogni chiamata.',
    },
  },
  {
    repo: 'JulianKemmerer/PipelineC',
    number: 490,
    fallback: { title: 'Give a struct field left out of the constructor a 0 in native simulation', state: 'merged', stars: 758 },
    summary: {
      en: 'PipelineC lets you design chips in Python and try them in a simulator before building them. If you left out a value, the real circuit used zero but the simulator stopped with an error. Now both use zero.',
      it: 'PipelineC permette di progettare chip in Python e di provarli in un simulatore prima di costruirli. Se si tralasciava un valore, il circuito vero usava zero mentre il simulatore si fermava con un errore. Ora usano zero tutti e due.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7245,
    fallback: { title: '[bugfix] Keep the declaration of a bound external variable', state: 'merged', stars: 475 },
    summary: {
      en: 'eXist-db keeps queries ready so it can run them again. If the first run passed a value and a later one did not, the later one failed. Now it uses the default value.',
      it: 'eXist-db tiene pronte le query per poterle rieseguire. Se la prima esecuzione passava un valore e una successiva no, quella successiva falliva. Ora usa il valore predefinito.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7246,
    fallback: { title: '[bugfix] Do not inline module variables past their declaration', state: 'merged', stars: 475 },
    summary: {
      en: 'To go faster, eXist-db copied the value of a variable from a shared file straight into the query. It skipped the check on its type and ignored a value passed from outside. Now it copies only when nothing is lost.',
      it: 'Per andare più veloce, eXist-db copiava il valore di una variabile da un file condiviso direttamente nella query. Saltava il controllo sul tipo e ignorava un valore passato da fuori. Ora copia solo quando non si perde nulla.',
    },
  },
  {
    repo: 'pschanely/CrossHair',
    number: 834,
    fallback: { title: 'Fix regex boundaries at symbolic string edges', state: 'merged', stars: 1402 },
    summary: {
      en: 'CrossHair looks for mistakes in Python programs by trying many possible inputs. Some text searches gave a wrong answer at the start or end of a text, so it could miss a mistake. Now they answer like Python does.',
      it: 'CrossHair cerca errori nei programmi Python provando tanti dati possibili. Alcune ricerche nel testo davano una risposta sbagliata all’inizio o alla fine, quindi poteva sfuggirgli un errore. Ora rispondono come Python.',
    },
  },
  {
    repo: 'pschanely/CrossHair',
    number: 835,
    fallback: { title: 'Match CPython in regex character classes', state: 'open', stars: 1402 },
    summary: {
      en: 'When a text search ignored upper and lower case, CrossHair got some letters wrong: a Japanese letter did not even match itself. Now it asks Python which letters match, so the two always agree.',
      it: 'Quando una ricerca nel testo ignorava maiuscole e minuscole, CrossHair sbagliava alcune lettere: una lettera giapponese non corrispondeva nemmeno a se stessa. Ora chiede a Python quali lettere valgono, così i due vanno d’accordo.',
    },
  },
  {
    repo: 'mrwogu/promptscript',
    number: 1494,
    fallback: { title: 'Do not warn about the short AGENTS.md of github', state: 'merged', stars: 327 },
    summary: {
      en: 'PromptScript writes the instruction files of many AI coding tools from one source. With GitHub Copilot and another tool together it always warned about a conflict, even though nothing was lost. Now it warns only when something really is.',
      it: 'PromptScript scrive da un’unica fonte i file di istruzioni di tanti strumenti AI per programmare. Con GitHub Copilot e un altro strumento insieme segnalava sempre un conflitto, anche se non si perdeva nulla. Ora avvisa solo quando serve.',
    },
  },
  {
    repo: 'mrwogu/promptscript',
    number: 1528,
    fallback: { title: 'Do not warn when another target keeps the same main file', state: 'merged', stars: 327 },
    summary: {
      en: 'A follow-up to the fix above: when two tools shared exactly the same instruction file, the conflict warning could still show up, depending on the order of the tools. Now it looks at the text and not at which tool wrote it.',
      it: 'Seguito della correzione qui sopra: quando due strumenti avevano lo stesso identico file di istruzioni, l’avviso di conflitto poteva ancora comparire, a seconda dell’ordine degli strumenti. Ora guarda il testo e non quale strumento lo ha scritto.',
    },
  },
  {
    repo: 'JSQLParser/JSqlParser',
    number: 3100,
    fallback: { title: 'Report an out-of-range type scale as a parse error', state: 'open', stars: 5995 },
    summary: {
      en: 'JSqlParser is the Java library many programs use to read SQL queries. A column type with an impossibly large number, as in DECIMAL(12, 2147483648), made it crash with an internal error. Now it reports a normal syntax error and says where it is.',
      it: 'JSqlParser è la libreria Java che molti programmi usano per leggere le query SQL. Un tipo di colonna con un numero troppo grande, come DECIMAL(12, 2147483648), la mandava in errore interno. Ora segnala un normale errore di sintassi e dice dove si trova.',
    },
  },
  {
    repo: 'deluge-torrent/deluge',
    number: 4044,
    fallback: { title: 'Keep skipped files skipped with first/last priority', state: 'merged', stars: 1828 },
    summary: {
      en: 'Deluge is a BitTorrent client. If you asked it to fetch the start and end of each file first, it could also download the files you had told it to skip: one user found 95 GB of them. Now skipped files stay skipped.',
      it: 'Deluge è un client BitTorrent. Se gli chiedevi di scaricare prima l’inizio e la fine di ogni file, poteva scaricare anche i file che avevi detto di saltare: un utente se ne è trovati 95 GB. Ora i file saltati restano saltati.',
    },
  },
  {
    repo: 'remotestorage/remotestorage.js',
    number: 1479,
    fallback: { title: 'Keep the local change when a PUT is answered with 404', state: 'open', stars: 2434 },
    summary: {
      en: 'remoteStorage lets web apps save your data on a server you choose. If that server answered “not found” while saving, the app believed the document was safe and never sent it again. Now it keeps the change, reports the error and tries again.',
      it: 'remoteStorage permette alle app web di salvare i tuoi dati su un server scelto da te. Se il server rispondeva “non trovato” durante il salvataggio, l’app credeva che il documento fosse al sicuro e non lo inviava più. Ora conserva la modifica, segnala l’errore e riprova.',
    },
  },
  {
    repo: 'artiofix/artio',
    number: 626,
    fallback: { title: 'Fix sessions missed when a library reconnects after a timeout', state: 'open', stars: 369 },
    summary: {
      en: 'Artio connects trading systems over FIX, the messaging standard banks and exchanges use. When a program came back after losing contact with it, only some of its sessions were told they had been taken away. Now every one is.',
      it: 'Artio collega i sistemi di trading tramite FIX, lo standard di messaggi usato da banche e borse. Quando un programma tornava dopo aver perso il contatto, solo alcune delle sue sessioni venivano avvisate di non essere più sue. Ora lo sono tutte.',
    },
  },
  {
    repo: 'generaltranslation/gt',
    number: 3472,
    fallback: { title: 'Warn when v11 Plural props or Branch are dropped', state: 'open', stars: 1120 },
    summary: {
      en: 'General Translation translates web apps. After a big update, text written the old way, such as the singular form of a sentence, was left out of the translations without a word. Now the tools say which text is left out and how to fix it.',
      it: 'General Translation traduce le app web. Dopo un grosso aggiornamento, i testi scritti alla vecchia maniera, come la forma singolare di una frase, restavano fuori dalle traduzioni senza dire niente. Ora gli strumenti dicono quali testi restano fuori e come correggerli.',
    },
  },
  {
    repo: 'JulianKemmerer/PipelineC',
    number: 497,
    fallback: { title: 'Write enum members, strings and unwritten locals back as source in AUTO', state: 'open', stars: 758 },
    summary: {
      en: 'PipelineC can rewrite a part of a chip to make it smaller or faster. That stopped with an error if the part used a named option, a piece of text or a value not filled in completely. Now all three work.',
      it: 'PipelineC può riscrivere una parte di un chip per renderla più piccola o più veloce. Si fermava con un errore se quella parte usava un’opzione con un nome, un testo o un valore non compilato del tutto. Ora funzionano tutti e tre.',
    },
  },
  {
    repo: 'eXist-db/exist',
    number: 7259,
    fallback: { title: '[bugfix] Follow the value of an external variable in a predicate', state: 'open', stars: 475 },
    summary: {
      en: 'eXist-db keeps queries ready so it can run them again. A query first run with a number and then with a piece of text stopped with an error, and in some cases it gave a wrong answer without saying so. Now each run uses its own value.',
      it: 'eXist-db tiene pronte le query per poterle rieseguire. Una query eseguita prima con un numero e poi con un testo si fermava con un errore, e in certi casi dava una risposta sbagliata senza dirlo. Ora ogni esecuzione usa il proprio valore.',
    },
  },
  {
    repo: 'ThreatDefence/agentic-attack-detections',
    number: 188,
    fallback: { title: 'strace2events: keep the parent after a second execve', state: 'open', stars: 2634 },
    summary: {
      en: 'This project helps spot attacks run by AI agents. One of its tools lists which program started which, from a recording. If a program replaced itself with another one, the tool said it had started itself. Now it names the program that really started it.',
      it: 'Questo progetto aiuta a riconoscere gli attacchi fatti da agenti AI. Un suo strumento elenca quale programma ha avviato quale, partendo da una registrazione. Se un programma si sostituiva con un altro, lo strumento diceva che si era avviato da solo. Ora indica il programma che lo ha avviato davvero.',
    },
  },
]
