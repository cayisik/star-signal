# 101-percent-of-astra-6.3 — Codex için 16 beceri ve ayrı bir Astra profili

**Repo:** https://github.com/51bodila/101-percent-of-astra-6.3 · **Dil:** PowerShell · **Lisans:** MIT

## Ne işe yarar?
Bu paket, Codex'i GPT-6.3 Astra ile daha düzenli çalıştırmak için 16 beceri, 10 kısa AGENTS.md kuralı ve ayrı bir çalışma profili kurar. Görevi netleştirme, büyük işi planlama, sonucu doğrulama, kod inceleme ve arayüz kontrolü gibi adımlar hazır gelir. Modelin kendisini vermez ve değiştirmez; yalnız Codex'e nasıl çalışacağını söyler. Adındaki yüzde 101 bir ölçüm değildir.

Beceriler iki gruba ayrılmıştır. Yedi tanesi büyük arayüz, inceleme veya güvenlik işinde Codex tarafından kendiliğinden seçilebilir. Dokuzu ise adını `$` ile yazmadan açılmaz. Küçük bir yazım düzeltmesinde bütün paketi çağırmak yerine yalnız görevle ilgili yönergeyi kullanabilirsin.

Yan profil `codex -p astra` komutuyla açılır. Orta çaba ayarını seçer ama Astra modeline erişim sağlamaz. Hesabında bu model yoksa paket kurulsa bile komut çalışmaz.

## Kullanım alanları
- Belirsiz isteği uygulanabilir görev tarifine çevirmek.
- Büyük işi kodlamadan önce planlamak.
- "Bitti" denen işi test ve kanıtla kontrol ettirmek.
- Şişmiş AGENTS.md dosyasını sadeleştirmek.
- Tek bir başarı ölçüsünü gece boyunca geliştirmek.
- Belirsiz tasarım isteğini kabul ölçütü olan göreve dönüştürmek.
- Aynı hatanın üçüncü kez yapılması üzerine kısa ders notu bırakmak.
- Bir PR'ı projenin kendi kurallarına göre incelemek.

## Avantajlar
- **Az müdahaleci:** becerilerin dokuzu yalnız adını yazınca açılıyor.
- **Kaynakları belli:** kurallar `SOURCES.md` içinde bağlantılı, projeye ait yorumlar ayrı işaretli.
- **Ayar dosyanı ezmez:** ana `config.toml` yerine ayrı Astra profili kullanıyor.
- **Kaldırılabilir:** kurulum betiği işaretli blok ekliyor, kaldırıcı da var.
- **Windows ve Ubuntu** her değişiklikte otomatik sınanıyor.
- **Kurulum betiği okunabilir:** README betiği çalıştırmadan önce okuma ve sonra yapılan değişikliği gösterme isteğini hazır metinle veriyor.
- **İşi durdurma yolu var:** gece çalışması için yalnız amaç değil, ölçülecek sayı ve ne zaman biteceği de yazılması isteniyor.
- **Kendi becerini sınayabilirsin:** `astra-evals`, yeni kuralın gerçekten fark yaratıp yaratmadığını aynı görevlerle ölçmeyi hatırlatıyor.
- **Güvenlik kontrolü dar tutulmuş:** ayrı beceri, anahtar ve hassas dosyaları ajan bağlamından uzak tutmayı da kapsıyor.
- **Hangi görevde ne yazılacağı belli:** seçim tablosu, amaçtan beceri adına gidiyor. On altı dosyayı açmadan görev açıklama, inceleme veya arayüz yönergesinden hangisini kullanacağını görebiliyorsun.

