# offidia — notları ve düzenleyiciyi aynı HTML dosyasında taşıyan defter

**Repo:** https://github.com/cr545l/offidia · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
offidia, not defteri ile düzenleyicisini tek HTML dosyasında birleştiren çevrimdışı bir uygulamadır. Dosyayı tarayıcıda açar, yazmaya başlarsın; başka bilgisayara kopyalayınca notlar ve uygulama birlikte gider. Sayfa ağacı, tablo, pano, takvim, zaman çizelgesi, formül, diyagram ve eklenti desteğiyle Notion benzeri işler yapar. Sunucu veya hesap gerekmez.

Dosyada iki şey birlikte bulunur: uygulamanın kendisi ve notların JSON verisi. Bu yüzden `offidia.html` hem defter hem programdır. Chrome veya Edge'de aynı dosyayı seçtiğinde içindeki not bölümü güncellenir, uygulama kodu ise yerinde kalır. Firefox ve Safari'de ise değişmiş kopyayı ayrıca indirmen gerekebilir.

Tablo satırı bir sayfa gibi açılabilir. Aynı görevi önce pano kartı, sonra takvim günü, sonra tablo satırı olarak görebilirsin. Bu görünüm değiştikçe içerik kopyalanmaz. Notion'dan geçerken önce küçük bir tabloyu taşıyıp formüllerin aynı sonucu verdiğini kontrol etmek daha güvenlidir.

## Kullanım alanları
- USB bellekte taşınabilir proje defteri tutmak.
- El kitabını çalışan düzenleyicisiyle birlikte teslim etmek.
- Görevleri tablo, pano ve takvimde görmek.
- Notları yapay zekâ ajanının okuyabileceği JSON olarak saklamak.
- Saha ziyaretinde internetsiz gözlem ve fotoğraf notu tutmak.
- Eğitim belgesini öğrencinin değiştirebileceği tek dosya hâlinde vermek.
- Proje işini tablo, takvim ve grafik görünümünde aynı anda değerlendirmek.

## Avantajlar
- **Gerçekten tek dosya:** internet olmadan yazı, arama, veritabanı ve diyagram çalışıyor.
- **Kendine kaydeder:** Chrome ve Edge'de dosyayı bir kez seçmek yeterli.
- **Veri açık:** içerik düz JSON bloğunda; başka araçla okunabilir.
- **Zengin özellik:** aynı veriyi dokuz farklı görünümde gösterebilir; lisans MIT.
- **Sağdan sola yazı ayrı düşünülmüş:** Arapça ve İbranice arayüz ile paragraf yönü birlikte ayarlanabiliyor; kod bloklarının yönü ise bozulmuyor.
- **Formül ve filtreler yerelde:** liste, tarih ve koşullu işlem için ağ bağlantısı gerekmiyor. Küçük proje raporunu internetsiz toplantıda gösterebilirsin.
- **Eklenti izni açık:** yeni eklenti, neye dokunabileceğini sınırla söylüyor ve kullanıcı izin vermeden çalışmıyor.
- **Her satır ayrıntı taşıyabiliyor:** kısa tablo hücresine sığmayan karar notu, satır sayfasının içine yazılıp kart görünümünü kalabalıklaştırmıyor.
- **CSV ile çıkış var:** tabloyu başka hesap tablosuna taşımak veya var olan listeyi içeri almak için uygulamanın kendi biçimine bağlı kalmıyorsun.

