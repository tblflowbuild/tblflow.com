---
title: "Bozmadan silmek: etki analizi ve Bağımlılıklar paneli"
translationKey: "impact-analysis"
description: "Bir alanı silmeden önce TblFlow ona bağlı olanları listeler, önem derecesine göre sınıflandırır. «Bağımlılıklar» paneli her öğeyi gösterir; paylaşımlar dahil."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["etki-analizi", "bağımlılıklar", "ürün"]
---

Gereksiz görünen bir alan nadiren tek başınadır. Bir görünüm onu filtreler, bir otomasyon onu okur, bir arayüz onu gösterir, bir paylaşım onu dışarıya açar. Alanı silersiniz ve üç gün sonra biri tablosunun neden boş olduğunu sorar. Sorun silmenin kendisi değil: silmenin neye dokunacağını önceden bilmemektir.

## Silmeden önce bir etki analizi

Bir alan silinmeden önce TblFlow ona bağlı olanları listeler ve üç düzeyde sınıflandırır:

- **«bozulur»**: öğe çalışmayı bırakır;
- **«zayıflar»**: öğe çalışmaya devam eder, ancak daha kötü;
- **«kontrol edilmeli»**: TblFlow bir sonuca varamaz, bakmak size düşer.

Böylece olguları önünüzde görerek, neyin bozulacağından başlayarak karar verirsiniz; neye öncelik vereceğinizi tahmin etmek zorunda kalmazsınız ve silme kararını tek başına bir tahmine bırakmazsınız. Okuma hakkınız olmayan öğeler sayılır, asla adıyla anılmaz: arkada başka öğeler olduğunu bilirsiniz, ancak liste size açık olmayanı ele vermez.

## Bir «Bağımlılıklar» paneli

Silmeyi düşünmeden önce bakmak için «Bağımlılıklar» paneli şunlarda bulunur:

- bir tablo;
- bir alan;
- bir bağlayıcı;
- bir otomasyon;
- bir arayüz.

Listelenen her öğenin yanında bir bağlantı vardır, böylece panel yalnızca bir liste olarak kalmaz: incelediğiniz nesneye bağlı olanı, ayarları tek tek karıştırmadan doğrudan açarsınız.

## Genişletilmiş kapsam: paylaşımlar ve yapay zekâ asistanları

Etki analizi artık paylaşımları ve bağlı yapay zekâ asistanlarına açık olanları da kapsar. Bir alan tablolarınızda zararsız görünebilir, buna rağmen bir paylaşımı ya da asistanlarınızın kullandığı bir kaynağı besliyor olabilir.

Bağlı bir yapay zekâ asistanı da bu analizi isteyebilir. Aynı kurallar geçerlidir ve görünürlük sınırı değişmez: erişiminiz olmayan bir öğenin adını hiç görmez, öğe yalnızca sayılır.

## Daha güvenilir onay kartları

Onay kartları da aynı güven ilkesine dayanır. Yapay zekâ sohbeti bir değişiklik önerdiğinde bu, onaylanacak bir kart biçimini alır: onayınız olmadan hiçbir şey değişmez. Kötü görüntülenen bir kart, onaylamaya çekindiğiniz bir karttır. Artık bilinmeyen bir blok kartı bozmak yerine düzgün biçimde görüntülenir ve karar vermeden önce önerilenleri okumaya devam edersiniz.

## Akılda tutulacaklar

- Bir alan silinmeden önce TblFlow ona bağlı olanları sınıflandırır: «bozulur», «zayıflar» veya «kontrol edilmeli».
- «Bağımlılıklar» paneli bir tabloda, alanda, bağlayıcıda, otomasyonda ve arayüzde bulunur; her öğeye bir bağlantı verir.
- Analiz paylaşımları ve bağlı yapay zekâ asistanlarına açık olanları da kapsar; okuyamadığınız öğe sayılır, asla adıyla anılmaz.
