# SakanaCode — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı

**Repo:** https://github.com/SakanaAI/SakanaCode · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Sakana Code, Sakana AI'nin terminalde çalışan açık kaynak kodlama ajanıdır. İstersen aynı ajan çekirdeğini kendi Rust uygulamana da bağlayabilirsin. Komut satırı kod okur, dosya düzenler ve etkileşimsiz görev çalıştırır. Standart kullanımda Sakana hesabı veya API anahtarı gerekir. Şirket yazılımı açıkça deneysel ve destek garantisiz olarak tanımlıyor.

## Kullanım alanları
- Terminalde test hatasını araştırmak.
- Etkileşimsiz kod inceleme işi çalıştırmak.
- Rust veya TypeScript arayüzüne ajan eklemek.
- Ekibe özel araç modülü geliştirmek.

## Avantajlar
- **Çekirdek ayrı:** terminal arayüzü olmadan uygulamaya gömülebiliyor.
- **Sistem denetimi:** `sakana doctor` yalıtımın çalışıp çalışmadığını gösterir.
- **SSH'ta giriş kolay:** API anahtarı elle verilebilir.
- **Kullanıcı belgeleri İngilizce ve Japonca;** birinci taraf kod Apache 2.0.

## Dezavantajlar
- **Araç eklentisinde ciddi açık bildirimi:** `system` adlı modülün ana uygulamanın API anahtarını okuyabildiği bildirilmiş ([#173](https://github.com/SakanaAI/SakanaCode/issues/173)).
- **Windows'ta güven sorusu eksik:** projedeki talimatlara güvenip güvenmediğinin sorulmadığı açık kayıtta yer alıyor ([#170](https://github.com/SakanaAI/SakanaCode/issues/170)).
- **Git parolaları tam korunmayabilir:** düz metin kimlik dosyaları için düzeltme bekliyor (#172).
- **Resmî kurulum yalnız macOS ve Linux;** Linux yalıtımı 6.2+ çekirdek istiyor.
- **Hesap ve bulut modeline bağlı;** GitHub'da sürüm listesi yok ve özellikler değişebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **358** · Fork: **49** · Açık issue/PR: **94** · Son commit: [2026-12-29](https://github.com/SakanaAI/SakanaCode/commit/7e05ec924e74ef377576fa12b88cb1fe55a43d62) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Değerlendirme (2026-12-30): **aktif ama güvenlik düzeltmeleri bekliyor** — 10 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler ve açık kayıtlar incelendi; açıklar bizde yeniden üretilmedi.

## Best practices
- **Senaryo:** Deneme → **Nasıl kullanılır:** Gizli bilgi bulunmayan geçici kopyada çalıştır, önce `sakana doctor` sonucunu oku.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** #173 kapanana kadar bilinmeyen araç modülü kurma; anahtarı yalnız düşük bakiyeli deneme hesabından ver.
- **Senaryo:** Windows → **Nasıl kullanılır:** Yabancı depoyu açmadan `AGENTS.md`, `CLAUDE.md` ve beceri dosyalarını kendin incele.

## Alternatifler
- **fcode** — Yerel model ve hazır masaüstü seçeneği istiyorsan.
- **Codex CLI** — Var olan OpenAI hesabınla çalışacaksan.
- **Aider** — Git odaklı, farklı model destekli bir araç arıyorsan.

## Karar özeti
- ✅ **Kullan:** Sakana modelini gözetimli bir deneme projesinde kullanmak veya ajan çekirdeğini araştırmak istiyorsan.
- ❌ **Kullanma:** Yabancı eklenti ve depo açacaksan, çevrimdışı çalışacaksan veya kararlı kurumsal destek bekliyorsan.
