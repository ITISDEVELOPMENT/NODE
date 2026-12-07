# API Queen Bee

## TP 5 - Réponses aux questions

### 1. Temps dans chaque mode

- Ligne à ligne : environ 23 secondes
- Par lot : environ 0,2 seconde

En ligne à ligne, on envoie 4800 requêtes et chacune est validée une par une. En lot, on n'envoie que quelques grosses requêtes et on valide tout une seule fois à la fin, donc c'est beaucoup plus rapide.

### 2. Si la 2001e mesure plante

En ligne à ligne, les 2000 premières mesures restent en base parce qu'elles sont déjà validées. En lot, tout est annulé avec le ROLLBACK, donc il ne reste rien.

### 3. Pourquoi pool.connect() au lieu de pool.query()

Pour une transaction, il faut que le BEGIN, les INSERT et le COMMIT passent tous par la même connexion. Avec pool.query(), chaque requête peut prendre une connexion différente du pool.

### 4. Si client.release() n'était pas dans le finally

En cas d'erreur, la connexion ne serait jamais rendue au pool. Après 10 erreurs, les 10 connexions du pool sont bloquées et l'API ne peut plus faire aucune requête à la base.

## TP 7 - Journal des requêtes interdites

| Requête | Connecté en | Attendu | Obtenu |
| --- | --- | --- | --- |
| GET /api/hives?site_id=CI-AGBO | coord.sn-casa | 403 « Vous n'avez pas accès au site CI-AGBO. » | 403, même message |
| POST /api/hives/SN-CASA-001/measures | api1.sn-casa | 403 « Action réservée aux rôles suivants : admin. » | 403, même message |
| GET /api/hives avec un jeton expiré (JWT_ACCESS_TTL=10s) | gestion | 401 « Jeton d'accès invalide ou expiré. » | 401, même message |
| GET /api/hives avec un jeton modifié | admin | 401 « Jeton d'accès invalide ou expiré. » | 401, même message |

Chaque refus apparaît aussi dans le terminal du serveur, par exemple :

```
[accès refusé] 403 GET /api/hives?site_id=CI-AGBO ip=::1 utilisateur=440b8e3a-d714-49a3-b2d8-0e2794c81ca4
[accès refusé] 403 POST /api/hives/SN-CASA-001/measures ip=::1 utilisateur=7a74db1b-c85e-4199-95c2-a6efb1bb0658
[accès refusé] 401 GET /api/hives ip=::1 utilisateur=-
```

## TP 8 - Règle de conflit

J'ai gardé la règle "le serveur l'emporte" : si un appareil envoie une modification avec une version trop ancienne, elle est refusée et l'API renvoie un conflit avec la version actuelle du serveur.
Comme ça, on n'écrase jamais sans le savoir une saisie plus récente faite par quelqu'un d'autre.
C'est ensuite à l'apiculteur de regarder les deux versions et de choisir laquelle garder.
