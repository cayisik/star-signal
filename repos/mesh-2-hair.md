# mesh-2-hair — Tek parça GLB portrelerden düzenlenebilir saç ve sakal telleri üretimi

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Dil:** TypeScript · **Lisans:** MIT (ana kod); 3B düzenleyici alt modülü GPL-3.0-only

## Ne işe yarar?
mesh-2-hair, saçı yüzeye yapışık gelen tek parça 3B portreden düzenlenebilir saç ve sakal telleri üretir. Önce ten ve giysiyi yeşil maskeyle ayırırsın; araç saçın altındaki kafayı tamamlar ve saç, kaş, bıyık, sakal için eğriler oluşturur. Tarayıcıda tarayıp kesebilir, hareketi deneyebilir, sonra Unreal veya Blender için Alembic olarak alabilirsin.

## Kullanım alanları
- Tripo veya Meshy ile üretilmiş büstün saçını ayırmak.
- MetaHuman karakterine özgün saç hazırlamak.
- Sakal ve kaş yönünü elle düzeltmek.
- Oyun içinde saç fiziğini tarayıcıda ön izlemek.

## Avantajlar
- **Beş ayrı bölge:** baş, kaş, bıyık, sakal ve kısa kıllar farklı ele alınıyor.
- **Elle düzeltme var:** tarama, kesme, uzatma ve düzleştirme dahil yedi fırça.
- **Doğrudan çıktı:** Alembic, OBJ, JSON ve GLB verebiliyor.
- **Eksik kafayı tamamlar;** saç kaldırılınca açık delik bırakmamayı hedefliyor.

## Dezavantajlar
- **Tam otomatik değil:** yeşil ten maskesi hazırlamadan güvenilir sonuç beklenmez.
- **Arayüz donabilir:** her yeni üretimde yaklaşık 30 saniye kilitlenme bildirilmiş ([#4](https://github.com/vibegameengine/mesh-2-hair/issues/4)).
- **Teller yanlış çıkabilir:** kökte kanca, kulak üstünde saç ve bozuk ayrım çizgisi kayıtları açık.
- **Unreal 5.8 ek eklenti istiyor:** Alembic Groom Importer kurulmalı (#6).
- **Lisans tek değil:** görsel düzenleyici alt modülü GPL; dağıtımdan önce incele.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **655** · Fork: **87** · Açık issue/PR: **11** · Son commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Değerlendirme (2026-12-30): **aktif, erken aşama** — 14 Aralık 2026'da açıldı, sürüm yok; son değişiklik 23 Aralık. Belgeler ve kayıtlar incelendi, saç üretilmedi.

## Best practices
- **Senaryo:** Hazırlık → **Nasıl kullanılır:** Maskede saç kenarındaki yeşili yakın planda temizle, önce kısa ve basit saç dene.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** Küçük Alembic dosyasında ölçek, kök ve grup adlarını hedef motorda doğrula.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Gerçek saç teli ile saç kartının kare süresini aynı kamerada karşılaştır.

## Alternatifler
- **humanoit** — Karakterin yüzü ve giysisiyle birlikte saç tasarlayacaksan.
- **Blender Hair Curves** — Saçı baştan ve elle yapacaksan.
- **Maya XGen** — Maya tabanlı üretim hattın varsa.

## Karar özeti
- ✅ **Kullan:** Üretilmiş bir büstten saçı ayırıp elle düzeltmeye zaman ayırabiliyorsan.
- ❌ **Kullanma:** Maskesiz tek tuş dönüşüm, hatasız üretim çıktısı veya düşük donanım desteği gerekiyorsa.
