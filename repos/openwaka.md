# openwaka — Ekip sohbetlerinden ortak dosya ve uygulamalarla çalışan yapay zekâ asistanı

**Repo:** https://github.com/openwaka/openwaka · **Dil:** TypeScript · **Lisans:** OpenWaka License

## Ne işe yarar?
OpenWaka ekip üyelerinin aynı araçları ve belgeleri sohbet üzerinden kullanmasını sağlar. Slack konuşmasında bir üyenin başlattığı işi bir başkası sürdürebilir. Özel konuşmalar ayrı tutulur.

## Kullanım alanları
- Haftalık gelir ve gider özeti hazırlamak.
- Siparişi iade koşullarıyla karşılaştırmak.
- Satış adaylarını önceliklendirmek.
- Tekliften görev planı çıkarmak.

## Avantajlar
- Bağlantılar ekip için bir kez kurulur.
- Harici mesajlar varsayılan olarak onay bekler.
- Özel MCP sunucuları bağlanabilir.
- Word ve Excel dosyaları için hazır beceriler bulunur.

## Dezavantajlar
- Üretim kurulumu Vercel hizmetlerine bağlıdır.
- Docker denemesinde S3 dosya bağları yoktur.
- Model erişimi ayrıca yapılandırılmalıdır.
- Tek kurulumda birden fazla ekip barındırmak ticari lisans gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **302** · Fork: **38** · Açık issue/PR: **28** · Son commit: [2026-12-28](https://github.com/openwaka/openwaka/commit/4b2248be748dbbbff00e932c9e724b5b93a192f3) · Son sürüm: [v2026.12.28-23](https://github.com/openwaka/openwaka/releases/tag/v2026.12.28-23) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/openwaka/openwaka)
- Değerlendirme (2026-12-28): aktif. Docker ile üretim ortamı arasında özellik farkları var.

## Best practices
- **Senaryo:** Destek → **Nasıl kullanılır:** Örnek siparişlerle iade taslağını sınayın ve gönderimi onaya bırakın.
- **Senaryo:** Finans → **Nasıl kullanılır:** Haftalık toplamları muhasebe çıktısıyla karşılaştırın.
- **Senaryo:** Pilot → **Nasıl kullanılır:** İki test hesabıyla özel sohbet ve ortak kanal görünürlüğünü doğrulayın.

## Alternatifler
- **n8n** — adımları önceden belirlenmiş otomasyonlar için.
- **Slack Workflow Builder** — Slack içindeki basit talep formları için.

## Karar özeti
- ✅ **Kullan:** Tek ekip için ortak belgelerle çalışan bir sohbet asistanı istiyorsan.
- ❌ **Kullanma:** Üretimde yalnızca kendi Docker sunucunu kullanman gerekiyorsa.
