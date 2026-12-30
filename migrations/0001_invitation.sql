CREATE TABLE rsvps (
  id TEXT PRIMARY KEY NOT NULL,
  full_name TEXT NOT NULL CHECK (length(trim(full_name)) > 0),
  phone TEXT NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count >= 0),
  dietary_restrictions TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE messages (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0),
  message TEXT NOT NULL CHECK (length(trim(message)) > 0),
  message_public INTEGER NOT NULL DEFAULT 0 CHECK (message_public IN (0, 1)),
  moderation_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE INDEX messages_public_feed ON messages(created_at DESC)
  WHERE message_public = 1 AND moderation_status = 'approved';
