# Rustyard — Kullandığınız yazılımlara Rust ile yazılmış alternatifler bulan uygulama mağazası

**Repo:** https://github.com/rustyardorg/rustyard · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rustyard, kullandığın programların Rust ile yazılmış alternatiflerini bulan ve kuran ücretsiz bir uygulama mağazasıdır. "grep" veya "vscode" yazınca ripgrep ya da Zed gibi seçenekleri, ne kadar benzediğini ve neyi yapamadığını gösterir. Pencereli uygulama ve komut satırı olarak Windows, macOS ve Linux'ta çalışır. MCP ile ajanın da kataloğu sorgulayabilir.

Arama kutusuna doğrudan aradığın Rust aracını yazman gerekmez; bugün kullandığın programın adı yeterlidir. Sonuçlar iki sınıfa ayrılır: komutları büyük ölçüde aynı olan "yerine geçen" araçlar ve benzer işi başka biçimde yapanlar. Örneğin ripgrep, grep ihtiyacını karşılayabilir ama seçeneklerin tamamı aynı değildir. Karşılaştırma ekranı bu farkı kurulumdan önce göstermeyi amaçlar.

Rustyard ayrıca bilgisayarında bulunan araçları tarayıp aday önerir. "Oxidize" adlı bölüm öneridir; bütün programlarını izinsiz değiştirmez.

## Kullanım alanları
- Bildiğin bir aracın Rust karşılığını aramak.
- İki uygulamayı özellik özellik karşılaştırmak.
- Yönetici izni istemeden kullanıcı hesabına kurmak.
- Kurulu Rust uygulamalarını toplu güncellemek.
- Ajanına yazılım kataloğu ve onaylı kurulum vermek.
- Sunucuda yalnız komut satırı sürümüyle Rust araçlarını yönetmek.
- Bir ekibin eski programlarında hangi özelliğin eksik olacağını değiştirmeden önce konuşmak.
- Eski bir terminali değiştirmeden önce kullandığı eklenti ve biçimleri tek listede toplamak.

## Avantajlar
- **Eksikleri de gösteriyor:** birebir değişim ile yalnız benzer aracı ayırıyor.
- **İndirmeyi doğrular:** yayımlanan sağlama toplamı denetleniyor, sürümler üç sistemde test kurulumundan geçiyor.
- **Gizli:** hesap, telemetri ve arka plan hizmeti yok.
- **Hafif arayüz:** Electron veya tarayıcı motoru kullanmıyor.
- **Türkçe README** ve MIT lisansı var.
- **Geri dönüş komutu düşünülmüş:** `replace` ile `ls` komutunu `eza`ya yönlendirdiğinde `restore` önceki davranışa dönmeyi sağlıyor.
- **Çevrimdışı katalog kullanımı mümkün:** hesap ve sürekli bağlantı istemediği için daha önce alınmış bilgiyi kapalı ortamda inceleyebilirsin.
- **Ayrı metin tabanlı sürüm var:** ekran kartı kitaplığı istemeyen küçük Linux programı konteyner ve sunucular için hazırlanmış.
- **Açık veri kataloğu:** aynı listeyi JSON veya API üzerinden kendi iç aracında kullanabiliyorsun.
- **Kurulum yolunu kendin seçebilirsin:** Homebrew, Scoop, `.deb`, `.rpm`, Nix veya kaynaktan derleme anlatılmış. Kurum yalnız bilinen paketleyiciye izin veriyorsa uygun yolu seçmek kolaylaşır.
- **Birlikte çalışabilir:** README WinGet, Scoop ve Homebrew kullanımını bırakmanı istemiyor. Rustyard'ı yalnız karşılaştırma için kurup asıl güncellemeyi eski yöneticinde tutabilirsin.

