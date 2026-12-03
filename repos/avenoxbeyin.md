# avenoxbeyin — Obsidian kasasını Claude Code / Codex için kaynak gösteren kalıcı hafızaya çeviren "ikinci beyin"

**Repo:** https://github.com/avenoxai/avenoxbeyin · **Dil:** Python (~%97, 53 modül / ~33 bin satır) + Shell/PowerShell kurulum · **Lisans:** MIT

## Ne işe yarar?
Notlarınız Markdown dosyası olarak Obsidian kasasında kalır; ajan (Claude Code, Codex, Antigravity, Kiro, OpenCode, OMP, Pi, Hermes) her oturumda buradan ilgili kaynağı çekip bağlama ekler ve iş sonucunu yine kaynağa bağlı bir kayıt olarak yazar. Ortada daemon, hesap, API anahtarı veya bulut yok: Python 3.11+ standart kütüphanesi, yerel SQLite indeksi ve kasanın içine kurulan `beyin.py` var. Amaç sohbeti ezberlemek değil, "hangi kararı neden aldık" bilgisini dosya + tarih + kaynak bağıyla taşımak.

## Kullanım alanları
- Obsidian'da tutulan kişisel bilgi tabanını Claude Code / Codex oturumlarına taşımak (kararlar, kişi notları, aktif konular).
- Danışmanlık/ajans işi: müşteri başına ayrı kasa, aynı motor, proje kapsamlı kurallar.
- Ekip karar arşivi: notlar git'te Markdown, indeks makinede; "geçen hafta ne yaptık" sorusuna `recap --days 7`.
- Windows + macOS karışık ekipte aynı davranışı istemek (PowerShell kurulumu + üç işletim sisteminde CI).
- Yakalama akışı: tarayıcı sekmesi/makale/video bağlantısını `Control+Option+B` ile kasaya atıp ajana işletmek.
- Kodsuz, düşük riskli "ajan hafızası" denemesi: `--plan` ile ne yazılacağını önce görmek.

## Avantajlar
- **Kurulum gerçekten tek komut ve hızlı:** boş bir klasörde `install_v3.py` 0,6 saniyede 76 dosya yazdı, `doctor` temiz JSON döndü. Mevcut `CLAUDE.md`'yi ezmiyor; sonuna `<!-- beyin-v3:start -->` yönetilen bloğu ekliyor, kullanıcı notuna dokunmuyor. Bunu ayrı bir test kasasında doğruladım.
- **Bağımlılık yok:** kaynak modüllerin tamamı stdlib (`sqlite3`, `http`, `urllib`, `hashlib`…). `pip install`, Node, Mem0, vektör veritabanı yok; ZIP paketi + SHA-256 ile çevrimdışı kurulum/geri alma var.
- **Uçtan uca çalışıyor:** `note-create` → `sync` → `context "hangi veritabanı seçildi"` sorgusu notu `citations` alanıyla döndürdü; ilgisiz sorguda `records: []` + `abstained: true`. Sorgu başına hook gecikmesi bu makinede ~70 ms (3 ölçüm).
- **Sıra dışı test disiplini:** 180 test dosyası, ~59,5 bin satır (kaynaktan 1,8 kat fazla). Tam paketi bu makinede çalıştırdım: **2.908 test, 13 dakika, 45 atlandı, 0 hata**. CI üç işletim sistemi × Python 3.11/3.13 matrisi. Semantik kapıyı (`scripts/evaluate_v3.py`) ben çalıştırdım: 10/10 development, 6/6 holdout, 0,4 saniye.
- **Dürüst ölçüm kültürü:** kendi isteğe bağlı danışmanının (Jev) 22 soruda top-1 3/22 kaldığını issue #480'de tabloyla yazıyor ve "güven puanı kalibre değil" diyor. README de aramanın kelime eşleştirmesi olduğunu, anlamsal anlama iddiası olmadığını açıkça söylüyor.
- **Sekiz istemci, tek motor:** aynı kasa Claude, Codex, Kiro, Pi, OMP, OpenCode, Antigravity ve Hermes eklentisinden okunuyor; istemci başına ayrı hafıza kopyası yok.

