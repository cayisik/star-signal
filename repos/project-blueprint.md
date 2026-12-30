# Project Blueprint — Kodlama öncesinde kapsamı ve teslim adımlarını belgeleyen ajan becerisi

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Dil:** Perl · **Lisans:** MIT

## Ne işe yarar?
Project Blueprint, kod yazmadan önce ajanın projeyi soru sorarak planlamasını sağlayan beceridir. Kapsam, gereksinim, mimari, test ve teslim belgelerini dört aşamada hazırlar. Her aşamada senden onay ister. Var olan kodu ve tasarımı silmeden plana ekleyebilir.

## Kullanım alanları
- Yeni ürünün ilk kapsamını yazmak.
- Eski projeyi ajana tanıtmak.
- Tasarım kararlarını belgeye bağlamak.
- Büyük işi sıralı görevlere bölmek.

## Avantajlar
- **Onaylı ilerleme:** iş, mimari, kalite ve uygulama belgeleri ayrı ayrı gözden geçiriliyor.
- **Tahmin işaretleniyor:** `[ASSUMPTION]` ve `[NEEDS CLARIFICATION]` belirsizliği görünür kılıyor.
- **Betikle denetleniyor:** eksik alan ve belge çelişkisi `validate-docs.sh` ile aranıyor.
- **Var olan dosyayı korur:** iskelet kurulumu dosyaların üstüne varsayılan olarak yazmıyor.

## Dezavantajlar
- **Belge yükü yüksek:** tam kip 14 proje belgesi ve 21 belgelik ajan paketi hazırlıyor.
- **Ajan bağlamını doldurabilir:** bütün belgeleri her görevde okutmak maliyeti artırır.
- **Belge doğru kod demek değil:** güvenlik listesinin dolması sistemin güvenli olduğunu kanıtlamaz.
- **Bakım gerekir:** kod değişip belge değişmezse sonraki ajan eski kararı izler.
- **Git önerisine dikkat:** başlangıçtaki `git add -A` komutu gizli veya istenmeyen dosyaları ekleyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **137** · Fork: **16** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Son sürüm: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Değerlendirme (2026-12-30): **etkin** — v1.11.0 yayımlanmış, son değişiklik 26 Aralık 2026'da. Belgeler incelendi, örnek proje oluşturulmadı.

## Best practices
- **Senaryo:** Küçük ürün → **Nasıl kullanılır:** Lean kipini seç, gerekmeyen belgeyi nedeniyle birlikte dışarıda bırak.
- **Senaryo:** Eski proje → **Nasıl kullanılır:** Önce test ve derleme sonucunu kaydet, sonra iskeleti ayrı bir dalda kur.
- **Senaryo:** İlk commit → **Nasıl kullanılır:** `git add -A` yerine oluşturulan dosyaları kontrol edip adıyla ekle.

## Alternatifler
- **spec-kit** — Tanım, plan ve görev için daha yaygın bir ajan akışı istiyorsan.
- **OpenSpec** — Var olan projede değişiklik önerilerini küçük belgelerle yöneteceksen.
- **ADR** — Yalnız önemli mimari kararların nedenini saklayacaksan.

## Karar özeti
- ✅ **Kullan:** Birkaç haftalık projede kapsamı ve ajan görevlerini onaylı belgelerle yönetmek istiyorsan.
- ❌ **Kullanma:** Küçük düzeltme yapıyorsan veya belgeleri okuyup güncel tutacak kimse yoksa.
