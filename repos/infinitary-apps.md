# infinitary-apps — Birden çok yapay zekâ ajanını yöneten masaüstü uygulaması

**Repo:** https://github.com/infinitary-labs/infinitary-apps · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Infinitary, birden çok yapay zekâ ajanını tek bir "birinci zabit" üzerinden yönetmeni sağlayan masaüstü uygulamasıdır. İşi yazarak veya konuşarak anlatırsın; koordinatör planlar ve her görevi ayrı çalışma kopyasındaki bir ajana verir. Sonuçlar uzun sohbet yerine karar kartları olarak gelir. Kendi Claude, Codex, Grok, Copilot aboneliğini veya API anahtarını kullanır.

Uygulamadaki dil bir gemi benzetmesi kullanır: birinci zabit planı yapar, mürettebat ayrı görevleri yürütür. Asıl teknik fark, her görevin kendi Git çalışma kopyasında olmasıdır. Sonuçta değişen dosyalar kadar test çıktısı, ekran görüntüsü ve karar gerektiren risk de karta eklenir. Projeyi GitHub'da tutmak zorunlu değildir; bilgisayarların özel ağ üzerinden birbirine bağlanması da desteklenir.

Bu düzen, on ajanı izlemeyi azaltabilir. Buna karşılık koordinatörün planı yanlışsa on ajan da yanlış yönde çalışabilir.

## Kullanım alanları
- Aynı projede birkaç hatayı paralel çözdürmek.
- Araştırma, kod ve test işini ayrı ajanlara bölmek.
- Karar gerektiren değişiklikleri kanıtıyla görmek.
- Düzenli işleri zamanlayıp sonuçlarını kartta toplamak.
- Evdeki güçlü bilgisayarı iPhone'dan yönetmek.
- Bir uygulama akışını izleyen ajanın kanıt videosunu sonuç kartında görmek.
- Yavaş araştırmayı küçük bir modele, son kararı daha güçlü modele bırakmak.
- Bir arayüz hatasının ekran kaydını, düzeltme testini ve kalan riski aynı kararda değerlendirmek.

## Avantajlar
- **Tek giriş noktası:** her ajan oturumunu ayrı izlemek gerekmez.
- **Ayrı çalışma kopyaları:** görevler birbirinin dosyasını doğrudan ezmez.
- **Birleştirmeden önce sorar:** varsayılan ayar senin onayını bekler.
- **Sağlayıcı seçimi açık:** işler kendi hesabınla doğrudan sağlayıcıya gider.
- **Masaüstü ve telefon desteği** var, kod MIT lisanslı.
- **Onay düzeyi değiştirilebilir:** varsayılan olarak birleştirmeden önce sorması sürerken, başka işlerde ne kadar bağımsız davranacağını sen seçiyorsun.
- **Kanıt düz metne sıkışmıyor:** kart test sonucu, görsel ve kayıt taşıyabildiği için arayüz hatasını yalnız ajanın sözünden okumazsın.
- **Tekrarlanan tercih bellekte tutulabilir:** kod stili veya zamanlama gibi alışkanlıkları sonraki işlere aktarabiliyorsun.
- **Kaynaktan derlemede kullanım verisi yok:** hazır paketin gönderdiği kimliksiz bilgi istemiyorsan proje bu ayrımı açıkça belirtiyor.
- **Bilgisayar türlerini birleştirebiliyor:** Mac, Linux ve Windows makineyi kendi özel ağında ekleyebiliyorsun. İşlerin nerede çalıştığını seçmek, tek dizüstüne yüklenmekten daha esnek.

