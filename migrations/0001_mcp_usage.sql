-- Anonymous MCP usage log. No IPs, prompts, queries, or tool arguments are stored.
CREATE TABLE IF NOT EXISTS mcp_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  created_at TEXT NOT NULL,
  visitor TEXT NOT NULL,
  event TEXT NOT NULL,
  client_name TEXT,
  client_version TEXT,
  tool TEXT
);

CREATE INDEX IF NOT EXISTS idx_mcp_usage_day ON mcp_usage(day);
