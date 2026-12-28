# physika — Blender ve Python için kırılma ve fizik simülasyonu

**Repo:** https://github.com/voyager-so/physika · **Dil:** C++ · **Lisans:** Motor MIT veya Apache-2.0, Blender eklentisi GPL-3.0

## Ne işe yarar?
Physika bir duvarı birbirine bağlı parçalara ayırıp çarpışmada bağların nasıl koptuğunu hesaplayabiliyor. Hareketi önceden hesaplayıp Blender sahnesine kaydederek aynı çekimi tekrar kullanabilirsiniz.

## Kullanım alanları
- Beton duvara çarpma sahnesi hazırlamak.
- Rüzgârda dalgalanan bayrak üretmek.
- Suya düşen kutunun hareketini incelemek.
- Godot için hareketli GLB hazırlamak.

## Avantajlar
- Python ile Blender dışında da çalışıyor.
- Kırılma deseni için sabit tohum seçilebiliyor.
- Katı cisim hareketleri eklentisiz render alınabilecek şekilde saklanıyor.
- Örnekler Blender çözücüsüyle karşılaştırma sağlıyor.

## Dezavantajlar
- Blender iş akışı 4.5 veya üstünü gerektiriyor.
- Gaz ve sıvılar için Metal veya Vulkan gerekiyor.
- Saç ve kürk desteği önizleme aşamasında.
- Projenin hız iddiası her sahneye genellenemez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **754** · Fork: **50** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/voyager-so/physika/commit/0f85b4b79f680903b0f3dda217656692e07072c0) · Son sürüm: [v0.4.1](https://github.com/voyager-so/physika/releases/tag/v0.4.1) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/voyager-so/physika)
- Değerlendirme (2026-12-28): Aktif. v0.4.0 ile kendi çekiminizde süre ve temas doğruluğunu ölçün.

## Best practices
- **Senaryo:** Kurulum kontrolü → **Nasıl kullanılır:** tower-split örneğinin dört karelik kısa sürümüyle başlayın.
- **Senaryo:** Kırılma → **Nasıl kullanılır:** Tohumu sabit tutup yalnızca parça sayısını değiştirin.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Sahneyi eklentisiz açıp ilk çarpışma karesini render alın.

## Alternatifler
- **Blender Rigid Body** — Basit çarpışmaları yerleşik araçlarla çözmek için.
- **Houdini RBD** — Kırılma ağını düğümlerle yönetmek için.

## Karar özeti
- ✅ **Kullan:** Python ile çok sayıda kırılma varyasyonu üreteceksen.
- ❌ **Kullanma:** Yalnızca birkaç kutunun devrilmesini canlandıracaksan.
