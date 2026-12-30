# PdfCraft — saf Rust ile sıfırdan yazılmış açık kaynak PDF okuyucu ve düzenleyici

**Repo:** https://github.com/storytold/pdfcraft · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
PdfCraft, Adobe Acrobat'ın ücretsiz ve açık kaynak alternatifi olarak konumlanan, saf Rust ile yazılmış bir masaüstü PDF okuyucu/düzenleyicidir. PDF görüntüleme, metin arama, sayfa düzenleme (birleştirme, bölme, döndürme), yorum ekleme, form doldurma, imzalama, şifreleme, redaksiyon (gizleme) ve hafif metin düzenlemeyi tek uygulamada yapar; macOS, Windows, Linux, FreeBSD ve web'de çalışır. Aynı yetenekler `pdfcraft-cli` ve opt-in MCP sunucusu üzerinden AI ajanlarına da açılır; hesap, telemetri veya bulut gerektirmez.

**Kurulum notu.** [Cargo.toml](https://github.com/storytold/pdfcraft/blob/58b865115e42fe941dddc5390461ee21bd1e87f5/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.95`. Bağımlılık bildiriminde `craft`, `craft-markdown`, `edit-session`, `craft-ui` ve `craft-quit` yer alıyor.

## Kullanım alanları
- Linux/FreeBSD gibi Acrobat'ın olmadığı ortamlarda günlük PDF okuma, not alma, form doldurma ve imzalama
- Sözleşme, fatura, rapor gibi belgelerde sayfa birleştirme/bölme, yeniden sıralama ve döndürme
- Hassas belgelerde kalıcı redaksiyon (metin çıkarımından da silen) ve "sahte redaksiyon" denetimi
- Ajan iş akışları: Claude vb. AI ajanlarına `pdfcraft-cli mcp` ile PDF okuyup yorum ekletme, form doldurtma
- Toplu işlemler: `pdfcraft-cli run --script steps.json --root ./work` ile JSON betiğiyle seri PDF işlemleri
- Kendi Rust uygulamana PDF otomasyonu gömmek: `pdfcraft_automation::Automation::call` API'si

## Avantajlar
- Yerel ve hızlı: tek native uygulama, hesap/telemetri/bulut yok, çevrimdışı çalışır
- Güvenli kayıt: normal kayıt orijinal baytları bozmadan artımlı güncelleme yazar, yazma atomiktir, derin geri alma vardır
- Güçlü render: kerning, bitişik harf, sağdan sola yazı, dikey CJK, renkli emoji; pdf.js'in 983 dosyalık test korpusunda 0 çökme iddiası
- Ajan dostu: CLI, opt-in MCP sunucusu ve JSON-Schema'lı araç tablosu; `--root` ile dosya erişimi sınırlanabilir
- Zengin platform desteği: macOS, Windows, Linux (AppImage/Flatpak/deb/rpm), FreeBSD ve web için hazır sürümler
- Çok hareketli gelişim: kurulduğu günden (30 Eyl 2026) bu yana 3 ayda 24 binden fazla yıldız, son sürüm v0.23.2, neredeyse günlük commit

## Dezavantajlar
- Proje kendini açıkça **alpha** ilan ediyor: Ekim 2026 itibarıyla hedef özelliklerin %57'si, günlük iş akışı hazırlığı ~%55; mevcut metni düzenlemek (%30) ve OCR (%15) çok zayıf
- Yüksek issue yükü: 4.557 açık issue/PR — çok hızlı hareketin bedeli; ciddi hata raporları var (tarayıcı sayfada redaksiyonun dosyayı ~1,3 KB'a indirmesi, 186 MB/9.445 sayfalık PDF'te ~16 GB RAM, yazdırma çökmesi, çoklu sütunda yanlış metin sırası)
- Dönüştürme zayıf: ofis belgesinden PDF'e içe aktarma yok; PDF→Word/HTML dışa aktarma düzeni bozuyor (tablo, madde işareti, başlık/altlık kaybı)
- OCR yalnızca Latin alfabesi (İngilizce); Arapça/İbranice gibi sağdan sola metinlerde sorun bildirimleri var, tam XFA formları yok
- MCP güvenliği: kök dizin (`--root` / `--automation-*-root`) verilmezse ajanın dosya sistemi erişimi sınırsız; ayrıca yorum eklerken yerel kullanıcı adının metadata'ya yazılması gibi gizlilik notları var
- Marka/logo (ArtCraft) lisansı açık kaynak değil; çatallanmış sürümlerin logoları kaldırması gerekiyor. `pdfcrafttool` adlı JS/WASM projesiyle isim karışıklığı da yaşanıyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **24.187** · Fork: **8.162** · Açık issue/PR: **4.582** · Son commit: **2026-12-22** · Son sürüm: **v0.23.2** (2026-12-02) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22'de (2026-12-22), son sürüm v0.23.2 2026-12-02'de çıktı; 30 Eylül 2026'da açılan repo 24.187 yıldıza ulaştı ve günlük commit temposu sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/storytold/pdfcraft/commits/58b865115e42fe941dddc5390461ee21bd1e87f5/) 2026-12-28 ile 2026-12-29 arasındaki 2 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Riskli belge düzenleme:** Redaksiyon veya kapsamlı metin düzenlemeden önce mutlaka dosyanın bir kopyasında çalış; tarayıcı (görüntü tabanlı) PDF'lerde redaksiyonu ayrı bir araçla doğrula.
- **Kritik çıktı doğrulama:** Şifreli veya dönüştürülmüş çıktıyı (Word/HTML) teslim etmeden önce Acrobat/başka bir okuyucuda açıp düzen bozulmasını kontrol et.
- **Ajan entegrasyonu:** MCP'yi başlatırken `--automation-read-root` ve `--automation-write-root` (veya `--root`) ile erişimi tek klasöre kilitle; yalnızca güvenli, yedekli klasörlerde kullan.
- **Toplu işler:** CLI'yi `--script steps.json --root ./work --report` ile çalıştır; her adımın sonucunu JSON raporundan doğrula.
- **Büyük dosyalar:** 100 MB üstü çok sayfalı PDF'lerde belleği izle; donma/şişme görürsen CLI'de `info`/sayfa bazlı işlemlere böl veya başka bir okuyucuya geç.

**Uygulama örneği.** Bir PDF kopyasına açıklama ekleyip başka okuyucuda açın. Metin seçimi, sayfa sırası ve açıklamanın konumunu doğrulayın. Görsel benzerlik tek başına metin katmanını sınamaz.

İlgili kaynak — [ACCESSIBILITY.md](https://github.com/storytold/pdfcraft/blob/58b865115e42fe941dddc5390461ee21bd1e87f5/ACCESSIBILITY.md).

## Alternatifler
- **Okular / Evince** — sadece güvenilir görüntüleme ve not alma yeterliyse, olgun ve oturmuş araçlar
- **LibreOffice Draw** — basit PDF düzenleme ve ofis belgesi→PDF dönüşümü gerekiyorsa
- **Stirling-PDF** — sunucu/self-hosted toplu PDF işlemleri (birleştirme, bölme, OCR) istiyorsan
- **Sumatra PDF** — Windows'ta hafif, olgun ve büyük dosyalarda kanıtlanmış okuyucu
- **qpdf / pdfcpu** — komut satırında yalnızca güvenilir sayfa/şifre işlemleri için
- **Adobe Acrobat / PDF Expert** — mevcut metin düzenleme, OCR, XFA formları ve kurumsal imza şartsa

## Karar özeti
- ✅ **Kullan:** Ücretsiz, yerel, açık kaynak PDF okuma/düzenleme/redaksiyon ve ajan entegrasyonu arıyorsan; riskli olmayan günlük işleri yedekli dosyalarda yapacaksan; Linux/FreeBSD'de Acrobat alternatifi istiyorsan.
- ❌ **Kullanma:** Hukuki/mali belgelerde kesin doğruluk gerekiyorsa (alpha + kritik hata raporları); güçlü metin düzenleme, İngilizce dışı OCR veya kayıpsız Word dönüşümü şartsa; düşük issue yükü ve olgun kararlılık bekliyorsan; ajanlara sınırsız dosya erişimi vermek istemiyorsan.
