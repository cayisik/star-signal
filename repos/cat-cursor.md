# cat-cursor — Mac ve Windows'ta normal imleci eğlenceli bir kediye (veya tilki/tavşana) çeviren, izin istemeyen ve internete çıkmayan masaüstü oyuncağı

**Repo:** https://github.com/brocketdesign/cat-cursor · **Dil:** Swift · **Lisans:** yok (belirtilmemiş)

## Ne işe yarar?
Cat Cursor, Mac (macOS 14+, Apple Silicon/Intel) ve Windows 10/11'de sistem imlecini fareyi kovalayan animasyonlu bir kediyle değiştirir; tilki, tavşan, 12 hazır karakter ve Mac'e özel 6 süper kahraman da vardır. Tık, kaydırma, mırlama ve baş dönmesi gibi tepkilere yumuşak ses efektleri ekler, boş bırakınca ip yumruğu, kurmalı fare, tüy ya da peluş balıkla oynatır. Kendi karakterinizi renk/göz/kulak/kuyruk/aksesuar, emoji ya da kendi resminizle yapabilirsiniz; uygulama izin istemez, internete çıkmaz ve Ctrl-Alt-Shift-C (Mac: Control-Option-Command-C) ile açılıp kapanır.

**Depo yapısı.** [İncelenen sürümde](https://github.com/brocketdesign/cat-cursor/tree/320436985a25f86e9e4518ab54f4dce4d7f83117) GitHub tarafından listelenen 79 dosyanın 3 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `windows/` (21), `Sources/` (18) ve `Sounds/` (11). `windows/` altında en sık görülen uzantıların dağılımı 18 `.cs`, 1 `.csproj` ve 1 `.manifest`. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/windows.yml](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/.github/workflows/windows.yml) ve [.github/workflows/languages.yml](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/.github/workflows/languages.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Gündelik masaüstüne eğlence: fareyi kovalayan kedi, tık/kaydırma tepkileri ve kapatılabilir sesler
- Kişisel imleç karakteri: 12 karakter, 6 süper kahraman (şimdilik Mac), pelerin/kostüm/güç ekleme
- Bekleme anında oyun: fare birkaç saniye boşta kalınca seçilen oyuncakla oynama
- Kendi stilini yapma: desen, göz, kulak, kuyruk, aksesuar, emoji ya da kendi görseli; "Surprise me" ile rastgele
- Kendi dilini ekleme: İngilizce, Çince, Fransızca, Japonca, İspanyolca hazır; "Create a language…" ile yeni dil/miyavlama çevirisi
- Tanıtım ve paylaşım: ekran kaydı/videoda dikkat çeken canlı imleç, yayın ve ders anlatımları

## Avantajlar
- Gizlilik ve hafiflik: izin istemez, internete çıkmaz; kapatınca normal ok imleci geri gelir, kaldırma yalnızca uygulamayı silmekten ibaret
- İki platform: Mac'te Swift, Windows'ta C# sürüm; her değişiklik GitHub'da derlenip test ediliyor, `./build.sh` ile kendiniz de derleyebilirsiniz
- Zengin ve sevimli içerik: 12 karakter, Mac'te 6 süper kahraman (yıldırım, ateş, buz, deprem, gölge dumanı, yıldız güçleri), oyuncaklar ve her hayvana özel ses
- Tam kişiselleştirme: renk/desenden aksesuara kadar düzenleme, kendi resminizi/emoji'nizi kullanma, uygulama simgeleri de seçiminize uyuyor
- Dil ekleme kolaylığı: küçük metin dosyasıyla çeviri yapıp anında ekleyebilirsiniz; paylaşıma uygun akış belgeli
- Ücretsiz indirme: Mac ve Windows zip'leri sürüm sayfasından hazır, ekstra kurulum yok

## Dezavantajlar
- Lisans yok: GitHub'da lisans belirtilmemiş; kodu kopyalayıp dağıtmanın yasal zemini belirsiz, ticari/kurumsal kullanımda riskli
- Çok yeni ve tek geliştirici: 25 Aralık 2026'da açıldı, 1 katkıcı; 63 açık issue ile tempo ve düzeltmeler tek kişiye bağlı
- İmzalı değil: Mac'te ilk açılışta "Open Anyway", Windows'ta SmartScreen'de "More info → Run anyway" gerekir (ücretli geliştirici hesabı/sertifika yok)
- Windows daha az test edilmiş: README bunu açıkça söyler; süper kahramanlar şimdilik yalnızca Mac'te
- İş odaklı değil: üretkenlik aracı değil, dikkat dağıtabilir; sesler/oyuncaklar herkese uygun olmayabilir
- Sürüm disiplini genç: v1.4 iki günde geldi; otomatik güncelleme yok, yeni sürümü elle indirmeniz gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1050** · Fork: **196** · Açık issue: **63** · Son commit: [2026-12-26](https://github.com/brocketdesign/cat-cursor/commit/320436985a25f86e9e4518ab54f4dce4d7f83117) · Son sürüm: [v1.4](https://github.com/brocketdesign/cat-cursor/releases/tag/v1.4) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/brocketdesign/cat-cursor)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 25 Aralık'ta açıldı, 26 Aralık'ta v1.4 yayımlandı ve aynı gün son commit geldi; ancak tek katkıcı ve lisanssız olması bakım riskini büyütüyor.

## Best practices
- **Senaryo:** İlk kurulumda güvenlik uyarısını aşma → **Nasıl kullanılır:** Zip'i açın, Mac'te **System Settings > Privacy & Security > Open Anyway** ya da Windows'ta **More info > Run anyway** deyin; bunu yalnızca ilk açılışta yaparsınız, sonra uygulama simgesinden kapatıp açabilirsiniz
- **Senaryo:** Ofiste rahatsız etmeden kullanma → **Nasıl kullanılır:** Uygulama simgesi menüsünden sesleri kapatın, **Cursor** sekmesinden sesi kısın; oyuncağı "hiçbir şey"e alın, Control-Alt-Shift-C ile anında kapatın
- **Senaryo:** Kendi karakterini/dilini yapma → **Nasıl kullanılır:** Renk/deseni değiştirin ya da kendi resminizi yükleyin; dil için konuşma balonundan **Create a language…** ile metin dosyasını çevirip **Add a language…** ile ekleyin
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** Simge menüsünden çıkın, dosyayı silin; başka ayar/iz kalmaz, normal imleç geri gelir

**Uygulama örneği.** İmlecin görünen pati ucuyla gerçek tıklama noktasını küçük hedeflerde karşılaştırın. İkinci monitöre geçerken ölçek değişiyorsa aynı denemeyi yineleyin. Metin seçimi ve pencere kenarını tutma sırasında sistem işaretlerinin okunur kalması önemlidir.

İlgili kaynak — [Languages/check.py](https://github.com/brocketdesign/cat-cursor/blob/320436985a25f86e9e4518ab54f4dce4d7f83117/Languages/check.py).

## Alternatifler
- **Cursorful / Cursor Lab gibi imleç özelleştirme uygulamaları** — Yalnızca imleç şekli/rengi değiştirmek ve olgun ürün desteği istiyorsanız; animasyonlu kedi ve oyuncaklar onlarda yok
- **Mouse Actions / pointer efekt araçları** — Tık halkası, vurgulama gibi sunum odaklı efektler öncelikliyse
- **Kendi imleç temalarınızı .cur/.ani ile işletim sisteminden yüklemek** — Sıfır uygulama riskiyle yalnızca görünüm değiştirmek istiyorsanız

## Karar özeti
- ✅ **Kullan:** Mac veya Windows'ta masaüstüne eğlence katmak, kendi sevimli karakterinizi/imlecinizi yapmak ya da ekran kayıtlarınızı canlandırmak istiyorsanız; izin istemeyen, çevrimdışı çalışan hafif bir oyuncak olarak.
- ❌ **Kullanma:** Lisanssız ve imzası olmayan, tek geliştiricili iki günlük bir sürümü kurumsal/kritik makineye kuracaksanız; Windows'ta süper kahraman özellikleri bekliyorsanız ya da dikkat dağıtmayacak sade bir imleç gerekiyorsa.
