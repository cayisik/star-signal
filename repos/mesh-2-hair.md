# mesh-2-hair — Tek parça GLB portrelerden düzenlenebilir saç ve sakal telleri üretimi

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Dil:** TypeScript · **Lisans:** MIT (ana kod); 3B düzenleyici alt modülü GPL-3.0-only

## Ne işe yarar?
mesh-2-hair, saçı yüzeye yapışık gelen tek parça 3B portreden düzenlenebilir saç ve sakal telleri üretir. Önce ten ve giysiyi yeşil maskeyle ayırırsın; araç saçın altındaki kafayı tamamlar ve saç, kaş, bıyık, sakal için eğriler oluşturur. Tarayıcıda tarayıp kesebilir, hareketi deneyebilir, sonra Unreal veya Blender için Alembic olarak alabilirsin.

Başlangıç modeli saç, kafa ve omuzu tek kabuk hâlinde içerir. Aracın saçın nerede başladığını bilmesi için deri ve giysi yeşil boyanır; saçın kendi rengi kalır. Yeşil sızıntı temizlenmezse kök çevresinde sahte renk kalabilir. Bu hazırlık, işin görünmeyen ama en önemli yarısıdır.

Sonraki adımda büyük saç tutamları ile yüz kılları ayrı yöntemle kurulur. Tarama, kesme ve uzatma fırçaları sonucu düzeltir. Hareketi tarayıcıda denedikten sonra Alembic saç eğrisini, OBJ hattını veya GLB ağını alabilirsin. Bu çıktılar aynı şey değildir; oyun motorunun hangisini istediğini baştan bilmelisin.

## Kullanım alanları
- Tripo veya Meshy ile üretilmiş büstün saçını ayırmak.
- MetaHuman karakterine özgün saç hazırlamak.
- Sakal ve kaş yönünü elle düzeltmek.
- Oyun içinde saç fiziğini tarayıcıda ön izlemek.
- Tek modelden aynı saçın kısa ve uzun sürümünü denemek.
- Bıyığın dudak üstüne doğru büyümediğini yakın planda kontrol etmek.
- Tripo çıktısındaki büyük saç kabuğunu ayrı bir çalışma dosyasına dönüştürmek.

## Avantajlar
- **Beş ayrı bölge:** baş, kaş, bıyık, sakal ve kısa kıllar farklı ele alınıyor.
- **Elle düzeltme var:** tarama, kesme, uzatma ve düzleştirme dahil yedi fırça.
- **Doğrudan çıktı:** Alembic, OBJ, JSON ve GLB verebiliyor.
- **Eksik kafayı tamamlar;** saç kaldırılınca açık delik bırakmamayı hedefliyor.
- **Yön elle çizilebiliyor:** kök akış işaretleriyle saçın hangi yöne çıkacağını düzeltebiliyorsun; yalnız sonucu yeniden üretmek zorunda değilsin.
- **Fırça davranışı tanıdık:** tarama, büyütme, toparlama ve kabartma adımları Blender'da saç düzenleyenlerin beklediği işlere benziyor.
- **Ağız alanı düşünülmüş:** yüz kılları eklerken ağız boşluğuna kök koymayı engelleyen bir sınır var.
- **Hareket denemesi erken yapılıyor:** rüzgâr, çekim ve baş hareketi, büyük dışa aktarmadan önce tellerin nereye gittiğini gösteriyor.
- **Arayüz dışından da çağrılabiliyor:** başsız kullanım yolu, aynı adımları tekrarlanabilir bir işe bağlamak isteyenler için yer bırakıyor.

