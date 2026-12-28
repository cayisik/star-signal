# agent-skills — AI kodlama ajanları için yazılım yaşam döngüsü becerileri

**Repo:** https://github.com/addyosmani/agent-skills · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
agent-skills, kodlama ajanlarına bir özelliği fikir aşamasından canlıya almaya kadar adım adım yaptırmayı amaçlayan 25 becerilik bir koleksiyon. Akışı altı aşamada düzenliyor: **Define → Plan → Build → Verify → Review → Ship**. Bu akış için dokuz slash command, dört uzman inceleme ajanı ve paylaşılan kontrol listeleri sunuyor. Skill’ler talimat/metodoloji içeriyor; ajan tarafından yazılan kodu çalıştıran veya doğruluğunu garanti eden bir yazılım ürünü değil.

## Kullanım alanları
- Belirsiz bir fikri spesifikasyon ve küçük uygulama adımlarına dönüştürmek
- Test odaklı geliştirme ve sistematik hata ayıklama
- Kod, güvenlik ve web performansı incelemesi
- CI/CD, gözlemlenebilirlik, dokümantasyon ve sürümleme
- Bir özelliği insan onaylarıyla üretime hazırlamak

## Avantajlar
- Yalnızca kod yazma değil, tasarım, test, güvenlik ve yayınlama aşamalarını da kapsıyor
- 25 skill, 9 komut, 4 uzman persona ve Definition of Done dahil ortak referans listeleri içeriyor
- Claude Code, Codex, Cursor, Copilot ve diğer ajanlara kurulum yolları belgelenmiş; `npx skills` ile 70+ ajana kurulum sunuluyor
- Rasyonelleştirme karşıtı uyarılar ve doğrulanabilir çıkış ölçütleri, adımların atlanmasını azaltmayı hedefliyor
- Skill tanımı ve yönlendirmesini test etmeye çalışan eval altyapısı var
- MIT lisanslı; ekip standardına göre uyarlanabilir

## Dezavantajlar
- **Süreç maliyeti:** Küçük değişikliklerde spec, plan ve review adımları ağır gelebilir; `/build auto` hızlandırsa da plan onayı ve doğrulamayı kaldırmaz
- Kurallar ajanın talimatları uygulamasına dayanır; TDD akışı gerçek test ve CI kanıtının yerine geçmez
- Ajanlar arasında özellik eşit değil: örneğin Copilot’ta Claude Code slash command’leri yok; skill’ler isimleriyle çağrılıyor
- Tek bir skill’i `npx skills` ile kurarken repo kökündeki ortak `references/` dosyaları kopyalanmıyor; issue #361’de takip edilen bu durum ek kurulum gerektirebilir
- Geniş kapsamlı yönergeler ekibin mimari, test veya yayın standardıyla çelişebilir
- Yıldız ve popülerlik, üretilen kodun kalitesi ya da güvenliği için kanıt değildir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **126.127** · Fork: **13.117** · Açık issue/PR: **122** · Son commit: **2026-12-19** · Son sürüm: **0.6.20** (2026-12-19) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve 0.6.20 sürümü 2026-12-19'da aynı gün yayımlandı (2026-12-19); 126.127 yıldızla geliştirme hızlı sürüyor.

## Best practices
- **Yeni ürün özelliği:** `/spec` ile kapsamı ve kabul ölçütlerini netleştir; `/plan` çıktısını inceleyip onayladıktan sonra `/build` kullan.
- **Küçük, acil düzeltme:** Tüm yaşam döngüsünü çalıştırmak yerine değişiklik riskine göre `/test` ve `/review` seç; ekipçe zorunlu tutulan adımları atlama.
- **Güvenlik etkili değişiklik:** Kimlik doğrulama, kullanıcı girdisi veya dış entegrasyon varsa güvenlik skill/persona’sını devreye al; bulguları gerçek testlerle doğrula.
- **Kurumsal kurulum:** Tekil skill kopyalamak yerine eklenti/tam repo kurulumunu değerlendir; gerekli `references/` dosyalarının erişilebilirliğini doğrula.
- **Ekip standardı:** Önce pilot repoda dene; TDD yaklaşımının ve kontrol listelerinin mevcut CI/review politikanızla çakışmadığını kontrol et.

## Alternatifler
- **Superpowers (obra)** — daha sıralı ve özerk, reasoning-heavy geliştirme akışları için; iki çerçeveyi aynı anda ana yönlendirici yapmak komut ve süreç çakışması yaratabilir.
- **Matt Pocock skills** — gereksinimleri soru-cevapla netleştirme ve Claude Code odaklı günlük araç seti için.
- **Ekip içi skill koleksiyonu** — daha dar kapsam ve yerel standartlarla tam uyum isteniyorsa.

## Karar özeti
- ✅ **Kullan:** Ajanla geliştirme sürecinde test, güvenlik, review ve yayınlama adımlarını ortaklaştırmak istiyorsan; pilotta dene, ekibine göre uyarla ve sürüme sabitle.
- ❌ **Kullanma:** Hafif, minimum müdahaleli bir workflow arıyor veya ajan talimatlarını gerçek test/review yerine koymayı planlıyorsan.
