# Speechless — Mac kamerasıyla dudak hareketlerini İngilizce metne çeviren çevrimdışı dikte uygulaması

**Repo:** https://github.com/andytyler/speechless · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Speechless mikrofonu kullanmadan Mac kamerasından dudak hareketlerini okur. Sağ Option tuşunu basılı tutup İngilizce bir cümle söyleyin. Önizleme ekranın üstünde belirir ve tuşu bırakınca metin imlecin bulunduğu yere yapıştırılır.

## Kullanım alanları
- Ortak ofiste sesinizi yükseltmeden kısa bir yanıt hazırlamak.
- Gürültülü bir ortamda mikrofon kullanmadan not almak.
- Playground içinde farklı cümlelerin nasıl çözüldüğünü metin alanına yazmadan sınamak.

## Avantajlar
- Hazır uygulama, tanıma ve otomatik noktalama için gereken dosyaları içerir. Normal dikte çevrimdışı çalışır.
- Sağ Option'a çift dokunarak tuşu basılı tutmadan dikte edebilirsiniz.
- Esc ile yapıştırmayı iptal edebilirsiniz. Uygulama dikte geçmişi tutmaz.

## Dezavantajlar
- Apple Silicon ve macOS 14 veya üzeri gerekir. Yalnızca İngilizce desteklenir.
- Kamera ve Erişilebilirlik izni ister. Yüzün görünmesi gerekir ve benzer dudak hareketleri yanlış kelime üretebilir.
- Pano ve hedef uygulama metni saklayabilir. İsteğe bağlı Practise six phrases modunda altı eşleşme tamamlanınca ağız bölgesinin altı sessiz klibi ve cümle kimlikleri sunucuya gönderilir.
- Kaynaktan derleme için 4,85 GB FLARE ağırlıklarının dönüştürülmesi gerekir. Model koşulları ayrıca belgelenmiştir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **140** · Fork: **10** · Açık issue/PR: **6** · Son commit: [2026-12-22](https://github.com/andytyler/speechless/commit/4daee8985574f964437d9e2fedc8a8fbed4e52a6) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/andytyler/speechless)
- Değerlendirme (2026-12-27): aktif, araştırma önizlemesi. Kendi ışık koşullarınızda doğruluğu ölçün.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Playground içinde günlük işinizden on kısa cümle deneyin ve kaçında düzeltme gerektiğini sayın.
- **Senaryo:** Mesaj yazma → **Nasıl kullanılır:** Önce bir taslağa yapıştırın. Özellikle isim, sayı ve olumsuzlukları kontrol edin.
- **Senaryo:** Görüntü paylaşmama → **Nasıl kullanılır:** Normal diktede kalın. Yarım kalan eğitim setini Skip ile atın. Önceki paylaşımlar için Settings → Remove shared clips seçeneğini kullanın.

## Alternatifler
- **macOS Dikte** — sesli konuşabiliyorsanız ve kameraya bakmak istemiyorsanız.
- **MacWhisper** — önceden kaydedilmiş ses dosyalarını metne çevirmek için.

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac'te sessizce kısa İngilizce taslaklar yazmak ve sonuçları kontrol etmek istiyorsan.
- ❌ **Kullanma:** Türkçe dikte, Intel Mac desteği veya kontrol gerektirmeyen bir transkript gerekiyorsa ya da kamera izni veremiyorsan.
