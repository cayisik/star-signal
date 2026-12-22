#!/usr/bin/env python3
"""Query anonymous MCP usage stats from the star-signal-mcp-usage D1 database."""

import argparse
import datetime as dt
import json
import os
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_DB = "star-signal-mcp-usage"


def extract_rows(payload):
    if isinstance(payload, list):
        rows = []
        for item in payload:
            if not isinstance(item, dict) or "results" not in item:
                raise ValueError("Unexpected wrangler d1 --json output")
            rows.extend(item["results"])
        return rows
    if isinstance(payload, dict) and "results" in payload:
        return payload["results"]
    raise ValueError("Unexpected wrangler d1 --json output")


def run_sql(db, sql):
    cmd = ["npx", "--yes", "wrangler", "d1", "execute", db, "--remote", "--json", "--command", sql]
    env = dict(os.environ)
    env["WRANGLER_HIDE_BANNER"] = "true"
    proc = subprocess.run(cmd, cwd=ROOT, env=env, capture_output=True, text=True)
    if proc.returncode != 0:
        detail = (proc.stderr or proc.stdout).strip()
        raise RuntimeError(f"wrangler d1 execute failed ({proc.returncode}): {detail[:600]}")
    try:
        payload = json.loads(proc.stdout)
    except json.JSONDecodeError as exc:
        raise RuntimeError(f"wrangler d1 execute did not return JSON: {proc.stdout[:300]!r}") from exc
    return extract_rows(payload)


def build_report(days, clients, tools, since, today, days_count):
    lines = [f"Star Signal MCP kullanımı — son {days_count} gün ({since} – {today}, UTC)", ""]
    if not days:
        lines.append("Henüz MCP kullanım kaydı yok.")
        return "\n".join(lines)

    lines.append(f"{'Gün':<11}{'Tekil kişi':>11}{'Initialize':>12}{'Tool çağrısı':>14}")
    total_visitors = total_init = total_tools = 0
    for row in days:
        visitors = int(row.get("visitors") or 0)
        inits = int(row.get("initializes") or 0)
        calls = int(row.get("tool_calls") or 0)
        total_visitors += visitors
        total_init += inits
        total_tools += calls
        lines.append(f"{row.get('day', ''):<11}{visitors:>11}{inits:>12}{calls:>14}")
    lines.append("─" * 48)
    lines.append(f"{'Toplam':<11}{total_visitors:>11}{total_init:>12}{total_tools:>14}")
    lines.append("")

    lines.append("İstemciler (initialize):")
    if clients:
        for row in clients:
            client = row.get("client") or "bilinmiyor"
            version = (row.get("version") or "").strip()
            label = f"{client} {version}".strip()
            lines.append(
                f"  {label} — {int(row.get('sessions') or 0)} oturum, "
                f"{int(row.get('visitor_days') or 0)} ziyaretçi-gün"
            )
    else:
        lines.append("  (kayıt yok)")
    lines.append("")

    lines.append("Tool'lar:")
    if tools:
        for row in tools:
            name = row.get("tool") or "bilinmiyor"
            lines.append(
                f"  {name} — {int(row.get('calls') or 0)} çağrı, "
                f"{int(row.get('visitor_days') or 0)} ziyaretçi-gün"
            )
    else:
        lines.append("  (kayıt yok)")
    lines.append("")
    lines.append('Not: "Tekil kişi" aynı gün içindeki tekil IP tahminidir (günlük tuzlu HMAC).')
    lines.append("Aynı ağdaki kişiler 1 sayılır; günler arasında aynı kişi tekrar sayılır.")
    lines.append("Prompt, sorgu ve tool argümanları saklanmaz.")
    return "\n".join(lines)


def main(argv=None):
    parser = argparse.ArgumentParser(description="Star Signal MCP kullanım özeti (Cloudflare D1)")
    parser.add_argument("--days", type=int, default=7, help="Kaç gün geriye bakılacak (varsayılan: 7)")
    parser.add_argument("--db", default=DEFAULT_DB, help=f"D1 veritabanı adı (varsayılan: {DEFAULT_DB})")
    parser.add_argument("--json", action="store_true", dest="as_json", help="Ham JSON çıktısı")
    args = parser.parse_args(argv)
    if args.days < 1:
        parser.error("--days en az 1 olmalı")

    today = dt.datetime.now(dt.timezone.utc).date()
    since = today - dt.timedelta(days=args.days - 1)
    since_s = since.isoformat()
    today_s = today.isoformat()

    try:
        days = run_sql(
            args.db,
            "SELECT day, COUNT(DISTINCT visitor) AS visitors, "
            "SUM(CASE WHEN event = 'initialize' THEN 1 ELSE 0 END) AS initializes, "
            "SUM(CASE WHEN event = 'tools/call' THEN 1 ELSE 0 END) AS tool_calls "
            f"FROM mcp_usage WHERE day >= '{since_s}' GROUP BY day ORDER BY day ASC",
        )
        clients = run_sql(
            args.db,
            "SELECT COALESCE(NULLIF(client_name, ''), 'bilinmiyor') AS client, "
            "client_version AS version, COUNT(*) AS sessions, "
            "COUNT(DISTINCT visitor) AS visitor_days "
            f"FROM mcp_usage WHERE day >= '{since_s}' AND event = 'initialize' "
            "GROUP BY client, version ORDER BY sessions DESC, client ASC",
        )
        tools = run_sql(
            args.db,
            "SELECT tool, COUNT(*) AS calls, COUNT(DISTINCT visitor) AS visitor_days "
            f"FROM mcp_usage WHERE day >= '{since_s}' AND event = 'tools/call' "
            "GROUP BY tool ORDER BY calls DESC, tool ASC",
        )
    except (RuntimeError, ValueError) as exc:
        print(f"Hata: {exc}", file=sys.stderr)
        return 1

    if args.as_json:
        payload = {
            "since": since_s,
            "today": today_s,
            "days_count": args.days,
            "days": days,
            "clients": clients,
            "tools": tools,
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        print(
            build_report(
                days=days,
                clients=clients,
                tools=tools,
                since=since_s,
                today=today_s,
                days_count=args.days,
            )
        )
    return 0


if __name__ == "__main__":
    sys.exit(main())
