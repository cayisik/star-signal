# anydoc — Firecrawl'ın ofis belgelerini ve PDF'leri tek bir Markdown çıktısına çeviren hızlı Rust kütüphanesi

**Repo:** https://github.com/firecrawl/anydoc · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Word, PowerPoint, Excel (eski `.doc`/`.xls`/`.ppt` dahil), OpenDocument, RTF, EPUB, CSV ve metin tabanlı PDF'leri yerelde, tek bir ortak belge modeli üzerinden GitHub-Flavored Markdown'a çevirir. Rust çekirdeği; Node.js, Python, WebAssembly (tarayıcı) paketleri ve komut satırı aracı olarak dağıtılır; ajanlara `npx skills add firecrawl/anydoc` ile Agent Skill olarak da kurulabilir. Firecrawl'ın kendi çıkarım hattını (Parse) besler; OCR yapmaz, taranmış PDF'ler için isteğe bağlı olarak Firecrawl Parse bulut OCR'ına yönlendirilebilir.

## Kullanım alanları
- RAG / LLM besleme hattında karışık ofis dosyalarını (`docx`, `pptx`, `xlsx`, `odt`, `rtf`, `epub`, `pdf`) tek bağımlılıkla Markdown'a çevirmek
- Kodlama ajanlarına (Claude Code, Codex, Cursor, OpenCode) belge okuma yeteneği kazandırmak: Agent Skill veya CLI (`anydoc rapor.docx -o rapor.md`)
- Node.js servisinde dosya yükleme uç noktasında olay döngüsünü (event loop) bloklamadan dönüştürme (libuv thread pool)
- Python'da toplu arşiv işleme: GIL serbest bırakıldığı için thread havuzuyla paralel dönüştürme
- Tarayıcıda gizli belge dönüştürme: `@firecrawl/anydoc-wasm` ile dosyalar makineden çıkmaz
- Tablo, dipnot, konuşmacı notu, birleşik hücre ve denklemleri (LaTeX) koruyarak yapılandırılmış Markdown üretmek

## Avantajlar
- **Tek çıktı dili:** Tüm formatlar aynı belge modeline ve tek Markdown serileştiricisine akar; tablo kaçışı, dipnot ve başlık davranışı formattan bağımsız tutarlıdır
- **Kapsama:** 14+ format (Word, PowerPoint, Excel/OOXML, ODF, RTF, EPUB, CSV, PDF) tek kutuda; rakiplerin çoğu bunun yarısını kapsar
- **İçerikten format algılama:** Uzantıya değil bayt imzalarına bakar; yanlış adlandırılmış dosyalar yine doğru dönüşür (yalnız CSV açık ad ister)
- **Hız:** Saf Rust, ML modeli veya harici servis yok; README ortalaması 4,4 ms (satıcının kendi ölçümü)
- **Sağlamlaştırma:** Zip bombası/derin iç içe yapı için `ResourceLimit` sınırları, her format için fuzz hedefleri ve mutasyon testleri
- **Temiz API:** Ayrıntılı hata varyantları (`Encrypted`, `NeedsOcr`, `Unsupported`, `Malformed`, `ResourceLimit`) ile toplu işlerde "atla / dur" ayrımı kolay; MIT lisansı
- **Tarayıcıda çalışma:** WASM paketiyle istemci tarafı dönüştürme

