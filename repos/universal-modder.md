# universal-modder — AI kodlama ajanlarına PC oyunlarını modlama, tersine mühendislik ve varlık üretme yeteneği kazandıran skill paketi

**Repo:** https://github.com/rehan-remade/universal-modder · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
universal-modder, Claude Code, Codex, Cursor, Gemini CLI, Copilot ve OpenCode gibi ajanlara "sahip olduğun PC oyununu modla" dedirtebilmen için hazırlanmış bir Agent Skills paketi + `um` CLI aracıdır. Ajan; oyunun kurulu olduğu yeri ve motorunu tespit eder (`um scan`), tersine mühendislikle gerçek kodu okur, modu inşa eder, fal/Sprixen/Voidless veya yerel ComfyUI ile sprite/3D/ses üretir, modu çalışan oyunda test edip video çıkarır ve öğrendiklerini `knowledge/` altındaki "saha notu" olarak bir sonraki ajana bırakır. 13+ skill (mod-any-game, game-recon, reverse-engineering, port-a-mod, mashup-mods, publish-mod vb.) 16 motor playbook'u (Unity, Unreal, Godot, .NET/XNA, Source, Minecraft, AoE2/Genie, RE Engine, GTA vb.) ile birlikte gelir.

## Kullanım alanları
- Tek oyunculu, sahip olduğun PC oyunlarına yeni eşya/silah/boss/birlik/medeniyet eklemek (ör. Terraria tModLoader, AoE2, Minecraft)
- Eski bir modu yeni oyun sürümüne veya başka yükleyiciye taşımak (Forge 1.7.10 → Fabric/NeoForge, Skyrim LE → SE/AE)
- Oyun-içinde-oyun "mashup" veya total conversion denemeleri (Minecraft × GTA V, Portal 2 içinde Minecraft)
- Bir oyunun motorunu/formatını araştırmak, tersine mühendislik notu çıkarıp paylaşmak
- Mod için AI ile sprite, doku, PBR, 3D model, SFX, müzik ve tanıtım videosu üretmek
- Yayın öncesi lint/paketleme (oyun dosyası, decompile çıktısı, sızmış anahtar kontrolü)

## Avantajlar
- Uçtan uca iş akışı: keşif → güvenli lab (kayıt yedeği) → kod okuma → çalışan dilim → varlık üretimi → oyunda doğrulama → paketleme → saha notu
- Geniş motor kapsaması ve 6 popüler ajana tek komutla kurulum (Claude Code plugin, `npx skills add`, `codex plugin add` vb.)
- Topluluk tarafından beslenen `knowledge/` saha notları: hangi sürümde neyin çalıştığı, tuzaklar ve çözümleri
- MIT lisansı; yerel ComfyUI ve `um sprite`/`render3d` gibi anahtarsız yerel araçlar da var
- Açıkça güvenlik sınırı koyuyor: sadece sahip olunan oyunlar, tek oyunculu/çevrimdışı; anti-cheat atlatma ve çok oyunculu hile reddediliyor
- Çok hızlı gelişim: 3 ayda ~10K yıldız, sürekli yeni skill ve motor notu

## Dezavantajlar
- Varlık üretimi için fal API anahtarı (ücretli) gerekiyor; Sprixen ve Voidless ayrı ücretli servisler
- Güvenlik incelemesi (SkillCritic, Ekim 2026): `uv tool install git+...` gibi sürüme sabitlenmemiş uzak kod çalıştırma, SessionStart hook'u ve CLI kaynağının denetlenememiş kısmı var — kurmadan önce okumak gerek
- Ağır bağımlılık yığını: Python 3.10+, ffmpeg, Git, `uv`/pipx, Blender (3D→sprite), .NET 8 (Blitz3D decomp), Ghidra/IDA MCP, Windows oyunları için WinDrive/ProcLoopback
- Token maliyeti yüksek: 3 ajanlı orkestratör ekibi tek ajanın birkaç katı token yakıyor; uzun modlarda maliyet ciddi
- Otomatik değil: modu gerçek oyunda test etmek çalışan oyun + insan onayı istiyor; yayınlama/PR adımları da onaylı
- 68 açık issue/PR var; GitHub sürümü (release) yayınlanmamış, kurulum hep `main` dalından — sürüm stabilitesi garantisi yok
- Yasal sınır: oyun içeriğini port etmek/dağıtmak oyunun kendi lisansına tabi; online/anti-cheat'li oyunlarda kullanılmamalı

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **10.277** · Fork: **1.178** · Açık issue/PR: **68** · Son commit: **2026-11-19** · Son sürüm: **yok** · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme: **aktif** — Son push bugün (2026-12-22) olduğu için aktif sayılıyor, ancak son commit 2026-11-19 (33 gün önce) ve sürüm yok; kod hareketi yavaşlamış görünüyor.

## Best practices
- **İlk deneme (tek oyun, tek oyunculu):** Oyunu yedekle → `um scan` ile motor/sürüm/anti-cheat çıkar → `um kb search "<oyun>"` ile önceki notlara bak → `mod-any-game` skill'iyle tek küçük dilim (ör. bir silah) yap ve oyunda doğrula.
- **Ücretsiz varlık üretimi:** fal anahtarı almadan `um comfy` (yerel ComfyUI) veya `um sprite` dönüştürme komutlarıyla başla; gerçekten gerekiyorsa `um fal key set` ile anahtarı keyring'e koy, `.env`'e yazma.
- **Güvenli kurulum:** `uv tool install git+...` yerine repoyu klonla, `git log`/`bin/um` ve `.claude/settings.json` hook'unu incele, sonra `claude --plugin-dir .` ile çalıştır; sürümü kendi fork'unda pinle.
- **Uzun modlarda maliyet kontrolü:** 3 ajanlı ekibi (`mod-orchestrator`) sadece çok adımlı işlerde aç; küçük işlerde tek oturum + `mod-game-worker` kullan.
- **Yayın öncesi:** `um publish check` çalıştır, `knowledge/` notunu `um kb check` + `um kb pr` ile gönder; oyun dosyası ve decompile çıktısı içermediğinden emin ol.

## Alternatifler
- **Elle Nexus/Thunderstore/Workshop + motor SDK'sı** — tek, iyi bilinen bir oyun için resmi araçlar ve topluluk dokümantasyonu yeterliyse
- **Ghidra / ILSpy / Cpp2IL / Cheat Engine doğrudan** — sadece tersine mühendislik veya tek dosya formatı çözmek istiyorsan, ajan katmanına gerek yok
- **Unity/Unreal/Godot resmi editör + BepInEx/ModLoader** — yeni içerik eklemekten çok mevcut oyunu genişletmek istiyorsan
- **Sadece varlık üretimi için fal MCP / ComfyUI / Blender** — modlama akışı değil, sadece sprite/3D/ses üretimi gerekiyorsa
- **remotion-dev/skills veya HyperFrames** — yalnızca mod tanıtım videosu/medya üretimi istiyorsan

## Karar özeti
- ✅ **Kullan:** Sahip olduğun tek oyunculu PC oyunlarını AI ajanıyla denemek, mevcut modu taşımak veya motor tersine mühendisliği notu çıkarmak istiyorsan; fal/ComfyUI maliyetini kabul ediyor ve kurulum öncesi kodu inceleyeceksen.
- ❌ **Kullanma:** Çok oyunculu/anti-cheat'li oyunlarda, oyun lisansına aykırı içerik dağıtacaksan, ücretli API anahtarı ve ağır bağımlılık (Blender, ffmpeg, .NET, Ghidra) istemiyorsan veya sabit sürümlü/düşük riskli bir kurulum arıyorsan.
