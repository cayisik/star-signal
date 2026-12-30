# dsh-memento — DSH için onay kapılı, bütçeli ve denetlenebilir yerel SQLite hafızası

**Repo:** https://github.com/PerryLink/dsh-memento · **Dil:** JavaScript · **Lisans:** Apache-2.0

## Ne işe yarar?
DeepSeek Harness oturumları arasında hatırlanması gereken olguları tutan bir hafıza katmanı. `ctx.memory` adında tipli bir servis, `node:sqlite` ile yerel veritabanı (`$DSH_HOME/dsh-memento/memory.db`, WAL, dosya izni `0600`), `memory` aracı ve oturum başına bir kez dondurulup sistem promptuna enjekte edilen bir snapshot sunuyor. Hafıza iki iz (user/agent) × iki katman (user-global/workspace) × ajan anahtarı olarak bölünmüş; her yazma yolu (`add`/`replace`/`remove`/`seed`) servis içindeki onay waterfall'ından geçiyor.

**Kurulum notu.** [package.json](https://github.com/PerryLink/dsh-memento/blob/8d936894fd177e8d85893007e5f72ebc4ff9103f/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=24.9.0 <25 || >=26.13.1` ve `dsh >=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0`. Paketin tanımladığı betikler arasında `check`, `test`, `lint` ve `check:coverage` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- "Bu projede şu kararı aldık" türü kalıcı olguları oturumlar arasında taşımak.
- Kullanıcı tercihlerini (dil, araç seçimi, kod stili) her yeni oturumda yeniden anlatmamak.
- Aynı SQLite dosyasını paylaşan çoklu oturum/ajan düzeninde ortak proje notları tutmak.
- Claude Code `CLAUDE.md`, Hermes `memory.md` ve mem0 formatlarından içe aktarma yapmak (`ctx.memoryAdapters`).
- MCP üzerinden başka istemcilere salt-okunur hafıza araması açmak (`memory_search`, `memory_stats`).
- `dsh-memory-protocol v1` uyum paketini kendi sağlayıcında çalıştırarak protokol denemek.

## Avantajlar
- Yerel ve ağsız: SQLite, `0600`, kimlik bilgisi yok; `lib/` yalnızca Node yerleşiklerini kullanıyor, DSH bağımlılığı sadece `index.mjs` içinde.
- Onay kapısı araç katmanında değil serviste: geç gelen bir araç enjeksiyonuyla atlatılamıyor; `replace`/`remove` onay yükünde değiştirdikleri metnin tamamını taşıyor.
- Sert bütçeler: user katmanı 2000, agent katmanı 4000 karakter. Dolduğunda sessizce kırpmak yerine kullanım ve limit içeren `BUDGET_EXCEEDED` hatası veriyor.
- Donmuş snapshot: oturumun ilk prompt birleşiminde bir kez enjekte edilir, oturum ortasında değişmez; "model ne gördü" sorusu net kalır ve prefix cache bozulmaz.
- Denetim: her yazma `approval/asked` + `approval/decided` + eklentinin kendi audit tablosundan yeniden kurulabiliyor; `/memory audit` eksik kalan tarafı açıkça söylüyor.
- 36 release, 187 test, protokol uyum paketi, lint ve kapsam kapıları; Apache-2.0 ticari kullanıma uygun.

## Dezavantajlar
- **Anlamsal arama yok:** FTS5 indeksi yok, arama büyük/küçük harf duyarsız `instr` alt dize taraması. `retrieval.vector: true` seçeneği "fake hash embedding" ile çalışıyor; gerçek bir vektör modeli değil, ölçekte beklenen faydayı vermez.
- **Oturum olayları henüz yazılmıyor:** `memory/*` tipleri host'ta kayıtlı olmadığı için denetimin oturum-logu tarafı boş kalıyor; `/memory audit` bunu söylüyor ama "tam denetim" iddiası host desteğine bağlı.
- **Onay cevaplayıcısı yoksa yazma duruyor:** UI/ACP answerer yoksa `ask` politikası fail-closed davranıp hiçbir şey yazmıyor.
- Çok süreçli kullanım: aynı `$DSH_HOME` dizinini paylaşan iki süreç aynı dosyaya yazıyor; SQLite kilidi altında son yazan kazanıyor.
- Manifest `network:egress` bildiriyor, README ise "sıfır ağ" diyor; beyan ile davranış arasındaki bu fark kurumsal incelemede sorulacak bir soru.
- Tek geliştirici (163 commit) ve aynı anda `0.1.2`–`0.2.2` arası çok sayıda sürüm aralığını destekleme çabası ciddi bakım yükü. Snapshot donmuş olduğu için oturum içinde eklenen hafıza o oturumda prompt'a yansımıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **147** · Fork: **4** · Açık issue/PR: **3** · Son commit: **2026-12-21** · Son sürüm: **v0.6.6** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 21 Aralık 2026 (2026-12-21) ve v0.6.6 aynı gün yayınlandı; neredeyse günlük sürüm temposu sürüyor, 3 açık issue/PR var.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-memento`; `dsh --profile web --dump-config | grep -A3 'id: memento'` ile satırı doğrula ve `$DSH_HOME/dsh-memento/memory.db` dosyasının `0600` olduğunu kontrol et.
- **Senaryo:** Yazma politikası → **Nasıl kullanılır:** Başlangıçta `writePolicy: ask` bırak; güven kazandıkça `writePolicies` ile yalnızca `agent/workspace` için `auto` yap.
- **Senaryo:** Bütçe yönetimi → **Nasıl kullanılır:** Uzun mimari notları `add` ile parçalamak yerine `replace` kullan; `BUDGET_EXCEEDED` alırsan `/memory budgets` ile hangi katmanın dolduğunu gör.
- **Senaryo:** Göç → **Nasıl kullanılır:** `/memory import <path>` (onaylı `seed`) ve Claude Code için `claude-code-memory-md` adaptörü; öncesinde `/memory export` ile yedek al.
- **Senaryo:** Denetim → **Nasıl kullanılır:** `/memory audit` çıktısındaki "session-log side not written" satırını beklenen davranış bil; kurumsal denetimde `approval/asked` + `approval/decided` çiftini kaynak al.

**Uygulama örneği.** Geçici bir bilgiyi kaydetme isteğini reddedin. Yeni oturumda aynı ayrıntının geri çağrılmadığını kontrol edin. Ardından onaylanmış başka bir kaydı silip etkisini karşılaştırın.

İlgili kaynak — [PRIVACY.md](https://github.com/PerryLink/dsh-memento/blob/8d936894fd177e8d85893007e5f72ebc4ff9103f/PRIVACY.md).

## Alternatifler
- **CLAUDE.md / AGENTS.md** — tek repoda insan eliyle düzenlenen düz metin yeterliyse; sıfır bağımlılık ve tam şeffaflık.
- **dsh-mnemon / @openviking/dsh-memory-plugin** — hosted mem0/Honcho veya Volcengine tarafı; bulut hafızası istiyorsan (README'nin kendi karşılaştırması).
- **Resmî MCP memory sunucuları** — DSH dışındaki istemcilerle ortak hafıza gerekiyorsa.
- **dsh-auto-memory** — el yazımı olmadan otomatik, model tabanlı hatırlama istiyorsan (daha büyük ve daha iddialı).
- **Düz SQLite + kendi script'in** — hafıza şemasını ve yaşam döngüsünü tamamen kontrol etmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Yerel, denetlenebilir ve sınırlı hafıza istiyorsan; yazmaların insan onayından geçmesini şart koşuyorsan; `CLAUDE.md`/`AGENTS.md` alışkanlığını DSH'ye taşımak istiyorsan.
- ❌ **Kullanma:** Anlamsal veya vektör arama bekliyorsan; oturum içinde anında hatırlama istiyorsan; aynı `$DSH_HOME`'u paylaşan çok süreçli düzenin varsa; sıfır bakım yükü arıyorsan.