## Dezavantajlar
- **Astra erişimi gerekir:** paket hesap, model veya kota sağlamaz.
- **Daha iyi sonuç kanıtlanmış değil:** isim pazarlama; bağımsız önce/sonra ölçümü sunulmuyor.
- **Kurallar her isteği etkiler:** AGENTS.md'ye eklenen metin bağlam tüketir ve kendi kurallarınla çakışabilir.
- **İki kurulum karıştırılmamalı:** eklenti ile betik birlikte kurulursa beceriler iki kez listelenir.
- **Uzun gece işleri maliyetli olabilir;** bütçe ve durma koşulu senin sorumluluğunda.
- **Bakım kısa sürmüş:** 18 Aralık'tan beri değişiklik yok.
- **Tek paket farklı amaçlar taşır:** arayüz, animasyon, güvenlik ve gece işi aynı anda kurulunca hangi becerinin yanlış yönlendirdiğini bulmak zorlaşabilir.
- **Adlardaki güçlü iddia yanıltabilir:** yüzde 101 başarı, ölçülmüş model kalitesi değildir. Kurulum sonrası küçük bir karşılaştırma yapmadan verim iddiası kurma.
- **Kaynaklar değişebilir:** Codex komutu, profil adı veya öneri belgesi güncellenince yayımlanan beceri eski davranışı anlatabilir.
- **Ortak ayar ekipte sürpriz yaratabilir:** bir kişinin AGENTS.md kuralı yeni ekip üyesinde yoksa aynı istek farklı davranır. Paket kullanılacaksa sürüm ve gerekçesi projeye not edilmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.618** · Fork: **96** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/51bodila/101-percent-of-astra-6.3/commit/9a169a78d07850f09da5a276dd472f3ea27cb02a) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/51bodila/101-percent-of-astra-6.3)
- Değerlendirme (2026-12-30): **durgun** — 17 Aralık 2026'da açıldı, ertesi gün son kez değişti. Açık kayıt olmaması kusursuz olduğunu göstermez. README incelendi, paket kurulmadı.

## Best practices
- **Senaryo:** Düşük riskli başlangıç → **Nasıl kullanılır:** Yalnız eklenti yolunu seç; önce `$astra-task-brief`, sonra `$astra-verify-done` kullan.
- **Senaryo:** Kural kurulumu → **Nasıl kullanılır:** AGENTS.md'yi yedekle, eklenen on kuralı oku ve kendi kurallarınla çakışanı çıkar.
- **Senaryo:** Etkisini ölçmek → **Nasıl kullanılır:** Aynı üç görevi paketsiz ve paketli çalıştırıp süre, test sonucu ve token'ı karşılaştır.
- **Senaryo:** Gece işi → **Nasıl kullanılır:** Harcama üst sınırı, ölçülecek tek sayı ve kesin durma koşulu yaz.
- **Senaryo:** Kural sadeleştirme → **Nasıl kullanılır:** Kopyalamadan önce mevcut AGENTS.md'de aynı kuralın kaç kez geçtiğini say. Çakışan kural bırakırsan daha uzun dosya daha iyi davranış üretmez.
- **Senaryo:** Büyük iş → **Nasıl kullanılır:** Önce `$astra-spec-first` ile sınırı ve kabul testini çıkar. Sonra uygulamaya geçerken sadece o plan parçasını ver; bütün geçmişi yeniden yazma.
- **Senaryo:** Sonuç kontrolü → **Nasıl kullanılır:** Ajandan yalnız "geçti" sözünü değil, komutun çıkışını, değişen dosyaları ve bakmadığı riskleri iste. Eksik kısmı ayrıca işaretlesin.
- **Senaryo:** Yeniden kurma → **Nasıl kullanılır:** Güncellemeden önce kaldırıcıyı deneme profilinde çalıştır. Kendi AGENTS.md satırlarının yerinde kaldığını gördükten sonra asıl kullanıcıya geç.
- **Senaryo:** Beceri testi → **Nasıl kullanılır:** Hatalı bir küçük dosya hazırla. Aynı isteği becerisiz ve becerili çalıştır, çıktıyı kör karşılaştır; yalnız uzun ve düzenli görünen yanıta daha yüksek puan verme.

## Alternatifler

- **[agent-skills](https://star-signal.winternai.workers.dev/repos/agent-skills/)** — AI kodlama ajanları için yazılım yaşam döngüsü becerileri.
- **[ECC](https://star-signal.winternai.workers.dev/repos/ECC/)** — Ajan becerilerini, oturum belleğini ve güvenlik kontrollerini bir arada yapılandırmak isteyen ekipler için uygun.
- **[superpowers](https://star-signal.winternai.workers.dev/repos/superpowers/)** — Kodlama ajanıyla gereksinimleri netleştirmek, testleri uygulamadan önce yazmak ve planı adım adım hayata geçirmek isteyen ekipler için uygun.

## Karar özeti
- ✅ **Kullan:** Codex ve Astra'yı kullanıyor, görev tarifi ile sonuç kontrolünü düzenli hâle getirmek istiyorsan.
- ❌ **Kullanma:** Farklı model kullanıyorsan, kanıtlanmış başarım artışı arıyorsan veya kuralların zaten iyi çalışıyorsa.
