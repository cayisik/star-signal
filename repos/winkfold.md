# winkfold — Sabit kullanıcı kimliğinden hareketli SVG avatar üreten kütüphane

**Repo:** https://github.com/AdityaKodez/winkfold · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Winkfold, kullanıcı adından veya kimliğinden her zaman aynı avatarı üreten bir JavaScript kütüphanesidir. On bir pakette 215 çizim sunar; bazıları imleci izler, tıklanınca tepki verir veya hafifçe hareket eder. Fotoğraf varsa onu, yoksa ya da yüklenmezse avatarı gösterir. React, sunucu bileşenleri, Vue, Svelte, Web Components ve düz HTML ile kullanılabilir.

## Kullanım alanları
- Profil fotoğrafı olmayan kullanıcılara tutarlı görsel vermek.
- Yorum ve ekip listelerini canlandırmak.
- `boring-avatars` yerine daha çeşitli çizim kullanmak.
- Sunucuda tarayıcı kodu göndermeden avatar üretmek.

## Avantajlar
- **Kararlı sonuç:** aynı kimlik ve ayar aynı karakteri verir.
- **Çalışma bağımlılığı yok:** yalnız kullandığın paketi içeri alabilirsin.
- **Erişilebilirlik düşünülmüş:** klavye tepkisi ve azaltılmış hareket desteği var.
- **Kolay geçiş:** `boring-avatars` ile benzer ayar adları kullanılıyor; lisans MIT.

## Dezavantajlar
- **Benzersiz değildir:** 215 çizim ve renkler farklı kullanıcılarda tekrar edebilir; kimlik doğrulamada kullanılamaz.
- **Ad değişirse avatar değişir;** kalıcı hesap kimliği vermelisin.
- **Bazı paketler ağır:** Planets ve Petals içinde JPEG doku var, Fruits ayrı yüklenmeli.
- **CSP ayarı gerekebilir:** dokulu avatarlar `img-src data:` izni istiyor.
- **Çok hareket dikkat dağıtabilir:** uzun kullanıcı listesinde etkileşimi kapatmak gerekebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **664** · Fork: **29** · Açık issue/PR: **4** · Son commit: [2026-12-30](https://github.com/AdityaKodez/winkfold/commit/62a3d24391cfc60849fee6c245a2b915299f8d66) · Son sürüm: [avatars-v2.9.0](https://github.com/AdityaKodez/winkfold/releases/tag/avatars-v2.9.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/AdityaKodez/winkfold)
- Değerlendirme (2026-12-30): **çok aktif** — 6 Aralık 2026'da açıldı, avatar paketi 2.9.0'da. Yalnız birkaç PR açık. Belgeler incelendi, paket boyutu ölçülmedi.

## Best practices
- **Senaryo:** Hesap avatarı → **Nasıl kullanılır:** `name` alanına e-posta yerine değişmeyen, kişisel bilgi taşımayan bir kimlik ver.
- **Senaryo:** Hızlı liste → **Nasıl kullanılır:** Tek paketi `/server` yolundan kullan, hareketi yalnız profil sayfasında aç.
- **Senaryo:** Dayanıklılık → **Nasıl kullanılır:** Bozuk fotoğraf adresi, klavye ve azaltılmış hareket ayarını test et.

## Alternatifler
- **DiceBear** — Çok farklı çizim tarzı ve dış servis seçeneği istiyorsan.
- **boring-avatars** — Daha küçük, soyut şekiller yetiyorsa.
- **visi** — Kullanıcı değil, yapay zekâ ajanının durumunu göstereceksen.

## Karar özeti
- ✅ **Kullan:** Fotoğrafsız kullanıcılara tutarlı ve sevimli avatar vermek istiyorsan.
- ❌ **Kullanma:** Her kullanıcıda benzersiz görsel, resmî kurumsal ton veya güvenlik amaçlı kimlik gerekiyorsa.