## Dezavantajlar
- **Türkçe arayüz yok;** 11 dil arasında Türkçe listelenmiyor.
- **Firefox ve Safari'de kayıt farklı:** değiştirilmiş kopyayı kendin indirmelisin.
- **Eşzamanlı ortak yazım için değil:** iki kopyada yapılan değişiklikler ayrı sürüm oluşturur.
- **Tek dosya tek risk:** silinen veya bozulan dosya bütün defteri etkiler; yedek şart.
- **Dosya şifreli değildir:** onu alan herkes notlarını okuyabilir. Dış görseller internetsiz açılmaz.
- **Aynı dosyanın iki kopyası birleşmez:** e-posta ekindeki eski nüsha değişirse eklenen notlar iki ayrı yerde kalır. Tek bir ana kopya belirlemek şart.
- **Eklenti güveni sürer:** sandbox izinleri sınırlasa da kötü eklenti yanlış veri gösterebilir veya erişmesine izin verdiğin alanı değiştirebilir.
- **Büyük defter tarayıcıyı yavaşlatabilir:** resimler ve uzun tablolar tek HTML içinde birikince açma ve kaydetme süresi artar.
- **Hesap kurtarma yok:** dosyayı kaybedince sunucudan geri isteyebileceğin otomatik sürüm bulunmaz. Yedek senin işindir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **627** · Fork: **104** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/cr545l/offidia/commit/8f57efed1fdb91975f1637cc8ae1a2546a3df9ab) · Son sürüm: [v1.4.349](https://github.com/cr545l/offidia/releases/tag/v1.4.349) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/cr545l/offidia)
- Değerlendirme (2026-12-30): **çok aktif** — 12 Aralık 2026'da açıldı, 1.4.349'a geldi. Açık kayıt olmaması kullanım riskini sıfırlamaz. README incelendi, uygulama denenmedi.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Chrome'da Edit'e bas, aynı dosyayı seç, "Saved" yazısını gör ve dosyayı yeniden açarak doğrula.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Günlük kopyayı tarihli sakla; bulut klasörü kullanıyorsan iki cihazda aynı anda açma.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** Göndermeden önce gizli sayfaları, yorumları ve eklenti izinlerini kontrol et.
- **Senaryo:** Başlangıç kontrolü → **Nasıl kullanılır:** Dosyayı Chrome'da aç, bir satır yaz ve kapat. Yeni sekmeden aynı dosyayı açıp satırın orada olduğunu görmeden önemli notlarını taşıma.
- **Senaryo:** Klasör düzeni → **Nasıl kullanılır:** `offidia.html` için tek ana klasör seç. Günlük dosyayı tarihli kopyala, asıl dosyayı ise iki bulut klasöründe aynı anda açma.
- **Senaryo:** Ekip belgesi → **Nasıl kullanılır:** Bir kişi dosyayı değiştirsin, öbürü kapalı kopyasını beklesin. Eşzamanlı metin yazılması gerekiyorsa ortak doküman aracına geç.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** Bilinmeyen eklentiyi boş defterde aç, istediği izinleri oku ve bir takvim satırında neyi değiştirdiğini gör. Sonra ana dosyaya ekle.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** İçeriği başka tarayıcı profilinde aç ve gizli sayfa, yorum ile dış bağlantıları tara. Yalnız sayfa başlığını silmek veriyi silmez.
- **Senaryo:** Tablo taşımak → **Nasıl kullanılır:** Önce 20 satır CSV al, tarih ve çoklu seçimi kontrol et. Formül, bağlı satır ve kişi alanı doğruysa bütün listeyi aktar.

## Alternatifler
- **Obsidian** — Her notu ayrı Markdown dosyasında tutmak istiyorsan.
- **tolaria** — Yerel bilgi tabanını farklı bir düzenle yönetmek istiyorsan.
- **Google Docs / Notion** — Birden çok kişi aynı anda yazacaksa.
- **Joplin** — Uçtan uca şifreleme ve cihazlar arası eşitleme tek dosyadan önemliyse.
- **Logseq** — Notlarını açık Markdown klasörü ve bağlantı ağı olarak tutmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Notlarını uygulamasıyla birlikte tek dosyada taşımak ve internetsiz kullanmak istiyorsan.
- ❌ **Kullanma:** Canlı ekip çalışması, Türkçe arayüz, şifreleme veya otomatik çok cihaz eşitlemesi gerekiyorsa.
