-- VisiTap — base D1 « visitap-profils » (espace de modification des clients)
-- Seuls les profils présents dans la table « profiles » sont lus depuis la base ;
-- tous les autres continuent d'être lus depuis config.js.

-- Modifications faites par le client (uniquement les champs autorisés, en JSON).
CREATE TABLE IF NOT EXISTS profiles (
  slug       TEXT PRIMARY KEY,
  data       TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Codes secrets : seule l'empreinte SHA-256 du code est enregistrée, jamais le code en clair.
CREATE TABLE IF NOT EXISTS codes (
  code_hash  TEXT PRIMARY KEY,
  slug       TEXT NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS codes_slug ON codes(slug);

-- Historique : la version précédente est sauvegardée à chaque enregistrement.
CREATE TABLE IF NOT EXISTS history (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  slug     TEXT NOT NULL,
  data     TEXT NOT NULL,
  saved_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS history_slug ON history(slug);

-- Anti-essais : nombre de codes faux par adresse IP sur une fenêtre de 15 minutes.
CREATE TABLE IF NOT EXISTS attempts (
  ip           TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  failures     INTEGER NOT NULL DEFAULT 0
);

-- Questionnaires clients : une ligne par lien (empreinte SHA-256 de la clé), réponses en JSON.
CREATE TABLE IF NOT EXISTS forms (
  key_hash   TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  data       TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