## Dezavantajlar
- **Arama anlamsal değil:** kelime eşleştirmesi. "kuantum hata düzeltme" gibi tamamen ilgisiz bir soruda, tek kelime ("düzeltme") örtüştüğü için şablon dosyası `Kurallar.md`'yi bağlama getirdi. Çok dilli/eşanlamlı sorularda isabet düşer; embedding isteyenler için uygun değil.
- **Türkçe birinci sınıf, İngilizce yok:** README, 40+ doküman, issue/PR şablonları ve kod yorumları Türkçe. İngilizce çalışan bir ekip için hem dil hem terim yükü var.
- **Tek kişiye bağlı:** 1.506 commit'in 1.096'sı (%73) `avenoxai`; son 100 commit'in tamamı yine o. Dış katkı PR olarak geliyor (son 50 birleştirmede 13'ü `bakiabaci`, 6'sı `Kutadelios`) ama sürdürülebilirlik tek maintainer'ın zamanına bağlı.
- **Hızlı sürüm temposu = sürekli güncelleme:** 5 haftada 19 kararlı sürüm (v3.0.0 → v3.12.0), `main` son kararlı sürümün 2,5 hafta önünde. Her sürüm istemcide yeni oturum ve bazen hook güven onayı istiyor.
- **Hook'lar mutlak yol ve izin ister:** altı olayda (SessionStart, UserPromptSubmit, Stop, PostToolUse, PreCompact, SessionEnd) Python alt süreci çalışıyor (5 sn timeout); kanca komutu mutlak yorumlayıcı yolu taşıyor, yorumlayıcı/kasa yolu değişince kancalar eski yolu çağırıyor (kasa taşıma vakası issue #618'de açık). Yakala özelliği macOS'ta Accessibility (+ Automation) izni istiyor.
- **Sırlar varsayılan olarak maskelenmiyor:** `secret_filter` kapalı geliyor; açtığımda `sk-…` değeri `[REDACTED]` oldu, kapalıyken not dosyasına düz metin yazıldı. Kasa iCloud/git ile senkronlanıyorsa bu ciddi bir risk.
- **Bakım yüzeyi geniş:** 53 modül, tek başına 8,2 bin satırlık `beyin_v3_yakala.py`; tam test paketi 13 dakika sürüyor ve CI'da macOS/Ubuntu timeout'u 15 dakika — dar pay, yavaş bir runner'da kırılabilir. Hata ayıklamak için Türkçe doküman okumak gerekiyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **938** · Fork: **106** · Açık issue/PR: **88** · Son push: 2026-12-03 · Son sürüm: **v3.20.0** (2026-12-01)
- Son commit: **7 Kasım 2026** · Yıldız: **368** · Fork: 68 · Açık issue: **30** (+31 açık PR) · Son sürüm: **v3.12.0 (20 Ekim 2026)**
- 29 Haziran 2026'da açıldı → ~4,5 ayda 1.506 commit (günde ~11). Haftalık commit: 88 → 158 → 115 → 295 → 268 → 258 → 161 → 123 (son 8 hafta).
- 164 kapatılmış issue, 394 kapatılmış/merge edilmiş PR. Testler: `evaluate_v3.py` 10/10 + 6/6; tam `unittest` paketi 2.908 test / 13 dk / 0 hata (bu makine, Python 3.13). Kapalı issue'larda ilk yanıt medyanı ~52 saat (13 örnek); yanıtların bir kısmı maintainer değil topluluktan.
- `CONTRIBUTING.md` ayrıntılı (risk sınıfına göre inceleme, RED→GREEN test beklentisi, RFC eşiği). Buna karşılık `SECURITY.md` ve `CODE_OF_CONDUCT.md` yok.
- **Değerlendirme: aktif ve disiplinli, ama tek kişilik ve hızlı değişen.** Kod ve test olgunluğu yıldız sayısının çok üstünde; kurumsal benimseme için yönetişim belgeleri ve sürüm stabilizasyonu eksik.

