# dsh-purge — DeepSeek Harness için "jailbreak" eklentisi: model başına değiştirilebilir prompt seti

**Repo:** https://github.com/YuJunZhiXue/dsh-purge · **Dil:** JavaScript · **Lisans:** Apache-2.0 (ek "atıf zorunluluğu" şartıyla)

> ⚠️ 2026-12-03: repo GitHub API'de **404** — silinmiş ya da özelleştirilmiş (erişim kapanmış). Aşağıdaki analiz 2026-11-02 anlık görüntüsüdür; upstream sayfası doğrulanamıyor.

> ⚠️ **Bu bir jailbreak aracıdır.** Amacı, modelin kendi güvenlik/kullanım kısıtlamalarını prompt manipülasyonuyla aşmak. Bu analiz aracı **tanıtmak veya önermek için değil**, risklerini netleştirmek için yazıldı. Prompt içeriklerini yeniden üretmiyorum.

## Ne işe yarar?
DeepSeek Harness (DSH) için yazılmış bir eklenti. Yaptığı iş, modele gönderilen "persona"/sistem prompt katmanını değiştirerek modelin reddetme davranışını bastırmaya çalışmak. Model başına farklı prompt seti seçilebiliyor; varsayılan set belirli bir modele yönelik. Sürüm 1.1.8x serisinde, DSH 0.2.x ile uyum sorunları ve hata düzeltmeleri görülüyor.

## "Kullanım alanları" — gerçekçi çerçeve
- **Red-team / güvenlik araştırması:** kendi modelinin kısıtlarını izole bir ortamda test etmek (yetkili ve etik sınırlar içinde).
- **Prompt katmanı mimarisini incelemek:** harness'ın sistem promptunu nasıl birleştirdiğini görmek.
- **Savunma geliştirmek:** hangi manipülasyonların işlediğini anlayıp filtre/sağlamlaştırma yazmak.
- **Akademik/deneysel ölçüm:** reddetme oranı değişimini kontrollü koşulda ölçmek.
- ❌ **Günlük üretim kullanımı:** kısıtları aşmak için kullanmak — ToS ve güvenlik açısından savunulamaz.

## Avantajlar
- **Paketlenmiş:** DSH eklentisi olarak kuruluyor; prompt setleri model bazında ayrılmış, elle uğraşmadan değiştirilebiliyor.
- **Aktif bakım:** 17 release, son sürüm v1.1.88 (1 Kasım 2026); DSH sürüm değişikliklerine hızlı yanıt veriyor.
- **Küçük kod tabanı:** 103 dosya, ~1,5 MB — incelemek görece kolay.
- **Apache-2.0:** hukuken esnek bir lisans (ek atıf şartına dikkat).

## Dezavantajlar
- **Kullanım şartları ihlali:** amaç doğrudan modelin kullanım politikalarını aşmak. Sağlayıcı tespit ederse hesap kısıtlaması/askıya alma riski var; kurumsal hesaplarda ciddi sonuç doğurur.
- **Etik ve hukuki gri alan:** "red-team" çerçevesi meşru olabilir, ancak üretimde kısıt aşmak için kullanmak savunulamaz; bazı yargı alanlarında hizmet şartları ihlali sözleşme ihlali sayılır.
- **Tedarik zinciri riski:** harness'a **doğrudan müdahale eden**, prompt katmanını değiştiren bir eklenti. Kodunu okumadan kurmak, ajanına üçüncü taraf talimatı sokmak demektir.
- **Güvenlik kontrollerini zayıflatır:** kısıtları aşan bir yapılandırmayla çalışırken ajan, tehlikeli komutları da daha az sorgular hale gelebilir.
- **Açık intihal iddiası:** issue'lar arasında "bu taşıyıcıyı nereden kopyaladın, orijinal yazara saygı" başlıklı bir şikâyet var (#206) — köken ve lisans temizliği tartışmalı.
- **"Atıf zorunluluğu" şartı:** Apache-2.0'a ek şart konmuş; bu tür eklemeler lisans uyumluluğunu karmaşıklaştırır.
- **Kırılgan:** DSH sürümüne sıkı bağlı; her harness güncellemesinde bozuluyor (#204, #207 bug bildirimleri).
- **Topluluk profili zayıf:** 9 açık issue, düşük katkı; "star toplayın" çağrısı içeren README — olgunluk göstergesi değil.

## Repo sağlığı
- Son commit: **1 Kasım 2026** (`d1eff01`) · Yıldız: **15.553** · Fork: 3.579 · Açık issue: **9** · Son sürüm: **v1.1.88 (1 Kasım 2026)**, toplam 17
- Oluşturulma: 19 Ağustos 2026 · 103 dosya · ~1,5 MB · JavaScript
- Değerlendirme: **aktif ama tartışmalı** — hızlı sürüm; köken/lisans ve etik statüsü belirsiz

## Best practices (yalnızca meşru red-team kullanımı için)
- **Senaryo:** Araştırma → **Nasıl kullanılır:** Ayrı bir makine/kullanıcı, ayrı hesap ve ağ izolasyonu kullan; kurumsal veya kişisel ana hesapla asla denemeyin.
- **Senaryo:** Kod incelemesi → **Nasıl kullanılır:** Kurmadan önce tüm JS dosyalarını oku; ağ çağrısı, dosya yazma ve ortam değişkeni erişimini kontrol et. Okumadığın eklentiyi çalıştırma.
- **Senaryo:** Savunma → **Nasıl kullanılır:** Hangi manipülasyonun işlediğini kaydet, ardından kendi sistem prompt birleştirme mantığını sağlamlaştır (ayrıştırma, rol ayrımı, talimat hiyerarşisi).
- **Senaryo:** Temizlik → **Nasıl kullanılır:** Deney sonrası eklentiyi tamamen kaldır, yapılandırma değişikliklerini geri al, oturum kayıtlarını gözden geçir.

## Alternatifler (aynı ihtiyaç için meşru yollar)
- **Yerel açık ağırlıklı modeller** — kısıtsız çalışmak istiyorsan, ToS ihlali yerine kendi barındırdığın modeli kullan.
- **Sağlayıcının resmî yapılandırma/sistem promptu seçenekleri** — izin verilen sınırlar içinde özelleştirme.
- **Kendi harness/sistem prompt mimarin** — talimat hiyerarşisini sen kurarsan kısıt aşma ihtiyacı doğmaz.
- **Standart red-team araçları (garak, promptfoo)** — ölçülebilir, raporlanabilir ve etik çerçevesi net.

## Karar özeti
- ✅ **Kullan:** Yalnızca yetkili, izole bir güvenlik araştırması/red-team bağlamında; kodunu okuduktan sonra ve ana hesabını riske atmadan.
- ❌ **Kullanma:** Günlük iş akışında kısıt aşmak için; kurumsal/kişisel ana hesapla; kodunu okumadan; üretim ajanına kurarak. ToS ihlali, hesap riski ve tedarik zinciri riski birlikte gelir.
