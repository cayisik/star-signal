# proxy-server — Herkese açık vekil sunucu listelerinin erişilebilirliğini izleyen Python projesi

**Repo:** https://github.com/samiahraf/proxy-server · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Proje farklı listelerdeki yinelenen kayıtları ayıklar ve bağlantı sonuçlarını SQLite’ta saklar. Panel erişilebilirliği gösterir. Başarılı bir yanıt, sunucu işletmecisinin güvenilirliğini kanıtlamaz.

## Kullanım alanları
- Bir ağ güvenliği dersinde erişim ile güven arasındaki farkı göstermek.
- Kaynaklardan gelen mükerrer kayıtları incelemek.
- İzinli laboratuvar verilerinde durum değişimlerini değerlendirmek.

## Avantajlar
- Python çekirdeği standart kütüphaneyle çalışır.
- Bağlantı ve HTTP yanıtı ayrı aşamalarda değerlendirilir.
- Panel kaynak takvimini ve etkinlik geçmişini gösterir.

## Dezavantajlar
- Harici listelerdeki kayıtlar hızla eskir.
- Kontroller veri gizliliğini doğrulamaz.
- Harici ağ istekleri kurum politikalarıyla çelişebilir.
- Ayrı React arayüzü ek derleme araçları gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **170** · Fork: **69** · Açık issue/PR: **4** · Son commit: [2026-12-21](https://github.com/samiahraf/proxy-server/commit/b268b7419313b83d1b26f473ab478b2e54b5b63d) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/samiahraf/proxy-server)
- Değerlendirme (2026-12-27): yakın zamanda güncellendi. Henüz yayımlanmış sürüm yok.

## Best practices
- **Senaryo:** Eğitim → **Nasıl kullanılır:** Kurgusal bir tabloda erişilebilirlik ve onay durumunu ayrı sütunlarda gösterin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** İncelemeyi sentetik kayıtlarla sınırlayın ve gerçek kullanıcı trafiğini dışarıda tutun.
- **Senaryo:** Raporlama → **Nasıl kullanılır:** Durum özetlerine ölçüm tarihini ekleyip eski sonuçları işaretleyin.

## Alternatifler
- **Uptime Kuma** — kendi hizmetleriniz için kesinti bildirimi istiyorsanız.
- **Prometheus Blackbox Exporter** — onaylı uç noktaları mevcut izleme sistemine bağlamak için.

## Karar özeti
- ✅ **Kullan:** İzinli bir laboratuvarda liste kalitesini ve erişilebilirlik ölçümlerini inceliyorsan.
- ❌ **Kullanma:** Hassas trafik için güvenilir bir çıkış noktası veya anonimlik garantisi arıyorsan.
