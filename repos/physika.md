# physika — Blender ve Python için kırılma ve fizik simülasyonu

**Repo:** https://github.com/voyager-so/physika · **Dil:** C++ · **Lisans:** Motor MIT veya Apache-2.0, Blender eklentisi GPL-3.0

## Ne işe yarar?
Physika, Blender ve Python için kırılma, katı cisim, kumaş, yumuşak cisim, saç, parçacık, gaz ve sıvı hesaplayan bir fizik motorudur. Blender'daki var olan ayarları okuyup hareketi sahneye kaydedebilir. Ajanlar için hazır komutlar ve denetim raporları da sunar. Python ile Blender açmadan sahne kurup USD, Alembic veya glTF çıktısı alabilirsin.

## Kullanım alanları
- Duvar, bina veya kule yıkım sahnesi hazırlamak.
- Kumaş ve yumuşak cisimleri mevcut Blender ayarlarıyla hesaplamak.
- Çok sayıda domino veya taş içeren sahne kurmak.
- Aynı kırılmanın farklı tohumlarını toplu üretmek.
- Oyun motoru için hareketi dışa aktarmak.

## Avantajlar
- **Blender düzenini korur:** birçok ayar yeniden kurulmadan hesaplanabiliyor.
- **Geniş kapsam:** kırılmadan sıvıya kadar farklı fizik türleri tek motorda.
- **Eklentisiz sonuç:** katı cisim hareketi kaydedilince sahne Physika olmadan görüntülenebilir.
- **Ajanla doğrulama:** kısa deneme ve JSON denetimi destekleniyor.
- **Esnek motor lisansı:** Python ve motor MIT veya Apache 2.0.

## Dezavantajlar
- **Blender eklentisi farklı lisanslı:** GPL-3.0-or-later; ürünün parçası yapacaksan ayrımı kontrol et.
- **Donanım koşulu değişiyor:** gaz ve sıvı Metal ya da Vulkan ister, kumaş için ayrıca uygun sistem tablosuna bakmalısın.
- **Blender ile birebir aynı olmayabilir:** bazı ayarlar reddediliyor, sonuç çözücüye göre değişebilir.
- **Saç ve kürk önizleme aşamasında;** hareket ileride değişebilir.
- **Hız her sahnede yüksek değil:** ekran kartsız Windows örneklerinden biri yalnız 1,25 kat hızlanma gösteriyor.
- **Mühendislik hesabı değildir:** bina yıkımını veya parça dayanımını güvenlik kararı için kullanma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **952** · Fork: **65** · Açık issue/PR: **4** · Son commit: [2026-12-30](https://github.com/voyager-so/physika/commit/6f44e4c79b9a0908db9e74eb79b541f6fdeb0ec2) · Son sürüm: [v0.5.0](https://github.com/voyager-so/physika/releases/tag/v0.5.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/voyager-so/physika)
- Değerlendirme (2026-12-30): **aktif** — 16 Aralık 2026'da açıldı, 0.5.0'a geldi. Açık kayıt az. Belgeler incelendi, simülasyon çalıştırılmadı.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `physika doctor --json` çalıştır, ardından `tower-split` örneğinin `--tiny` sürümünü dene.
- **Senaryo:** Var olan sahne → **Nasıl kullanılır:** Dosyanın kopyasında kısa aralık hesapla ve dönüştürülemeyen ayarları tek tek kontrol et.
- **Senaryo:** Kırılma çeşitleri → **Nasıl kullanılır:** Tohumu ve parça sayısını dosya adına yaz; aynı anda yalnız birini değiştir.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Physika eklentisi kapalıyken sahneyi aç ve ilk çarpışma karelerini kontrol et.

## Alternatifler
- **Blender Rigid Body** — Birkaç basit çarpışma yerleşik araçla çözülüyorsa.
- **Houdini** — Büyük yapımda düğüm tabanlı efekt denetimi gerekiyorsa.
- **Bullet / Rapier** — Oyun içinde gerçek zamanlı katı cisim fiziği istiyorsan.

## Karar özeti
- ✅ **Kullan:** Blender'da karmaşık kırılma veya yumuşak cisim sahnelerini hızlıca denemek, sonuçları gözle doğrulamak istiyorsan.
- ❌ **Kullanma:** Mühendislik doğruluğu, gerçek zamanlı oyun fiziği veya bütün Blender ayarlarının birebir desteği gerekiyorsa.