## Dezavantajlar
- **Paralel ajan pahalı olabilir:** her görev abonelik kotanı veya API bakiyeni tüketir.
- **Kart, kod incelemesinin yerine geçmez:** "diff yok" yaklaşımı ince hataları özetin arkasında bırakabilir.
- **Windows deneysel:** yalnız x64 Windows 11; kurulum imzasız ve iki uyarı gösteriyor.
- **Bilgisayar açık kalmalı:** koordinatör makine uyuyunca çalışmaz.
- **Kullanım verisi varsayılan olarak gönderilir:** Settings → General → Sharing'den kapatılır; günlük ilk güncelleme denetimi yine kimliksiz sayılır.
- **Türkçe README veya arayüz listelenmiyor.**
- **Durum göstergesi güvenilmez olabiliyor:** ajan sürerken "senin yanıtını bekliyor" yazan kartlar bildirilmiş (#3633). Kart yanında gerçek oturum durumunu da kontrol et.
- **"Diff yok" insan sorumluluğunu kaldırmaz:** üretilen görüntü doğru görünse bile veri göçü, güvenlik ve hata yolu kodda kontrol edilmelidir.
- **Mobil uygulama işi telefonda yapmaz:** çalışan bilgisayar kapanır, uyur veya ağını kaybederse koordinatör ve görevler de durabilir.
- **Çok özellik ilk kullanımı zorlaştırır:** araçlar, araştırma, zamanlama, bellek ve ses aynı uygulamada. İlk günden hepsini açarsan hatanın plan mı, ajan mı yoksa uygulama mı olduğunu bulmak güçleşir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.124** · Fork: **482** · Açık issue/PR: **1732** · Son commit: [2026-12-30](https://github.com/infinitary-labs/infinitary-apps/commit/80fc388efecb3701b57df46b35603885c48a28dc) · Son sürüm: [v0.8.23](https://github.com/infinitary-labs/infinitary-apps/releases/tag/v0.8.23) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/infinitary-labs/infinitary-apps)
- Değerlendirme (2026-12-30): **çok aktif** — 19 Kasım 2026'da açıldı, günde birçok kayıt açılıyor. Hız yüksek, ama kart ve görev durumlarıyla ilgili hatalar da sık. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** Zararsız bir depoda iki küçük görev ver; harcamayı ve üretilen dal farklarını kontrol et.
- **Senaryo:** Hata düzeltme → **Nasıl kullanılır:** Önce hatayı gösteren testi iste. Kartı onaylamadan aynı testi ve gerçek dosya farkını kendin gör.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Paralel görev sayısını sınırlı tut, basit işlere daha ucuz model ata.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** İlk açılışta Sharing ayarını kapat ve hangi projenin hangi sağlayıcıya gittiğini not et.
- **Senaryo:** Yetki sınırı → **Nasıl kullanılır:** İlk hafta yalnız okuma ve yerel dal değişikliğine izin ver. Dış mesaj, üretim ayarı ve ana dala birleştirme için ayrı onay iste.
- **Senaryo:** İş paketleme → **Nasıl kullanılır:** Aynı dosyaya dokunan üç işi paralel verme. Önce sınırı belli iki görev seç, sonra ortak dosyaları tek bir son görevde birleştir.
- **Senaryo:** Kart onayı → **Nasıl kullanılır:** "Test geçti" yazısının altında komutu ve bağlantıyı gör. Kritik değişiklikte ajanın eklediği testi eski kodda da çalıştırıp gerçekten başarısız olduğunu doğrula.
- **Senaryo:** Bellek yönetimi → **Nasıl kullanılır:** Kişisel tercih ile proje kuralını ayrı yaz. Eski proje kararını yanlışlıkla bütün işlere taşımamak için bellek kayıtlarını ayda bir gözden geçir.
- **Senaryo:** Kurtarma → **Nasıl kullanılır:** Görev sürerken uygulamayı kapatıp aç. Dalın, ajan oturumunun ve kartın aynı işe geri döndüğünü görmeden uzun otomatik çalışmaya başlama.

## Alternatifler

- **[cindy](https://star-signal.winternai.workers.dev/repos/cindy/)** — Claude Code, Codex ve Pi'yi masaüstü ve telefonda tek çalışma alanında birleştiren açık kaynak AI ajan istemcisi.
- **[t3code](https://star-signal.winternai.workers.dev/repos/t3code/)** — Claude Code, Codex ve diğer kodlama ajanlarını her cihazdan yöneten açık kaynak kontrol düzlemi.
- **[orca](https://star-signal.winternai.workers.dev/repos/orca/)** — birden fazla kodlama ajanını paralel çalıştırıp yönetmeye yarayan açık kaynak ajan IDE'si.

## Karar özeti
- ✅ **Kullan:** Birçok ajan görevini tek yerde toplayıp yalnız karar noktalarında devreye girmek istiyorsan.
- ❌ **Kullanma:** Kota sınırlıysa, her satırı süreç içinde görmek istiyorsan veya kararlı Windows desteği gerekiyorsa.
