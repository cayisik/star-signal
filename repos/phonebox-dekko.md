# phonebox-dekko — eski telefonunuzu Mac, Windows veya Linux bilgisayarınız için dokunmatik panele çeviren Dekko eklentisi

**Repo:** https://github.com/Aryan-Techie/phonebox-dekko · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Dekko, çekmedeki eski iPhone, iPad ya da Android telefonu, bilgisayarınızın yanında duran dokunmatik bir panele çevirir; PhoneBox bağlantı uygulamasının eklentisi (add-on) olarak çalışır. Ekranda uygulama kısayolları, bekleyen yapay zekâ ajan oturumları, şarkı sözleri, görevler, ses kaydırıcısı, mikrofon/kamera ışığı, bekleme saati ve kendi komutlarınızı çalıştıran düğmeler gösterir. Hesap ve sunucu yoktur; denemek için telefonda kurulum bile gerekmez.

**Kurulum notu.** [package.json](https://github.com/Aryan-Techie/phonebox-dekko/blob/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/package.json) içinde tanımlanan çalışma koşullarına bakın. Paketin tanımladığı betikler arasında `test`, `test:part` ve `test:safari` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- Masa paneli: uygulamaları tek dokunuşla açma, basılı tutup kapatma, bilgisayarı kilitleyince saate dönüşme
- Ajan izleme: yapay zekâ oturumları listesinde cevabı bekleyeni öne çıkarma, dokununca penceresini getirme, limit halkalarını görme
- Medya kontrolü: şarkı sözlerini izleme ve satıra dokunup şarkıda atlama, ses çıkışını parmağınızla ayarlama
- Günlük işler: Todoist görevleri, sonraki toplantılar, Rahatsız Etme (DND) açma/kapama
- Kişisel komut düğmeleri: "Yayımla" gibi kendi komutunuzu düğmeye bağlama; çalışırken nokta, bitince yeşil tik
- Gizlilik göstergesi: Meet kamera/mikrofon kullanırken telefon kenarında kırmızı ışık

## Avantajlar
- Ücretsiz ve hesapsız: açık kaynak, hesap/sunucu/istatistik yok; tek dışa giden istek şarkı sözlerinde lrclib.net'e gider, geri kalanı (belirteçler, komutlar, toplantı bağlantıları) bilgisayarda kalır
- Geniş uyumluluk: macOS 14+, Windows 10/11, Linux; Android 5+ ve iOS 15.4+ telefonlar, dikey/yatay ve tablette iki sayfa
- Güvenli güncelleme modeli: kendi kendini güncellemeden yalnızca kendi anahtarıyla imzalı sürümleri alır; kaldırma (`dekko uninstall`) ayarları koruyup PhoneBox'ı eski haline getirir
- Kurmadan deneme: dekko.aroice.in/try adresi eski telefonun ekranını doldurur, kurulum yok; tarayıcıda deneme modu da var
- Hızlı olgunlaşma: 23 Aralık'ta açılıp 27 Aralık'ta v1.17.0'a ulaştı; CI Mac/Windows/Linux testleriyle belgeli, sınırlar ve test kapsamı dürüstçe listeli

## Dezavantajlar
- Çok yeni ve tek kişilik: 4 günlük repo, 1 katkıcı; PhoneBox tarafı ayrı bir geliştiriciye (Ersin Koç) ait — Dekko bağımsız proje, PhoneBox ile ilişkili değildir
- Sürüm kilidi: PhoneBox 0.13 dışında sürümü reddeder; bağlantı katmanı değişirse Dekko beklemek zorunda kalır, iki projenin sürüm uyumu kırılgan
- Platform olgunluğu dengesiz: Windows yalnızca sanal makine ve CI'da denendi, gerçek masada telefonla denenmedi; Linux GNOME'da küçük bir uzantı (extension) ister, iPad henüz bildirilmedi
- Telefon tarafı kısıtları: iPhone/iPad Safari üzerinden Wi-Fi ile bağlanır; Firefox web siteleri açar ama hiçbir program sekme isteyemez
- Kurulum biraz elle: PhoneBox ayrıca kurulmalı, iPhone/iPad için kod okutup yazmanız gerekir; Homebrew/curl betiği yolu var ama "okuyup çalıştır" adımı ilk kez korkutabilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **206** · Fork: **9** · Açık issue: **2** · Son commit: [2026-12-27](https://github.com/Aryan-Techie/phonebox-dekko/commit/78f4e921490787b37c911c4a54f8ac78499731f4) · Son sürüm: [v1.17.0](https://github.com/Aryan-Techie/phonebox-dekko/releases/tag/v1.17.0) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/Aryan-Techie/phonebox-dekko)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 23 Aralık'ta açıldı, 27 Aralık’ta v1.17.0 yayımlandı ve commit geldi; tek katkıcı ve PhoneBox sürüm kilidi tempo riskidir.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/Aryan-Techie/phonebox-dekko/commits/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/) aynı güne (2026-12-29) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

## Best practices
- **Senaryo:** Kurmadan deneme → **Nasıl kullanılır:** Eski telefonda dekko.aroice.in/try adresini açın; beğenmezseniz tarayıcıdaki deneme sayfasıyla yetinin — kurulum yalnızca beğendiğinizde gerekli
- **Senaryo:** Kurulum sırası → **Nasıl kullanılır:** Önce PhoneBox 0.13 kurun (sürüm kilidi), sonra Mac/Linux'ta `curl` betiğini ya da Homebrew'u, Windows'ta PowerShell yolunu çalıştırın; betiği çalıştırmadan önce okuyun (install.sh belgeli)
- **Senaryo:** Paneli kişiselleştirme → **Nasıl kullanılır:** Tarayıcıdaki ayar sayfasında uygulama/komut düğmelerini seçip Apply'e basın; iPhone/iPad için kodu okutup girin, renkleriniz ve kenar ışığı ayarlarını önizlemeden doğrulayın
- **Senaryo:** Güncelleme ve kaldırma → **Nasıl kullanılır:** `dekko update` yenilikleri gösterip onayınızı bekler; gerekirse `dekko uninstall` ayarlarınızı koruyup PhoneBox'ı geri yükler — kendi kendine güncelleme beklemeyin
- **Senaryo:** Gizlilik kontrolü → **Nasıl kullanılır:** docs/PRIVACY.md'deki istek listesini gözden geçirin; şarkı sözü dışında dışa istek gitmediğini, komutlarınızın bilgisayarda kaldığını doğrulayın

**Uygulama örneği.** Telefonu yatay konuma çevirip ekranın dört köşesinde işaretçi hareketini deneyin. Bağlantı yenilenince basılı tutma durumunun temizlendiğini doğrulayın. Gecikmeyi yorumlarken ağ koşuluyla dokunma hassasiyetini ayrı değiştirin.

İlgili kaynak — [config.example.json](https://github.com/Aryan-Techie/phonebox-dekko/blob/fbc3f0df92e64ea13c8704063e3d6dbdba9a12eb/config.example.json).

## Alternatifler
- **PhoneBox (tek başına)** — yalnızca telefon-bilgisayar bağlantısı ve ekran paylaşımı yetiyorsa; Dekko'nun panel sayfaları/ajan listesi katmanı yok
- **Stream Deck (donanım)** — fiziksel düğmeler ve garantili destek istiyorsan; ücretli donanım ve yazılım bağımlılığı, eski telefon geri dönüşümü yok
- **Touch Portal** — çok platformlu dokunmatik konsol ve geniş düğme eylemleri gerekiyorsa; hesap/ücret modeli ve Dekko'nun ajan/medya odaklı sayfaları yok
- **Unified Remote /el yapımı kısayol uygulamaları** — yalnızca ses/fare kumandası yeterliyse; görev, söz ve bekleyen ajan göstergeleri kendi betiklerinize kalır

## Karar özeti
- ✅ **Kullan:** Çekmedeki eski telefon/tableti Mac, Windows ya da Linux'un yanında ücretsiz, hesapsız bir dokunmatik panele çevirmek; ajan oturumu, görev, medya ve kendi komut düğmelerini tek ekranda görmek ve PhoneBox 0.13'ü kurmak istiyorsan.
- ❌ **Kullanma:** Windows'ta gerçek masa testini bekliyorsan; iPad'i hemen şart koşuyorsan; PhoneBox sürüm kilidine katlanamıyorsan; ya da fiziksel, garantili bir Stream Deck deneyimi ve olgun uzun ömür arıyorsan.
