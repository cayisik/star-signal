# stardive — iPhone uygulamalarını sesle yöneten deneysel ajan

**Repo:** https://github.com/DanielOu1208/stardive · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
Stardive sesli komutu ekrandaki bilgilerle birleştirip uygulamalar arasında dokunma, yazma ve kaydırma işlemleri yapıyor. Kontrol telefonda çalışıyor ancak eylemi seçen model ekran görüntüsünü, ekran metnini ve konuşma dökümünü alıyor.

## Kullanım alanları
- Hesap makinesinde işlem denemek.
- Uzun bir sayfayı sesle kaydırmak.
- Deneme hesabında taslak hazırlamak.
- İki modelin aynı düğmeyi bulma başarısını karşılaştırmak.

## Avantajlar
- Dynamic Island algılanan komutu gösteriyor.
- Durdurma komutu eylem modelini beklemiyor.
- Ses ve eylem modelleri ayrı seçilebiliyor.
- Sağlayıcı anahtarları iPhone Keychain’de tutuluyor.

## Dezavantajlar
- iOS 27 ve imzalanmış iki uygulama gerekiyor.
- Telefon yeniden başlayınca kontrol servisi de yeniden başlatılmalı.
- Seçilen konuşma hizmetine ses kaydı gidebilir.
- Üç saniyelik iptal süresi yalnızca riskli olduğu algılanan eylemlerde devreye giriyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **935** · Fork: **154** · Açık issue/PR: **3** · Son commit: [2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Son sürüm: [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/DanielOu1208/stardive)
- Değerlendirme (2026-12-28): Aktif beta. Gözetimsiz kullanımda yanlış dokunuşlar ciddi sonuç doğurabilir.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hesap makinesinde beş kere beş işlemini isteyin ve tuş sırasını izleyin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Deneme telefonunda bildirim önizlemelerini kapatın.
- **Senaryo:** Durdurma → **Nasıl kullanılır:** Önce uzun bir sayfada kaydırmayı sesle durdurmayı deneyin.

## Alternatifler
- **Apple Sesle Denetim** — Belirli ekran komutları için.
- **Kestirmeler** — Her seferinde aynı adımları uygulamak için.

## Karar özeti
- ✅ **Kullan:** Test telefonunda sesli kontrolü gözetim altında deneyeceksen.
- ❌ **Kullanma:** Ekrandaki bilgilerin harici modele gitmemesi gerekiyorsa.
