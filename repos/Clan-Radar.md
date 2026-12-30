# Clan-Radar — Home Assistant üzerinde aile içi konum paylaşımı

**Repo:** https://github.com/hurrell87/Clan-Radar · **Dil:** Python · **Lisans:** AGPL-3.0

## Ne işe yarar?
Clan Radar, ailenin konumunu kendi Home Assistant sunucusunda gösteren özel bir harita eklentisidir. iPhone ve Android telefonlar OwnTracks uygulamasıyla konum gönderir. Kim nerede, eve ne zaman vardı, hangi yoldan gitti ve telefonu çevrimiçi mi görebilirsin. İstenirse yer bildirimi ve ani duruş sonrası "iyi misin?" sorusu kullanılır.

## Kullanım alanları
- Eve varış bildirimi almak.
- Birlikte yapılan yolculuğu geçmişte görmek.
- Telefonun kapandığı veya sinyal kaybettiği anı ayırmak.
- Farklı telefon markalarını aynı aile haritasında toplamak.

## Avantajlar
- **Ana kayıt evde:** ayrı Clan Radar hesabı gerekmiyor.
- **OwnTracks şifrelemesi** ve kişi bazında bölge bildirimi var.
- **Sinyal boşluğu saklanıyor:** telefon bağlanınca eksik yolu sonradan gönderebiliyor.
- **iPhone ve Android** aynı haritada; kaynak AGPL-3.0.

## Dezavantajlar
- **Rıza şarttır:** eş, çocuk veya yaşlıyı gizlice izlemek güvenli ve doğru değildir; geçmişe kimin baktığını konuşun.
- **Acil servis değildir:** ani duruş kaza anlamına gelmez, uyarının ulaşması garanti edilmez.
- **Bazı harita hizmetleri dışarıya gider;** bütün konumun evde kaldığını varsayma.
- **Büyük kurulumda açılış hatası bildirilmiş:** 30 günlük kayıt işlenirken eklenti yüklenemiyor ([#223](https://github.com/hurrell87/Clan-Radar/issues/223)).
- **Güncelleme riskli olabilir:** 0.9.1 ve öncesinden geçişte önce tam yedek isteniyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **262** · Fork: **35** · Açık issue/PR: **6** · Son commit: [2026-12-30](https://github.com/hurrell87/Clan-Radar/commit/344fbec189528ab0f310374bce6515ad32cd7eeb) · Son sürüm: [v0.9.8.22](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.22) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/hurrell87/Clan-Radar)
- Değerlendirme (2026-12-30): **çok aktif** — 10 Aralık 2026'da açıldı, 0.9.8.22 yayımlandı. Belgeler ve kayıtlar incelendi, konum sistemi kurulmadı.

## Best practices
- **Senaryo:** Aile kararı → **Nasıl kullanılır:** Kimin neyi, ne kadar süre göreceğini yazın; paylaşımı kapatma yolunu herkese gösterin.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Kilitli telefonda kısa yürüyüş yap, son güncelleme saatini kontrol et; yalnız haritadaki noktaya güvenme.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Home Assistant yedeğini geri açabildiğini doğrula, sonra eklentiyi güncelle.

## Alternatifler
- **Home Assistant Companion** — Basit eve geliş otomasyonu yetiyorsa.
- **Apple Find My** — Bütün aile Apple cihaz kullanıyorsa.
- **Google Haritalar konum paylaşımı** — Sunucu yönetmeden geçici paylaşım istiyorsan.

## Karar özeti
- ✅ **Kullan:** Aile açıkça onaylıyor, Home Assistant'ı düzenli yedekliyor ve konum kaydını kendi yönetmek istiyorsa.
- ❌ **Kullanma:** Gizli takip, kesin kaza uyarısı veya bakım istemeyen bir hizmet arıyorsan.
