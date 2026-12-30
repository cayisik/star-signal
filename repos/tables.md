# Tables — Mac’te yerel tabloları formüllerle veya bir yapay zekâ ajanıyla düzenleme

**Repo:** https://github.com/taylorotwell/tables · **Dil:** Rust · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Tables küçük hesap tablolarını Mac’te seçtiğiniz klasörde tutar. Hücreleri kendiniz düzenleyebilir veya yerleşik MCP sunucusu üzerinden Codex ya da Claude Code’a bir tablo hazırlatabilirsiniz.

MCP tarafındaki listen, accept ve answer adımları bağlantı ve yanıt yolunu gösteriyor. Depolama tarafında Doc ile Selection ayrımı var. Bir aralık seçiminin arayüzde görünmesi hücre değerlerinin kaydedildiği anlamına gelmez. Yanıtı ve yeniden açılan belgedeki değeri karşılaştırın. İlgili dosyalar — [src/mcp.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/mcp.rs) ve [src/store.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/store.rs).

**Kurulum notu.** [Cargo.toml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `rune`, `rune-kit`, `serde` ve `serde_json` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/taylorotwell/tables/tree/8199d594ddcd775beab45f95389e880dd60b7701) GitHub tarafından listelenen 60 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (28), `website/` (16) ve `assets/` (6). `src/` altında en sık görülen uzantıların dağılımı 28 `.rs`. Test adlandırmasına uyan 2 kaynak dosyası arasında [src/ui_tests.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/ui_tests.rs) ve [src/engine/tests.rs](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/src/engine/tests.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/tests.yml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/.github/workflows/tests.yml) ve [.github/workflows/release.yml](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

SUM, IF ve XLOOKUP aynı tabloda farklı gereksinimleri karşılar. Toplam doğru çıkarken ürün araması yanlış satırı bulabilir. Bu yüzden yinelenen kod, boş hücre ve bulunmayan ürün için ayrı satırlar ekleyin.

Yüzde biçiminde gösterilen bir hücrede temel değerin 0,1 mi yoksa 10 mu olduğunu okuyun. Görünümle hesaplama arasında yüz kat fark yaratabilen bu ayrım, ajanla hazırladığınız indirim tablolarında özellikle önemlidir.

## Kullanım alanları
- Üç tedarikçinin tekliflerini aynı para biriminde karşılaştırmak.
- CSV dosyasındaki harcamaları sıralamak.
- Ürün koduna göre fiyat bulmak.

## Avantajlar
- SUM, IF ve XLOOKUP dahil 100’den fazla işlev sunar.
- Tabloları yerelde, iCloud Drive’da veya Dropbox’ta tutabilirsiniz.
- Ajanın değişikliklerini izleyip Command-Z ile adım adım geri alabilirsiniz.

## Dezavantajlar
- Hazır uygulama Apple Silicon Mac gerektirir.
- README’de XLSX aktarımı belgelenmemiş.
- CSV dışa aktarımı hücre biçimlerini korumaz.
- Depoda açık bir lisans belirtilmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **420** · Fork: **41** · Açık issue/PR: **0** · Son commit: [2026-12-24](https://github.com/taylorotwell/tables/commit/48d81e6c27143803a7b525fbbc9ddf62899baf59) · Son sürüm: [v0.2.0](https://github.com/taylorotwell/tables/releases/tag/v0.2.0) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/taylorotwell/tables)
- Değerlendirme (2026-12-27): aktif, v0.2.0 henüz erken bir sürüm.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/taylorotwell/tables/commits/8199d594ddcd775beab45f95389e880dd60b7701/) 2026-12-22 ile 2026-12-28 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 8199d59](https://github.com/taylorotwell/tables/commit/8199d594ddcd775beab45f95389e880dd60b7701) — 2 dosyada 2 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `Cargo.lock` ve `Cargo.toml`.

- [2026-12-28 · 4f1f9b6](https://github.com/taylorotwell/tables/commit/4f1f9b615571efc43e78262b9d49ede1f3e76124) — 6 dosyada 161 satır eklenmiş, 25 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/actions.rs` ve `src/ui_tests.rs`.

- [2026-12-24 · 48d81e6](https://github.com/taylorotwell/tables/commit/48d81e6c27143803a7b525fbbc9ddf62899baf59) — 2 dosyada 2 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `Cargo.lock` ve `Cargo.toml`.

## Best practices

**Dosya alışverişinde kayıp kontrolü**

Tables için toplam hücresi, bir para sütunu ve tarih sütunu bulunan küçük bir bütçe tablosu kullanın. Deneme dosyasını oluşturduktan sonra bir kopyasına hiç dokunmayın. İkinci kopyada yalnızca tek bir öğeyi değiştirin ve yeni adla kaydedin. Önizlemeyi kapatın, çıktıyı yeniden açın ve değişiklik yapılmayan bölümlerin de korunduğunu doğrulayın. Aynı araçla açıldığında doğru görünen bir dosya başka bir okuyucuda eksik görünebilir. Teslimi alacak kişinin kullanacağı yazılımı ikinci kontrol olarak seçmek bu farkı erken gösterir.

Bir para sütununda ondalık virgül kullandığınız bir CSV hazırlayın. İçe aktarma sonrasında değerler sağa hizalanmış görünse bile toplam formülünün bütün satırları hesaba kattığını sınayın. Metin olarak kalan sayı satırları toplamdan sessizce düşebilir. İkinci denemede gün ve ay sırasının karışabileceği bir tarih seçin. Aynı belgeyi farklı bölgesel ayarla açacak ekip arkadaşınız için örnek başlıkla birlikte beklenen sayısal sonucu da paylaşın.

- **Senaryo:** CSV aktarımı → **Nasıl kullanılır:** Başında sıfır olan ürün kodlarını içe aktardıktan sonra doğrulayın.
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** Tables’ı Applications klasörüne taşıyıp README’deki MCP komutunu çalıştırın.
- **Senaryo:** Teklif analizi → **Nasıl kullanılır:** Ajana toplam sütunu ekletin ve ilk satırı elle hesaplayın.

**Uygulama örneği.** İki kalemlik bir siparişte adet ve birim fiyatı ayrı sütunlara koyun. Ajandan toplamı hesaplamasını isteyin, ardından yalnız bir adedi elle değiştirin. İlk sonuç doğru görünse bile sabit sayı yazılmış olabilir. İkinci değişiklikte yeni toplamı görmeniz formülün canlı kaldığını gösterir. Belgeyi kapatıp açtıktan sonra aynı denemeyi yapın. CSV ile taşırken formüllerin korunacağını ayrıca varsaymayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/taylorotwell/tables/blob/8199d594ddcd775beab45f95389e880dd60b7701/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Ekip raporu en sonunda Excel makrolarıyla işlenecekse uyumluluğu ilk gün sınayın. Küçük bir yerel tabloyla başlayıp sonucu bir ajan üzerinden sorgulamak istediğinizde Tables daha dar bir deneme alanı sunar. Numbers ile karşılaştırırken veri giriş süresiyle sonuçları grafik olarak paylaşma süresini ayırın.

- **Numbers** — Mac’te hazır grafik şablonları için.
- **Excel** — Makrolu çalışma kitapları için.

## Karar özeti
- ✅ **Kullan:** Mac’te küçük tabloları yerel olarak saklayıp ajanla düzenlemek istiyorsan.
- ❌ **Kullanma:** Intel Mac kullanıyorsan veya Excel dosyalarını tüm özellikleriyle koruman gerekiyorsa.