## Dezavantajlar
- **OCR yok:** Taranmış/görüntü tabanlı PDF'ler `NeedsOcr` hatası verir. `--ocr hosted` seçeneği tüm belgeyi Firecrawl Parse'a yükler; yerel OCR için başka bir araç gerekir
- **E-Tabloda sayı biçimi kaybı:** Hücrede `7.5%` görünen değer `0.075` olarak çıkar (issue #27). Finans/muhasebe tablolarında sessiz doğruluk hatası riski
- **Görseller yalnızca alt metin:** Markdown'da gömülü görsel içeriği yok; ham baytlar belge modelinde durur, işlemek size kalır
- **Şifreli dosyalar:** Şifreli OOXML'de parola verme yolu yok (issue #102); belge doğrudan `Encrypted` ile düşer
- **Satıcı kendi ölçmüş:** 100 belgelik kıyaslama Firecrawl tarafından yapılmış, puanı bir LLM (Claude Sonnet 5) veriyor; korpus paylaşılmadığı için birebir tekrarlanamaz. Ayrıca Hacker News'te kayda değer bir ilgi görmemiş; 24 bin yıldızın büyük kısmı X/lansman etkisi
- **Genç ve duraklamış:** Ağustos 2026'da açılmış, 0.2.x sürümünde; aralık ayında hiç commit yok, 93 açık PR birikmiş. Sürüm sabitlemek ve düzenli regresyon testi şart (ör. 0.1.9'da çalışan Japon dönemi tarihleri 0.2.x'te bozuldu)
- **Resmî binding sınırı:** Rust, Node, Python, WASM var; Go/Java/Ruby için resmî paket yok, CLI çağrılır

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **24.072** · Fork: **1.584** · Açık issue/PR: **158** · Son commit: **2026-11-18** · Son sürüm: **v0.2.5** (2026-11-18) · Son push: 2026-11-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit ve son sürüm v0.2.5 18 Kasım 2026 (2026-11-18); bir aydır yeni commit yok ve 158 açık issue/PR birikmiş durumda.

## Best practices
- **Karışık ofis arşivini RAG'e hazırlamak:** `anydoc` CLI ya da Python'da `anydoc.to_markdown_bytes(data)` kullan; her dosyanın hatasını yakalayıp `Encrypted`, `NeedsOcr`, `Unsupported`'ı ayrı kuyruğa at, `Malformed`/`Io`'yu kaydedip devam et. Dönüşümü thread havuzunda çalıştır (GIL serbest).
- **Kodlama ajanına belge okutmak:** `npx skills add firecrawl/anydoc` ile Agent Skill'i kur; ajan `.docx`/`.pptx` ile karşılaşınca `npx @firecrawl/anydoc <dosya>` çağırır. Ağı kapalı ortamda `npm install -g @firecrawl/anydoc` ile kalıcı kur.
- **Gizli sözleşmeler/İK belgeleri:** Node servisi yerine tarayıcıda `@firecrawl/anydoc-wasm` (`toMarkdownBytes`) kullan; dosya sunucuya gitmez.
- **Taranmış PDF'ler:** Yalnızca `NeedsOcr` dönen PDF'ler için `--ocr hosted` (veya `{ ocr: 'hosted' }`) aç; `FIRECRAWL_API_KEY` tanımla, tüm belgenin dışarı çıktığını unutma. Hassas taranmış belgelerde Docling/Unstructured gibi yerel OCR'lı araca yönlendir.
- **Excel çıktısını doğrula:** Sayı biçimi ve tarih regresyonları nedeniyle finans tablolarını altın örneklerle karşılaştır; sürümü `package.json`/`Cargo.toml`/`requirements` içinde sabitle ve yükseltmede testleri çalıştır.

## Alternatifler
- **MarkItDown (Microsoft)** — ses, görsel, YouTube, HTML gibi ofis dışı girdiler ve Python ekosistemi öncelikliyse
- **Docling / Unstructured** — taranmış arşiv, iki sütunlu makale, form gibi düzen anlaması (layout + OCR modelleri) gereken belgelerde
- **LibreOffice (headless) / Pandoc** — biçimleri zaten biliyorsan ve yavaşlık sorun değilse; kurulum bağımlılığı ağırdır
- **Mammoth** — yalnızca `.docx` → HTML/Markdown dönüşümü yeterliyse
- **pdf-inspector (Firecrawl)** — sadece PDF üzerinde sayfa bazlı OCR sınıflandırma meta verisi istiyorsan (anydoc zaten içeride kullanıyor)
- **Firecrawl Parse (bulut)** — kendi altyapını işletmeden OCR dahil yönetilen dönüştürme istiyorsan (ücretli, veri dışarı çıkar)

## Karar özeti
- ✅ **Kullan:** Karışık ofis belgelerini hızlı ve tutarlı Markdown'a çevirmen gerekiyorsa; Rust/Node/Python/WASM'den en az biri iş akışındaysa; OCR gerektirmeyen yapısal belgelerde deterministik, CPU-only bir çözüm istiyorsan; ajanlara belge okuma yeteneği eklemek istiyorsan.
- ❌ **Kullanma:** Taranmış/görüntü tabanlı PDF'ler veya el yazısı ana girdiyse; finansal e-tablolarda sayı biçiminin birebir korunması kritikse; düzen analizi (çok sütun, form, grafik) gerekiyorsa; şifreli dosyaları açman gerekiyorsa; aralık 2026 itibarıyla sık sürüm ve hızlı yanıt bekleyen, duraklamış bir proje riskini almak istemiyorsan.
