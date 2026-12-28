# Grove — düzeltmelerden öğrenen ve araç talimatlarını sürümleyen yapay zekâ çalışma alanı

**Repo:** https://github.com/charles-grove/grove · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Grove düzeltmelerinizi örneklere dönüştürüp aracın talimatlarını yeniden yazar. Yeni sürümü ancak ayrı tuttuğu örneklerde eskisinden daha iyi sonuç verirse saklar.

## Kullanım alanları
- Tekrarlanan müşteri yanıtlarını düzenlemek.
- Bir mektubu sadeleştirmek.
- Belgeden kaynak göstererek soru yanıtlamak.
- Kabul edilen yanıtın kaydını doğrulamak.

## Avantajlar
- Talimat sürümlerini okuyup geri alabilirsiniz.
- Belgedeki ilgili pasajı gösterir.
- Sohbet dışındaki değişiklikler için onay ister.
- Kabul kayıtları bağımsız olarak doğrulanabilir.

## Dezavantajlar
- Yerel kurulum Node.js 22 veya üzerini gerektirir.
- Claude API kullanımı maliyet doğurabilir.
- Az sayıda örnek yeni sürümü değerlendirmeyi zorlaştırır.
- Kabul kaydı yanıtın doğruluğunu garanti etmez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **115** · Fork: **0** · Açık issue/PR: **0** · Son commit: [2026-12-28](https://github.com/david-pigent/self-improving-ai-tools/commit/955e48fa957c782dba23b58ce388c95695663fc1) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/charles-grove/grove)
- Değerlendirme (2026-12-27): aktif, henüz GitHub sürümü yok. Kurulumda commit'i sabitleyin.

## Best practices
- **Senaryo:** Üslup → **Nasıl kullanılır:** Tekrarlanan bir hatayı düzeltip yeni talimatı eski sürümle karşılaştırın.
- **Senaryo:** Belge sorusu → **Nasıl kullanılır:** Yanıtı paylaşmadan önce alıntıyı kaynak paragrafla karşılaştırın.
- **Senaryo:** Gerileme → **Nasıl kullanılır:** Yeni sürüm eski bir örnekte hata yaparsa önceki talimatı geri yükleyin.

## Alternatifler
- **AnythingLLM** — önceliğiniz belge sohbetiyse.
- **promptfoo** — istemleri otomatik bir test sürecinde karşılaştırmak için.

## Karar özeti
- ✅ **Kullan:** Sık tekrarlanan işlerde düzeltmelerin araç talimatlarına nasıl yansıdığını izlemek istiyorsan.
- ❌ **Kullanma:** Tamamen çevrimdışı Claude kullanımı veya doğruluğu garanti edilmiş yanıtlar gerekiyorsa.
