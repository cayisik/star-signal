# lumo-code — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı

**Repo:** https://github.com/ProtonLumo/lumo-code · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Lumo Code, Proton'un gizlilik odaklı terminal kodlama ajanıdır. Dosyaları okur, düzenler ve komut çalıştırır; riskli işlemden önce sorar. Lumo ile isteği çıkarım sunucusuna kadar şifrelediğini ve sunucuda günlük tutmadığını bildiriyor. Kişisel bilgileri maskeleme, değişiklikleri satır satır inceleme ve imzalı oturum kaydı özellikleri var.

Gizlilik iki ayrı parçadan oluşur ve bunları karıştırmamak gerekir. Şifreleme, isteğin yolda okunmasını önlemeyi hedefler; Lumo sunucusu soruyu yanıtlamak için yine içeriği işler. Maskeleme ise e-posta, telefon, kart ve anahtar gibi bilgileri bilgisayarından çıkmadan yer tutucuya çevirir. İkincisi varsayılan bir büyü değildir: `/privacy on` ile açar, şirketine özel adları listeye kendin eklersin.

Oturum kaydı zincir şeklinde imzalanır. `lumo verify` sonradan bir satırın değiştirilip değiştirilmediğini gösterebilir. Bu, ajanın doğru kod yazdığını değil, kayıtta görünen işlemlerin sonradan oynanmadığını kanıtlamaya yarar.

## Kullanım alanları
- Kod değişikliğini terminalde inceleyerek yaptırmak.
- E-posta ve anahtarları istekten önce maskelemek.
- Oturum kaydının değişmediğini kontrol etmek.
- OpenAI uyumlu veya yerel modelle çalışmak.
- CI içinde API anahtarıyla tek seferlik klasör özeti almak.
- Denetim isteyen ekipte ajanın hangi komutu çalıştırdığını saklamak.
- İnternetsiz Linux makineye hazır klasörden kurulum yapmak.

## Avantajlar
- **Gizlilik düşünülmüş:** Lumo yolu şifreli, maskeleme ayrıca açılabiliyor.
- **Net değişiklik görünümü:** Ctrl+R bütün oturum farkını gösterir.
- **Dizin sınırı:** ajan başlatıldığı proje içinde çalışmak üzere sınırlandırılıyor.
- **Üç işletim sistemi** için paket ve GPL-3.0 kaynak bulunuyor.
- **Satıra yorum yazılabiliyor:** Ctrl+R görünümünde beğenmediğin satırı işaretleyip notu ajana geri gönderiyorsun; bütün değişikliği yeniden tarif etmen gerekmiyor.
- **Sürüm sabitlenebiliyor:** `LUMO_VERSION` ile belirli paketi, `LUMO_INSTALL_DIR` ile yerini seçebiliyorsun. Ekipte herkesin aynı sürümü kullanması kolaylaşıyor.
- **Eksik yanı açık yazılmış:** Proton, kaynağın neden henüz derlenemediğini ve hangi iç paketlere bağlı olduğunu README'de söylüyor.
- **Bağlantılar geniş:** Slack, Jira, GitHub, Sentry ve Proton Mail için MCP yolu; ayrıca beceri, kanca ve eklenti desteği var.

