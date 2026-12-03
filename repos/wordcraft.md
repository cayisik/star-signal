# WordCraft — Microsoft Word'a alternatif, saf Rust ile yazılmış açık kaynak kelime işlemci (alpha)

**Repo:** https://github.com/storytold/wordcraft · **Dil:** Rust (+ WebAssembly) · **Lisans:** MIT OR Apache-2.0

## Ne işe yarar?
Ribbon arayüzü, stiller, tablolar, izleme değişiklikleri, kaynakça ve adres-mektup birleştirme gibi tanıdık bir akışla çalışan, .docx okuyup yazan açık kaynak bir kelime işlemci. Electron/Tauri yok: macOS, Windows, Linux, BSD ve tarayıcıda (WASM) aynı Rust kod tabanı, GPU üzerinde egui ile çiziliyor. Her eylem kimlikli bir komut olduğu için aynı 422 komut ribbon'ı, kısayolları, komut satırını, JSON kontrol kanalını ve MCP sunucusunu besliyor — yani ajanlar da belgeyi sürebiliyor. ArtCraft ekibinin "Crafting Apps" serisinin bir parçası; proje kendini **alpha** olarak tanımlıyor.

## Kullanım alanları
- Word aboneliği istemeyenler için yerel, çevrimdışı yazım ve belge düzenleme.
- Basit-orta karmaşıklıkta .docx belgeleri açmak, düzenlemek, PDF'e aktarmak.
- Toplu dönüştürme: `wordcraft-cli convert report.docx report.pdf` (docx, pdf, odt, rtf, html, md, tex, txt, png).
- Ajan/otomasyon: MCP sunucusu ve kontrol kanalıyla belge üretmek, metin seçmek, sayfa render etmek.
- Linux/BSD/RISC-V gibi Word'ün olmadığı platformlarda çalışmak; tarayıcıda denemek (WASM).
- Açık kaynak ofis yazılımına katkı: Rust, egui, OOXML ve PDF hattı.

## Avantajlar
- **Gerçek çapraz platform:** Windows x64/arm64/x86 (MSI + portable), macOS universal DMG (imzalı ve notarized), Linux x86_64/aarch64/riscv64 (AppImage, Flatpak, deb, rpm, tar.gz), FreeBSD, WebAssembly; CLI ayrı paket.
- **Geniş özellik yüzeyi:** 422 komut; ribbon, stiller, çok düzeyli listeler, tablolar, bölümler, üstbilgi/altbilgi, içindekiler, dipnot, kaynakça (APA/MLA/Chicago/IEEE), izleme değişiklikleri, yorumlar, adres-mektup birleştirme.
- **Dosya desteği:** .docx okuma/yazma, eski .doc içe aktarma, .odt/.rtf/.html/.md/.tex/.txt, seçilebilir metinli PDF dışa aktarma; 27 arayüz dili.
- **Hız iddiası:** paragraf yerleşimi önbellekli; 188 sayfalık belgede yazma başına ~1,4 ms yeniden yerleşim (projenin ölçümü).
- **Ajan dostu:** komut kimlikleri, `wordcraft-cli mcp`, `--control` kanalı, `inspect_document` ile ekran görüntüsü olmadan doğrulama; klasör kısıtlaması (`--automation-read-root/write-root`).
- **Mühendislik disiplini:** ~800 test, 8 CI iş akışı (Linux/Windows/FreeBSD/Nix/paketleme/printing), SonarCloud, CodeRabbit, minisign imzalı sürümler ve `SHA256SUMS.txt`.
- **Şeffaflık:** ROADMAP ve `docs/gaps.md` kendi eksiklerini puanlıyor (hazırlık %60, kararlılık %50, erişilebilirlik %35, grafik/SmartArt %3).
- **Çift lisans (MIT/Apache-2.0) ve çevrimdışı çalışma:** bulut hesabı yok, veri dışarı gitmiyor.

