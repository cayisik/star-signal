# freedns — Kendi alan adınız altında onaylı alt alan adı dağıtımı

**Repo:** https://github.com/freedns-my/freedns · **Dil:** PHP · **Lisans:** MIT

## Ne işe yarar?
freedns, kendi alan adının altında başkalarına alt alan adı dağıtmanı sağlayan sade bir kayıt sistemidir. Kullanıcı ad ister, sen incelersin, onaydan sonra DNS kayıtları açılır. Kullanıcının sonraki değişiklikleri de aynı onay kuyruğuna düşer. nic.eu.org tarzında, resimsiz ve JavaScript'siz bir arayüzü var; PHP ve MySQL/MariaDB ile çalışır.

## Kullanım alanları
- Topluluk veya kulüp üyelerine ücretsiz adres vermek.
- Öğrenci projelerine okul alan adı altında ad açmak.
- Birden çok alan adını tek kayıt panelinden yönetmek.
- Onaylı kayıtları Cloudflare'e otomatik göndermek.
- Kayıtları BIND, CSV veya JSON olarak dışa aktarmak.

## Avantajlar
- **Kurulumu basit:** çatı, Composer veya derleme yok; dosyaları yükleyip `install.php` açılıyor.
- **İnsan onayı merkezde:** yeni ad ve kayıt değişikliği ayrı kuyrukta inceleniyor.
- **Kötüye kullanım sınırları:** özel IP adresleri reddediliyor, istek sınırı, ayrılmış ad listesi ve işlem günlüğü var.
- **Yetki ayrımı:** inceleyen kişi yalnız gerekli sayfaları görebiliyor.
- **MIT lisanslı;** kendi kopyanı izin almadan çalıştırabilirsin.

## Dezavantajlar
- **Türkçe yok:** altı dil var ama Türkçe aralarında değil, yönetim paneli yalnız İngilizce.
- **Onay insan gücü ister:** başvuru artınca kuyruk uzar; kötüye kullanım şikâyetleri de sana gelir.
- **NS devri yapılamaz:** kullanıcı kendi ad sunucusuna yönlendiremez; A, AAAA, CNAME ve sonradan TXT ile sınırlı.
- **Alan adları Public Suffix List'te değil:** alt alanlar tarayıcı çerezlerinde birbirinden tam ayrılmayabilir.
- **Belgeler tutarsız:** PHP sürümü ve lisansla ilgili eski notlar README'de duruyor; geçerli lisans dosyası MIT.
- **Issue listesi yanıltıcı:** açık kayıtların çoğu hata değil, otomatik davet başvurusu.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.486** · Fork: **63** · Açık issue/PR: **239** · Son commit: [2026-12-28](https://github.com/freedns-my/freedns/commit/1d5e8ea5cef45f1269dc7eca7b60739f9c5316b1) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/freedns-my/freedns)
- Değerlendirme (2026-12-30): **aktif** — 24 Kasım 2026'da açıldı, son değişiklik 28 Aralık. Açık kayıt sayısını bakım yükü olarak okuma. Belgeler ve lisans incelendi, sunucu kurulmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Asıl alan adın yerine ayrı bir test adı kullan ve birkaç kişiyle bütün onay akışını dene.
- **Senaryo:** Yayın kontrolü → **Nasıl kullanılır:** Onaydan sonra kaydı yetkili DNS sunucusunda sorgula; panelde "onaylı" görmek yetmez.
- **Senaryo:** Kötüye kullanım → **Nasıl kullanılır:** Kuralları, iletişim adresini ve askıya alma süresini açılıştan önce yaz; riskli adları listeye ekle.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Yönetim panelini IP ile sınırla, yalnız gereken bölgeye yetkili Cloudflare anahtarı ver ve yedekten dönmeyi dene.

## Alternatifler
- **PowerDNS-Admin** — Topluluk başvurusu değil, yönetici odaklı DNS paneli istiyorsan.
- **DNSControl** — Kendi kayıtlarını Git'te kod olarak tutacaksan.
- **Cloudflare paneli** — Yalnız birkaç alan adını kendin yöneteceksen.

## Karar özeti
- ✅ **Kullan:** Topluluğa alt alan adı dağıtıyor ve her isteği bir insanın incelemesini istiyorsan.
- ❌ **Kullanma:** Anında kayıt, NS devri, Türkçe arayüz veya bakım istemeyen bir hizmet arıyorsan.
