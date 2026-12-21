# WordCraft — Microsoft Word'a alternatif, saf Rust ile yazılmış açık kaynak kelime işlemci (alpha)

**Repo:** https://github.com/storytold/wordcraft · **Dil:** Rust · **Lisans:** MIT OR Apache-2.0

## Ne işe yarar?
Ribbon arayüzü, stiller, tablolar, izleme değişiklikleri, kaynakça ve adres-mektup birleştirme gibi tanıdık bir akışla çalışan, .docx okuyup yazan açık kaynak kelime işlemci. Electron/Tauri yok: macOS, Windows, Linux, BSD ve tarayıcıda (WASM) aynı Rust kod tabanı GPU üzerinde egui ile çiziliyor. Her eylem kimlikli bir komut; aynı katalog (parite dokümanına göre 686 komut; README'de hâlâ 422 yazıyor) ribbon'ı, kısayolları, komut satırını, JSON kontrol kanalını ve MCP sunucusunu besliyor — yani ajanlar da belgeyi sürebiliyor. Proje kendini hâlâ **alpha** olarak tanımlıyor.

## Kullanım alanları
- Word aboneliği istemeyenler için yerel, çevrimdışı yazım ve belge düzenleme.
- Basit-orta karmaşıklıkta .docx belgeleri açmak, düzenlemek, PDF'e aktarmak.
- Toplu dönüştürme: `wordcraft-cli convert report.docx report.pdf` (docx, pdf, odt, rtf, html, md, tex, txt, png); `--strict` ile sessiz eksik çıktıyı reddetme.
- Ajan/otomasyon: MCP sunucusu (`wordcraft-cli mcp --headless --automation-read-root DIR --automation-write-root DIR`), JSON kontrol kanalı, makro kaydı.
- Linux/BSD/RISC-V gibi Word'ün olmadığı platformlarda çalışmak; tarayıcıda denemek (WASM).
- Açık kaynak ofis yazılımına katkı: Rust, egui, OOXML ve PDF hattı.

## Avantajlar
- **Gerçek çapraz platform:** Windows x64/arm64/x86 (MSI + portable), macOS DMG (imzalı ve notarized), Linux x86_64/aarch64/riscv64 (AppImage, Flatpak, deb, rpm, tar.gz), FreeBSD 15.1+, WebAssembly; CLI ayrı paket; v0.21.0'da 52 indirilebilir dosya.
- **Geniş özellik yüzeyi:** 517/529 özellik kataloğu (%97,7); ribbon, stiller, çok düzeyli listeler, tablolar, bölümler, üstbilgi/altbilgi, içindekiler, dipnot, kaynakça (APA/MLA/Chicago/IEEE), izleme değişiklikleri, yorumlar, adres-mektup birleştirme.
- **Dosya desteği:** .docx okuma/yazma, eski .doc içe aktarma, .odt/.rtf/.html/.md/.tex/.txt, seçilebilir metinli PDF dışa aktarma; Türkçe dahil 30 arayüz dili.
- **Hız iddiası:** paragraf yerleşimi önbellekli; 188 sayfalık belgede yazma başına ~1,4 ms yeniden yerleşim (projenin ölçümü); bir dev.to testinde 203 sayfa CLI ile 0,16 s'de PDF'e aktarıldı.
- **Ajan dostu:** `inspect_document` ile ekran görüntüsü olmadan doğrulama; klasör kısıtlaması (`--automation-read-root/write-root`); MCP stdio sunucusu; komut kimlikleri.
- **Mühendislik disiplini:** 7.595 `#[test]` + 5 proptest, ~466.300 satır Rust, 15 CI iş akışı, SonarCloud, CodeRabbit, imzalı sürümler ve `SHA256SUMS.txt`; ROADMAP ve `docs/gaps.md` kendi eksiklerini puanlıyor.
- **Lisans ve gizlilik:** MIT/Apache-2.0 çift lisans, çevrimdışı çalışma, bulut hesabı yok.

## Dezavantajlar
- **Alpha ve kendi ölçümüyle ~%63:** "gerçek iş için hazır" ~%63, tipik profesyonelin haftalık işi için ~%56, günlük temel ihtiyaçlar için ~%62 (docs/target-app-parity.md, 14 Aralık 2026). Beta için #1–#7 arası engeller kapatılmalı (~175–275 saat).
- **Gerçek dünya .docx kapsamı yok:** `gaps.md` #1'e göre Word/Google Docs/LibreOffice/Pages dosyalarından oluşan bir corpus hiç açılıp Word ile sayfa sayfa karşılaştırılmadı; testler sentetik fixture.
- **Kararlılık ve bellek sınırı:** Intel UHD'de açılış çökmesi (#170) ve macOS 12.7.6 Intel çökmesi (#979) açık; 1,3 GB açılmış boyutlu .docx "package expands to more than 536870912 bytes" hatasıyla reddediliyor, sınır yapılandırılamıyor ve GUI hata göstermiyor (#11409); Windows GPU/sürücü takılma epiği (#11253) ve düşük donanım gerilemesi (#11251) sürüyor.
- **Word'den farklar:** sayfalama sadakati ve gerçek dosyalarla ölçüm eksik; Word'den gelen grafikler salt-okunur, SmartArt düzenleme sınırlı; ekran okuyucu erişilebilirliği gerçek ekran okuyucularla denenmemiş; VBA, Office eklentisi, bulut, gerçek zamanlı ortak düzenleme ve PDF Reflow yok; yerleşik yazım/gramer 10 dilde, diğerleri dil paketi ister.
- **Devasa topluluk yükü:** 2.800 açık issue + 1.610 açık PR (toplam 4.410); kuyruk bakım kapasitesinin çok üzerinde. Son commit bir bot merge'i (`autocraft-bot`); 298 katkıcı listeleniyor.
- **Yapay zekâ ağırlıklı geliştirme ve hukuki/etik soru işaretleri:** HN'de "Ask HN: Will Microsoft sue vibe coded wordcraft for copying its Word GUI?" başlıklı tartışma açıldı; yorumlarda "AI clone of Word" ve "potansiyel hukuki/etik sorunlar bir yana" ifadeleri geçiyor. "Clean-room" iddiasına rağmen marka varlıkları lisans dışı (fork'lar kaldırmak zorunda); kurumsal kullanımda hukuk kontrolü önerilir.
- **Topluluk geri bildirimleri:** WPS ve dev.to testleri hızı överken garfnet.org.uk, üstbilgisinde grafik olan ODF belgelerinin içe aktarımında "tam bir keşmekeş" olduğunu yazdı; cuthub incelemesi "alpha, ~%60 hazır" diyor. Bağımsız övgüler çoğunlukla tek belge testi; kurumsal doğrulama yok.
- **Kurulum sürtünmesi:** Rust derlemesi; çeviriler için ayrı `craft-i18n` checkout'u; Wayland'de XWayland veya `WORDCRAFT_WAYLAND=1`; Windows'ta GPU arka ucu seçimi (`WGPU_BACKEND`).