## Dezavantajlar
- **Alpha ve kendi ölçümüyle %60:** "gerçek iş için hazır" tahmini ~%60, profesyonelin haftalık işi için ~%55, günlük temel ihtiyaçlar için ~%63. Gerçek dünya .docx dosyaları hiç test edilmemiş; grafik/SmartArt/OLE turları kaybolabiliyor, sayfalama sadakati %55.
- **Kararlılık ve hata yükü:** 1.372 açık issue, 1.257 açık PR; sürüm numarası bir ayda 0.15'e geldi. HN'de kullanıcılar "alpha için bile fazla buggy", "pazarlama üründen önde" diyor.
- **Grafik/SmartArt/çizim neredeyse yok (%3):** Word belgesindeki grafikler, SmartArt, OLE ve mürekkep korunmuyor; PDF çıktısında "atlanan" içerik log'a yazılıyor.
- **Yazdırma ve erişilebilirlik zayıf:** yerel yazdırma ancak 12 Ekim'de craft-print ile geldi ve hâlâ beta listesinde; arayüz erişilebilirliği %35 (ekran okuyucu/klavye kapsamı sınırlı).
- **İşbirliği yok:** gerçek zamanlı ortak düzenleme, bulut, sürüm geçmişi ve mobil uygulama yok; web sürümü tek kullanıcılı statik WASM.
- **Yapay zekâ ağırlıklı geliştirme:** yol haritası "Opus 5.5 ajan saat"iyle bütçeleniyor, katkıcılar arasında `claude` var (134 commit). HN'de "clean-room" iddiasının eğitim verisiyle çeliştiği ve projenin "AI slop" olabileceği tartışıldı; kod inceleme derinliği ve mimari istikrarı belirsiz.
- **Devasa topluluk yükü:** 29 günde 2.802 commit, 249 katkıcı, 1.524 birleşmiş PR — ama açık kuyruk (1.372 issue + 1.257 PR) bakım kapasitesinin çok üzerinde; destek Discord'a bağlı.
- **Kurulum sürtünmesi:** Rust derlemesi; çeviriler için ayrı `craft-i18n` checkout'u; Wayland'de XWayland (dosya sürükle-bırak) veya `WORDCRAFT_WAYLAND=1`; Windows'ta GPU arka ucu seçimi (`WGPU_BACKEND`).
- **Hukuki/tisari belirsizlik:** "clean-room" ve OOXML uyumluluğu savunulabilir olsa da marka varlıkları lisans dışı (fork'lar kaldırmak zorunda); kurumsal kullanımda hukuk kontrolü önerilir.
- **Ekosistem pazarlaması:** ArtCraft serisinin parçası; HN'de "astroturfing" ve ileride ücretlendirme endişeleri dile getirildi.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **18.905** · Fork: **5.244** · Açık issue/PR: **3.886** · Son push: 2026-12-03 · Son sürüm: **v0.19.1** (2026-11-25)
- Son commit: **5 Kasım 2026** · Yıldız: **17.325** · Fork: 4.777 · Açık issue: **1.372** (2.629 sayısı PR'lar dahil) · Açık PR: **1.257**
- Son sürüm: **v0.15.2 (5 Kasım 2026)**, toplam 16 · 2.802 commit · 249 katkıcı · 1.048 dosya · 15 crate · ~44,9 MB repo · ~17,5 MB Rust kaynağı
- İlk commit: 6 Ekim 2026 · Değerlendirme: **çok aktif / yüksek hızlı alpha** — sürümler haftalık, CI ve imzalı paketler var; ancak topluluk ölçeği (issue+PR kuyruğu) projenin olgunluğunun önünde.

## Best practices
- **Senaryo:** Denemek → **Nasıl kullanılır:** İmzalı paketi indir (macOS DMG notarized), örnek belgeyle aç; kritik dosyayı açmadan önce kopyasını al ve `wordcraft.log`u incele (sorunlu parçalar oraya yazılır).
- **Senaryo:** .docx uyumluluğu → **Nasıl kullanılır:** Belgeyi aç, PDF'e aktar, aynı belgeyi Word/LibreOffice'te aç ve sayfa sayısı/yerleşimi karşılaştır; grafik/SmartArt varsa kaybı baştan kabul et veya Word'de düzenle.
- **Senaryo:** Üretimde kullanmak → **Nasıl kullanılır:** Yalnızca basit-orta belgelerde, otomatik yedekle (recovery klasörü) ve haftalık sürümleri pinle; hukuki/akademik kritik belgelerde çapraz kontrol yap.
- **Senaryo:** Ajanla belge üretmek → **Nasıl kullanılır:** `wordcraft-cli mcp --automation-read-root DIR --automation-write-root DIR` ile klasörü kısıtla; sonucu `inspect_document` ile doğrula; `--control` portunu güvenilmeyen ağa açma.
- **Senaryo:** Toplu dönüştürme → **Nasıl kullanılır:** `wordcraft-cli convert` ile docx→pdf; çıktıları tek tek kontrol et, log'daki "left out" satırlarını raporla.
- **Senaryo:** Katkı → **Nasıl kullanılır:** `AGENTS.md`/`CLAUDE.md` kurallarını oku, `cargo xtask ci` çalıştır, büyük PR'dan önce issue aç; `docs/parity-checklist.md` ve `docs/gaps.md` üzerinden ilerle.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** AppImage otomatik güncellemesini (zsync) kontrollü kullan; sürüm notlarını oku, 0.x'te geriye dönük uyumluluk beklenmemeli.

## Alternatifler
- **LibreOffice Writer** — olgun, ücretsiz, .docx uyumluluğu geniş; arayüz ağır ve eski.
- **Microsoft Word** — referans uygulama ve dosya sadakati; ücretli, kapalı.
- **OnlyOffice / Google Docs** — işbirliği ve bulut öncelikli; çevrimiçi bağımlılık.
- **Collabora Online** — self-hosted işbirliği; sunucu kurulumu ister.
- **AbiWord** — hafif kelime işlemci; bakımı neredeyse durmuş.
- **Typst / LaTeX** — yapısal, kod tabanlı doküman; WYSIWYG değil.
- **Apple Pages** — macOS'ta yerel, ücretsiz; Windows/Linux yok.
- **DeckCraft / GridCraft** — aynı ekibin sunum/tablo uygulamaları; benzer olgunlukta.

## Karar özeti
- ✅ **Kullan:** Açık kaynak, yerel ve hafif bir kelime işlemci denemek istiyorsan; belgelerin basit-orta karmaşıklıktaysa; Linux/BSD/WASM'de Word benzeri bir şey arıyorsan; ajanla belge otomasyonu kuruyorsan; alpha olduğunu bilerek geri bildirim vereceksen.
- ❌ **Kullanma:** Karmaşık .docx'ler, grafik/SmartArt veya hassas sayfalama kritikse; hukuki/akademik belgede tek başına güveneceksen; ekip işbirliği ve bulut gerekiyorsa; ekran okuyucu erişilebilirliği şartsa; kararlı sürüm, destek ve SLA arıyorsan; Word'ün tam yerine geçmesini bekliyorsan.
