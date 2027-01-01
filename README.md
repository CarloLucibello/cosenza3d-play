# Cosenza3d

[Gioca a Cosenza3d nel browser](https://www.cosenza3d.it/)

Questo repository pubblica il gioco. Il codice e il modello 3D della città sono in [Cosenza3d](https://github.com/CarloLucibello/Cosenza3d).

## Come si pubblica

Circa ogni 15 minuti il workflow [Pubblica il gioco](.github/workflows/pubblica.yml) confronta il ramo `main` del codice con l’ultima pubblicazione. Se è cambiato lo costruisce e lo pubblica su GitHub Pages, poi avvisa chi ha contribuito. Ogni pubblicazione lascia un commit vuoto con l’etichetta `v0.0.N`, dove N è il numero del commit di questo repository.

```sh
gh workflow run pubblica.yml -R CarloLucibello/cosenza3d-play
gh workflow run pubblica.yml -R CarloLucibello/cosenza3d-play -f forza=true
```

La seconda forma ripubblica anche senza novità, per esempio dopo aver cambiato una variabile.

- **Errori.** I log sono pubblici e dicono solo quale passo è fallito. Per capire perché, riproduci il passo in locale dal repository del codice.
- **Commit che non si costruisce.** Riceve l’etichetta `fallito-<commit>` e non viene ritentato, salvo con `forza=true`.
- **Workflow sospeso.** Dopo 60 giorni senza attività nel repository GitHub spegne i workflow programmati: si riattivano dalla scheda **Actions**.

## Controllo della raccolta

Ogni sei ore il workflow [Controlla la raccolta](.github/workflows/controlla-raccolta.yml) interroga il database e la funzione delle foto, così Supabase non sospende il progetto per inattività, e riprova le email di avviso non partite. Fallisce anche se l’ultimo backup registrato ha più di 48 ore.

```sh
gh workflow run controlla-raccolta.yml -R CarloLucibello/cosenza3d-play
```

## Che cosa serve

| Tipo | Nome |
|---|---|
| Secret | `COSENZA3D_SOURCE_DEPLOY_KEY`: chiave SSH di deploy del repository del codice, in sola lettura |
| Variabili | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROVIDERS`, `VITE_PRIVACY_BASI`, `VITE_PRIVACY_CONSERVAZIONE`, `VITE_PRIVACY_FORNITORI`, `VITE_PRIVACY_TRASFERIMENTI` |
| Variabili facoltative | `VITE_TURNSTILE_SITE_KEY`, `RACCOLTA_ULTIMO_BACKUP` (la scrive la copia giornaliera) |

Finché mancano il secret o `VITE_SUPABASE_PUBLISHABLE_KEY` il workflow non pubblica nulla.
