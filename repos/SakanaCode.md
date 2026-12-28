# SakanaCode — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı

**Repo:** https://github.com/SakanaAI/SakanaCode · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Sakana Code aynı ajanı terminalden kullanmak veya kendi arayüzünüze bağlamak için iki yol sunuyor. Rust çekirdeği oturumu yönetirken eklenti SDK’ları özel araçlar eklemeye yarıyor.

## Kullanım alanları
- Terminalde bir test hatasını araştırmak.
- Etkileşimsiz kod incelemesi denemek.
- Rust uygulamasına ajan oturumu eklemek.
- Ekibe özel bir araç bağlamak.

## Avantajlar
- Çekirdek terminal arayüzünden bağımsız.
- TypeScript bağlayıcıları arayüz geliştirmeyi kolaylaştırıyor.
- SSH oturumunda elle giriş destekleniyor.
- sakana doctor sistemin yalıtım desteğini raporluyor.

## Dezavantajlar
- Standart kurulum Sakana hesabı veya API anahtarı gerektiriyor.
- Belgelenen Linux yalıtımı Landlock ve 6.2 veya üstü çekirdek gerektiriyor.
- Otomatik güncellemeler farklı makinelerde sürüm farkı yaratabilir.
- GitHub sürüm listesi boş. Paket sürümlerini ayrıca izlemek gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **353** · Fork: **47** · Açık issue/PR: **81** · Son commit: [2026-12-27](https://github.com/SakanaAI/SakanaCode/commit/b539afe59aca41d6bcd3ca3b267a8fcc2886dd1d) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Değerlendirme (2026-12-28): Aktif. CLI ile çekirdek paketinin sürümlerini ayrı kaydedin.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Geçici bir kopyada tek bir başarısız testi açıklamasını isteyin.
- **Senaryo:** Linux → **Nasıl kullanılır:** Dosya değişikliklerine izin vermeden önce sakana doctor çıktısını inceleyin.
- **Senaryo:** Entegrasyon → **Nasıl kullanılır:** Önce tek oturumda iptal ve hata durumlarını arayüzde gösterin.

## Alternatifler
- **Codex CLI** — Mevcut Codex hesabıyla terminalde çalışmak için.
- **Aider** — Git odaklı etkileşimli düzenleme için.

## Karar özeti
- ✅ **Kullan:** Aynı ajanı terminalde ve özel bir Rust arayüzünde kullanacaksan.
- ❌ **Kullanma:** Harici model hizmeti kullanamıyorsan ve hazır çevrimdışı kurulum arıyorsan.
