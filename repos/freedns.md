# freedns — Kendi alan adınız altında onaylı alt alan adı dağıtımı

**Repo:** https://github.com/freedns-my/freedns · **Dil:** PHP · **Lisans:** MIT

## Ne işe yarar?
PHP 8.2 ve MySQL ile çalışan bir kayıt portalıdır. Kullanıcı ad talep eder, yönetici onaylar ve sonraki DNS değişiklikleri de inceleme kuyruğuna girer.

## Kullanım alanları
- Kulüplere adres verme
- Öğrenci projelerini barındıran sunuculara ad verme
- Birden çok DNS bölgesini yönetme
- www kayıtlarını inceleme

## Avantajlar
- JavaScript gerektirmez.
- Altı dil kataloğu içerir.
- Kullanıcı kendi değişikliğini sunabilir.
- Bölge dosyasına aktarım belgelenmiş.

## Dezavantajlar
- Yönetim paneli İngilizce.
- Türkçe katalog yok.
- Elle onay yoğun trafikte gecikir.
- DNS yayınını ayrıca yapılandırmak gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **2.432** · Fork: **60** · Açık issue/PR: **113** · Son commit: [2026-12-28](https://github.com/freedns-my/freedns/commit/1d5e8ea5cef45f1269dc7eca7b60739f9c5316b1) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/freedns-my/freedns)
- Değerlendirme (2026-12-28): Yakın tarihli geliştirme var, etiketli GitHub sürümü yok.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Ayrı bir test bölgesi kullanın.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Onaylanan kaydı yetkili DNS sunucusunda doğrulayın.
- **Senaryo:** Devir → **Nasıl kullanılır:** Bekleyen talepler için günlük sorumlu belirleyin.

## Alternatifler
- PowerDNS-Admin — yönetici odaklı DNS paneli için
- DNSControl — kayıtları Git üzerinden yönetmek için

## Karar özeti
- ✅ **Kullan:** Topluluk üyelerinin taleplerini inceleyerek adres dağıtıyorsanız.
- ❌ **Kullanma:** Kayıt değişikliklerinin anında yayımlanması gerekiyorsa.