## Dezavantajlar
- **Tam otomatik değil:** yeşil ten maskesi hazırlamadan güvenilir sonuç beklenmez.
- **Arayüz donabilir:** her yeni üretimde yaklaşık 30 saniye kilitlenme bildirilmiş ([#4](https://github.com/vibegameengine/mesh-2-hair/issues/4)).
- **Teller yanlış çıkabilir:** kökte kanca, kulak üstünde saç ve bozuk ayrım çizgisi kayıtları açık.
- **Unreal 5.8 ek eklenti istiyor:** Alembic Groom Importer kurulmalı (#6).
- **Lisans tek değil:** görsel düzenleyici alt modülü GPL; dağıtımdan önce incele.
- **Yeşil kenar kaliteyi belirler:** saç ile deri aynı renge yakınsa maske otomatik doğru ayrılmayabilir. Küçük hata, yüzlerce telde büyüyerek görünür.
- **Uzun saç omuzdan geçebilir:** saçı gövdeye yatırma isteği hâlâ açık (#13). Ön yüz iyi dururken yan görünüm kabul edilemez olabilir.
- **Tek görsel hareket doğruluğunu kanıtlamaz:** durağan portrede iyi görünen tel, baş dönünce yüzün içine girebilir.
- **Oyun için çok fazla tel üretmek pahalı olabilir:** yüksek yoğunluk kaliteli görünse de saç kartından yavaş çalışabilir; hedef cihaza göre azaltmalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **655** · Fork: **87** · Açık issue/PR: **11** · Son commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Değerlendirme (2026-12-30): **aktif, erken aşama** — 14 Aralık 2026'da açıldı, sürüm yok; son değişiklik 23 Aralık. Belgeler ve kayıtlar incelendi, saç üretilmedi.

## Best practices
- **Senaryo:** Hazırlık → **Nasıl kullanılır:** Maskede saç kenarındaki yeşili yakın planda temizle, önce kısa ve basit saç dene.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** Küçük Alembic dosyasında ölçek, kök ve grup adlarını hedef motorda doğrula.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Gerçek saç teli ile saç kartının kare süresini aynı kamerada karşılaştır.
- **Senaryo:** Maske denetimi → **Nasıl kullanılır:** Kökün çevresini ön, yan ve arkadan büyüt. Yeşil kalan pikselleri saçın içinden değil, kulak ve ense kenarından başlayarak düzelt.
- **Senaryo:** Kök kontrolü → **Nasıl kullanılır:** Saçı gizle ve kafanın kapalı olup olmadığına bak. Dudak çevresinde ağız içine giren sakal olup olmadığını ayrı aç.
- **Senaryo:** Aktarım testi → **Nasıl kullanılır:** Küçük 50 tellik dosyayı önce hedef motora gönder. Grup adları, ölçek ve kök yönü doğruysa bütün saçı dışarı al.
- **Senaryo:** Hareket testi → **Nasıl kullanılır:** Başın sağa, aşağı ve hızlı dönüşünü kaydet. Durağan karede düzgün görünen saçın kulak veya omuza girip girmediğini işaretle.
- **Senaryo:** Performans → **Nasıl kullanılır:** Aynı kamerada gerçek tel, azaltılmış tel ve kart seçeneklerini karşılaştır. Görünüm farkı seçilmiyorsa en hafifini kullan.
- **Senaryo:** Lisans ayrımı → **Nasıl kullanılır:** Sadece ana MIT koduna bakıp ürün hazırlama. Kullandığın görsel düzenleyici alt modülünün GPL koşulunu ayrıca kontrol et.

## Alternatifler
- **humanoit** — Karakterin yüzü ve giysisiyle birlikte saç tasarlayacaksan.
- **Blender Hair Curves** — Saçı baştan ve elle yapacaksan.
- **Maya XGen** — Maya tabanlı üretim hattın varsa.
- **Unreal MetaHuman Creator** — Hazır ve denenmiş gerçekçi saç kitaplığından başlamak istiyorsan.
- **Groom for Maya** — Maya içinde film saçı yapan ekip düzenin hazırsa.

## Karar özeti
- ✅ **Kullan:** Üretilmiş bir büstten saçı ayırıp elle düzeltmeye zaman ayırabiliyorsan.
- ❌ **Kullanma:** Maskesiz tek tuş dönüşüm, hatasız üretim çıktısı veya düşük donanım desteği gerekiyorsa.
