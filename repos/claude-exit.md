# claude-exit — Claude Code oturumlarını yedekleme ve kurulumu kaldırma betikleri

**Repo:** https://github.com/0xSero/claude-exit · **Dil:** Shell · **Lisans:** MIT

## Ne işe yarar?
Bash betikleri yerel konuşmaları ve ayarları arşivler. Kaldırma öncesinde yedeği doğrular ve ayrı bir betikle geri yükleme sunar.

## Kullanım alanları
- Bilgisayar değiştirirken oturumları taşımak.
- Kaldırılacak dosyaları önceden görmek.

## Avantajlar
- Ana ayar dizini dışındaki .claude.json dosyasını da kapsar.
- GPG ile şifreleme seçeneği vardır.

## Dezavantajlar
- Arşiv kimlik bilgileri içerebilir.
- Yedekleme saklama ayarını değiştirir. Kaldırma işlemi masaüstü uygulamasını da etkileyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **445** · Fork: **38** · Açık issue/PR: **5** · Son commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/0xSero/claude-exit)
- Değerlendirme (2026-12-28): Yakın tarihli commit var, paketlenmiş sürüm yok. Betik kapsamını inceleyin.

## Best practices
- **Senaryo:** Yedek → **Nasıl kullanılır:** Şifreli arşivi ayrı bir kullanıcı hesabında açıp örnek bir oturumu doğrulayın.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** Önizlemede paylaşılan ayar dizinleri varsa durun.

## Alternatifler
- **restic** — düzenli yedekler için.
- **Time Machine** — Mac’i önceki durumuna döndürmek için.

## Karar özeti
- ✅ **Kullan:** Yerel geçmişi koruyarak Claude kurulumunu kaldıracaksan.
- ❌ **Kullanma:** Yalnızca bir konuşmayı dışa aktarmak istiyorsan.