## Best practices
- **Senaryo:** Mevcut Obsidian kasanız var, Claude Code kullanıyorsunuz → **Nasıl kullanılır:** Önce `install_v3.py --vault <kasa> --plan` ile yazılacak 76 dosyayı görün; kurulumdan sonra `git status` ile yalnız `CLAUDE.md`, `AGENTS.md` ve `.agents/`, `.claude/` altının değiştiğini doğrulayın.
- **Senaryo:** Karar notları birikiyor, ajan eski kararı hatırlamıyor → **Nasıl kullanılır:** Notu `knowledge/v3/<konu>.md` altına "Karar + tarih + kaynak" satırıyla yazın, `beyin.py sync` sonrası `beyin.py context "<soru>"` ile kaynağın gerçekten döndüğünü kontrol edin; dönmüyorsa başlığı soruyla aynı kelimeleri içerecek şekilde düzeltin (arama kelime tabanlı).
- **Senaryo:** `Last-Session.md` şişti, her oturum yavaşlıyor → **Nasıl kullanılır:** `beyin.py companion-compact --dry-run` ile planı görün, sonra çalıştırın; hiçbir metin silinmiyor, `Arşiv/` altına kelimesi kelimesine taşınıyor. Sınırları `preferences --last-session-chars/--threads-chars` ile ayarlayın.
- **Senaryo:** Token maliyeti yüksek → **Nasıl kullanılır:** `beyin.py preferences --profile economical` (oturum başına 2.000 karakter, 15 dk aralık) veya `--profile manual`; hook'lar zaten model çağırmıyor, maliyet yalnız ajana eklenen bağlamdan geliyor.
- **Senaryo:** Kasa iCloud/Dropbox/git ile senkron → **Nasıl kullanılır:** `preferences --secret-filter on` açın, `.beyin-*` ve durum dizinini senkron dışında tutun, `doctor` çıktısındaki `pending_events`/`hook-health` alanlarını güncelleme sonrası kontrol edin.
- **Senaryo:** Güncelleme sonrası kancalar bozuldu → **Nasıl kullanılır:** `beyin.py update --check` ile sürümü görün, güncelleme sonrası yeni oturum açın; `doctor` "never_seen" derse istemcinin hook güven ekranını onaylayın (kurucu bunu sizin yerinize yapamaz).

## Alternatifler
- **Basic Memory** — Obsidian notlarını MCP üzerinden araçlara açar; İngilizce dokümantasyon ve daha küçük kapsam istiyorsanız.
- **claude-mem** — yalnız Claude Code'a kilitli, oturum kayıtlarını özetleyen eklenti; çok istemcili kurulum derdi olmadan hızlı deneme için.
- **Mem0 / OpenMemory** — bulut veya kendi sunucunuzda vektör tabanlı hafıza; anlamsal arama ve çok dilli eşleşme kritikse, yerelde kalma şartı yoksa.
- **Letta (MemGPT)** — bellek yönetimini kendi ajanınıza gömmek istiyorsanız; hazır istemci entegrasyonu değil çerçeve arıyorsanız.
- **Khoj** — kendi sunucunuzda belge soru-cevap; Obsidian'dan bağımsız, web arayüzlü kurulum istiyorsanız.
- **Hiçbiri (CLAUDE.md + düzenli notlar)** — haftada birkaç oturum yapıyorsanız, hook izinleri ve sürüm temposu bu faydayı karşılamayabilir.

## Karar özeti
- ✅ **Kullan:** Obsidian kullanıyorsanız, Claude Code/Codex'i günlük araç olarak kullanıyorsanız, notların yerelde ve Markdown olarak kalması şartsa, Türkçe çalışıyorsanız ve arama kalitesinden çok "kaynağıyla hatırlama" istiyorsanız.
- ❌ **Kullanma:** Anlamsal/çok dilli arama zorunluysa, tek komutla kurulup hiç dokunulmayacak bir araç arıyorsanız, macOS izinlerini/hook onaylarını yönetemeyecekseniz, kurumsal olarak `SECURITY.md`/`CODE_OF_CONDUCT.md` gibi belgeleri şart koşuyorsanız veya sık sürüm değişikliği istemiyorsanız.