## Dezavantajlar
- **Yalnız Rust uygulamaları:** Homebrew veya WinGet'in yerini tek başına almaz.
- **Sağlama toplamı güven demek değildir:** dosyanın değişmediğini gösterir, uygulamanın zararsız olduğunu kanıtlamaz.
- **Topluluk kaydı:** uygulama eklemek dört satırlık PR ile yapılabiliyor; kaynağı yine kontrol etmelisin.
- **Komut değiştirme şaşırtabilir:** `ls` yerine `eza` gelince betiklerin farklı çıktı alabilir.
- **Bazı kanallar hazır değil:** WinGet ve AUR paketleri README'ye göre henüz kabul bekliyor.
- **Çok genç:** iki haftada 0.57'ye gelmiş, 1.0 değil.
- **Rust ile yazılması tek başına üstünlük değildir:** hız, bakım, eklenti ve biçim uyumunu ayrıca karşılaştır. Eski aracın yıllardır çalışan özelliğini kaybedebilirsin.
- **Kayıt uyarısı da gözden geçirilmeli:** açık kayıtta bir uygulama için katalog alarmı bulunuyor (#838). Rozeti görür görmez kurmak yerine kaynağı ve son sürümü incele.
- **Toplu güncelleme geniş etki yapar:** birbirinden bağımsız araçlarda aynı gün oluşan değişiklik, sorunun hangi paketten geldiğini saklayabilir.
- **Tek ad iki farklı ürün olabilir:** "terminal" araması görünüşte benzer sonuç verse de uzak oturum, sekme ve eklenti ihtiyacını sen ayırmalısın. Katalog puanı kendi işini bilmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.028** · Fork: **196** · Açık issue/PR: **62** · Son commit: [2026-12-30](https://github.com/rustyardorg/rustyard/commit/2b68c1e3ce86a6f7d1e92e117e4f5c9e40ad2ac6) · Son sürüm: [v0.57.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.57.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/rustyardorg/rustyard)
- Değerlendirme (2026-12-30): **çok aktif** — 14 Aralık 2026'da açıldı; açık PR'ların çoğu kataloğa uygulama ekliyor. Belgeler incelendi, kurulum yapılmadı.

## Best practices
- **Senaryo:** Araç değiştirmek → **Nasıl kullanılır:** Önce `rustyard compare` ile eksiklere bak, eski aracı silmeden iki hafta yan yana kullan.
- **Senaryo:** Betik güvenliği → **Nasıl kullanılır:** `rustyard replace` kullanmadan önce otomasyonlarını dene; sorun olursa `restore` ile dön.
- **Senaryo:** Ajanla kurulum → **Nasıl kullanılır:** Ajanın seçimini uygulamanın GitHub sayfası ve yayıncısıyla karşılaştırmadan onay verme.
- **Senaryo:** Ekip → **Nasıl kullanılır:** Uygulama sürümlerini yaz ve toplu güncellemeyi önce tek bilgisayarda dene.
- **Senaryo:** Günlük terminal → **Nasıl kullanılır:** `ls`, `grep` ve metin düzenleyiciyi aynı anda değiştirme. Bir hafta yalnız birini kullan, eski çıktı biçimine bağlı betiklerini kaydet.
- **Senaryo:** Güven kontrolü → **Nasıl kullanılır:** Uygulamanın resmî sayfası, lisansı, bakım tarihi ve indirilen dosya özetine bak. Rustyard'ın özeti eşleşse bile yayıncıyı değerlendirmek sana kalır.
- **Senaryo:** Ajan önerisi → **Nasıl kullanılır:** Ajandan aracın yalnız avantajını değil "neyi yapamıyor?" bölümünü de çıkarıp mevcut iş akışınla karşılaştırmasını iste.
- **Senaryo:** Ekip geçişi → **Nasıl kullanılır:** Üç kişiye aynı gerçek işi yaptır, eski ve yeni araçta kaç kez belge aradıklarını yaz. Yalnız açılış süresine göre karar verme.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Önce `rustyard update` sonucunu listele, kritik uygulamaları tek tek yükselt ve önceki sürümün nasıl geri alınacağını yanına yaz.

## Alternatifler
- **Homebrew** — Rust dışındaki araçları da yöneteceksen.
- **WinGet / Scoop** — Windows'ta geniş ve yerleşik paket kaynağı istiyorsan.
- **Cargo** — Rust aracını kaynağından kendin derleyeceksen.
- **mise** — Program katalogundan çok, proje başına belirli sürümleri yönetmek istiyorsan.
- **Nix** — Bütün araç sürümlerini yeniden kurulabilir biçimde tanımlaman gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bildiğin araçlara Rust alternatifi arıyor ve eksiklerini görerek denemek istiyorsan.
- ❌ **Kullanma:** Bütün sistem paketlerini tek yerden yönetecek veya kurumsal onaylı bir mağaza arıyorsan.