## Repo sağlığı
- **Canlı (21 Aralık 2026):** Yıldız: **19.552** · Fork: **5.407** · Açık issue: **2.800** · Açık PR: **1.610** (API toplamı 4.410) · Son commit: **20 Aralık 2026** (merge #11651) · Son sürüm: **v0.21.0** (9 Aralık 2026)
- Değerlendirme: **aktif** — canlı API `archived: false`; kullanıcı listesindeki "ARCHIVED" işareti doğrulanamadı (repo public, son push 21 Aralık 2026, günlük `v0.21.0-nightly` prerelease'leri sürüyor). Çok yüksek hızda geliştiriliyor ama olgunluk hâlâ alpha ve açık kuyruk çok büyük.
- Diğer: 44 sürüm · 298 katkıcı · v0.21.0'da 52 asset · ilk commit 7 Ekim 2026 · 7.595 test · 517/529 özellik · ~466.300 satır Rust · açık issue+PR 4.410.

## Best practices
- **Senaryo:** Denemek → **Nasıl kullanılır:** İmzalı paketi indir (macOS DMG notarized, Windows code-signed), `--sample` ile örnek belgeyi aç; kritik dosyanın kopyasında çalış ve `wordcraft.log`u incele (okunamayan parçalar ve atlanan görseller oraya yazılır).
- **Senaryo:** .docx uyumluluğu → **Nasıl kullanılır:** Belgeyi aç, PDF'e `--strict` ile aktar (eksik karakter/görsel varsa çıkış 1, dosya yazılmaz), aynı belgeyi Word/LibreOffice'te açıp sayfa sayısı/yerleşimi karşılaştır; grafik/SmartArt kaybını baştan kabul et.
- **Senaryo:** Üretimde kullanmak → **Nasıl kullanılır:** Yalnız basit-orta belgelerde, otomatik yedekle ve sürümleri pinle (0.x'te geriye dönük uyumluluk beklenmez); hukuki/akademik kritik belgelerde çapraz kontrol yap; 512 MB açılmış boyut sınırını büyük dosyalarda hesaba kat.
- **Senaryo:** Ajanla belge üretmek → **Nasıl kullanılır:** `wordcraft-cli mcp --headless --automation-read-root DIR --automation-write-root DIR` ile klasörü kısıtla; sonucu `inspect_document` ile doğrula; `--control` portunu güvenilmeyen ağa açma.
- **Senaryo:** Toplu dönüştürme → **Nasıl kullanılır:** `wordcraft-cli convert` ile docx→pdf; `--strict` kullan, çıktıları tek tek kontrol et ve log'daki "left out" satırlarını raporla.
- **Senaryo:** Katkı → **Nasıl kullanılır:** `AGENTS.md`/`CLAUDE.md` kurallarını oku, `cargo xtask ci` çalıştır (biçim, clippy, testler, wasm); büyük PR'dan önce issue aç; `docs/gaps.md` ve `docs/parity-checklist.md` üzerinden ilerle.

## Alternatifler
- **LibreOffice Writer** — olgun, ücretsiz, .docx uyumluluğu geniş; arayüz ağır ve eski.
- **Microsoft Word** — referans uygulama ve dosya sadakati; ücretli, kapalı.
- **OnlyOffice / Google Docs** — işbirliği ve bulut öncelikli; çevrimiçi bağımlılık.
- **Collabora Online** — self-hosted işbirliği; sunucu kurulumu ister.
- **AbiWord** — hafif kelime işlemci; bakımı neredeyse durmuş.
- **Typst / LaTeX** — yapısal, kod tabanlı doküman; WYSIWYG değil.
- **Apple Pages** — macOS'ta yerel, ücretsiz; Windows/Linux yok.

## Karar özeti
- ✅ **Kullan:** Açık kaynak, yerel ve hafif bir kelime işlemci denemek istiyorsan; belgelerin basit-orta karmaşıklıktaysa; Linux/BSD/RISC-V/WASM'de Word benzeri bir şey arıyorsan; ajanla belge otomasyonu (CLI/MCP) kuruyorsan; alpha olduğunu bilerek geri bildirim vereceksen; hızlı, çevrimdışı ve lisansı serbest bir araç önemsiyorsan.
- ❌ **Kullanma:** Karmaşık .docx'ler, grafik/SmartArt veya hassas sayfalama kritikse; hukuki/akademik belgede tek başına güveneceksen; ekip işbirliği, bulut, VBA/eklenti gerekiyorsa; ekran okuyucu erişilebilirliği şartsa; kararlı sürüm, düşük issue yükü ve destek/SLA arıyorsan; Microsoft ile hukuki risk almak istemiyorsan.
