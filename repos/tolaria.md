# tolaria — Markdown dosyalarını Git ile sürümleyen, AI ajanlarına hazır masaüstü bilgi tabanı uygulaması

**Repo:** https://github.com/refactoringhq/tolaria · **Dil:** TypeScript (+Rust/Tauri) · **Lisans:** AGPL-3.0

## Ne işe yarar?
Notlarını diskte düz Markdown dosyası olarak tutan bir masaüstü uygulamasıdır (macOS, Windows, Linux). Her vault bir Git deposudur; commit, push ve geçmiş görüntüleme uygulamanın içindedir. Block editör, wikilink, whiteboard ve yerleşik MCP sunucusu sayesinde Claude Code, Codex CLI, Gemini CLI gibi AI ajanlarıyla doğrudan çalışır. Refactoring.fm yazarı Luca Rossi'nin 10.000+ notluk kendi ikinci beynini yönetmek için geliştirdiği, hesap/subscription gerektirmeyen bir araçtır.

## Kullanım alanları
- Kişisel ikinci beyin / not sistemi (journaling, araştırma notları)
- Şirket dokümantasyonunu AI bağlamı (context) olarak organize etme
- AI ajanların hafıza ve prosedür deposu (OpenClaw/assistant memory)
- Geliştirici ekipleri için Git tabanlı, diff/review edilebilir bilgi tabanı
- Obsidian vault'u olanların alternatif editör olarak kullanması (format uyumlu)

## Avantajlar
- **Files-first + Git-first:** Notlar düz .md; her vault bir Git reposu. Uygulamayı bıraksan da verin aynen kalır, kilitlenme yok.
- **Yerleşik Git istemcisi:** Terminal olmadan commit/push ve not bazında geçmiş görüntüleme.
- **AI entegrasyonu güçlü:** Yerleşik MCP sunucusu; Claude Code, Codex CLI, Gemini CLI, OpenCode, Pi destekleniyor — eklenti kurmaya gerek yok.
- **Ücretsiz, açık kaynak, offline:** Hesap yok, abonelik yok, bulut bağımlılığı yok; Homebrew ile kolay kurulum (macOS), Windows imzalı installer.
- **Modern editör:** Block editör, slash komutları, wikilink autocomplete, whiteboard, PDF önizleme, klavye odaklı tasarım.
- **Çok aktif geliştirme:** Neredeyse her gün commit ve sürüm çıkıyor.

## Dezavantajlar
- **Git bilgisi varsayımı:** "Notlarımı Git ile yöneteceğim" fikri teknik olmayan kullanıcıları ilk adımda eleyebilir.
- **Genç proje (~8 ay):** Henüz olgunlaşmamış; inceleme yazılarında "rough edges" ve küçük bug'lar, AI entegrasyonunun sertleşmeye ihtiyacı olduğu belirtiliyor.
- **Büyük vault performansı:** 1.5k+ notta açılışın ~16 saniye sürdüğü GitHub issue'ları var (#1021); 10k notluk vault'lar için optimizasyon hâlâ sürüyor.
- **Mobil yok:** iOS/Android uygulaması yok; telefonda erişim Working Copy/GitJournal gibi üçüncü parti araçlara kalıyor (zayıf deneyim).
- **İş birliği ve ekosistem:** Gerçek zamanlı multi-user editing yok; Obsidian gibi dev bir plugin ekosistemi yok. Katkılar büyük ölçüde tek geliştirici (Luca) etrafında dönüyor (bus factor riski).
- **AGPL-3.0:** Üzerine kapalı kaynak/servis işi kurmak isteyenler için lisans kısıtı. Ayrıca klasör yönetimi (drag-and-drop, dosya gezgini tipi panel) ve tek-note bazlı git commit gibi eksikler açık feature request'ler arasında.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **20.664** · Fork: **1.434** · Açık issue/PR: **67** · Son push: 2026-12-03 · Son sürüm: **v2026-11-29** (2026-11-29)
- Son commit: 15 Eki 2026 (bugün) · Yıldız: ~20.1k · Fork: ~1.4k · Açık issue: 9 (+26 açık PR) · Son sürüm: v2026-10-13 (13 Eki 2026, ~2 gün önce) · Commit: 3.872
- Değerlendirme: **aktif** — 8 ayda 20k yıldız, günlük commit, Codecov/Codacy/CodeScene kalite entegrasyonları, düzenli release.

## Best practices
- **Senaryo:** Geliştirici ikinci beyni + AI ajan entegrasyonu → **Nasıl kullanılır:** Vault'u kendi Git remote'una bağla (GitHub/GitLab private repo); yerleşik MCP sunucusunu Claude Code/Codex CLI'ya tanıt ve ajanların notları doğrudan okuyup yazmasını sağla.
- **Senaryo:** Obsidian'dan geçiş → **Nasıl kullanılır:** Obsidian vault'unu taşımadan doğrudan Tolaria ile aç (yapı uyumlu: Markdown + YAML frontmatter + wikilink); iki uygulamayı dönüşümlü kullan.
- **Senaryo:** Çok sayıda notla performans → **Nasıl kullanılır:** Vault'u 10k notta bölmek için alt vault'lar kullan; sorunlarda GitHub issue açmadan önce güncel sürüme geçtiğinden emin ol (haftalık sürüm notlarında performans düzeltmeleri var).
- **Senaryo:** AI ajan hafızası → **Nasıl kullanılır:** Vault'un köküne AGENTS.md ekle; "procedures/" ve "memory/" klasör yapısıyla ajanların yazacağı alanları ayır, git commit'leri ekip arkadaşlarınla native Git iş akışıyla paylaş.
- **Senaryo:** Ekip dokümantasyonu → **Nasıl kullanılır:** Her doküman değişikliği bir Git PR'ı gibi review edilir; "all-or-nothing commit" kısıtı nedeniyle tek seferde ilişkili değişiklikler yapmaya özen göster (granular staging henüz yok).

## Alternatifler
- **Obsidian** — Plugin ekosistemi, mobil uygulama ve olgunluk istiyorsan; Git için eklenti kurmaya razıysan.
- **Logseq** — Outline/block tabanlı düşünme ve günlük not akışı önceliğinse.
- **Notion / Obsidian+AI eklentileri** — Ekip iş birliği ve hazır bulut senkron istiyorsan (veri sahipliğinden ödün vererek).
- **AppFlowy / Anytype** — Açık kaynak + yerel öncelikli ama blok tabanlı "Notion alternatifi" arayüzü istiyorsan.
- **Sadece VS Code + Foam/Git** — Ayrı bir uygulama istemiyorsan; Tolaria'nın editör/UX katmanını zaten editoryal olarak karşılıyorsan.

## Karar özeti
- ✅ **Kullan:** Markdown + Git alışkanlığın varsa; AI CLI ajanlarını notlarına bağlamak istiyorsan; veri sahipliği ve offline çalışma senin için kritikse; masaüstünde hızlı, klavye odaklı bir ikinci beyin arıyorsan.
- ❌ **Kullanma:** Mobil erişim ve gerçek zamanlı ekip işbirliği şartsa; Git kavramı sana uzaksa ve öğrenmek istemiyorsan; devasa plugin ekosistemi/olgun kararlılık bekliyorsan; AGPL lisansı iş modelinle çakışıyorsa.