## Dezavantajlar
- **Henüz kaynaktan derlenemiyor:** Proton'un kapalı iç paketleri gerektiğinden kod bütünüyle bağımsız doğrulanamıyor.
- **Dağıtım imzası sorunu bildirilmiş:** bazı sürümlerde imzalı liste bulunmayınca kurulum yalnız sağlama toplamına düşüyor ([#16](https://github.com/ProtonLumo/lumo-code/issues/16)).
- **Kurulum hatası kaydı açık:** Windows'ta 404 bildirildi ([#20](https://github.com/ProtonLumo/lumo-code/issues/20)); bugün yalnız kurulum betiğinin adresi yanıt verdi, paket indirilmedi.
- **Claude anahtarı sorunlu olabilir:** API hatası için açık kayıt var (#21).
- **Maskeleme her sırrı yakalamaz;** başka model seçince Proton'un sunucu koşulları geçmez.
- **Plan denetimi sorun çıkarabiliyor:** Proton Business ile Lumo Plus birlikte olan hesabın reddedildiği bildirilmiş (#17). Ekip satın almadan önce kendi planını denemeli.
- **Sabit bekleme süresi var:** yanıtın durduğuna karar veren 120 saniyelik sınır değiştirilemiyor (#18). Yavaş yerel modelde iş gereksiz yere kesilebilir.
- **Şifreli yol yalnız Lumo için geçerli:** OpenRouter veya başka bir adrese geçtiğinde istek o sağlayıcının kurallarına tabi olur; ekrandaki Proton adı bunu değiştirmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **309** · Fork: **23** · Açık issue/PR: **13** · Son commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Değerlendirme (2026-12-30): **ana dal durgun** — 10 Aralık 2026'da açıldı, son değişiklik 15 Aralık. GitHub sürümü yok, paketler Proton'dan geliyor. Belgeler ve kayıtlar incelendi, ajan kurulmadı.

## Best practices
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** `/privacy on` ile sahte kişisel veri içeren deneme yap; maskelenmeyen özel terimleri ekle.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Paket ve sürüm bilgisini Proton'un güvenlik sayfasıyla karşılaştır, imza eksikse önemli sistemde bekle.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Ctrl+R farkını okuyup testi çalıştır; imzalı günlüğün yalnız kaydı doğruladığını unutma.
- **Senaryo:** Maskeleme sınavı → **Nasıl kullanılır:** Uydurma T.C. kimlik numarası, IBAN, müşteri adı ve iç proje kodu içeren dosya hazırla. Hangilerinin maskelenmediğini görüp listeye ekle, sonra yeniden dene.
- **Senaryo:** Sınır denetimi → **Nasıl kullanılır:** Ajanı proje kökünde başlat ve bir üst klasördeki zararsız dosyayı okumasını iste. Reddettiğini görmeden gizli bilgi bulunan ana klasörün yanında çalıştırma.
- **Senaryo:** Yavaş model → **Nasıl kullanılır:** Ollama ile önce kısa soru sor. İki dakikayı aşan işlerde kesilme görüyorsan daha küçük model veya parçalı görev kullan.
- **Senaryo:** Kayıt saklama → **Nasıl kullanılır:** `lumo verify` sonucunu ve oturum dosyasını birlikte arşivle. İçinde kod ve komut çıktısı olduğundan erişimi kaynak depo kadar sıkı tut.
- **Senaryo:** Hesap eşitleme → **Nasıl kullanılır:** Oturumların Lumo hesabına da kaydedildiğini ekibe söyle. Kurum bunu istemiyorsa giriş yapmadan önce ayarı ve politikayı netleştir.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Önce `lumo update --check` ile yalnız sürümü öğren. Yeni paketi test bilgisayarında kur, özet doğrulanmışsa ekibe aç.

## Alternatifler

- **[fcode](https://star-signal.winternai.workers.dev/repos/fcode/)** — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı.
- **[jcode](https://star-signal.winternai.workers.dev/repos/jcode/)** — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı.
- **[grok-build](https://star-signal.winternai.workers.dev/repos/grok-build/)** — SpaceXAI'nin (eski xAI) Rust ile yazılmış, tam ekran TUI'lı terminal kodlama ajanı ve ajan çalışma zamanı.
- **[SakanaCode](https://star-signal.winternai.workers.dev/repos/SakanaCode/)** — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı.

## Karar özeti
- ✅ **Kullan:** Proton hesabınla çalışıyor, maskeleme ve ayrıntılı değişiklik incelemesini önemsiyorsan.
- ❌ **Kullanma:** Tam çevrimdışı kullanım, kaynaktan doğrulama veya sorunsuz Claude API desteği gerekiyorsa.
