const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-D_97o2pr.js","./three-GVfvHq5F.js"])))=>i.map(i=>d[i]);
import{_ as ho}from"./preload-helper-DMGCcr4D.js";import{C as _t,D as Ba,T as Ra,L as po,M as uo,a as go,b as Wa,V as at,P as mo,G as Da,B as Va,c as $t,I as ea,d as Ua,e as gt,f as Nt,S as Ht,g as ne,h as Oa,i as vo,j as ot,k as bo,l as xo,W as yo,m as wo,n as ko,o as nt,H as Mo,U as zo,p as Na,q as So,r as jo,s as Ha,t as Co,u as Po,R as jt,v as Ao,w as To,x as qo,y as _o,F as Lo,z as Fo,A as Io,E as Eo,J as Bo,K as Ro,N as ca,O as Wo,Q as Do,X as mt,Y as la,Z as Ka,_ as Vo,$ as Uo,a0 as Oo}from"./three-GVfvHq5F.js";import{c as we,b as Le,o as Qe,d as Ke,e as Je,f as ta,n as lt,h as ft,a as No,p as Ho,i as Ye,j as vt}from"./links-CkiA4KwG.js";import{d as Ko}from"./gps-Dx3sRe6y.js";const Go="indice-2eb65db52880ff.json",Xo="indice-4f188afeaaa6ac.json",Qo=({zone:e,at:t})=>[t,...e].join(),Jo=1,Yo=2,Zo=4,$o=8,Kt=new Map,Ft=new Map;function he(e){return Ft.has(e)||Ft.set(e,{value:null}),Ft.get(e)}function Me(e,t){if(Kt.has(e))throw new Error("Ricetta già presente · "+e);return Kt.set(e,t),(a,...o)=>((a.userData.recipe??=[]).push([e,...o]),t(a,...o),a)}function en(e,t){for(const[a,...o]of t){const n=Kt.get(a);if(!n)throw new Error("Ricetta sconosciuta · "+a);n(e,...o)}return e.userData.recipe=t,e}const fa=[130.4,70.7],Ga=57.1194*Math.PI/180,da=Math.cos(Ga),ha=Math.sin(Ga),tn=(e,t)=>[fa[0]+da*e+ha*t,fa[1]-ha*e+da*t],Ct={u:-.085,v:-30.325,turn:Math.atan2(1.67,23.37)},an=251.65,pa=Math.cos(Ct.turn),ua=Math.sin(Ct.turn),aa=(e,t)=>tn(Ct.u+pa*e+ua*t,Ct.v+ua*e-pa*t),on={x:58,z:4,cols:65,rows:87,base:240,digits:"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_"},nn=["9K9L9L9M9N9P9Q9S9T9T9T9T9T9T9U9W9Y9-a1a5a9adahamarawaBaGaMaRaWa-b3b8bcbhbmbqbvbAbFbLbQbWc0c7ceclcscAcHcOcVd0d7dddidndrdvdydBdDdEdF","9K9K9L9M9N9O9Q9S9T9T9T9S9S9T9U9V9X9-a1a5a9adaiamarawaBaHaMaRaWa_b3b8bdbhbmbrbvbAbFbLbQbWc1c7ceclcscAcHcOcVd0d7dddidndrdvdydBdDdEdF","9I9J9J9K9M9N9Q9T9W9U9S9R9R9S9T9V9X9-a1a5a9adaianasaxaCaHaMaRaWa_b4b9bdbibmbrbwbBbGbLbRbXc1c7ceclcscAcHcOcVd0d7dddidndsdvdydBdDdEdF","9G9H9H9I9K9M9O9U9Z9V9R9Q9Q9Q9S9T9W9Za0a4a9adaianasaxaCaIaNaSaXb0b5b9bebibnbsbwbBbGbMbRbXc1c8cfcmctcAcHcOcWd0d7dddidndsdvdydBdDdEdF","9E9E9F9F9H9J9L9P9T9R9O9N9N9O9Q9S9V9Ya0a4a9adaianatayaDaIaOaTaYb1b5babfbjbobsbxbCbHbMbSbYc2c8cfcmctcAcIcPcWd0d7dddidndsdvdzdBdDdEdF","9B9B9B9C9D9F9H9K9M9M9K9K9K9M9O9R9U9Xa0a4a9aeajaoatazaEaKaPaUaZb2b7bbbgbkbpbtbybDbIbNbTbYc2c9cgcmctcBcIcPcWd1d7dddidndsdvdzdBdDdEdF","9y9y9y9y9y9A9C9G9L9I9F9F9H9J9L9P9T9X9_a4a9aeajapauaAaFaLaQaVa-b3b8bdbhbmbqbvbzbEbJbObUbZc3cacgcncucBcIcPcWd1d7dddjdodsdwdzdBdDdEdF","9u9u9u9u9t9u9v9z9F9B9z9A9C9F9J9N9R9W9_a4a9afakaqawaBaHaMaSaXb0b5babebjbnbsbwbBbFbKbPbVb-c4cachcocvcCcJcQcXd1d8dddjdodsdwdzdBdDdEdF","9r9r9q9p9o9n9l9l9m9n9p9t9x9C9H9L9Q9W9_a4aaagalaraxaDaIaOaTaZb2b7bcbgblbpbubybCbHbMbRbWc0c5cccicpcvcCcJcQcXd2d8dedjdodsdwdzdBdDdFdF","9o9n9m9l9j9g9c958_979g9m9t9z9F9K9Q9W9_a5abahanatazaFaKaQaWa_b49h9b938W8N8D8s8j897_7S7I7y7n7b6_6N6y6i615L5r564L4n3Y3y382L2r2b1_1V1T","9m9l9j9h9e9a948W8M8X979g9p9w9D9J9Q9Wa0a6acajapavaBaHaNaSaYb1b69m9f978-8P8E8t8i89807T7K7A7q7f736S6D6n665R5y5e4S4r3-3w312B2d1X1M1I1H","9k9j9h9f9b958-8P8F8O909c9m9u9C9J9Q9Xa1a8aealaraxaDaJaPaVa-b49w9r9l9d938S8F8s8i89817U7L7D7u7l7a6Y6J6s6c5Y5I5o4_4z423u2W2o1Y1C1s1t1x","9j9j9h9e99938V8J8C8H8X9a9l9u9D9K9S9Za3aaahanauaAaGaMaSaYb1b69C9v9s9n9b8V8A8i8c867_7V7K7B7x7t7i736O6v6d625X5I504N443n2H1-1h130m1j1r","9k9j9h9e9a938W8M8H8K8Y9a9l9v9E9M9U9_a6adajaqawaDaJaPaVa-b4b99K9E9B9y9n978P8w8r8l8e867Y7O7K7H7x7i736L6u6h695Y5C5r4D3I302k1E1q0J1n1w","9m9l9j9g9c968_8T8P8R909d9o9y9H9P9Xa2a9aganataAaGaMaSaYb2b7bc9S9O9K9H9A9l928L8F8z8t8j897_7V7R7M7y7j706K6w6n6b5X5N534l3F2-2i241n1F1L","9p9o9n9k9g9b958Z8V8X969i9s9C9K9S9-a6adakaqaxaDaKaQaVa_b5babg9_9X9U9Q9K9y9g8Z8T8N8H8x8m8d86827-7N7z7h6-6L6D6s6f665p4J403k2E2q1J2226","9t9s9r9p9m9i9c9691939d9o9x9G9P9Xa3aaahaoavaBaHaNaTaZb3b8bebjaaa9a5a29Y9M9v9b95908U8K8A8q8j8f8b7_7P7x7f6-6U6J6y6p5K524l3F2Z2L292v2z","9y9y9x9v9t9q9m9i9d9b9k9u9E9M9Ua0a8afamatazaFaLaRaXb0b6bbbhbmakaqakaiab9_9N9w9o9j9b918S8E8w8s8p8e827O7w7e796Z6N6F635n4H3-3q3g2T3233","9E9E9D9C9A9y9w9v9r9l9s9C9L9T9-a6adakarayaEaKaQaVa_b4b9bfbkbqauaBauaralaea79U9J9F9y9n9c8W8P8L8H8y8o8b7S7v7q7c6_6V6p5I514t413S3D3C3C","9L9L9K9J9I9H9G9H9G9x9C9K9S9-a5acajaqaxaDaJaPaVa-b3b8bcbibnbtaCaNaDaAauanafa59V9Q9J9y9q9h98938_8T8J8w8c7P7L7x7f796J635v574N4n4c4b49","9S9S9S9R9R9Q9Q9P9O9J9M9T9-a5acajaqawaDaJaPaVa-b3b7bbbfbkbqbwaJaYaKaHaEauaia99V9P9N9C9y9q9e97928W8K8x8h86827Q7u7k716x695S5v4U4M4J4F","9-9-9-9-9Z9Z9Z9Z9X9V9V9_a6adajaqawaDaJaPaVa_b4b8bbbebhblbsbAaMaWaLaHaDaraga79V9T9Q9D9q9m9a948Z8P8F8u8c827-7P7z7k7f6-6L6r5_5y5w5d57","a6a6a6a6a6a6a7a7a8a7a2a7aeakaraxaDaKaQaWb0b5babebgbibibkbtbDaNaTaIaEaBaraga59X9P9J9A9q9k98908V8N8D8s8g857W7L7y7m796_6M6v6h64625A5u","afafafafafagagaialapagahanasayaEaKaQaXb1b7bcbhblbmblbkblbwbHaNaUaHaBazapafa59W9S9L9B9r9g938Z8U8L8B8r8g857W7K7y7m7a6-6M6y6k675O5P5L","anananaoaoapaparatavararavazaFaLaRaXb2b8bebkbpbrbqbobmbobBbNaMaYaGazazaqaga69W9S9N9E9r9j9c918U8L8B8r8g857W7K7z7n7b6_6O6C6q6f655_5X","awawawawaxaxayazaAaBaAayaBaGaMaSaYb2b9bfbkbobrbtbubvbubwbJbWaJaIaEayasalada59Z9R9K9C9t9l9i938V8L8BctcKdhdBdJdQ7n7c706Q6F6v6l6d6865","aFaFaFaFaGaGaHaIaJaJaIaDaGaMaSaYb3b8beblbobqbtbxbDbIbKbNbXc4ccaEaAavapajaca49Y9R9J9B9t9l9c938V8L8Bc_dhdEdMdPdVdXdWdTdSdSdSdTdT6f6d","aOaOaOaPaPaPaQaQaRaSaSaLaLaSaYb2b9bebkbqbrbsbxbHbRbZc3c6cccgclaCayatanahaaa39Y9Q9J9B9t9l9c938V8MdhdtdIdRdQdQdTdWdWdUdUdUdUdUdVdVdV","aXaXaYaYaYaZaZaZa-a-aZaVaUa-b4babebjbpbvbybBbHbTc3ccchckcocrcvczcHcQcVcZd1d5d79Q9J9B9t9l9c938W8MdydFdNdRdPdPdSdVdVdVdVdWdWdWdXdXdX","b5b5b5b5b6b6b6b6b6b6b5b3b1b5babfbjbobvbDbMbSbYc4cdclcrcvcycDcIcNcTcYd0d3d7dbdgdhdcdedodydCdEdEdEdGdJdMdOdPdPdSdUdVdWdXdXdYdYdZdZdZ","bfbfbfbfbgbgbgbgbgbfbebdb9bdbgbjbobubCbMbWc1c9cicrczcGcLcPcTcYd1d5d8dadadddidndtdsdtdzdFdIdJdJdJdLdNdOdRdUdUdTdUdVdXdZdZd-d_d_d_d_","bpbpbpbqbqbqbqbqbpbobnbkbhbkbnbpbtbBbJbTc2cbcmcycHcQcXd0d5d9dddhdkdndodpdrdvdzdBdBdCdHdLdMdMdMdOdPdSdTdWdYdXdWdWdXdZd_e0e1e1e1e2e2","bAbAbAbAbAbAbAbAbAbzbxbubqbsbwbybDbKbSc0cdcpcCcOcZd6dddidndqdudxdAdCdEdFdHdJdMdOdPdRdTdVdTdSdTdVdXdYdYdZdZdZdZdYdZe0e2e3e3e4e4e4e4","bLbLbLbLbLbLbLbLbLbKbIbFbCbBbEbIbNbUc1cdcqcFcTd4dgdqdxdCdFdJdLdOdQdSdTdUdVdXd-e1e3e4e5e5e1d_d_e0e1e2e3e3e2e2e2e1e1e3e5e6e7e7e7e7e7","bWbWbWbWbXbXbXbXbWbVbUbSbPbLbMbQbVc2cccpcDcTd8dodCdMdSdVdXdZd_e2e4e6e7e6e6e8ebegejejeiefeae6e6e6e6e7e9e9e8e9eae9e8e9eaeaebebebebeb","c6c6c6c6c6c7c7c7c6c6c5c3c0bYbWb-c4cccmczcPd6drdJdVe0e2e4e5e7e9ecefefegegeiekenesewexewesekeeedecebedeeeeeeefefefefefefefefefefefef","cicicicicicjcjcjcjcjcichcecac5c9cecjcscGcYdidHdWe4e8e9ebeceeehekemememepetevexeCeHeJeKeHeyereoekeiejekekekelelelelelekekekejejejej","cucucucucvcvcvcwcwcxcxcwcvcqchciclcncucKd1dndLd_e8ecefeiejeleneqeteueveyeDeFeHeMeQeTeVeUeKeEeAeweueteserereresesesereqepepeoeoeoeo","cGcGcGcGcHcHcIcJcJcKcLcMcOcOcLcFcDcBcBcNd3dndHdZe9efejemeoeqeseueyeCeEeHeKeMeQeVeZe_f0eZeSeOeKeJeJeMeMeJeFeBeAeAezexeweveueuetetet","cScScScTcTcUcUcVcWcYc-d0d5dgdxdmd8cYcNcPd4dmdDdTe6efeleoeretevexeCeIeLeNePeReWe_f4f6f6f1eZeWeUeUeWf3fffcf0eQeLeIeGeEeDeBeAezezeyey","d2d2d2d3d3d4d5d6d7d9dbdfdkdtdzddcYcScOcTd5dmdCdRe3efeoetewexeyeBeGeMePeSeUeWe-f5f9f9f8f5f2f1f0f0f3f8fffef6eZeUeQeNeLeJeIeHeGeFeEeE","dddedededfdfdgdidjdldodrdwdBdyd4cOcMcPcWd7dndCdRe4eieseyeAeCeCeFeJeOeTeWeZe_f2f8fbfbfaf9f7f6f6f7f9fbfdfcf8f3e_eXeUeSeQePeNeMeLeLeL","dpdpdpdpdqdrdsdtdvdxdzdDdHdMdJdecWcTcUc_dadodDdRe3eieteAeDeFeFeIeMeReXe_f1f3f5fafcfdfdfcfcfcfcfdfefffffefcf8f5f2f0eZeYeWeVeTeTeSeS","dzdzdAdAdBdBdCdEdFdHdKdNdRdYdZdvdad4d2d7dgdrdDdRe3egeseAeFeHeIeLeQeVe-f1f2f4f7fbfdfffgfgfhfhfhfifjfjfjfifhfefcf9f7f5f3f2f0e_e_e-e-","dJdKdKdKdLdLdMdNdPdRdTdWd_e6ebdOdtdldgdhdmdudFdSe3efeqeAeGeKeMePeUeZf0f2f3f6fafdfgfifjflflfmfnfnfofofofofmflfjfhfffdfcfaf9f8f7f7f6","dTdTdTdTdUdUdVdWdYdZe0e2e6eaece1dNdFdydsdtdAdKdUe4efepezeHeNePeSeXe_f2f4f6fafdfhfkfmfofpfqfsftftfufufufuftfsfqfpfnfmfkfjfifhfgfgfg","d_e0e0e0e0e1e2e2e4e5e7e9ecefehefe1dZdTdHdDdJdTe0e7egepeyeGeNeReVeZf2f4f7fafefhflfofqfsfufwfxfzfAfAfBfBfBfBfAfzfyfwfvfuftfsfrfrfqfq","e7e7e7e8e8e8e9eaebecedefeieleqesefebe8dWdOdRd-e4e8egepeyeFeMeSeXf0f4f7fafefifmfpfsfvfyfAfCfEfFfHfIfIfJfJfJfJfIfHfGfFfEfDfDfCfCfBfB","eeeeeeefefefefegeheiejekenepeveAepeiece1dWdZe3e8ebeieqeyeFeMeSeXf0f6fafdfifmfqfufxfBfDfGfIfKfMfOfPfQfRfSfSfSfSfRfRfQfPfPfOfOfNfNfN","elelelelelelelememeneoepeqesevewerelefe7e3e6eaedegelerezeGeNeTeYf1f7fefifmfrfvfzfDfGfKfNfPfSfUfWfYfZf-f_g0g0g0g0g0g0f_f_f_f-f-f-f-","eqeqeqeqeqeqeqeqerereseseteueveueseoekegeeegejenepereveBeIePeVe_f5fbfhfmfrfwfBfFfJfNfQfUfXf-g0g2g4g6g8g9gagbgbgcgcgcgcgcgcgbgbgbgb","eveveveveveveveveveveveveweweweveuerepeneneoerevexeyeAeFeMeSeYf2f9ffflfrfwfCfHfLfQfUfYf_g3g6g9gbgegggigkglgmgngogogpgpgpgpgpgpgpgp","ezezezezeyeyeyeyeyeyeyeyeyeyeyexeweveuetetevexeAeCeDeFeLeReWe-f3fbfjfpfwfCfIfNfSfXf_g3g7gbgegiglgogqgtgvgwgygzgAgBgCgDgDgEgEgEgEgE","eCeCeCeCeCeCeBeBeBeBeBeBeAeAeAeAezeyeyeyezeAeCeFeHeJeMeQeVe-f2f7fffnfufBfIfOfUfZg2g7gbgfgjgngrgugygBgDgGgIgKgMgNgPgQgRgSgSgTgTgTgT","eFeFeFeFeEeEeEeEeEeDeDeDeDeCeCeCeCeCeCeDeEeGeIeKeNeQeTeWeZf2f6fafifrfzfHfOfVf_g4gagfgjgogsgwgBgEgIgLgPgRgUgXgZg_h0h2h3h4h5h6h6h7h7","eHeHeHeHeHeHeGeGeGeFeFeFeFeFeFeFeFeFeGeHeJeLeNeQeTeWeZf1f4f7fbfhfnfwfFfOfWg0g7gcgigngsgxgBgGgKgOgSgWg-h1h4h7hahchehghihjhkhlhmhmhm","eJeJeJeJeJeIeIeIeHeHeHeHeHeHeHeHeIeJeKeLeNePeSeVeZf0f4f8fcfgfmfsfwfBfLfWg2g9gfgkgqgvgAgFgKgPgUgYh1h5h9hdhghkhnhphshuhwhyhzhAhBhChC","eLeLeLeKeKeKeKeJeJeJeJeJeJeJeJeKeLeMeNePeReUeXe_f2f6fbfffkfpfvfBfGfKfTg3gbghgngtgygEgJgOgUgZh2h6hbhghkhohshwhzhChFhIhKhMhOhPhQhRhR","eMeMeMeMeLeLeLeLeLeKeKeKeLeLeMeMeOePeReTeWeZf0f4f8fdfhfmfrfxfDfJfPfUg1gcglgrgwgCgHgMgSgXh1h6hbhghlhqhvhzhEhIhMhPhShVhYh-i0i1i2i3i4","eNeNeNeNeNeMeMeMeMeMeMeMeMeNeOePeReTeVeXe-f2f6fafefjfoftfzfFfLfRfXg1g9gigsgzgFgKgQgVg-h4h9hfhkhqhvhAhFhKhPhThXh_i3i6i9ibidifigihii","eOeOeOeOeNeNeNeNeNeNeNeOeOePeReSeUeWeZf0f3f7fbfgfkfpfvfAfGfMfSfZg3gaghgogygIgPgTgYh1h7hchihohthzhFhKhPhVh-i2i7ibifiiilioiqisiuiviv","ePePeOeOeOeOeOeOeOePePeQeReSeTeVeXe-f1f4f8fcfhflfqfwfBfHfNfUf-g4gbgigpgwgFgNgVg-h4hahfhlhrhwhChIhOhThZi3i8idiiimiqiuixiAiCiEiGiHiI","ePePePePePePePePeQeQeReSeTeUeWeYe_f2f5f9fdfhfmfrfxfCfIfOfVf_g6gcgjgqgxgEgLgSgZh4hchhhnhthzhEhKhQhWi0i6icihinisiwiBiFiIiLiOiQiSiTiT","eQeQeQeQeQeQeQeReReSeTeUeVeXeZf0f2f6fafefifnfsfyfDfJfPfWg0g7gdgkgrgygFgMgTg_h4h9hghnhvhChHhMhShYi3i9ifiliriwiBiGiLiPiSiWiYi_j0j2j2","eQeQeQeReReReReSeSeTeVeWeYe-f0f3f7fafefjfoftfyfEfKfQfWg1g7geglgsgzgGgNgUh0h8hdhghmhuhEhLhOhThZi4ibihinitiziFiKiPiUiYj0j3j6j9jajcjc","eReReReReSeSeTeTeUeVeXeZe_f1f4f7fbfffjfoftfzfEfKfRfXg1g8gfgmgsgzgGgNgUh0h7hfhkhohvhBhJhQhThZi4ibiiipiwiCiIiNiTiYj0j5j9jcjfjijkjljl","eSeSeSeSeTeTeUeVeWeXeZe_f2f5f8fbfffkfpfufzfFfLfRfXg2g9gfgmgtgAgHgOgVh0h7hehlhrhwhChHhNhThWi1iaiiiqixiEiKiPiVi-j4j8jdjhjljojqjsjtju","eSeTeTeTeUeVeVeXeYe-f0f2f5f8fcfgfkfpfufAfFfLfRfYg2g9gggngugAgHgOgVh0h7hehlhshyhFhKhPhThXh_i5ieioixiGiMiRiXj0j6jbjgjljpjsjwjyjAjBjC","eTeUeUeUeVeWeXeZe-f0f3f6f9fcfgflfpfvfAfGfMfSfYg3g9gggngugBgIgPgWh1h8hfhmhthAhHhOhWi2i6i7i8ibihiriFiRiUiYj2j7jdjijnjsjwjAjDjFjHjJjJ","eUeVeVeWeXeYeZe_f1f3f6f9fdfhflfqfvfAfGfMfSfZg3gaghgngugBgIgPgWh1h8hfhmhthAhHhOhWi2ibiiipiriqiqiwiKiUiYj1j8jejkjpjujzjDjHjKjNjPjQjR","eWeWeWeXeYe-e_f1f4f6fafdfhflfqfvfBfGfMfSfZg3gaghgogvgCgIgPgWh1h8hfhmhthAhIhPhWi2i9iiiqiBiLiLiIiIiOiTiXj4jfjljqjwjBjGjKjOjRjTjVjXjX","eXeXeYeZe-f0f2f4f7fafdfhfmfqfvfBfGfMfTfZg4gaghgogvgCgJgQgWh1h8hfhmhthAhHhPhWi1i9ihipixiHiQiXj0i_iYiYi-j5jfjpjyjEjIjMjRjUjYj-k0k1k2","eZeZe-e_f0f2f4f7fafefhfmfqfvfBfGfMfTfZg4gaghgogvgCgJgQgWh1h8hfhmhthAhHhOhVi1i8iginiviEiMiUj0jajhjaj6j5j8jgjrjFjLjOjTjXj_k3k5k7k8k9","e_e_f0f1f3f5f7fafefhfmfqfvfBfGfMfSfZg3gaghgogvgCgJgPgWh1h8hfhmhthAhHhOhVi0i7ifimiuiCiJiRiZj5jdjkjkjmjkjjjmjujHjNjSjZk3k7kakckekfkg","f1f1f2f3f5f8fafefhflfqfvfAfGfMfSfZg3gaghgogugBgIgPgWh1h8hfhlhshzhGhNhUh_i6ieilisiAiHiPiXj2jajgjmjrjyjEjCjCjCjIjMjSk1kakekikkklkmkm","f3f3f4f6f8fafefhflfqfvfAfFfLfSfYg3g9gggngugBgIgPgWh0h7hehlhshyhFhMhTh-i5icikiriyiGiNiVj0j7jejljrjxjEjLjRjYjUjQjQjVk2kbkjkrksksktkt","f5f5f7f8fbfdfhflfpfufzfFfLfRfXg2g9gfgmgtgAgHgOgVh0h6hdhkhrhxhEhLhShZi4ibiiipiwiEiLiSi-j5jcjjjqjwjCjJjQjXk4k9k2j_j-k5kekmkukykAkAkA","f7f8f9fbfdfgfkfoftfyfEfJfQfWg1g8geglgsgzgGgNgUg_h5hchjhphwhDhKhQhXi2i9iginiuiCiJiQiXj3jajhjojujBjHjOjUj_k6kckekhkfkhklkpkvkBkHkIkH","f9fafcfefgfkfnfsfxfCfIfOfVf_g6gdgkgrgygFgMgTgZh4hbhhhohvhBhIhOhVi0i7ieilisiziHiOiVj0j7jejljsjzjFjMjSjZk3k9kfklkskykAkDkBkBkGkNkOkO","fcfcfefgfjfnfrfvfBfGfMfTfZg4gbgigpgwgDgKgRgYh2h9hghmhthzhGhMhTh-i5iciiiqixiEiLiSiZj4jcjijpjwjDjJjQjWk1k7kdkjkqkxkFkNkWkVkNkMkSkUkU","fefffgfjfmfpfufzfEfKfQfXg2g9gggngugBgIgPgVh0h7hdhkhqhxhDhKhQhXi2i9iginiuiBiIiPiWj1j8jfjmjtjAjHjNjUj-k4kbkhknktkAkIkQl0l8l0kWkYk-k-","fgfhfiflfofsfxfCfHfNfUf_g5gdgkgrgygFgMgTg-h4hbhhhohuhBhHhNhUh_i5icijiqixiEiLiSi-j5jcjjjqjxjDjKjQjXk1k7kekkkqkxkDkKkSk-l5l5l6l8l6l5","fifjfkfnfqfufzfEfKfQfXg2g9gggngugCgJgQgWh1h8hehlhrhxhEhKhRhXi2i8ifimitiAiHiOiVj1j8jfjmjtjzjGjNjTj-k4kakgknktkzkFkMkSkZl2l6lcljldl9","fjfkfmfpfsfwfBfHfMfTf-g5gcgjgqgxgFgMgSgZh4hahhhnhuhAhGhNhTh-i4ibiiioiviCiKiRiYj3jajhjojvjCjIjPjWk0k6kdkjkpkvkBkHkNkTkYl1l6lblfldlc","flflfnfqftfyfDfIfOfVg0g7geglgsgAgHgOgVg_h6hdhjhphwhChIhPhVh_i6idijiqixiEiLiTi-j5jcjjjqjxjEjKjRjXk2k8kekkkqkwkCkIkOkTkYl1l5l9lblclc","flfmfofrfufzfEfJfQfWg1g8gfgngugBgIgPgWh1h8hehkhrhxhDhKhQhWi1i7ieilisiziGiNiUi_j6jdjkjrjyjFjLjSjZk3k9kfklkrkxkDkJkOkUkYl1l5l8lalblc","fmfnfpfrfvfzfEfKfQfXg2g9gggngvgCgJgQgXh2h8hfhlhrhyhEhKhQhXi1i8ifilisiziGiNiUj0j7jejljsjzjFjMjTjZk4kakgkmkskykEkJkPkUkYl1l4l7l9lblb"],ga=e=>Math.min(1,Math.max(0,e)),Ue=(e,t,a)=>e+(t-e)*a,rn=e=>ga(e)**2*(3-2*ga(e)),sn=(e,t)=>250.2408-.009*e-.0471*t-1e-4*t*t-.012*Math.max(0,Math.min(e,12)-5)**2*rn((t-9.6)/3),It=7,bt=[[10.3,15.2],[4.3,23.9],[.3,28.2],[-4.1,29.7],[-5.6,27.2],[-8.2,19.4],[-8.9,12.1]],cn=[[11.2,15.9],[6.4,25.6],[1.4,31],[-4.45,33],[-7.4,28],[-10.1,19.8],[-10.7,12.3]],ma=4.2,{x:ln,z:fn,cols:Xa,rows:dn,base:hn,digits:Et}=on,pn=(e,t)=>(Et.indexOf(e[2*t])*Et.length+Et.indexOf(e[2*t+1]))/100+hn,xt=nn.map(e=>Float32Array.from({length:Xa},(t,a)=>pn(e,a)));function un(e,t){const a=Math.min(Xa-1.001,Math.max(0,e-ln)),o=Math.min(dn-1.001,Math.max(0,t-fn)),n=Math.floor(a),r=Math.floor(o);return Ue(Ue(xt[r][n],xt[r][n+1],a-n),Ue(xt[r+1][n],xt[r+1][n+1],a-n),o-r)}function va(e,t){return e.flatMap((a,o)=>o===e.length-1?[a]:Array.from({length:t[o]},(n,r)=>[Ue(a[0],e[o+1][0],r/t[o]),Ue(a[1],e[o+1][1],r/t[o])]))}(()=>{const e=bt.slice(1).map((o,n)=>Math.ceil(Math.hypot(o[0]-bt[n][0],o[1]-bt[n][1])/1.6)),t=va(bt,e),a=va(cn,e);return t.map((o,n)=>{const r=a[n],s=Math.hypot(r[0]-o[0],r[1]-o[1]),f=[(r[0]-o[0])/s,(r[1]-o[1])/s],c=[r[0]+.6*f[0],r[1]+.6*f[1]];return{inner:[o[0]-ma*f[0],o[1]-ma*f[1]],outer:c,top:sn(...o),street:un(...aa(...c)),edges:Array.from({length:It},(l,i)=>[Ue(o[0],r[0],i/(It-1)),Ue(o[1],r[1],i/(It-1))])}})})();const yt=[[63.8,10.2],[61.5,21.7],[62.9,26.3],[64.8,25.8],[68.04,37.46],[69.35,37.7],[70.79,53],[80.05,56.45],[89.85,62.9],[94.2,70.4],[94.9,71.2],[109.4,80.9],[113.2,73.6],[98.4,64.3],[111.2,44.7],[111.78,44.72],[113,42.2],[115.5,37.7],[117.3,27.9],[104.8,26.4],[104.3,30.8],[95,30.2],[86.8,29.4],[87.03,23.22],[70.45,29.14],[68.7,21],[68.3,10.2]],Bt=[[66.8,8],[65.7,16],[65.6,23],[67.4,29.5],[70.4,34.8],[72.6,40.2],[76.8,46.8],[81,51],[84.7,55.2],[90.5,60.8],[96.6,66.6],[104,72],[114,79]],ee=(e,t=0,a=1)=>Math.min(a,Math.max(t,e)),le=(e,t,a)=>e+(t-e)*a,dt=e=>ee(e)**2*(3-2*ee(e));function Gt(e,{x:t,z:a,cols:o,rows:n,step:r}){return(s,f)=>{const c=ee((s-t)/r,0,o-1),l=ee((f-a)/r,0,n-1),i=Math.min(Math.floor(c),o-2),d=Math.min(Math.floor(l),n-2),h=d*o+i,p=c-i,u=l-d;return p+u<=1?e[h]*(1-p-u)+e[h+1]*p+e[h+o]*u:e[h+o+1]*(p+u-1)+e[h+1]*(1-u)+e[h+o]*(1-p)}}const ba=e=>ee(e*.52-.52,-1.2,4.2);function gn(e,t,a,o){let n=1/0,r;for(let s=Math.max(1,t-4);s<=Math.min(e.length-1,t+5);s++){const f=e[s-1],c=e[s],l=c.x-f.x,i=c.z-f.z,d=ee(((a-f.x)*l+(o-f.z)*i)/Math.max(.001,l*l+i*i)),h=a-f.x-d*l,p=o-f.z-d*i,u=Math.hypot(h,p);if(u>=n)continue;n=u;const w=p*l-h*i>0?1:0,k=e.at(-1).along===0?1:0,y=le(f.along,c.along,d),x=w===k&&y>-11&&y<40,g=f.walls?.[w],b=c.walls?.[w];r={from:u,side:w,y:le(f.y,c.y,d),half:le(f.half,c.half,d),wall:!x&&g&&b?[le(g[0],b[0],d),le(g[1],b[1],d)]:void 0}}return r}function mn(e,t,a,o){const n=[];for(const[r,s]of t){const{from:f,y:c,half:l,wall:i}=gn(r,s,a,o),d=f-l,h=i?f-i[0]-1.5:-1;i&&h>=0?e=Math.max(e,le(i[1]-.27,e,dt((h-1)/3))):n.push(i?Math.min(e,c+ba(d)):le(Math.min(e,c+ba(d)),e,dt((d-3)/4)))}return Math.min(e,...n)}function vn(e,t,a){const{x:o,z:n,cols:r,rows:s,step:f,heights:c,waterAbove:l,banks:i,channels:d,owner:h,index:p}=e,u=Gt(c,e),w=Gt(l,e),k=(b,M)=>Math.min(s-2,Math.floor((M-n)/f))*r+Math.min(r-2,Math.floor((b-o)/f)),y=(b,M)=>i[k(b,M)]===1;return{ground:(b,M)=>{if(!a(b,M))return t(b,M);const j=u(b,M);if(!y(b,M))return j;const R=new Map,m=k(b,M);for(const L of[m,m+1,m+r,m+r+1])h[L]&&R.set(d[h[L]-1],p[L]);return mn(j,R,b,M)},floor:(b,M)=>{if(!a(b,M))return-1/0;const j=w(b,M);return j>0?u(b,M)+j:-1/0},bank:y}}const pe=Math.PI/180,bn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function xn(e,t){if(!(e>=0&&e<=84&&t>=12&&t<=18))return null;const a=1/298.257223563,o=Math.sqrt(a*(2-a)),n=a/(2-a),r=.9996*6378137/(1+n)*(1+n**2/4+n**4/64),s=[n/2-2*n**2/3+5*n**3/16+41*n**4/180,13*n**2/48-3*n**3/5+557*n**4/1440,61*n**3/240-103*n**4/140,49561*n**4/161280],f=e*pe,c=(t-15)*pe,l=Math.asinh(Math.tan(f))-o*Math.atanh(o*Math.sin(f)),i=Math.atan(Math.sinh(l)),d=Math.atanh(Math.cos(i)*Math.sin(c)),h=Math.asin(Math.sin(i)*Math.cosh(d));let p=d,u=h;for(let y=0;y<s.length;y++){const x=2*(y+1);p+=s[y]*Math.cos(x*h)*Math.sinh(x*d),u+=s[y]*Math.sin(x*h)*Math.cosh(x*d)}const w=5e5+r*p-608550,k=4349660-r*u;return we(Le,w,k)?{x:w,z:k}:null}function yn(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}const wn=new Map,kn=`
  varying vec3 vSpot;
  float speck(vec2 p) {
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float patches(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(speck(i),speck(i+vec2(1.,0.)),f.x),mix(speck(i+vec2(0.,1.)),speck(i+1.),f.x),f.y);
  }
`,St={tiles:`
    float worn=patches(vSpot.xz*.19)*.64+patches(vSpot.xz*.76)*.36;
    // Remove the large light patch that would repeat every 2.4 m.
    float lod=log2(max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*768.);
    vec3 base=textureLod(map,vMapUv,max(6.45,lod)).rgb;
    diffuseColor.rgb*=vec3(.58,.43,.33)/max(base,vec3(.07));
    diffuseColor.rgb*=mix(.54,1.40,worn);
    vec2 grid=vMapUv*vec2(11.,6.)+vec2(.35,.38);
    float unit=speck(floor(grid))-.5;
    float near=1.-smoothstep(.2,1.3,max(fwidth(grid.x),fwidth(grid.y)));
    // Old roofs mix tiles of every age: the less orange the tint, the more they differ.
    vec3 tint=diffuse;
    #ifdef USE_COLOR
      tint*=vColor;
    #endif
    float old=1.-smoothstep(1.,1.3,tint.r/max(tint.g,.01));
    diffuseColor.rgb*=1.+near*unit*mix(vec3(.52,.63,.74),vec3(1.02,1.04,1.06),old);
    // Among them some are still terracotta and some grey.
    diffuseColor.rgb*=1.+near*old*(speck(floor(grid)+7.)-.5)*vec3(.34,-.06,-.32);
    float ash=smoothstep(.43,.88,patches(vSpot.xz*.35+40.));
    diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.36,.51,.13))*vec3(1.1,1.02,.92),.5*ash);`,render:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y*.3);
    float worn=patches(wall*vec2(.7,.5))*.55+patches(wall*vec2(.13,.2)+17.)*.45;
    diffuseColor.rgb*=mix(vec3(.88,.865,.84),vec3(1.07),worn);
    diffuseColor.rgb*=.965+.07*patches((n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y))*2.9);`,brick:`
    vec3 n=normalize(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=dot(vSpot.xz,normalize(vec2(n.z,-n.x)));
    float row=vSpot.y/.075;
    vec2 course=vec2(along/.245+.5*mod(floor(row),2.),row);
    vec2 cell=fract(course), edge=min(cell,1.-cell);
    float pixel=max(fwidth(course.x)*2.9,fwidth(course.y));
    float detail=1.-smoothstep(.35,1.1,pixel);
    float joint=1.-smoothstep(.055,.09+pixel*.27,min(edge.x*2.9,edge.y));
    float tint=.86+.25*speck(floor(course));
    diffuseColor.rgb*=mix(1.,tint,detail);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.19,1.29,1.34),.75*joint*detail);`,plaster:`
    vec3 n=abs(cross(dFdx(vSpot),dFdy(vSpot)));
    float along=n.x>n.z?vSpot.z:vSpot.x;
    vec2 wall=n.y>max(n.x,n.z)?vSpot.xz:vec2(along,vSpot.y);
    float worn=patches(wall*vec2(.48,.16))*.5+patches(wall*vec2(.095,.12)+17.)*.5;
    // Divided by the mean of the texture, so that dirt varies the plaster without darkening the whole city.
    vec3 dirt=texture2D(patina,wall/7.6).rgb*vec3(4.1,4.5,5.5);
    float stain=smoothstep(.27,.75,worn);
    diffuseColor.rgb*=mix(vec3(.79,.76,.72),vec3(1.15,1.14,1.11),worn);
    diffuseColor.rgb*=mix(vec3(1.),dirt,.59-.46*stain);
    #ifndef USE_MAP
      float grain=patches(vec2(along*2.6,vSpot.y*3.1))*.6+patches(vec2(along*7.3,vSpot.y*8.7))*.4;
      diffuseColor.rgb*=mix(.9,1.09,grain);
      float bare=smoothstep(.6,.72,patches(vec2(along*.31,vSpot.y*.43)+61.)*.75+grain*.25);
      vec2 course=vec2(along*1.7+floor(vSpot.y*3.4)*.5,vSpot.y*3.4), joint=abs(fract(course)-.5);
      float block=mix(.8,1.02,speck(floor(course)))*(1.-.16*smoothstep(.4,.48,max(joint.x,joint.y)));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.93,.86,.77)*block,bare*(1.-smoothstep(.25,.8,fwidth(course.y))));
    #endif`};new _t(.5,.37,.28);Me("intemperie",(e,t)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vSpot;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(a.uniforms.patina=he("patina")),a.fragmentShader=`uniform sampler2D patina;
`+kn+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+St[t])},e.customProgramCacheKey=()=>"weather-"+t});Me("celle",(e,t)=>{const a=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{a.call(e,n,r),t&&(n.uniforms.historic=he("plaster"),n.uniforms.patina=he("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(St.render,`if (vMapUv.y<4.) { ${St.plaster}
        } else { ${St.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?"if (vMapUv.y<4.) diffuseColor*=texture2D(historic,vMapUv); else":""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., column=vMapUv.x+floor(down)*4.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(vMapUv.x,4.):2.*entrance+mod(vMapUv.x,2.);
          down=min(down-24.,.985);
        }
        vec2 cell=vec2(column/8.,1.-(atlasRow+fract(down))/8.);
        vec2 per=vec2(.125,-.125);
        diffuseColor*=textureGrad(map,cell,dFdx(vMapUv)*per,dFdy(vMapUv)*per);
        }
      #endif
      // Roofs without tiles: stains and the joints between the strips of felt.
      vec3 tilt=abs(cross(dFdx(vSpot),dFdy(vSpot)));
      if (tilt.y>1.4*max(tilt.x,tilt.z)) {
        float strips=vSpot.x*.88-vSpot.z*.31, joint=abs(fract(strips)-.5);
        diffuseColor.rgb*=mix(.66,1.12,patches(vSpot.xz*.17)*.55+patches(vSpot.xz*.8+9.)*.45);
        diffuseColor.rgb*=.96+.08*speck(vec2(floor(strips),3.));
        diffuseColor.rgb*=1.-.22*smoothstep(.45,.49,joint)*(1.-smoothstep(.1,.5,fwidth(strips)));
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+(t?"-mixed-cells":"-cells")});function Mn(e,t){return wn.set(e,t),he(e).value=t,t}function zn(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),a=new Map,o={bytes:0};let n=0;t.onmessage=({data:{id:s,content:f,bytes:c,error:l}})=>{const{resolve:i,reject:d}=a.get(s);a.delete(s),o.bytes+=c??0,f?i(f):d(new Error(l))},t.onerror=s=>{for(const{reject:f}of a.values())f(new Error("Lettura dei blocchi interrotta · "+s.message));a.clear()};const r=(s,f)=>new Promise((c,l)=>{const i=++n;a.set(i,{resolve:c,reject:l}),t.postMessage({id:i,url:e+s,plain:f})});return{total:o,read:s=>r(s),plain:s=>r(s,!0)}}const Sn={MeshLambertMaterial:Wa,MeshPhongMaterial:go,MeshBasicMaterial:uo,LineBasicMaterial:po};async function jn(e,t,a){return Promise.all(e.map(async({picture:o,photo:n,file:r,raw:s,name:f,settings:c,repeat:l})=>{const i=o?await t(o):r?await a(r):s?new Ba(Uint8Array.from(atob(s.data),d=>d.charCodeAt(0)),s.width,s.height):new Ra;return Object.assign(i,c),l&&i.repeat.set(...l),s&&(i.needsUpdate=!0),f&&Mn(f,i),n?null:i}))}function Cn({materials:e},t,a,o){return e.map(({type:n,params:r,maps:s,recipe:f})=>{const c=new Sn[n];for(const[l,i]of Object.entries(r)){const d=c[l];d instanceof _t||d instanceof at?d.fromArray(i):c[l]=i}for(const[l,i]of Object.entries(s))c[l]=t[i]??a(o[i].photo);return f?en(c,f):c})}const it=e=>(e.onUpload(()=>{e.array=null}),e);function Pn({streams:e},t,a){const o={};for(const[n,r]of Object.entries(t)){const[s,f]=n.split(":"),c=e[n],l=Number(f)/c.BYTES_PER_ELEMENT,i=c.subarray(r*l,(r+a)*l);if(c instanceof Float32Array)o[s]=it(new $t(i,l));else{const d=it(new vo(i,l));o[s]=new ot(d,3,0,!0),s==="position"&&(o.fine=new ot(d,2,2,!0))}}return o}function An(e,t,a){const{header:{materials:o,geometries:n,meshes:r,common:s=[]},streams:f}=e,c=new Map,l=({geometry:i,index:[d,h,p]})=>{const{at:u,count:w,sphere:k}=n[i],y=JSON.stringify(u),x=new Va;c.has(y)||c.set(y,Pn(e,u,w));for(const[g,b]of Object.entries(c.get(y)))x.setAttribute(g,b);return x.setIndex(it(new $t(f[d].subarray(h,h+p),1))),x.boundingSphere=new Ht(new ne(...k),k[3]),x};return a.push(...s.map(l)),r.map(i=>{const{name:d,material:h,matrix:p,flags:u,order:w,instances:k}=i,y=i.shared?a[i.geometry]:l(i),x=t.get(o[h]);let g;if(k){const b=new ea(y,x,0),{count:M,at:j,tint:R,sphere:m,box:L}=k;b.count=M,b.instanceMatrix=it(new Nt(f["instances:64"].subarray(16*j,16*(j+M)),16)),R!==void 0&&(b.instanceColor=it(new Nt(f["tints:12"].subarray(3*R,3*(R+M)),3))),b.boundingSphere=new Ht(new ne(...m),m[3]),b.boundingBox=new Oa(new ne(...L),new ne(...L.slice(3))),g=b}else g=u&Zo?new Ua(y,x):new gt(y,x);return d&&(g.name=d),g.castShadow=!!(u&Jo),g.receiveShadow=!!(u&Yo),g.renderOrder=w??0,p.length===4?g.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):g.matrix.fromArray(p),g.matrixAutoUpdate=!1,g.matrixWorld.copy(g.matrix),g.visible=!1,g})}const Tn=({lights:e})=>e.map(({color:t,intensity:a,distance:o,decay:n,at:r})=>{const s=new mo(new _t(...t),a,o,n);return s.position.set(...r),s});function qn({programs:e},t){const a=new Da;for(const{material:o,attributes:n,instanced:r,tinted:s,shaded:f,casts:c}of e){const l=new Va;for(const[d,h]of n)l.setAttribute(d,new $t(new Float32Array(3*h),h));const i=r?new ea(l,t[o],1):t[o].type.startsWith("Line")?new Ua(l,t[o]):new gt(l,t[o]);s&&(i.instanceColor=new Nt(new Float32Array(3),3)),i.receiveShadow=!!f,i.castShadow=!!c,i.frustumCulled=!1,a.add(i)}return a}const Rt=e=>new Oa(new ne(e[0],e[1],e[2]),new ne(e[3],e[4],e[5]));class _n{failures=0;bytes=0;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new ne(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,a,o,n,r){this.scene=t,this.index=a,this.read=n,this.reach=r;const{blocks:s,gates:f}=a;this.materials=new Map(a.materials.map(({id:c},l)=>[c,o[l]])),this.gates=new Map(f.map((c,l)=>[Qo(c),l])),this.present=s.map(()=>[]),this.state=s.map(()=>"absent"),this.retry=s.map(()=>0),this.missed=s.map(()=>0),this.away=new Float32Array(s.length),this.slack=new Float32Array(s.length),this.near=new Uint8Array(f.length),this.zones=f.map(({zone:c})=>c.length===4?new Ht(new ne(...c),c[3]):Rt(c)),this.boxes=s.map(c=>c.cast?Rt(c.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)}missing(t){return this.wanted().filter(a=>this.state[a]!=="here"&&!this.retry[a]&&(t===1/0||this.slack[a]<0&&this.away[a]<t)).length}wanted(){const t=[];for(let a=1;a<this.state.length;a++)(this.lit.has(a)||this.slack[a]<this.reach.ask)&&t.push(a);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:a}=this.index;for(let o=0;o<a.length;o++){const n=this.zones[o].distanceToPoint(t),{at:r,blocks:s}=a[o];for(const f of s)this.away[f]=Math.min(this.away[f],n),this.slack[f]=Math.min(this.slack[f],n-r)}this.fetch();for(let o=1;o<this.state.length;o++)this.state[o]==="here"&&this.slack[o]>this.reach.drop&&!this.lit.has(o)&&this.drop(o)}fetch(){const t=performance.now(),a=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),o=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;a.sort((n,r)=>o(n)-o(r));for(const n of a){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const a=await this.read(this.index.blocks[t].file);this.place(t,a),this.retry[t]=this.missed[t]=this.failures=0}catch(a){console.warn(a instanceof Error?a.message:a),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,a){const o=An(a,this.materials,this.common),n=a.header.gates.map(r=>this.gates.get(r)+1);this.present[t]=o.map((r,s)=>{const{gates:f,flags:c,box:l}=a.header.meshes[s];return this.scene.add(r),{mesh:r,gates:f.map(i=>Math.sign(i)*n[Math.abs(i)-1]),hidden:!!(c&$o),box:r.castShadow&&l?Rt(l):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(r=>r.box)&&this.arrivals++}drop(t){const a=new Set(this.common);for(const{mesh:o}of this.present[t]){o.removeFromParent();const{geometry:n}=o;a.has(n)||n.dispose(),o instanceof ea&&o.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((a,o)=>{a&&t.intersectsBox(a)&&this.lit.add(o)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,a){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(a?500:5e3)}cast(t){this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now();for(const a of this.present)for(const{mesh:o,box:n}of a)o.visible=o.castShadow=!!n&&t.intersectsBox(n)}seen(t){const{gates:a}=this.index;for(let o=0;o<a.length;o++)this.near[o]=Number(this.zones[o].distanceToPoint(t)<a[o].at&&a[o].blocks.every(n=>this.state[n]==="here"));for(const o of this.present)for(const{mesh:n,gates:r,hidden:s}of o)n.visible=!s&&r.every(f=>f>0?this.near[f-1]===1:this.near[-f-1]===0)}async settled(t=1/0,a){const o=this.missing(t);for(let n=o;n>0;n=this.missing(t))a?.(1-n/o),await new Promise(r=>setTimeout(r,15))}}const xa=-1353.9,ya=-2248.4,Qa=106,wa=110,Ja=Math.PI/180,ka=Math.sin(Qa*Ja),Ma=Math.cos(Qa*Ja),Ln=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],Ya=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],Fn=[256.6,257,257.7,257.6,257.55,257.35,256.4],Ge=13,Za=68,Pt=(e,t)=>{const a=Math.max(0,Math.min(t/12,e.length-1.0001)),o=Math.floor(a);return le(e[o],e[o+1],a-o)},In=e=>Pt(Ln,e),$a=(e,t)=>[(e-xa)*ka-(t-ya)*Ma,(e-xa)*Ma+(t-ya)*ka],wt=(e,t,a,o)=>dt(Math.min(1,Math.max(0,Math.min(e-t,a-e)/o)));function En(e){return(t,a)=>{const[o,n]=$a(t,a);if(o<-8||o>124||n<-17||n>22)return e(t,a);const r=e(t,a);return n<Ge?le(r,Pt(Ya,o),wt(o,-8,124,8)*wt(n,-17,Ge+4,4)):le(r,Pt(Fn,o),wt(o,-8,Za+6,6)*wt(n,Ge-5,22,5))}}function Bn(e){const t=In,a=(r,s,f)=>{const[c,l]=$a(r,s);return c>=0&&c<=(f?wa+6:wa)&&Math.abs(l)<(f?10:4)?t(c)-(f?.45:0):f&&c>-6&&c<Za+4&&l>=Ge-1&&l<Ge+4?l<Ge+2.4?Math.min(e(r,s),Pt(Ya,c)-.3):e(r,s)-.3:e(r,s)};return{terrain:(r,s)=>a(r,s,!0),floor:(r,s)=>a(r,s,!1),bed:t}}function Rn(e){return t=>{if(t<=e[0][0])return e[0][1];for(let a=1;a<e.length;a++){if(t>e[a][0])continue;const[o,n]=e[a-1],[r,s]=e[a];return n+(s-n)*(t-o)/(r-o)}return e[e.length-1][1]}}function Wn(e,t,a){let o=0,n=1/0,r=0,s=0;for(let f=1;f<e.length;f++){const c=e[f-1],l=Math.hypot(e[f][0]-c[0],e[f][1]-c[1]),i=(e[f][0]-c[0])/l,d=(e[f][1]-c[1])/l,h=(t-c[0])*i+(a-c[1])*d,p=(a-c[1])*i-(t-c[0])*d,u=Math.max(f>1?-h:0,f<e.length-1?h-l:0,0),w=Math.hypot(p,u);w<n&&(n=w,r=o+Math.max(f>1?0:h,Math.min(f<e.length-1?l:h,h)),s=p),o+=l}return{s:r,t:s}}function Dn({axis:e,w:t,length:a,start:o,end:n,ya:r,yb:s,ha:f,hb:c,profile:l},i,d){const{s:h,t:p}=Wn(e,i,d);return h<-o||h>a+n||Math.abs(p)>t/2-.45?-1/0:h<0?r+(f-r)*(-h/o):h>a?s+(c-s)*((h-a)/n):l(h)}function Vn(e){return(t,a)=>{let o=-1/0;for(const n of e)o=Math.max(o,Dn(n,t,a));return o}}function Un({inside:e,blocked:t,deck:a,floor:o,ground:n,banks:r,trunk:s,steps:f,sidewalk:c}){return(l,i)=>{if(!e(l,i)||t(l,i)>-1/0)return-1/0;const d=a(l,i);if(d>-1/0)return d;const h=o(l,i);if(r(l,i)>-1/0||h>n(l,i)+.01||s(l,i))return-1/0;const p=f(l,i);return p<=h&&Math.hypot(o(l+.2,i)-h,o(l,i+.2)-h)>.16?-1/0:Math.max(h,p,c(l,i))}}const On=1,Fe=["plain","overhead","tread","barrier","furniture","posts"],za=[3,1,5,9,2,2],Nn=["terrain","riverbed","water",...Fe,"holes","rasters","trunks","pavements","decks"],Hn=[!1,!1,!1,!0,!0,!0],Kn=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],Gn=Uint8Array.from({length:1021},(e,t)=>1+Kn.filter(a=>t>=a).length),Te=-32768,oa=[32,8,8],Xn=32767,Qn=.25,Jn=.01;class te{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,a=1,o;for(;(o=this.b[this.p++])>127;)t+=(o&127)*a,a*=128;return t+o*a}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function Sa(e){const t=new te(e),a=t.varint(),o=Array.from({length:a},()=>t.varint());let n=t.p;return o.map(r=>e.subarray(n,n+=r))}class ke{constructor(t,a,o){this.lo=t,this.hi=a,this.overflow=o}static of(t,a,o){return new ke(new te(t),new te(a),o)}next(){const t=this.lo.byte()|this.hi.byte()<<8,a=t>=65280?this.overflow.varint():t;return a%2?-(a+1)/2:a/2}}const Wt=18,Dt=20;function Yn(e,t,a,o){const{cols:n,rows:r}=e,s=n+4,f=new te(o[0]),c=o[1],l=new Int16Array(s*(r+2)).fill(Te),i=new Uint8Array(s*(r+2)),d=new Float32Array(n*r),h=new te(o[2]),p=new te(o[3]),[u,w,k,y,x]=t,g=[],b=[];let M=0,j=-1,R=0,m=h.done?-1:h.varint(),L=0,B=0,C=0;for(let T=0;T<r;T++){M+=f.zig(),j+=f.zig(),g.push(M),b.push(j);const q=(T+2)*s+2;for(let J=M;J<=j;J++){const S=q+J,P=l[S-1],G=l[S-s],E=l[S-s-1],z=l[S-s+1],W=l[S-2],V=l[S-2*s];let N=0,U;for(P>Te&&G>Te&&E>Te&&z>Te&&W>Te&&V>Te?(N=Gn[i[S-1]+i[S-s]+i[S-s+1]+i[S-2]],U=P+(u*(G-P)+w*(E-P)+k*(z-P)+y*(W-P)+x*(V-P)+32>>6)):U=P>Te?P:G>Te?G:0;C<=24;)B|=c[L++]<<24-C,C+=8;const A=Math.clz32(~B);let F;if(A<Wt){const H=a[N];B<<=A+1,F=A<<H|(H?B>>>32-H:0),B<<=H,C-=A+1+H}else{for(B<<=Wt,C-=Wt;C<=24;)B|=c[L++]<<24-C,C+=8;F=B>>>32-Dt,B<<=Dt,C-=Dt}const v=F>>>1^-(F&1);l[S]=U+v,i[S]=Math.min(255,Math.abs(v));let D=0;R++===m&&(D=p.zig(),m=h.done?-1:m+1+h.varint()),d[T*n+J]=(l[S]*100+D)/1e3}}const I=g.map((T,q)=>T<=b[q]),Q=T=>{for(let q=0;;q++){if(T-q>=0&&I[T-q])return T-q;if(T+q<r&&I[T+q])return T+q}};for(let T=0;T<r;T++){const q=Q(T);q!==T?d.copyWithin(T*n,q*n,q*n+n):(d.fill(d[T*n+g[T]],T*n,T*n+g[T]),d.fill(d[T*n+b[T]],T*n+b[T]+1,T*n+n))}return d}function Zn(e,t){const a=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),o=[];for(const n of a)n!==o.at(-1)&&o.push(n);return o}function $n(e,t){const{cols:a,rows:o}=e,n=new te(t[0]),r=new te(t[1]),s=new te(t[2]),f=new Uint8Array(a*o),c=new Uint8Array(a*o),l=new Uint16Array(a*o),i=[];let d=-1;for(;!n.done;)d+=1+n.varint(),f[d]=1,i.push(d);let h=0;for(const R of Zn(i,a)){const m=r.varint();c[R]=m,m&&(l[R]=h=h+s.zig())}const[p,u,w,k,y,x,g,b,M]=t.slice(3).map(R=>new te(R)),j=[];for(let R=p.varint();R>0;R--){const m=p.varint(),L=p.zig()/1e3,B=Object.assign(new Array(m),{weirs:[]});let C=0,I=0,Q=0,T=0,q=0,J=0,S=0,P=0,G=0,E=0;for(let z=p.varint();z>0;z--){const W=E+p.varint(),V=p.varint();E=W+V;for(let N=W;N<E;N++){C+=u.zig(),I+=w.zig(),Q+=k.zig(),T+=y.zig(),q+=x.zig();const U=g.varint(),A=[void 0,void 0];U&1&&(J+=b.zig(),S+=M.zig(),A[0]=[J/1e3,S/1e3]),U&2&&(P+=b.zig(),G+=M.zig(),A[1]=[P/1e3,G/1e3]),B[N]={x:C/1e3,z:I/1e3,y:Q/1e3,half:T/1e3,along:q/1e3,walls:A}}}B[m-1]||(B[m-1]={x:0,z:0,y:0,half:0,along:L}),j.push(B)}return{banks:f,owner:c,index:l,channels:j}}function ei(e,t){const a=new Float32Array(e.cols*e.rows),o=new te(t[0]),n=new te(t[1]);let r=-1,s=0;for(;!o.done;)r+=1+o.varint(),s+=n.zig(),a[r]=s/1e3;return a}function ti(e,t){const{grid:a}=e,o=Yn(a,e.weights,e.rice,t[0]),n={...a,heights:o,waterAbove:ei(a,t[2]),...$n(a,t[1])},r=a.x+(a.cols-1)*a.step,s=a.z+(a.rows-1)*a.step,f=vn(n,(l,i)=>f.ground(ee(l,a.x,r),ee(i,a.z,s)),(l,i)=>l>=a.x&&l<=r&&i>=a.z&&i<=s),c=Bn(En(f.ground)).floor;return{lattice:n,survey:f,ground:c,floor:((l,i)=>Math.max(c(l,i),f.floor(l,i)))}}function ja(e,t,a){const o=new te(e[0]),n=new te(e[1]),r=new te(e[6]),s=ke.of(e[2],e[3],r),f=ke.of(e[4],e[5],r),c=new Int32Array(t+1);let l=new Int32Array(1024),i=new Int32Array(1024),d=0,h=0,p=0,u=0;for(let w=0;w<t;w++){const k=o.varint();if(c[w]=d,d+k>l.length){const y=new Int32Array(Math.max(l.length*2,d+k)),x=new Int32Array(y.length);y.set(l),x.set(i),l=y,i=x}for(let y=0;y<k;y++,d++){const x=n.varint();if(x){l[d]=l[d-x],i[d]=i[d-x];continue}const g=y===0?s:f,b=g.next(),M=g.next();y===0?(l[d]=h+b,i[d]=p+M):a&&y===3?(l[d]=l[d-3]+l[d-1]-l[d-2]+b,i[d]=i[d-3]+i[d-1]-i[d-2]+M):a&&y<3&&c[w]-u>y?(l[d]=l[d-1]+l[u+y]-l[u+y-1]+b,i[d]=i[d-1]+i[u+y]-i[u+y-1]+M):(l[d]=l[d-1]+b,i[d]=i[d-1]+M)}u=c[w],h=l[u],p=i[u]}return c[t]=d,{start:c,xs:l.subarray(0,d),zs:i.subarray(0,d)}}function ai({x:e,z:t,r:a,cols:o,rows:n,nearest:r,heights:s},f,c){const l=ee((f-e)/a,0,o-1),i=ee((c-t)/a,0,n-1);if(r){const y=s[Math.round(i)*o+Math.round(l)];return y===y?y:-1/0}const d=Math.min(Math.floor(l),o-2),h=Math.min(Math.floor(i),n-2),p=h*o+d,u=l-d,w=i-h,k=u+w<=1?s[p]*(1-u-w)+s[p+1]*u+s[p+o]*w:s[p+o+1]*(u+w-1)+s[p+1]*(1-w)+s[p+o]*(1-u);return k===k?k:-1/0}function oi(e,t){const a=t-1&7,o=t-1>>3===1,n=2**a/32,r=e[0]/100,s=e[1]/100;return{x:r,z:s,r:n,nearest:o,cols:Math.ceil((e[2]/100-r)/n)+1,rows:Math.ceil((e[3]/100-s)/n)+1}}function ni(e,t){const a=Fe.map(S=>e.counts[S]),o=a.reduce((S,P)=>S+P,0),n=new Float64Array(o),r=new Uint8Array(o),s=new Float64Array(4*o),f=new Int32Array(o+1),c=new Uint8Array(o),l=Fe.map((S,P)=>ja(t[P],a[P],Hn[P])),i=ja(t[Fe.length],e.counts.holes,!1),d=l.reduce((S,P)=>S+P.xs.length,0),h=new Float64Array(d+i.xs.length),p=new Float64Array(h.length);for(let S=0;S<i.xs.length;S++)h[d+S]=i.xs[S]/100,p[d+S]=i.zs[S]/100;const u=new Map;let w=0,k=0,y=0;Fe.forEach((S,P)=>{const{xs:G,zs:E,start:z}=l[P],W=t[P],V=ke.of(W[7],W[8],new te(W[9])),N=new te(W[10]),U=new te(W[11]);let A=0;for(let F=0;F<a[P];F++,w++){f[w]=k;let v=G[z[F]],D=E[z[F]],H=v,Z=D;for(let O=z[F];O<z[F+1];O++,k++){const Y=G[O],ie=E[O];h[k]=Y/100,p[k]=ie/100,Y<v?v=Y:Y>H&&(H=Y),ie<D?D=ie:ie>Z&&(Z=ie)}s[4*w]=v/100,s[4*w+1]=D/100,s[4*w+2]=H/100,s[4*w+3]=Z/100,za[P]&5&&(n[w]=(A+=V.next())/100),r[w]=za[P];for(let O=N.varint();O>0;O--,y++){const Y=u.get(w)??[];Y.push([d+i.start[y],d+i.start[y+1]]),u.set(w,Y)}P===2&&(c[w]=U.varint())}}),f[o]=k;let x;const g=()=>{const S=new Array(o),P=t[Fe.length+1][0],G=new te(t[Fe.length+1][1]);let E=0;for(let z=0;z<o;z++){if(!c[z])continue;const W=oi([0,1,2,3].map(v=>Math.round(s[4*z+v]*100)),c[z]),{cols:V,rows:N}=W,U=new Float32Array(V*N),A=new Int32Array(U.length),F=n[z];for(let v=0,D=0;v<N;v++)for(let H=0;H<V;H++,D++){let Z=P[E++];Z===255&&(Z=G.varint()),A[D]=(H>0&&v>0?A[D-1]+A[D-V]-A[D-V-1]:H>0?A[D-1]:v>0?A[D-V]:0)+(Z>>>1^-(Z&1)),U[D]=A[D]===Xn?NaN:F-A[D]/100}S[z]={...W,heights:U}}return x=S},{x:b,z:M,cols:j,rows:R,step:m}=e.grid,L=oa[0],B=Math.ceil((j-1)*m/L)+1,C=Math.ceil((R-1)*m/L)+1,I=new Int32Array(B*C+1),Q=S=>{for(let P=0;P<o;P++){const G=Math.max(0,Math.floor((s[4*P]-1.3-b)/L)),E=Math.min(B-1,Math.floor((s[4*P+2]+1.3-b)/L)),z=Math.max(0,Math.floor((s[4*P+1]-1.3-M)/L)),W=Math.min(C-1,Math.floor((s[4*P+3]+1.3-M)/L));for(let V=z;V<=W;V++)for(let N=G;N<=E;N++)S(P,V*B+N)}};Q((S,P)=>I[P+1]++);for(let S=0;S<B*C;S++)I[S+1]+=I[S];const T=new Int32Array(I[B*C]),q=I.slice(0,B*C);Q((S,P)=>{T[q[P]++]=S});function J(S,P,G,E,z){let W=!1;for(let V=S,N=P-1;V<P;N=V++){const U=h[N],A=p[N],F=h[V],v=p[V];A>E!=v>E&&G<(F-U)*(E-A)/(v-A)+U&&(W=!W);const D=F-U,H=v-A,Z=ee(((G-U)*D+(E-A)*H)/(D*D+H*H||1));if((G-U-Z*D)**2+(E-A-Z*H)**2<z**2)return z>0}return W}return(S,P,G,E,z=!1)=>{const W=Math.floor((S-b)/L),V=Math.floor((P-M)/L);if(W<0||V<0||W>=B||V>=C)return-1/0;const N=z?x??g():void 0;let U=-1/0;for(let A=I[V*B+W];A<I[V*B+W+1];A++){const F=T[A];if(!(r[F]&G)||S<s[4*F]-E||S>s[4*F+2]+E||P<s[4*F+1]-E||P>s[4*F+3]+E)continue;const v=N?.[F],D=v?ai(v,S,P):n[F];D>U&&J(f[F],f[F+1],S,P,E)&&!u.get(F)?.some(([H,Z])=>J(H,Z,S,P,-E))&&(U=D)}return U}}function ii(e,t){const a=e.counts.trunks,o=new Float64Array(a),n=new Float64Array(a),r=new Float64Array(a),s=new te(t[2]),f=ke.of(t[0],t[1],s),c=ke.of(t[3],t[4],s),l=new te(t[5]),i=new te(t[6]),d=new te(t[7]);let h=0,p=0,u=0,w=i.done?-1:i.varint();for(let I=0;I<a;I++){h+=f.next(),p+=c.next(),u+=l.zig();let Q=0,T=0;I===w&&(Q=d.zig(),T=d.zig(),w=i.done?-1:w+1+i.varint()),o[I]=(h*10+Q)/100,n[I]=(p*10+T)/100,r[I]=u/2}const{x:k,z:y,cols:x,rows:g,step:b}=e.grid,M=oa[1],j=Math.ceil((x-1)*b/M)+1,R=Math.ceil((g-1)*b/M)+1,m=new Int32Array(j*R+1),L=new Int32Array(a);for(let I=0;I<a;I++)L[I]=Math.floor((n[I]-y)/M)*j+Math.floor((o[I]-k)/M),m[L[I]+1]++;for(let I=0;I<j*R;I++)m[I+1]+=m[I];const B=new Int32Array(a),C=m.slice(0,j*R);for(let I=0;I<a;I++)B[C[L[I]]++]=I;return(I,Q)=>{const T=Math.floor((I-k)/M),q=Math.floor((Q-y)/M);for(let J=Math.max(0,q-1);J<=Math.min(R-1,q+1);J++)for(let S=Math.max(0,T-1);S<=Math.min(j-1,T+1);S++)for(let P=m[J*j+S];P<m[J*j+S+1];P++){const G=B[P];if((I-o[G])**2+(Q-n[G])**2<(.29+.024*r[G])**2)return!0}return!1}}function ri(e,t,a){const o=e.counts.sections,{x:n,z:r,cols:s,rows:f,step:c}=e.grid,l=Gt(t,e.grid),i=new te(a[0]),d=new te(a[3]),h=new te(a[8]),p=ke.of(a[1],a[2],d),u=ke.of(a[4],a[5],d),w=ke.of(a[6],a[7],h),k=ke.of(a[9],a[10],h),y=[new te(a[11]),new te(a[12]),new te(a[13])],x=new Float64Array(2*o),g=new Float64Array(2*o),b=new Float64Array(2*o),M=new Float64Array(3*o),j=new Uint8Array(o);let R=0,m=0,L=0,B=0,C=0;for(;C<o;)for(let E=i.varint(),z=0;z<E;z++,C++){R+=p.next(),m+=u.next(),L+=w.next(),B+=k.next(),j[C]=z>0?1:0;const W=R/100,V=m/100,N=(R+L)/100,U=(m+B)/100,A=Math.min(Qn/Math.hypot(N-W,U-V),.5),F=le(W,N,A),v=le(V,U,A);x[2*C]=W,x[2*C+1]=V,g[2*C]=F,g[2*C+1]=v,b[2*C]=N,b[2*C+1]=U,M[3*C]=l(W,V)+y[0].zig()/100,M[3*C+1]=l(F,v)+y[1].zig()/100,M[3*C+2]=l(N,U)+y[2].zig()/100}const I=oa[2],Q=Math.ceil((s-1)*c/I)+1,T=Math.ceil((f-1)*c/I)+1,q=new Int32Array(Q*T+1),J=E=>{for(let z=1;z<o;z++){if(!j[z])continue;const W=Math.floor((Math.min(x[2*z-2],g[2*z-2],b[2*z-2],x[2*z],g[2*z],b[2*z])-n)/I),V=Math.floor((Math.max(x[2*z-2],g[2*z-2],b[2*z-2],x[2*z],g[2*z],b[2*z])-n)/I),N=Math.floor((Math.min(x[2*z-1],g[2*z-1],b[2*z-1],x[2*z+1],g[2*z+1],b[2*z+1])-r)/I),U=Math.floor((Math.max(x[2*z-1],g[2*z-1],b[2*z-1],x[2*z+1],g[2*z+1],b[2*z+1])-r)/I);for(let A=N;A<=U;A++)for(let F=W;F<=V;F++)E(z,A*Q+F)}};J((E,z)=>q[z+1]++);for(let E=0;E<Q*T;E++)q[E+1]+=q[E];const S=new Int32Array(q[Q*T]),P=q.slice(0,Q*T);J((E,z)=>{S[P[z]++]=E});const G=(E,z,W,V,N,U,A,F,v,D,H)=>{const Z=(F-H)*(W-v)+(v-U)*(N-H);if(!Z)return-1/0;const O=((F-H)*(E-v)+(v-U)*(z-H))/Z,Y=((H-N)*(E-v)+(W-v)*(z-H))/Z;return O>=-1e-6&&Y>=-1e-6&&O+Y<=1+1e-6?O*V+Y*A+(1-O-Y)*D:-1/0};return(E,z)=>{const W=Math.floor((E-n)/I),V=Math.floor((z-r)/I);if(W<0||V<0||W>=Q||V>=T)return-1/0;let N=-1/0;for(let U=q[V*Q+W];U<q[V*Q+W+1];U++){const A=S[U],F=A-1;N=Math.max(N,G(E,z,x[2*F],M[3*F],x[2*F+1],g[2*F],M[3*F+1],g[2*F+1],x[2*A],M[3*A],x[2*A+1]),G(E,z,x[2*A],M[3*A],x[2*A+1],g[2*F],M[3*F+1],g[2*F+1],g[2*A],M[3*A+1],g[2*A+1]),G(E,z,g[2*F],M[3*F+1],g[2*F+1],b[2*F],M[3*F+2],b[2*F+1],g[2*A],M[3*A+1],g[2*A+1]),G(E,z,g[2*A],M[3*A+1],g[2*A+1],b[2*F],M[3*F+2],b[2*F+1],b[2*A],M[3*A+2],b[2*A+1]))}return N}}function si(e){const t=new te(e[0]),a=[];for(let o=t.varint();o>0;o--){const n=[];let r=0,s=0;for(let x=t.varint();x>0;x--)r+=t.zig(),s+=t.zig(),n.push([r/100,s/100]);const[f,c,l,i,d,h,p]=Array.from({length:7},()=>t.zig()/100),u=[];let w=0,k=0;for(let x=t.varint();x>0;x--)w+=t.zig(),k+=t.zig(),u.push([w/1e3,k/1e3]);let y=0;for(let x=1;x<n.length;x++)y+=Math.hypot(n[x][0]-n[x-1][0],n[x][1]-n[x-1][1]);a.push({axis:n,w:f,length:y,start:c,end:l,ya:i,yb:d,ha:h,hb:p,profile:Rn(u)})}return a}const ci=e=>{let t;return()=>t??=e()};function li(e){const[t,...a]=Sa(e),o=JSON.parse(new TextDecoder().decode(t));if(o.version!==On)throw new Error("Collisioni scritte in un altro formato: "+o.version);const n=a.map(Sa),r=h=>n[Nn.indexOf(h)],{ground:s,floor:f,lattice:c}=ti(o,[r("terrain"),r("riverbed"),r("water")]),l=ni(o,[...Fe.map(r),r("holes"),r("rasters")]),i=ci(()=>({trunk:ii(o,r("trunks")),sidewalk:ri(o,c.heights,r("pavements")),deck:Vn(si(r("decks")))}));return{ground:s,floor:f,obstacle:(h,p)=>l(h,p,1,1.3),footway:Un({inside:(h,p)=>o.area.some(([u,w,k,y])=>Math.min(k/2-Math.abs(h-u),y/2-Math.abs(p-w))>=0),blocked:(h,p)=>l(h,p,2,.45),deck:(h,p)=>i().deck(h,p),floor:f,ground:s,banks:(h,p)=>l(h,p,8,.35),trunk:(h,p)=>i().trunk(h,p),steps:(h,p)=>l(h,p,4,Jn,!0),sidewalk:(h,p)=>i().sidewalk(h,p)})}}const Xt={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let fi;async function di(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const a=await new Promise(r=>t.toBlob(r)),o=await createImageBitmap(a,Xt),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(o,0,0),o.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function hi(e,t){if(!await(fi??=di()))return new bo().loadAsync(e);const a=await fetch(e);if(!a.ok)throw new Error("Dati mancanti · "+e);let o=await createImageBitmap(await a.blob(),Xt);if(t){const r=await createImageBitmap(o,{...Xt,imageOrientation:"from-image",resizeWidth:o.width+1>>1,resizeHeight:o.height+1>>1,resizeQuality:"high"});o.close(),o=r}const n=new Ra(o);return n.flipY=!1,n.needsUpdate=!0,n}async function na(e,t,a=!1){t.itemStart(e);try{return await hi(e,a)}finally{t.itemEnd(e)}}function pi(e,t){let a;return Promise.race([t,new Promise((o,n)=>{a=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(a))}async function ui(e,t){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await ho(async()=>{const{KTX2Loader:f}=await import("./KTX2Loader-D_97o2pr.js");return{KTX2Loader:f}},__vite__mapDeps([0,1]),import.meta.url),o=new a(t).setTranscoderPath("./basis/").setWorkerLimit(3).detectSupport(e),{astcHDRSupported:n,...r}=o.workerConfig;if(!Object.values(r).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const s=o.init();return s.catch(()=>{}),{loader:o,ready:s}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function Ca(e,t,a){const o="./data/";let n=a?ui(e,t):void 0;async function r(s,f){const c=o+"telefono/"+s+".ktx2";t.itemStart(c);let l;try{const i=await fetch(c);if(!i.ok)throw new Error("Dati mancanti · "+c);l=await i.arrayBuffer()}finally{t.itemEnd(c)}return await f.ready,pi(2e4,new Promise((i,d)=>f.loader.parse(l,i,d)))}return{async load(s,f=!0){const c=await n;if(c)try{return await r(s,c)}catch(l){console.warn("Uso l’immagine WebP al posto della texture compressa · "+s+" · "+(l instanceof Error?l.message:l))}return na(o+s+".webp",t,a&&f)},dispose(){n?.then(s=>s?.loader.dispose()),n=void 0}}}function eo(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:a,port2:o}=new MessageChannel;a.onmessage=()=>{a.close(),t()},o.postMessage(null)})}async function Pa(e,t){for(const a of t)e.initTexture(a),a.image.close?.(),a.isCompressedTexture&&(a.mipmaps=[]),await eo()}const gi=65535,mi=32;function vi(){const e=xo;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${mi*gi}.;
    #endif`))}const Xe={from:8,to:18,step:.25,start:9},to="2026-04-22",kt=39.292*pe,bi=16.26,xi=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function yi(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function wi(e){const[,t,a="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],o=e.get("giorno")??"";return{hour:t===void 0?Xe.start:ee(Number(t)+Number(a)/60,Xe.from,Xe.to),day:/^\d{4}-\d{2}-\d{2}$/.test(o)&&Number.isFinite(Date.parse(o))?o:to}}function ki(e,t=to){const a=Date.parse(t),o=Number(xi.format(a+12*36e5))-12,n=(a+(e-o)*36e5-Date.UTC(2e3,0,1,12))/864e5,r=(357.529+.98560028*n)*pe,s=(280.459+.98564736*n+1.915*Math.sin(r)+.02*Math.sin(2*r))*pe,f=23.436*pe,c=Math.atan2(Math.cos(f)*Math.sin(s),Math.cos(s)),l=Math.asin(Math.sin(f)*Math.sin(s)),i=(280.46062+360.98564737*n+bi)*pe-c,d=Math.asin(Math.sin(kt)*Math.sin(l)+Math.cos(kt)*Math.cos(l)*Math.cos(i)),h=Math.atan2(-Math.sin(i),Math.tan(l)*Math.cos(kt)-Math.sin(kt)*Math.cos(i));return{altitude:Math.max(d,8*pe),bearing:(h+2*Math.PI)%(2*Math.PI)}}const De=new ne,Mi=[.1,.16,.28],zi=1.41;function Si(e,t,a,o,n){const r=new Co(16772046),s=r.color.toArray(),f=new Po(12836605,15912109);r.castShadow=!0;const c=t?1536:4096;r.shadow.mapSize.set(c,c),r.shadow.normalBias=t?.38:.19,r.shadow.bias=-47e-6,e.add(r,r.target,f);const l=[Qe,Ke,Je],i=t?350:120;let d=1/0,h=1/0,p=!1,u=-1/0;function w(b,M,j,R,m){const L=l.filter(V=>we(V,b,M)).at(-1),B=L?.x??Math.round(b/500)*500,C=L?.z??Math.round(M/500)*500;if(B===d&&C===h&&!(p&&R-u>i))return;d=B,h=C,p=!1,u=R;const{x:I,y:Q,z:T}=De,q=Math.hypot(I,T),J=t?635:685,S=(L?.width??1e3)/2,P=(L?.depth??1e3)/2,G=Math.max(J,(S*Math.abs(T)+P*Math.abs(I))/q+40),E=Math.max(J,(S*Math.abs(I)+P*Math.abs(T))/q+40),z=E*Q+(L===Ke?50:115)*q,W=Math.max(1100,E*1.35);r.target.position.set(B,L===Ke?233:276,C),r.position.copy(r.target.position).addScaledVector(De,W),r.target.updateMatrixWorld(),Object.assign(r.shadow.camera,{near:40,far:W*2,left:-G,right:G,top:z,bottom:-z}),r.shadow.camera.updateProjectionMatrix(),r.updateMatrixWorld(),r.shadow.updateMatrices(r),m?.shine(r.shadow.getFrustum()),j.needsUpdate=!0}a.wrapS=jt,a.colorSpace=nt;const k={value:0},y=Math.PI*110/180,x=new gt(new Ao(9400,48,31,0,2*Math.PI,0,y),new Na({side:To,depthWrite:!1,uniforms:{clouds:{value:a},offset:k,sun:{value:De}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*y/Math.PI).toFixed(6)}*(1.-uv.y));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D clouds;
      uniform vec3 sun;
      varying vec3 ray;
      varying vec2 coord;
      void main(){
        vec3 d=normalize(ray);
        float beam=max(0.,dot(d,sun));
        vec3 col=texture2D(clouds,coord).rgb;
        col*=vec3(.85,1.02,1.06);
        col+=vec3(1.,.87,.63)*(.35*pow(beam,26.)+1.4*pow(beam,550.));
        col=mix(vec3(.54,.66,.76),col,smoothstep(-.012,.105,d.y));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}));x.renderOrder=-5,x.frustumCulled=!1,e.add(x);function g(b){const{altitude:M,bearing:j}=ki(b,n);De.set(Math.sin(j)*Math.cos(M),Math.sin(M),-Math.cos(j)*Math.cos(M)),k.value=.59509+.5-Math.atan2(De.z,De.x)/(2*Math.PI);const R=1/Math.sin(M)-zi;r.color.setRGB(...Mi.map((L,B)=>s[B]*Math.exp(-L*R)));const m=(.714/Math.sin(M))**.3;r.intensity=4.3*m,f.intensity=2.2*m,p=!0}return g(o),{sky:x,light:w,setTime:g,lit:r.shadow.getFrustum()}}const ji=`
  uniform sampler2D frame, depths;
  uniform vec2 inverseLens, clip, pixel;
  uniform mat4 viewToWorld;
  uniform vec3 sun;
  uniform float seconds;

  float viewDepth(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clip.x/(1.-z+z*clip.x/clip.y);
  }
  vec3 pointAt(vec2 uv) {
    return vec3((2.*uv-1.)*inverseLens,-1.)*viewDepth(uv);
  }
  vec3 slope(vec2 uv,vec2 stepUV,vec3 p) {
    vec3 a=p-pointAt(uv-stepUV), b=pointAt(uv+stepUV)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }

  // Reconstruct from the nearer neighbour on each axis to keep silhouettes sharp.
  float occlusion(vec2 uv,vec3 p,float jitter) {
    vec3 dx=slope(uv,vec2(pixel.x,0.),p), dy=slope(uv,vec2(0.,pixel.y),p);
    vec3 n=normalize(cross(dx,dy));
    float metres=-2.*p.z*inverseLens.y*pixel.y;
    float radius=clamp(7.5/metres,3.,56.);
    float a=6.2831853*jitter;
    vec2 dir=vec2(cos(a),sin(a));
    float sum=0.;
    for(int i=0;i<TAPS;i++){
      float t=(float(i)+.5)/float(TAPS);
      vec2 at=uv+round(dir*(1.+radius*t*t))*pixel;
      vec3 v=pointAt(at)-p;
      float d2=max(dot(v,v),.00001);
      float facing=max(0.,(dot(n,v)-.025*metres)*inversesqrt(d2)-.075);
      sum+=facing*max(0.,1.-d2/196.);
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return exp(-3.65*sum/float(TAPS));
  }

  vec3 expose(vec3 rgb) {
    vec3 light=max(vec3(0.),rgb-.005);
    vec3 shoulder=max(light-.55,0.);
    return min(light,vec3(.55))+.45*shoulder/(shoulder+.45);
  }

  vec3 reflection(vec3 p,vec3 ray,vec3 original) {
    vec2 xz=(viewToWorld*vec4(p,1.)).xz;
    float t=seconds*2.7;
    vec2 ripples=sin(xz*4.2+xz.yx*6.3+t)+.65*sin(xz*12.-xz.yx*4.7-t*1.6)+.52*sin(xz*28.+t);
    vec3 up=normalize(vec3(.016*ripples.x,1.,.018*ripples.y));
    vec3 bounce=reflect(ray,up)*mat3(viewToWorld);
    float fresnel=.18+.69*pow(1.-clamp(-dot(ray,up),0.,1.),2.);
    for (int i=1;i<=28;i++) {
      float travel=float(i)*(.41+.113*float(i));
      vec3 q=p+travel*bounce;
      if(q.z>=-.4) break;
      vec2 uv=.5-.5*q.xy/(q.z*inverseLens);
      vec2 edge=min(uv,1.-uv);
      float border=min(edge.x,edge.y);
      if(border<0.) break;
      float gap=-q.z-viewDepth(uv);
      if(gap>0. && gap<2.8+.15*travel) {
        vec4 hit=texture2D(frame,uv);
        if(hit.a<.96) continue;
        float weight=smoothstep(0.,.065,border)*(1.-smoothstep(54.,99.,travel));
        return mix(original,hit.rgb,weight*fresnel);
      }
    }
    return original;
  }

  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec4 sampleColor=texture2D(frame,uv);
    vec3 rgb=sampleColor.rgb;
    vec3 p=pointAt(uv);
    float d=length(p);
    vec3 dir=mat3(viewToWorld)*normalize(p);
    #ifdef REFLECTIONS
      vec3 avg=texture2D(frame,uv+vec2(pixel.x,0.)).rgb+texture2D(frame,uv-vec2(pixel.x,0.)).rgb;
      avg+=texture2D(frame,uv+vec2(0.,pixel.y)).rgb+texture2D(frame,uv-vec2(0.,pixel.y)).rgb;
      rgb+=clamp((rgb-.25*avg)*.46,-.20*rgb,vec3(.036));
      if(sampleColor.a<.99 && d<350.) {
        float water=(1.-sampleColor.a)*(1.-smoothstep(145.,350.,d))*(1.-smoothstep(.32,.68,rgb.g));
        rgb=mix(rgb,reflection(p,dir,rgb),water);
      }
    #endif
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(d<1200.) {
      float ao=occlusion(uv,p,grain);
      rgb*=mix(vec3(ao,ao,ao*.95+.05),vec3(1.),smoothstep(600.,1200.,d));
    }
    if(d<clip.y) {
      float glare=pow(max(0.,dot(dir,sun)),6.);
      float mist=1.-exp(-d*(.000125+.000000062*d));
      vec3 air=mix(vec3(.21,.335,.47),vec3(.54,.66,.76),smoothstep(1300.,5900.,d));
      air+=vec3(.4,.26,.12)*glare;
      rgb=mix(rgb,air,mist);
    }
    rgb=mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,1.08);
    rgb*=1.08-.21*dot(uv-.5,uv-.5);
    gl_FragColor=vec4(expose(rgb),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)/255.;
  }
`;function Ci(e,t,a,o){const n=!a&&e.extensions.has("EXT_color_buffer_float"),r=e.getContext(),s=r.getInternalformatParameter(r.RENDERBUFFER,n?r.RGBA16F:r.SRGB8_ALPHA8,r.SAMPLES),f=new yo(1,1,{type:n?Mo:zo,colorSpace:n?ko:nt,depthTexture:new wo(1,1),samples:a?0:Math.max(0,...s.filter(k=>k<=4))}),c=new at,l=new at,i=new Na({depthWrite:!1,depthTest:!1,uniforms:{frame:{value:f.texture},depths:{value:f.depthTexture},clip:{value:new at(t.near,t.far)},pixel:{value:c},inverseLens:{value:l},viewToWorld:{value:t.matrixWorld},sun:{value:De},seconds:o},defines:a?{TAPS:6}:{TAPS:24,REFLECTIONS:1},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:ji}),d=new gt(new So(2,2),i);d.frustumCulled=!1;const h=new jo,p=new Ha(1,1,.01,.02);e.info.autoReset=!1;const u=(k,y,x)=>{e.getDrawingBufferSize(c),f.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const g=t.projectionMatrix.elements;i.uniforms.clip.value.set(t.near,t.far),l.set(1/g[0],1/g[5]),e.info.reset(),e.setRenderTarget(f),e.shadowMap.needsUpdate&&(y.cast(x),p.position.copy(t.position),e.render(k,p)),y.seen(t.position),e.render(k,t),e.setRenderTarget(null),e.render(d,h)};async function w(k,y){e.setRenderTarget(f);const x=Promise.all([e.compileAsync(k,t,y),e.compileAsync(y,t)]);e.setRenderTarget(null),await Promise.all([x,e.compileAsync(d,h)])}return Object.assign(u,{compile:w})}const Pi=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],Ai=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Se=[...Ai,...Pi,[284,301],[281,309],[274,318]],qe=[0];for(let e=1;e<Se.length;e++)qe.push(qe[e-1]+bn(Se[e-1],Se[e]));const ze=qe.at(-1);function Vt(e){e=ee(e,0,ze);let t=1;for(;qe[t]<e;)t++;const a=(e-qe[t-1])/(qe[t]-qe[t-1]),o=Se[t-1],n=Se[t];return[le(o[0],n[0],a),le(o[1],n[1],a)]}function ht(e){const[t,a]=Vt(e),o=Vt(e-4),n=Vt(e+4),r=Math.atan2(n[0]-o[0],o[1]-n[1])/pe,s=dt(1-Math.hypot(t-80,a-48)/23),f=dt((e-ze+26)/26),c=l=>(l-r+540)%360-180;return{x:t,z:a,heading:r+s*c(111)+f*c(210),pitch:4+s*12+f*15}}function At(e,t){let a=1/0,o=0;for(let n=1;n<Se.length;n++){const[r,s]=Se[n-1],f=Se[n][0]-r,c=Se[n][1]-s,l=ee(((e-r)*f+(t-s)*c)/(f*f+c*c)),i=Math.hypot(e-r-l*f,t-s-l*c);i<a&&(o=le(qe[n-1],qe[n],l),a=i)}return{distance:a,along:o}}const pt=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:At(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:At(77,48).along},{id:"rendano",name:"Teatro Rendano",at:ze}],Qt=1.7;function Ti(e,t){const{x:a,z:o,heading:n,pitch:r}=t,s=(c,l,i)=>({x:c,z:l,heading:n,pitch:ee(r,-15,25),y:i+Qt}),f=e(a,o);if(Number.isFinite(f))return s(a,o,f);for(let c=1;c<=45;c++)for(let l=0;l<8*c;l++){const i=l*Math.PI/(4*c),d=a+c*Math.sin(i),h=o-c*Math.cos(i),p=e(d,h);if(Number.isFinite(p)&&[e(d+.6,h),e(d-.6,h),e(d,h+.6),e(d,h-.6)].every(u=>Math.abs(u-p)<.34))return s(d,h,p)}}class qi{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,a,o){(a.forward||a.right||a.turn||a.tilt)&&(this.guided=null);const n=(a.boost?30:20)/3.6;if(this.guided!==null){const u=Math.min(ze,this.guided+n*t),w=ht(u),k=this.surface(w.x,w.z)+Qt;return Number.isFinite(k)&&Math.abs(k-o.y)<.5?(this.distance+=u-this.guided,this.guided=u===ze?null:u,Object.assign(o,w,{y:k}),this.guided===null?0:n):(this.guided=null,0)}if(o.heading+=a.turn*t*87,o.pitch=ee(o.pitch+a.tilt*t*64,-88,75),!a.forward&&!a.right)return 0;const r=o.heading*pe,s=n*t/Math.max(1,Math.hypot(a.forward,a.right)),f=s*(a.forward*Math.sin(r)+a.right*Math.cos(r)),c=s*(-a.forward*Math.cos(r)+a.right*Math.sin(r)),l=Math.ceil(Math.hypot(f,c)/.14),{x:i,z:d}=o,h=(u,w)=>{const k=this.surface(u,w)+Qt;return!Number.isFinite(k)||Math.abs(k-o.y)>.36?!1:(o.x=u,o.z=w,o.y=k,!0)};for(let u=0;u<l;u++){const w=o.x+f/l,k=o.z+c/l;h(w,k)||(f&&h(w,o.z),c&&h(o.x,k))}const p=Math.hypot(o.x-i,o.z-d);return this.distance+=p,p/t}}const _i=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),_e=90,Li={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function rt(e,t="centro"){const a=ee(e,0,_e),o=Li[t];let n=0;for(;n<o.length-2&&a>o[n+1][0];)n++;const r=o[Math.max(n-1,0)],s=o[n],f=o[n+1],c=o[Math.min(n+2,o.length-1)],l=f[0]-s[0],i=(a-s[0])/l,d=h=>{const p=n===0?0:l*(f[h]-r[h])/(f[0]-r[0]),u=n===o.length-2?0:l*(c[h]-s[h])/(c[0]-s[0]);return le(s[h],f[h],i*i*(3-2*i))+p*i*(1-i)**2-u*i*i*(1-i)};return{x:d(1),y:d(2),z:d(3),heading:d(4),pitch:d(5)}}function Aa(e,t,a,o){let n=!1;for(let r=0,s=a.length-1;r<a.length;s=r++){const[f,c]=a[s],[l,i]=a[r];c>t!=i>t&&e<(l-f)*(t-c)/(i-c)+f&&(n=!n);const d=l-f,h=i-c,p=ee(((e-f)*d+(t-c)*h)/(d*d+h*h||1));if((e-f-p*d)**2+(t-c-p*h)**2<o**2)return o>0}return n}function Fi(e,t=1.3){const a=new Map,o=n=>Math.floor(n/32);for(const n of e){const r=n.ring.map(f=>f[0]),s=n.ring.map(f=>f[1]);for(let f=o(Math.min(...r)-t);f<=o(Math.max(...r)+t);f++)for(let c=o(Math.min(...s)-t);c<=o(Math.max(...s)+t);c++){const l=f+4096*c;a.has(l)||a.set(l,[]),a.get(l).push(n)}}return(n,r)=>{let s=-1/0;const f=a.get(o(n)+4096*o(r));if(f)for(const{ring:c,top:l,holes:i}of f){const d=typeof l=="number"?l:l(n,r);d>s&&Aa(n,r,c,t)&&!i?.some(h=>Aa(n,r,h,-t))&&(s=d)}return s}}function Ta(e,t,a){const n=(e.parts??[e]).map(({x:r,z:s,width:f,depth:c})=>[[r,f/2],[s,c/2]]).filter(r=>Math.abs(a-r[1-t][0])<=r[1-t][1]).map(r=>r[t]);return[Math.min(...n.map(([r,s])=>r-s)),Math.max(...n.map(([r,s])=>r+s))]}function Ii(e,t,a){return we(e,t,a)?[t,a]:(e.parts??[e]).map(n=>[ee(t,n.x-n.width/2,n.x+n.width/2),ee(a,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,r)=>Math.hypot(n[0]-t,n[1]-a)-Math.hypot(r[0]-t,r[1]-a))[0]}class Ei{pose=rt(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;airspace;walker=null;constructor(t,a,o=ta){this.airspace={area:o,floor:t,obstacle:Fi(a)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,a="centro"){this.walker=null,this.route=a,this.pose=typeof t=="number"?rt(t,a):{...t};const o=this.pose;o.y=Math.max(o.y,this.floor(o.x,o.z)+3,this.obstacle(o.x,o.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const a=this.airspace.footway,o=a&&Ti(a,t);return o?(this.stop(),this.pose=o,this.walker=new qi(a),!0):!1}look(t,a){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=ee(this.pose.pitch+a,-88,75)}step(t,a){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,a,this.pose);return}if((a.forward||a.right||a.climb||a.turn||a.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(_e,this.elapsed+t);const d=rt(this.elapsed,this.route);d.y=Math.max(d.y,this.floor(d.x,d.z)+3,this.obstacle(d.x,d.z)+2),this.speed=Math.hypot(d.x-this.pose.x,d.z-this.pose.z,d.y-this.pose.y)/t,this.pose=d,this.elapsed>=_e&&(this.completed=!0,this.elapsed=null);return}this.look(a.turn*t*78,a.tilt*t*57);const o=this.pose,n=o.heading*pe,r=(a.boost?35:18)/Math.max(1,Math.hypot(a.forward,a.right)),s=r*(a.forward*Math.sin(n)+a.right*Math.cos(n)),f=r*(-a.forward*Math.cos(n)+a.right*Math.sin(n)),c=1-Math.exp(-t*5.6);this.vx=le(this.vx,s,c),this.vz=le(this.vz,f,c),this.vy=le(this.vy,a.climb*(a.boost?21:11),c);const l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),i=t/l;for(let d=0;d<l;d++){let h=o.x+this.vx*i,p=o.z+this.vz*i;const[u,w]=Ta(this.area,0,o.z);(h<u||h>w)&&(this.warning="Limite dell’area di volo",this.vx=0,h=ee(h,u,w));const k=(M,j)=>this.obstacle(M,j)+1.5<=o.y+.001;k(h,o.z)?o.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[y,x]=Ta(this.area,1,o.x);(p<y||p>x)&&(this.warning="Limite dell’area di volo",this.vz=0,p=ee(p,y,x)),k(o.x,p)?o.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const g=Math.max(this.floor(o.x,o.z)+2.5,this.obstacle(o.x,o.z)+1.5),b=o.y+this.vy*i;o.y=ee(b,g,550),(b<g||b>550)&&(this.vy=0,a.climb&&(this.warning=b>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function Bi(e,t,a){const o=new Set,n=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let s;window.addEventListener("keydown",i=>{i.altKey||i.ctrlKey||i.metaKey||a()||!r.includes(i.code)||i.code==="Space"&&i.target instanceof HTMLButtonElement||i.code.startsWith("Arrow")&&i.target instanceof HTMLInputElement||(i.preventDefault(),o.add(i.code))}),window.addEventListener("keyup",i=>o.delete(i.code));const f=[...document.querySelectorAll(".stick")];function c(){o.clear(),s=void 0,f.forEach((i,d)=>{n[d].x=n[d].y=0,i.querySelector(".knob").style.transform="",delete i.dataset.active})}window.addEventListener("blur",c),f.forEach((i,d)=>{const h=i.querySelector(".knob");function p(u){if(i.dataset.active!==String(u.pointerId))return;const w=i.getBoundingClientRect(),k=w.width*.31,y=u.clientX-w.x-w.width*.5,x=u.clientY-w.y-w.height*.5,g=Math.max(k,Math.hypot(y,x));n[d].x=y/g,n[d].y=x/g,h.style.transform="translate("+y*k/g+"px,"+x*k/g+"px)"}i.onpointerdown=u=>{i.dataset.active||a()||(i.dataset.active=String(u.pointerId),i.setPointerCapture(u.pointerId),p(u))},i.onpointermove=p,i.onlostpointercapture=i.onpointercancel=i.onpointerup=u=>{i.dataset.active===String(u.pointerId)&&(delete i.dataset.active,n[d].x=n[d].y=0,h.style.transform="")}});for(const i of[e,...f])i.addEventListener("touchstart",d=>{d.cancelable&&d.preventDefault()},{passive:!1});e.onpointerdown=i=>{s||a()||i.button!==0||(e.setPointerCapture(i.pointerId),s={id:i.pointerId,x:i.clientX,y:i.clientY})},e.onpointermove=i=>{if(a()||!s||s.id!==i.pointerId)return;const d=i.pointerType==="touch"?.21:.145;t.look((i.clientX-s.x)*d,(s.y-i.clientY)*d),s.x=i.clientX,s.y=i.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=i=>{s?.id===i.pointerId&&(s=void 0)},e.addEventListener("wheel",i=>{a()||i.ctrlKey||(i.preventDefault(),t.look(0,-i.deltaY*.052))},{passive:!1});const l=(...i)=>Number(i.some(d=>o.has(d)));return{clear:c,read:()=>a()?_i():{forward:l("KeyW")-l("KeyS")-n[0].y,right:l("KeyD")-l("KeyA")+n[0].x,climb:t.walker?0:l("KeyE","Space")-l("KeyQ","KeyC")-n[1].y,turn:l("ArrowRight")-l("ArrowLeft")+n[1].x,tilt:l("ArrowUp")-l("ArrowDown")-(t.walker?n[1].y:0),boost:!!l("ShiftLeft","ShiftRight")}}}const Mt=300,Tt=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],qt=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],Ee=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],ao=e=>!we(Qe,e.x,e.z)&&we(ta,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66,Oe=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],Ne=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],He=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}];function zt(e,t=!1){if(t&&we(ta,e.x,e.z)){const{along:o,distance:n}=At(e.x,e.z);if(n<18)return o<139?"Confluenza":Math.abs(o-pt[2].at)<34?"Piazza Duomo":o>790?"Piazza XV Marzo":"Corso Telesio"}if(we(Je,e.x,e.z)){const o=Oe.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return o?o.id==="marulla"?"Stadio Marulla":o.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(we(lt,e.x,e.z)){const o=Ne.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return o?o.id==="vaglio-lise"?"Vaglio Lise":o.name:e.x>-420?"Via Popilia":"Torre Alta"}if(we(ft,e.x,e.z)){const o=He.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return o?o.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(ao(e)){const[o]=Ee.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,r)=>n.d-r.d);return o.d<90?o.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const a=qt.find(o=>Math.hypot(e.x-o.x,e.z-o.z)<85);return a?a.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":we(Qe,e.x,e.z)?"Centro storico":"Cosenza"}function Ri(e){let t,a;e.then(g=>{t=g,a?.()},()=>{});const{x:o,z:n,width:r,depth:s}=Le,f=o-r/2,c=n-s/2,l=new Path2D;for(const g of["centro","corso"])for(let b=0;b<=_e;b++){const M=rt(b,g);b===0?l.moveTo(M.x,M.z):l.lineTo(M.x,M.z)}const i=new Path2D;for(const[g,b]of Se)i.lineTo(g,b);const d=pt.map(({at:g,name:b})=>({...ht(g),label:[b,0,-28]})),h=Ee.map(({walk:g,label:b})=>({...g,label:b})),p=Oe.map(({walk:g,label:b})=>({...g,label:b})),u=Ne.map(({walk:g,label:b})=>({...g,label:b})),w=He.map(({walk:g,label:b})=>({...g,label:b})),k=[...d,...h,...p,...u,...w],y=[...Tt,...qt,...Ee,...Oe,...Ne,...He],x=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function g(b,M,j,R=!1){j&&!t&&(a=()=>g(b,M,j,R));const m=b.getContext("2d"),L=b.width,B=b.height,C=j?Math.min(L/(j.width+120),B/(j.depth+120)):L/(R?142:544),I=j?j.x:ee(M.x,f+20,f+r-20),Q=j?j.z:ee(M.z+(R?6:24),c+20,c+s-20),T=j===Le,q=T?1/C:j?Math.max(j.width,j.depth)/1e3:R?.28:1;if(m.save(),m.translate(L/2-I*C,B/2-Q*C),m.scale(C,C),m.fillStyle="#243b41",m.fillRect(I-L/C,Q-B/C,2*L/C,2*B/C),t&&m.drawImage(t,f-Mt,c-Mt,r+2*Mt,s+2*Mt),[Je,lt,ft].includes(j)||(m.save(),m.strokeStyle=R?"#9df4c8":"#ffda65",m.lineWidth=T?1.5*q:(R?5:3.6)*q,m.lineCap="round",R||m.setLineDash([6,9]),m.stroke(R?i:l),m.restore()),j){m.lineWidth=2,m.strokeStyle="#a1b5b69a";const E=j.parts??[j],z=({x:W,z:V,width:N,depth:U},A=0)=>[W-N/2-A,V-U/2-A,N+2*A,U+2*A];for(const W of E){const V=new Path2D;V.rect(...z(j,100));for(const N of E)N!==W&&V.rect(...z(N,2));m.save(),m.clip(V,"evenodd"),m.strokeRect(...z(W)),m.restore()}}const J=j===Ke?R?h:Ee:j===Je?R?p:Oe:j===lt?R?u:Ne:j===ft?R?w:He:j===Qe?R?d:[...Tt,...qt]:R?k:y;for(const{x:E,z,label:[W,V,N,U]}of J)if(m.beginPath(),m.arc(E,z,(T?4.5:j?10:8)*q,0,Math.PI*2),m.fillStyle="#ffcf54",m.fill(),m.lineWidth=(T?1.5:j?4:3)*q,m.strokeStyle="#192e36",m.stroke(),j&&(!T||x.has(W))){const A=T&&U==="left",F=T?q*.45:1,v=E+(A?-V:V)*F,D=z+N*F;m.font="800 "+(T?24:38)*q+"px Manrope",m.textAlign=A?"right":U??"center",m.strokeStyle="#16252f",m.lineWidth=(T?4:8)*q,m.strokeText(W,v,D),m.fillStyle="#fff",m.fillText(W,v,D)}if(!we(j??Le,M.x,M.z)){m.restore();return}m.translate(M.x,M.z),m.scale(q,q),m.rotate(M.heading*pe);const S=m.createRadialGradient(0,0,1,0,0,112);S.addColorStop(0,"#ffdc76a6"),S.addColorStop(1,"#ffdc7600"),m.fillStyle=S,m.beginPath(),m.moveTo(0,0),m.arc(0,0,T?46:112,-2.16,-.98),m.fill(),m.beginPath();const P=T?11:24,G=T?7:17;m.moveTo(0,-P),m.lineTo(G,P*.7),m.lineTo(0,P*.38),m.lineTo(-G,P*.7),m.closePath(),m.fillStyle="#ffcb40",m.strokeStyle="#fff",m.lineWidth=T?2:4,m.shadowColor="#12212b",m.shadowBlur=6,m.fill(),m.stroke(),m.restore()}}const tt="Non disponibile";function Wi(e,t){for(const o of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(r=>r.brand===o);if(n?.version)return o.replace("Google ","").replace("Microsoft ","")+" "+n.version}const a=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[o,n]of a){const r=e.match(n)?.[1];if(r)return o+" "+r.replace(/\.0\.0\.0$/,"")}return tt}async function Di(e=navigator){const{userAgent:t,userAgentData:a}=e;let o={};try{a&&(o=await a.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=Wi(t,o.fullVersionList),r=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(r){const c=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:r,system:[r==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(a?.platform==="Android"||/Android/.test(t)){const c=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),l=o.model?.trim()||c?.[2]||tt,i=o.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:l,system:["Android",i].join(" ").trim(),browser:n}}const s=a?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||tt;return{model:o.model?.trim()||(s==="macOS"?"Mac":s===tt?tt:"Computer"),system:s,browser:n}}function Vi(e,t,a,o){t.sort((k,y)=>k-y);const n=k=>t[Math.ceil(k*t.length)-1],r=k=>k.toFixed(1).replace(".",","),s=r(n(.95))+" ms",[f,...c]=[...a].sort((k,y)=>y[1]-k[1]).map(([k])=>k),l=document.createElement("dl");function i(k,y){const x=document.createElement("div");x.className="line";const g=document.createElement("dt"),b=document.createElement("dd");return g.textContent=k,b.textContent=y,x.append(g,b),l.append(x),b}i("FPS mediani",r(1e3/n(.5))),i("Tempo per fotogramma · p95",s),i("Fotogrammi oltre 100 ms",String(t.filter(k=>k>100).length)),i(c.length?"Risoluzione più frequente":"Risoluzione",f);const d=i("Dispositivo","…"),h=i("Sistema","…"),p=i("Browser","…");i("Commit","1210076");const u=document.createElement("p");u.textContent=t.length+" fotogrammi in "+o+" secondi di volo. Il 95% ha richiesto al massimo "+s+".",c.length&&u.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const w=document.createElement("button");w.textContent="Copia risultati",w.setAttribute("aria-live","polite"),w.disabled=!0,e.append(l,u,w),Di().then(k=>{d.textContent=k.model,h.textContent=k.system,p.textContent=k.browser,w.disabled=!1}),w.onclick=async()=>{const k=[...l.children].map(y=>[...y.children].map(x=>x.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...k,u.innerText].join(`
`)),w.textContent="Risultati copiati"}catch{w.textContent="Copia non disponibile"}}}const K=e=>document.getElementById(e),We=e=>'<svg><use href="#i-'+e+'"/></svg>',qa="Nessun punto libero qui vicino",Ui=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function me(e,t){const a=K(e);a.textContent!==t&&(a.textContent=t)}function Oi(e){const t=(e%360+360)%360,a=["N","NE","E","SE","S","SO","O","NO"],o=K("compass").getContext("2d");o.clearRect(0,0,720,104),o.textAlign="center",o.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const r=360+(n-t)*6.8;o.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&o.fillText(a[(n/45+8)%8],r,27);const s=n%15===0;o.fillRect(r-1,39,s?3:2,s?15:8)}me("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const Ni=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],oo="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",Hi="<p>Muoviti con la leva sinistra. Con la destra ruoti e regoli la quota in volo o inclini lo sguardo a piedi. Puoi anche trascinare un dito sul paesaggio.</p>"+oo+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",Ki="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+oo+Ni.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(a=>"<kbd>"+a+"</kbd>").join("")+"</span></div>").join(""),Gi=`
  <p>Circa 11,8 km² da esplorare in volo e a piedi, dal centro storico a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function Xi(e,t,a,o,n,r){const s=K("panel"),f=K("hud"),c=K("rotate"),l=Bi(K("view"),e,()=>s.open||c.open),i=K("reticle"),d=K("map");let h=!0,p=!1,u=!1,w=-1/0,k=-1/0,y="",x=0,g=null;const b=new Map,M=K("view"),j=[...Tt,...Oe,...Ne,...He,...Ee.map(v=>({...v,lift:20}))].map((v,D)=>{const H=document.createElement("button");H.className=D===0?"mark river":"mark",H.innerHTML="<span>"+v.name+"<em></em></span>",H.title="Vai a "+v.name,H.onclick=()=>L("t"in v?v.t:v.pose),K("marks").append(H);const Z=new ne(v.x,0,v.z);return{button:H,distance:H.querySelector("em"),target:Z,lift:v.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][D],river:D===0}});function R(v,D){y=v,x=performance.now()+D}function m(){l.clear(),g=null,x=0,s.open&&s.close(),k=w=-1/0}function L(v=0,D="centro"){o(v,D),m()}function B(v){return e.land(v)?(m(),!0):(s.open||R(qa,2400),!1)}function C(v=0,D=!1){L(),B(ht(v)),D&&e.walker&&(e.walker.guided=v)}function I(){e.walker?C():L()}function Q(){const v=e.pose,D=rt(0);e.walker?L(v):Math.hypot(v.x-D.x,v.z-D.z)<1?C():B({...v,pitch:1})}function T(){if(l.clear(),g=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:v,along:D}=At(e.pose.x,e.pose.z);v<.01&&D<ze-3?e.walker.guided=D:C(v<12&&D<ze-3?D:0,!0)}return}e.elapsed===null?(L(0,ao(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function q(){L(),e.elapsed=0,g=[],b.clear(),w=-1/0}function J(){h=!h,K("pins").setAttribute("aria-pressed",String(h)),K("marks").hidden=!h}const S=K("hour"),P=K("daytime");Object.assign(S,{min:Xe.from,max:Xe.to,step:Xe.step,value:n});function G(){const v=yi(Number(S.value));me("clock",v),S.setAttribute("aria-valuetext",v)}G(),S.oninput=()=>{G(),r(Number(S.value))},S.onpointerup=()=>S.blur();function E(v=P.hidden){P.hidden=!v,K("sun").setAttribute("aria-expanded",String(v)),v?S.focus({preventScroll:!0}):S.blur()}const z=K("full"),W=matchMedia("(pointer:coarse)");z.hidden=!document.fullscreenEnabled||W.matches&&matchMedia("(display-mode: fullscreen)").matches;function V(v){f.hidden||c.open||s.open||v.touches.length||z.contains(v.target)||N("auto")}W.matches&&!z.hidden&&document.addEventListener("touchend",V);async function N(v="toggle"){if(document.removeEventListener("touchend",V),!z.hidden)try{document.fullscreenElement?v==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{v==="toggle"&&R("Schermo intero non disponibile.",3e3)}}document.addEventListener("fullscreenchange",()=>{const v=!!document.fullscreenElement,D=v?"Esci dallo schermo intero":"Schermo intero";z.innerHTML=We(v?"small":"full"),z.setAttribute("aria-label",D),z.title=D+" (F)",x=0});function U(v){l.clear();const D={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};me("title",D[v]);const H=K("content");s.classList.toggle("atlas",v==="map"),s.classList.toggle("results",v==="results"),H.replaceChildren();let Z=H;const O=(Y,ie,be,$="")=>{const oe=document.createElement("button");oe.className="link",oe.innerHTML=We(Y)+ie+"<small>"+$+"</small>",oe.onclick=be,Z.appendChild(oe)};if(v==="pause")O("camera","Segnala qui",()=>location.assign(No({name:zt(e.pose,!!e.walker),view:Ho(e.pose),walking:!!e.walker}))),O("home","Torna alla partenza",I,"R"),O("map","Mappa e punti di partenza",()=>U("map"),"M"),O("keys","Comandi",()=>U("help"),"?"),O("speed","Prova prestazioni",q,_e+" s"),O("info","Fonti e crediti",()=>U("info")),O("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(v==="results"&&g?.length)Vi(H,g,b,_e),O("speed","Ripeti la prova",q);else if(v==="map"){let Y=function(ae){je++,ge.disabled=!1,ue.textContent="",fe=ae,be.forEach((_,X)=>_.setAttribute("aria-pressed",String(se===(X===1))));const re=ae===Le,xe=re||ae===Qe,Ce=re||ae===Ke;Be.forEach((_,X)=>ie[X].setAttribute("aria-pressed",String(_===ae))),oe.replaceChildren(),oe.scrollTop=0;const Pe=ae.width+120,Re=ae.depth+120,Ze=880/Math.max(Pe,Re);$.width=Math.round(Pe*Ze),$.height=Math.round(Re*Ze),a($,e.pose,ae,se);const $e=[...Ce?Ee:[],...re||ae===Je?Oe:[],...re||ae===lt?Ne:[],...re||ae===ft?He:[]];if(se){if(xe){for(const{at:_,name:X}of pt)O("walk",X,()=>C(_),"↗");O("play","Passeggiata guidata",()=>C(0,!0),Math.round(ze)+" m")}for(const{pose:_,walk:X,name:ye}of $e)O("walk",ye,()=>{L(_),B(X)},"↗");return}if(xe){for(const{t:_,name:X}of Tt)O("goto",X,()=>L(_),"↗");for(const{pose:_,name:X}of qt)O("goto",X,()=>L(_),"↗");O("goto","Panorama sulla città moderna",()=>L(_e),"↗")}for(const{pose:_,name:X}of $e)O("goto",X,()=>L(_),"↗");Ce&&O("play","Volo guidato sul Corso",()=>{L(0,"corso"),e.elapsed=0})};H.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+We("drone")+"In volo</button><button>"+We("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const ie=H.querySelectorAll("#areas button"),be=H.querySelectorAll("#travel button"),$=K("atlas"),oe=K("locations");Z=oe;const Be=[Le,Qe,Ke,Je,lt,ft];let se=!!e.walker,fe=Le;const ge=K("locate"),ue=K("locate-status");let je=0;ge.onclick=async()=>{const ae=++je;ge.disabled=!0,ue.textContent="Ricerca della posizione…";const{coords:re,error:xe}=await Ko();if(ae!==je||!s.open||!ue.isConnected)return;if(ge.disabled=!1,!re){ue.textContent=xe;return}const Ce=xn(re.latitude,re.longitude);if(!Ce){ue.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!B({...Ce,heading:e.pose.heading,pitch:0})){ue.textContent=qa;return}const Pe=Math.round(Math.hypot(e.pose.x-Ce.x,e.pose.z-Ce.z)),Re=Pe?"Punto libero a "+Pe+" m":zt(e.pose,!0);R(Re+" · Precisione ±"+Math.ceil(re.accuracy)+" m",3500)},Be.forEach((ae,re)=>{ie[re].onclick=()=>Y(ae)}),be.forEach((ae,re)=>ae.onclick=()=>{se=re===1,Y(fe)}),Y(fe)}else H.innerHTML=v==="help"?W.matches?Hi:Ki:Gi,H.querySelectorAll("a").forEach(Y=>{Y.target="_blank",Y.rel="noopener"});s.open||s.showModal(),s.scrollTop=0}K("pause").onclick=()=>U("pause"),K("help").onclick=()=>U("help"),K("info").onclick=()=>U("info"),K("mini").onclick=()=>U("map"),K("pins").onclick=J,K("sun").onclick=()=>E(),z.onclick=()=>N(),K("guide").onclick=T,K("walk").onclick=Q,K("home").onclick=I,K("close").onclick=K("resume").onclick=()=>s.close(),s.onclick=v=>{v.target===s&&s.close()},s.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",v=>{v.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",v=>{if(!(c.open||v.altKey||v.ctrlKey||v.metaKey||v.repeat)){if(s.open){(v.code==="KeyP"||v.code==="KeyM"||v.key==="?")&&s.close();return}if(v.code==="Escape"&&!P.hidden){v.preventDefault(),E(!1);return}v.code==="KeyO"&&E(),(v.code==="KeyP"||v.code==="Escape")&&(v.preventDefault(),U("pause")),v.key==="?"&&U("help"),v.code==="KeyM"&&U("map"),v.code==="KeyL"&&!e.walker&&J(),v.code==="KeyR"&&I(),v.code==="KeyT"&&Q(),v.code==="KeyG"&&T(),v.code==="KeyF"&&N()}});const A=new ne;function F(v,D){if(f.hidden)return;if(g){if(D>0){g.push(D*1e3);const O=M.width+" × "+M.height;b.set(O,(b.get(O)??0)+1)}e.elapsed===null&&(e.completed&&U("results"),g=null)}const H=e.elapsed!==null||e.walker?.guided!=null;if(p!==H||u!==!!e.walker){p=H,u=!!e.walker,f.classList.toggle("guiding",p),f.classList.toggle("walking",u),me("mode",u?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),f.querySelector(".brand use").setAttribute("href",u?"#i-walk":"#i-drone");const O=K("walk"),Y=u?"Passa in volo":"Passa a piedi";O.innerHTML=We(u?"drone":"walk")+"<span>"+(u?"Vola":"A piedi")+"</span>",O.title=Y+" (T)",O.setAttribute("aria-label",Y),me("meter-title",u?"Percorsi":"Quota"),K("meter-icon").innerHTML='<use href="#i-'+(u?"walk":"height")+'"/>';const ie=K("right-stick"),be=u?"Guarda intorno":"Quota e rotazione";ie.querySelector("span").textContent=be,ie.setAttribute("aria-label","Leva · "+be),K("resume").innerHTML=We("play")+(u?"Riprendi la passeggiata":"Riprendi il volo"),K("guide").innerHTML=We(p?"stop":"play")+"<span>"+(p?"Interrompi":u?"Passeggiata":"Volo guidato")+"</span>",K("route").hidden=!p,K("progress").max=u?ze:_e,k=w=-1/0}const Z=e.pose;if(!u){const O=(1+Math.tan(Z.pitch*pe)*t.projectionMatrix.elements[5])*50;i.hidden=O<=0||O>=100,i.hidden||(i.style.top=O+"%")}if(h){const O=[];for(const{button:Y,target:ie,lift:be,distance:$,width:oe,river:Be}of j){if(u){Y.hidden=!0;continue}ie.y=e.floor(ie.x,ie.z)+be,A.copy(ie).project(t);const se=(A.x+1)*innerWidth/2,fe=(1-A.y)*innerHeight/2,ge=t.position.distanceTo(ie),ue=oe*(innerWidth<740?.44:.51);if(Y.hidden=A.z>=1||A.z<=-1||se<ue+8||se>innerWidth-ue-8||fe<(innerWidth<620?180:125)||fe>innerHeight-(Be?140:100)||ge<(Be?45:109)||ge>1500||p&&fe<210&&Math.abs(se-innerWidth/2)<185||O.some(([ae,re,xe])=>Math.abs(se-ae)<xe+ue+10&&Math.abs(fe-re)<47),Y.hidden)continue;O.push([se,fe,ue]),Y.style.left=se.toFixed(1)+"px",Y.style.top=fe.toFixed(1)+"px";const je=Math.round(ge)+" m";$.textContent!==je&&($.textContent=je)}}if(!(v-w<40)){if(w=v,me("height",String(Math.round(e.walker?.distance??Z.y-e.floor(Z.x,Z.z)))),me("speed",String(Math.round(e.speed*3.6))),me("notice",v<x?y:e.warning),Oi(Z.heading),e.walker?.guided!=null){const O=e.walker.guided;me("leg",O<140?"Lungo il Busento":O<445?"Corso Telesio":O<512?"Piazza Duomo":"Verso il Rendano"),me("timer",Math.round(O)+" / "+Math.round(ze)+" m"),K("progress").value=O}else if(e.elapsed!==null){const O=e.elapsed;me("leg",g?"Prova prestazioni":e.route==="corso"?zt(Z):O<16?"Crati e Busento":O<46?"Verso il Duomo":O<75?"Salita al Castello":"Panorama sulla valle"),me("timer",Ui(O)+" / 1:30"),K("progress").value=O}v-k<95||(k=v,me("location",zt(Z,u)),a(d,Z,void 0,u))}}return{update:F,input:l,say:R,paused:()=>s.open}}const Qi=[1,.85,.7,.6],Ji={steps:Qi,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},_a=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function Yi(e={}){const t={...Ji,...e},a=t.steps.length-1;let o=0,n=0,r=t.warmup,s=[],f=0,c=null,l=0,i=0,d=0,h=null;function p(y){o=y,s=[],f=0,r=n+t.settle,c=null}const u=()=>Math.min(t.longest,t.raiseAfter*t.backoff**l);function w(y){const x=y.slice().sort((M,j)=>M-j),g=_a(x,.5),b=g<=t.slow&&_a(x,.75)<=1.3*g;if(h?.kind==="lower"){const{from:M,before:j}=h;if(h=null,g>j*(1-t.gain))return i++,d=n+Math.min(t.longest,t.lock*2**(i-1)),p(M)}if(g>t.slow){if(h?.kind==="raise"){l++;const{from:M}=h;return h=null,p(M)}if(n>=d&&o<a)return l++,h={kind:"lower",from:o,before:g,until:0},p(Math.min(a,o+(g>2*t.target?2:1)));c=null;return}if(h?.kind==="raise"){if(g>1.25*h.before){l++;const{from:M}=h;return h=null,p(M)}n>=h.until&&(h=null,l=Math.max(0,l-1));return}if(!b){c=null;return}c??=n,o>0&&n-c>=u()&&(h={kind:"raise",from:o,before:g,until:n+t.probation},p(o-1))}function k(){s=[],f=0,r=Math.max(r,n+t.pause)}return{frame(y){if(!(y>0)||y>250)return k(),t.steps[o];if(n+=y,n<r)return t.steps[o];if(s.push(y),f+=y,s.length>=t.frames||f>=t.window&&s.length>=10){const x=s;s=[],f=0,w(x)}return t.steps[o]},interrupt:k,get scale(){return t.steps[o]},get level(){return o}}}const Zi=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","paving","steps","mancini"],ia=16,Jt=1024,$i=Ye.x-Ye.width/2,er=Ye.z-Ye.depth/2,tr=Math.ceil(Ye.width/ia),ar=Math.ceil(Ye.depth/ia),or=`
uniform highp sampler2D streetIndex, streetData;
uniform sampler2D asphaltMap;
ivec2 streetAddress(int i) { return ivec2(i%streetStride, i/streetStride); }
int streetAt(int i) { return int(texelFetch(streetIndex,streetAddress(i),0).r); }

float band(float x, float halfWidth, float pixel) {
  return (1.-smoothstep(halfWidth-pixel,halfWidth+pixel,abs(x)))*min(1.,halfWidth/pixel);
}

float slabs(vec2 uv, vec2 size, float px) {
  vec2 p=uv/size;
  p.x+=.5*mod(floor(p.y),2.);
  vec2 gap=(.5-abs(fract(p)-.5))*size;
  float seam=min(gap.x,gap.y);
  float tile=h21(floor(p));
  return 1.+(1.-smoothstep(.035,.18,px))*((tile-.5)*.24
    -.42*band(seam,.009,px)+.12*band(seam-.016,.005,px));
}

float ironwork(vec2 uv, float px) {
  float frame=max(abs(uv.x),abs(uv.y));
  float slot=band(fract(uv.x*15.)-.5,.2,px*15.)*band(uv.y,.23,px);
  return band(frame,.3,px)*(.51+.36*slot+.34*band(frame-.276,.015,px));
}

vec3 streets(vec3 ground, vec2 point, float range) {
  vec2 gx=dFdx(point), gy=dFdy(point);
  float px=clamp(.55*max(length(gx),length(gy)),.001,.7);
  ivec2 cell=ivec2(floor((point-streetOrigin)/streetCell));
  if (range>620. || any(lessThan(cell,ivec2(0))) || any(greaterThanEqual(cell,streetGrid))) return ground;
  float fade=1.-smoothstep(350.,620.,range);
  // The paved forecourt at Via degli Stadi 140 lies between the doors and the kerb.
  vec2 court=point-vec2(-2190.,-2189.);
  if (dot(court,court)<960.) {
    vec2 uv=vec2(dot(court,vec2(.929,-.371)),dot(court,vec2(-.371,-.929)));
    float apron=band(uv.x,19.,px)*band(uv.y-14.,8.9,px);
    vec3 paving=vec3(.236,.224,.205)*slabs(uv,vec2(.24,.16),px);
    ground=mix(ground,paving*(.73+.5*n2(uv*.32)),fade*apron);
  }
  int i=cell.x+streetGrid.x*cell.y, first=streetAt(i), last=streetAt(i+1);
  float best=-100., edge=-100., radius=0., across=0., along=0., zebra=0., crossing=100.;
  int kind=road_base;
  vec2 axis=vec2(0.);
  bool junction=false;
  for (int j=first;j<last;j++) {
    int index=streetAt(j);
    vec4 line=texelFetch(streetData,streetAddress(index),0);
    vec4 info=texelFetch(streetData,streetAddress(index+1),0);
    vec2 p=point-line.xy;
    float s=dot(p,line.zw), d=dot(p,vec2(-line.w,line.z));
    int k=int(info.z);
    if (k==road_base) {
      if (abs(d)<info.y) {
        crossing=min(crossing,abs(s));
        float stripe=fract(d+.5)-.5;
        if (abs(d-stripe)<=info.y-.4)
          zebra=max(zebra,band(s,1.55,px)*band(stripe,.247,px));
      }
      continue;
    }
    float u=clamp(s,0.,info.x);
    float depth=info.y-length(p-line.zw*u);
    if (depth < -5.) continue;
    if (k<road_paving && depth>-.35) {
      if (axis==vec2(0.)) axis=line.zw;
      else if (abs(dot(axis,line.zw))<.84) junction=true;
    }
    // A branch must cut through the pavement of the through road.
    float score=depth;
    if (k==road_paving || k==road_steps) score-=2.2;
    if (score>best) {
      best=score; kind=k; edge=depth; radius=info.y;
      along=info.w+s;
      across=sign(d)*(info.y-depth);
    }
  }
  if (kind==road_base) return ground;
  float dist=abs(across), width=.26;
  bool walk=kind>=road_paving;
  bool median=kind==road_magna && across<0.;
  if (walk) width=kind==road_mancini?(across>0.?1.6:.23):.38;
  if (kind==road_motorway) width=.55;
  if (median) width=4.8;
  float cover=smoothstep(-width-.08-px,-width+.08+px,edge)*fade;
  if (cover<=0.) return ground;

  vec2 uv=vec2(along,across);
  float wear=n2(point*.26)-.5;
  float broad=n2(point*.07)-.5;
  vec2 broken=point/3.2+vec2(.31*broad,.19*wear);
  float grain=textureGrad(asphaltMap,broken,gx/3.2,gy/3.2).g*9.3-1.;
  grain=max(grain,-.32+min(.0,wear*.83));
  vec3 color;
  if (kind==road_mancini) {
    color=vec3(.347,.103,.096)*(1.+grain*.3+wear*.38+broad*.27);
    float white=max(band(edge-.095,.047,px),band(across,.05,px)*band(mod(along,2.)-1.,.51,px));
    color=mix(color,vec3(.79,.76,.68),white*(.78+.21*wear));
    vec3 rim=vec3(.245,.224,.207)*slabs(uv,vec2(.31,.44),px)*(1.+.38*wear);
    color=mix(rim,color,smoothstep(-.05-px,.02+px,edge+wear*.15));
    color*=1.-.33*band(edge+.08,.042,px);
  } else if (walk) {
    color=vec3(.37,.35,.313);
    if (kind==road_steps) {
      color*=slabs(uv,vec2(.36,2.),px)*(1.-.36*band(mod(along,.36)-.06,.044,px));
    } else color*=slabs(uv,vec2(.46,.64),px);
    color*=1.+grain*.14+wear*.21;
  } else {
    float base=kind==road_stadi?.106:kind==road_magna?.18:kind==road_street?.154:.141;
    float roundabout=length(point-vec2(-1381.1,-2259.1));
    base=mix(.078,base,smoothstep(29.,50.,roundabout));
    float lane=radius*.51;
    float tracks=band(abs(dist-lane)-.79,.25,.32);
    mat2 bias=mat2(.113,.06,-.06,.113);
    float grit=textureGrad(asphaltMap,bias*point,bias*gx,bias*gy).r*9.-1.;
    color=vec3(.99,1.,1.02)*base*(1.+grain*.61+grit*.24+wear*.29+broad*.37-.12*tracks);
    color*=1.-.22*band(edge-.08,.13,px+.07);
    if (kind!=road_motorway && kind!=road_roundabout && !junction && crossing>2.1) {
      float offset=along+sign(across)*6.;
      float patchSize=h21(vec2(floor(offset/43.),radius*sign(across)));
      vec2 repairUV=vec2(mod(offset,43.)-9.-22.*patchSize,edge-.66-1.2*patchSize)+.29*vec2(wear,broad);
      float repair=band(repairUV.x,.66+2.6*patchSize,.04+px)*band(repairUV.y,.39+.8*patchSize,.04+px);
      color*=1.-repair*(.32+wear*.18)-.84*ironwork(vec2(mod(offset,27.)-12.,edge-.52),px);
    }
    bool bruzi=kind==road_umberto && point.x> -265. && point.x< -180.;
    if (bruzi) {
      float joint=across+.92+wear*1.36+.36*(n2(point*3.)-.5);
      vec3 stone=vec3(.119,.114,.11)*slabs(uv,vec2(.14,.11),px)*(1.+wear*.67+grain*.16);
      color=mix(stone,color*vec3(1.33,1.27,1.15),smoothstep(-.12-px,.06+px,joint));
      color*=1.+band(joint-.31,.32,px+.06)*(.41+.35*wear);
    }
    float paint=zebra;
    if (!bruzi && !junction && crossing>2.1 && roundabout>18. && (kind==road_avenue || kind==road_single || kind==road_umberto ||
        kind==road_magna || kind==road_stadi || kind==road_motorway)) {
      float shoulder=kind==road_motorway?1.22:.35;
      float border=band(edge-shoulder,.068,px);
      if (kind==road_magna && !median) border*=band(mod(along,6.)-3.,1.65,px);
      paint=max(paint,border);
      if (kind!=road_single && radius>3.1)
        paint=max(paint,band(across,.073,px)*band(mod(along,7.5)-3.75,1.55,px));
    }
    color=mix(color,vec3(.79,.77,.71)*(1.+grain*.28),paint*clamp(.79+wear*.4+grain*.26,.24,1.));
    vec3 sidewalk=vec3(.396,.371,.33)*slabs(uv,vec2(.48,.48),px);
    if (median) sidewalk=mix(vec3(.094,.137,.045),vec3(.25,.195,.127),
        smoothstep(-.35,.67,wear+broad+.35*grain))*(1.+grain*.6+grit*.36);
    if (kind==road_motorway) sidewalk=vec3(.201,.186,.154);
    vec3 kerb=vec3(.49,.461,.405)*(1.-.46*band(fract(along*.98)-.5,.012,px));
    sidewalk=mix(sidewalk,median?.5*kerb:kerb,band(edge+.111,.111,px));
    sidewalk*=1.+wear*.25+grain*.18;
    color=mix(sidewalk,color,smoothstep(-px,px,edge));
    color*=1.-.46*band(edge-.015,.035,px);
  }
  return mix(ground,color,cover);
}
`,nr=Zi.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${Jt};
      const ivec2 streetGrid=ivec2(${tr},${ar});
      const vec2 streetOrigin=vec2(${$i}.,${er}.);
      const float streetCell=${ia}.;
      `+or;function ir({offsets:e,segments:t}){for(const[a,o,n,r]of[["strade-indice",e,1,qo],["strade-dati",t,4,_o]]){const s=new Ba(o,Jt,o.length/(Jt*n),r,Lo);s.needsUpdate=!0,he(a).value=s}}const Ve=10,no=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,rr=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
${no}
vec3 treeLocal(vec3 d, float part, vec4 s, out float vert) {
  int k=int(s.x+.5);
  float H=s.y, W=s.z, seed=s.w;
  float b=k==0?.36:k==1?.6:k==2?.04:k==3?.3:k==4?.15:k==5?.24:0.;
  #ifdef FAR
  b=min(b,.2);
  #endif
  if (part<.5) {
    float r=k==1?.03:k==3?.05:k==4||k==2?.012:k==5?.032:k>=6?0.:.026;
    vert=d.y*.25;
    return vec3(d.x,0.,d.z)*r*H*(1.-.5*d.y)+vec3(0.,d.y*H*(b+.5*(1.-b)),0.);
  }
  if (part>1.5 && (k==1 || k==2 || k==7)) { vert=0.; return vec3(0.,H*.6,0.); }
  float amp=k==0?.3:k==1?.22:k==2?.1:k==3?.34:k==4?.12:k==5?.2:k==6?.36:.2;
  float y01=clamp(d.y*.5+.5,0.,1.), f=1., yy=d.y, lo=-1., hi=1.;
  if (k==2) f=pow(1.-y01,.62)*(.5+.5*smoothstep(0.,.4,y01));
  if (k==4) f=pow(1.-y01,.42)*(.62+.38*smoothstep(0.,.3,y01));
  if (k==7) f=pow(1.-y01,.5);
  if (k==5) f=1.12-.3*y01;
  if (k==1) { lo=-.3; hi=.78; yy=d.y>0.?d.y*.78:d.y*.3; }
  if (k>=6) { lo=-.22; hi=1.; yy=d.y>0.?d.y:d.y*.22; }
  #ifdef VFAR
  float fq=1.;
  #elif defined(FAR)
  float fq=1.2;
  #else
  float fq=1.8;
  #endif
  float n=vnoise(d*fq+seed*17.3)-.5, n2=vnoise(d*fq*2.5+seed*5.1)-.5;
  float n3=vnoise(d*7.1+seed*23.9)-.5;
  #ifdef VFAR
  float detailAmp=.2;
  #else
  float detailAmp=.075;
  #endif
  float lump=1.+amp*(n*1.8+n2*.9)+n3*(k==2?.025:detailAmp);
  vec3 p;
  p.xz=d.xz*W*f*lump;
  vert=clamp((yy-lo)/(hi-lo),0.,1.);
  p.y=H*(b+(1.-b)*vert)+n2*amp*(1.-b)*H*.25;
  return p;
}
vec3 treeRotate(vec3 p, float seed) {
  float a=seed*6.2831853, c=cos(a), s=sin(a);
  return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
}
`;function La(e,t,a){e.onBeforeCompile=o=>{a&&(o.uniforms.foliageMask={value:a});const n=a?"varying vec2 vMaskUv; varying float vMaskPart;":"",r=a?"vMaskUv=foliageUv; vMaskPart=part;":"",s="float tv; vec3 treeP=treeLocal(position,part,shape,tv);",f="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+r;o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+rr+"attribute vec2 foliageUv;"+n),a&&(o.fragmentShader="uniform sampler2D foliageMask;"+n+`
`+o.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vMaskPart>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor*=vec4(leaf.rgb*2.85,leaf.a);
        }`)),t?o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",s+f):(o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>",s+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)),shape.w);`).replace("#include <begin_vertex>",f+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${no}`).replace("#include <color_fragment>",`
          float tdist=length(vViewPosition);
          float tnear=${a?"1.-smoothstep(50.,190.,tdist)":"0."};
          if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
          else {
            float vert=clamp(vTree.x,0.,1.), seed=vTree.y; // multisampling can extrapolate below zero
            float c=vnoise(vLocal*.48+seed*3.), seam=vnoise(vLocal*1.35+seed*7.);
            c=mix(c,seam,.42);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.48+1.14*c)*(.74+.52*seam);
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            ${a?`
            // Leaf clusters: light tips, dark gaps, and a frayed outline.
            float tleaf=1.-smoothstep(70.,520.,tdist);
            if (tdist<520.) {
              float leaves=vnoise(vLocal*2.8+seed*11.)*.56+vnoise(vLocal*6.7+seed*2.)*.44;
              float clump=smoothstep(.28,.7,leaves);
              float sun=vnoise(vLocal*.65+seed*19.);
              diffuseColor.rgb*=mix(1.,.4+.8*clump,tleaf);
              diffuseColor.rgb*=1.+tleaf*(sun-.5)*.24;
              if (tdist<240. && vTree.z<1.5) {
                vec2 patchUv=(vLocal.xz+vLocal.y*vec2(.73,.88))*.37+seed;
                vec4 leaf=texture2D(foliageMask,patchUv);
                diffuseColor.rgb*=mix(1.,.72+leaf.g*leaf.a*2.7,tnear);
                float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
                float ragged=smoothstep(.22,.9,rim)*(1.-smoothstep(90.,240.,tdist));
                float edgeNoise=vnoise(vLocal*4.9+seed*13.);
                if (leaves<.18+ragged*(.22+edgeNoise*.42) && ragged>.0) discard;
              }
            }
            `:`
            float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
            if (seam<.34*smoothstep(.35,.8,rim)) discard;
            `}
          }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          ${a?`if (vTree.z>.5 && tnear>.001) {
            vec3 q=vLocal*1.1+vTree.y*7., q2=vLocal*4.4+vTree.y*3.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*1.1*tnear
              +(vec3(vnoise(q2),vnoise(q2+17.1),vnoise(q2+31.7))-.5)*1.5*(1.-smoothstep(30.,110.,length(vViewPosition))));
          }`:""}`))},e.customProgramCacheKey=()=>(t?"d":"l")+(a?"1":"0")}function sr(e){const t=(1+Math.sqrt(5))/2,a=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let o=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const r=new Map,s=[],f=(c,l)=>{const i=c<l?c+"_"+l:l+"_"+c;return r.has(i)||(r.set(i,a.length),a.push(a[c].map((d,h)=>(d+a[l][h])/2))),r.get(i)};for(const[c,l,i]of o){const d=f(c,l),h=f(l,i),p=f(i,c);s.push([c,d,p],[l,h,d],[i,p,h],[d,h,p])}o=s}return{pos:a,faces:o}}const cr=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],lr={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function fr(e,t){const a=[],o=[],n=[],r=[],s=[],f=e==="near"?cr:[[0,0,0,1,0]];for(const[d,h,p,u,w]of f){const{pos:k,faces:y}=t<0?lr:sr(e==="near"?w??0:t),x=a.length/3;for(const g of k){const b=Math.hypot(...g),M=[g[0]/b,g[1]/b,g[2]/b],j=[d+M[0]*u,h+M[1]*u,p+M[2]*u],R=Math.hypot(...j)||1;a.push(...j),n.push(0,0);const m=M[0]*.55+j[0]/R*.45,L=M[1]*.55+j[1]/R*.45,B=M[2]*.55+j[2]/R*.45,C=Math.hypot(m,L,B);o.push(m/C,L/C,B/C),r.push(1)}for(const g of y)s.push(g[0]+x,g[1]+x,g[2]+x)}if(e!=="far"){const d=yn(e==="near"?827:t<1?431:973),h=e==="near"?42:t<1?9:16;for(let p=0;p<h;p++){const u=d()*Math.PI*2,w=(d()-.49)*1.68,k=.86*Math.sqrt(1-w*w),y=[Math.cos(u)*k,w,Math.sin(u)*k],x=new ne(...y).normalize();let g=new ne().crossVectors(x,new ne(0,1,0));g.lengthSq()<.01&&g.set(1,0,0),g.normalize();const b=new ne().crossVectors(x,g).normalize(),M=Math.floor(d()*4),j=M%2,R=Math.floor(M/2),m=a.length/3,L=.21+d()*.1,B=.24+d()*.11;for(let C=0;C<2;C++){const I=C*Math.PI*.56+d()*.35,Q=g.clone().multiplyScalar(Math.cos(I)).addScaledVector(b,Math.sin(I)),T=new ne().crossVectors(x,Q).addScaledVector(x,C===0?.85:-1.6).normalize(),q=new ne(...y),J=[q.clone().addScaledVector(Q,-L).addScaledVector(T,-B),q.clone().addScaledVector(Q,L).addScaledVector(T,-B),q.clone().addScaledVector(Q,L).addScaledVector(T,B),q.clone().addScaledVector(Q,-L).addScaledVector(T,B)];for(const[S,P]of J.entries()){a.push(P.x,P.y,P.z),o.push(x.x,x.y,x.z),r.push(2);const G=S===1||S===2?1:0,E=S>=2?1:0;n.push((j+.02+G*.96)/2,(R+.02+E*.96)/2)}s.push(m+4*C,m+4*C+1,m+4*C+2,m+4*C,m+4*C+2,m+4*C+3)}}}const c=a.length/3,l=(d,h,p,u,w)=>{a.push(d,h,p),o.push(u,0,w),n.push(.125,.125),r.push(0)};if(e==="near"){for(const d of[0,1])for(let h=0;h<4;h++){const p=h*Math.PI/2+Math.PI/4;l(Math.cos(p),d,Math.sin(p),Math.cos(p),Math.sin(p))}for(let d=0;d<4;d++){const h=(d+1)%4;s.push(c+d,c+h,c+4+d,c+h,c+4+h,c+4+d)}}else if(e==="mid"){for(const d of[0,Math.PI/2])for(const h of[0,1])for(const p of[-1,1])l(Math.cos(d)*p,h,Math.sin(d)*p,Math.cos(d)*p,Math.sin(d)*p);for(const d of[0,4])s.push(c+d,c+d+1,c+d+3,c+d,c+d+3,c+d+2)}const i=new Do;return i.setAttribute("position",new mt(a,3)),i.setAttribute("normal",new mt(o,3)),i.setAttribute("foliageUv",new mt(n,2)),i.setAttribute("part",new mt(r,1)),i.setIndex(s),i}function Ut(e,t,a,o){const n=fr(e,a),r=new Eo(new Float32Array(t*Ve),Ve);r.setUsage(Bo),n.setAttribute("offset",new ot(r,3,0)),n.setAttribute("shape",new ot(r,4,3)),n.setAttribute("tint",new ot(r,3,7)),n.instanceCount=0;const s=e==="far"?{FAR:1,VFAR:1}:e==="mid"&&a<1?{FAR:1}:void 0,f=new Wa,c=new Ro({depthPacking:Wo,side:ca});if(o)for(const i of[f,c])i.alphaTest=.31,i.side=ca;if(s)for(const i of[f,c])Object.assign(i,{defines:s});La(f,!1,o),La(c,!0,o);const l=new gt(n,f);return l.customDepthMaterial=c,l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,{mesh:l,buffer:r,geometry:n,array:r.array,count:0,capacity:t}}function dr(e,t,a,o){o.wrapS=o.wrapT=jt;const n=t.length/Ve,r=a?0:230,s=a?330:480,f=a?1100:1500,c={near:Ut("near",a?1:4200,0,o),mid:Ut("mid",n,a?0:1,o),far:Ut("far",n,a?-1:0)},l=new Da;l.name="Alberi",l.userData.sets=c;for(const m of Object.values(c))l.add(m.mesh);e.add(l);const i=new Fo,d=new Io,h=new ne(1/0,0,0),p=new ne,u=new ne,w=new ne;let k=0,y=!0,x=!1;const g=Math.cos((a?3:1.4)*Math.PI/180),b=a?9:4,M=a?.05:.025;function j(m){const L=m.projectionMatrix.elements,B=L[0]+L[5]*7.3;m.getWorldDirection(p);const{x:C,y:I,z:Q}=m.getWorldPosition(w);if(!y&&!x&&B===k&&p.dot(u)>g&&(C-h.x)**2+(I-h.y)**2+(Q-h.z)**2<b*b)return;h.set(C,I,Q),u.copy(p),k=B,i.setFromProjectionMatrix(d.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));const T=i.planes.map(q=>[q.normal.x,q.normal.y,q.normal.z,q.constant]);for(const q of Object.values(c))q.count=0;for(let q=0;q<n;q++){const J=q*Ve,S=t[J],P=t[J+1],G=t[J+2],E=S-C,z=P-I,W=G-Q,V=Math.sqrt(E*E+z*z+W*W);if(V>f+350*t[J+6])continue;let N=c.far;if(!y){const F=Math.max(t[J+4],t[J+5])+3+V*M;let v=!0;for(let D=0;D<6;D++){const H=T[D];if(H[0]*S+H[1]*(P+t[J+4]*.5)+H[2]*G+H[3]<-F){v=!1;break}}if(!v)continue;N=V<r&&c.near.count<c.near.capacity?c.near:V<s?c.mid:c.far}const U=N.count++*Ve,A=N.array;for(let F=0;F<Ve;F++)A[U+F]=t[J+F]}x=y,y=!1;for(const q of Object.values(c))q.geometry.instanceCount=q.count,q.buffer.clearUpdateRanges(),q.buffer.addUpdateRange(0,Math.max(1,q.count)*Ve),q.buffer.needsUpdate=!0}const R=e.onBeforeRender;e.onBeforeRender=function(...m){R.apply(this,m),m[0].shadowMap.needsUpdate&&(y=!0),j(m[2])}}const ve=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[st,ct]=aa(0,0),[Yt,Zt]=aa(1,0),Fa=e=>`vec2[${e.length}](${e.map(([t,a])=>`vec2(${ve(t)},${ve(a)})`).join(",")})`,ra=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${ve(st)},${ve(ct)});
  vec2 side=vec2(${ve(Yt-st)},${ve(Zt-ct)});
  return vec2(dot(p,side),dot(p,vec2(side.y,-side.x)));
}
float sqBand(float x,float halfWidth,float px) { return (1.-smoothstep(halfWidth-px,halfWidth+px,abs(x)))*min(1.,halfWidth/px); }

// Distance from the joint, a random number for the stone and the offset from its centre.
vec4 sqStones(vec2 p,float jitter) {
  vec2 cell=floor(p), f=fract(p), near=vec2(0.), away=vec2(0.);
  float a=9., b=9.;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) {
    vec2 g=vec2(x,y), r=g+.5+jitter*(vec2(sqHash(cell+g),sqHash(cell+g+41.3))-.5)-f;
    float d=dot(r,r);
    if (d<a) { b=a; a=d; near=cell+g; away=r; }
    else if (d<b) b=d;
  }
  return vec4(sqrt(b)-sqrt(a),sqHash(near+7.9),away);
}

// Stones of a given size on their mortar. From afar only their mean colour is left.
// With round_ they are river pebbles set apart in the mortar, otherwise cut stones side by side.
vec3 sqCobbles(vec2 q,vec2 size,float jitter,float gap,float round_,vec3 dark,vec3 light,vec3 mortar,float px) {
  float fine=1.-smoothstep(.35,1.1,px/size.y);
  vec3 mean=mix(mix(dark,light,.45),mortar,.2+.2*round_);
  if (fine<=0.) return mean;
  vec4 s=sqStones(q/size,jitter);
  float edge=mix(s.x,min(s.x*1.3,.5+.2*fract(s.y*7.)-length(s.zw)),round_);
  float stone=smoothstep(gap*.3-px/size.y*.4,gap+px/size.y*.4,edge);
  vec3 color=mix(dark,light,s.y)*(1.+.16*(sqHash(vec2(s.y,3.))-.5)*vec3(1.,0.,-1.));
  color*=1.08-.7*dot(s.zw,s.zw);
  squareTilt=s.zw*size/size.y*-.55*stone*fine;
  return mix(mean,mix(mortar,color,stone),fine);
}

vec3 sqSlab(vec2 along,float size,float px) {
  float row=along.x/size, joint=(abs(fract(row)-.5)-.5)*size;
  float fine=1.-smoothstep(.03,.2,px);
  return vec3(.15,.15,.156)*(1.+.2*(sqHash(vec2(floor(row),floor(along.y)))-.5))*(1.-.45*fine*sqBand(joint,.012,px));
}

vec3 squarePaving(vec2 p,float px) {
  vec2 at=squareFrame(p);
  float broad=sqNoise(p*.22), patchy=sqNoise(p*.9+19.);
  vec3 mortar=vec3(.262,.254,.232);
  vec3 color=sqCobbles(p,vec2(.092,.074),.85,.13,1.,vec3(.128,.127,.126),vec3(.33,.322,.302),mortar,px);
  color*=.82+.3*broad+.12*patchy;
  float weeds=smoothstep(.58,.95,broad*.55+patchy*.45+.14*smoothstep(4.,9.,at.x)+.25*sqBand(at.y-9.8,.2,.3)
    +.2*sqBand(at.y-12.6,.35,.3)*step(abs(at.x+.24),5.4)+.18*sqBand(abs(at.x+.24)-5.2,.22,.2)*step(at.y,20.));

  // The two lanes of Corso Telesio and the cobbled strip between them.
  const vec2 lane[${Bt.length}]=${Fa(Bt)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${Bt.length-1};i++) {
    vec2 d=lane[i+1]-lane[i], r=p-lane[i];
    float l=length(d), t=clamp(dot(r,d)/(l*l),0.,1.), e=length(r-d*t);
    if (e<abs(off)) { off=e*sign(r.x*d.y-r.y*d.x); along=run+t*l; }
    run+=l;
  }
  float ragged=(sqNoise(p*2.1+5.)-.5)*.07;
  float asphalt=smoothstep(-3.6-px,-3.6+px,off+ragged)*(1.-smoothstep(2.15-px,2.15+px,off+ragged))*smoothstep(.5-px,.5+px,abs(off+ragged*.5));
  float kerb=1.-smoothstep(-3.6-px,-3.6+px,off+ragged);
  if (kerb>0. && at.y>-1. && at.x<4.) color=mix(color,vec3(.225,.215,.2)*(.85+.3*patchy),kerb*.75);
  if (asphalt>0.) {
    float grain=sqNoise(p*70.)*.6+sqNoise(p*31.)*.4-.5, tracks=sqBand(abs(off+.7)-1.5,.3,.4);
    vec3 tar=vec3(.098,.097,.095)*(.72+.4*broad+.36*patchy+.6*grain*(1.-smoothstep(.015,.08,px))-.12*tracks);
    color=mix(color,tar,asphalt);
    weeds*=1.-asphalt;
    squareTilt*=1.-asphalt;
  }

  vec2 q=at-vec2(-.24,18.1);
  float ring=max(max(abs(q.x),abs(q.y)),(abs(q.x)+abs(q.y))*.70711);
  float frame=q.y<0.?abs(q.x):ring;
  if (frame<5.4 && at.y<24.) {
    // Eight lines from the inner octagon to the corners of the frame.
    float turn=atan(q.y,q.x), wedge=mod(turn,.7853982)-.3926991;
    float spoke=length(q)*sin(wedge);
    float side=q.y<0.?at.y*1.:turn*5.;
    vec3 slab=sqSlab(vec2(side,frame*2.),1.05,px);
    vec2 tilt=squareTilt;
    if (at.y<12.77) {
      if (abs(frame-4.87)<.2) { color=mix(color,slab,sqBand(frame-4.87,.16,px)); squareTilt=tilt*.3; }
    } else {
      vec3 field=sqCobbles(p+3.3,vec2(.08,.064),.8,.14,.8,vec3(.13,.125,.118),vec3(.25,.24,.225),vec3(.19,.18,.165),px);
      vec2 pick=floor(p*vec2(5.6,7.));
      field*=.86+.2*broad+.16*patchy;
      field=mix(field,vec3(.36,.35,.32),(1.-smoothstep(.02,.07,px))*step(.965,sqHash(pick))*(1.-smoothstep(.2,.32,length(fract(p*vec2(5.6,7.))-.5))));
      vec2 fieldTilt=squareTilt;
      vec3 white=sqCobbles(p*mat2(.8,.6,-.6,.8)+9.,vec2(.085,.062),.5,.12,0.,vec3(.46,.46,.448),vec3(.62,.62,.605),vec3(.36,.34,.3),px);
      white*=.9+.14*patchy;
      float petals=1.-smoothstep(2.31-px,2.31+px,ring), band=sqBand(frame-4.46,.25,px);
      float pale=max(petals,band);
      vec3 inner=mix(field,white,pale);
      squareTilt=mix(fieldTilt,squareTilt,pale);
      float lines=max(sqBand(spoke,ring>2.31?.06:.075,px)*step(1.29,ring),sqBand(ring-1.36,.07,px));
      lines=max(lines,sqBand(at.y-12.92,.155,px));
      inner=mix(inner,slab,lines);
      float border=smoothstep(4.71-px,4.71+px,frame);
      inner=mix(inner,slab,border);
      squareTilt*=1.-.8*max(lines,border);
      float cover=1.-smoothstep(5.03-px,5.03+px,frame);
      color=mix(color,inner,cover);
      squareTilt=mix(tilt,squareTilt,cover);
      weeds*=1.-.92*cover;
    }
  }
  vec3 green=mix(vec3(.105,.12,.055),vec3(.17,.175,.095),sqNoise(p*5.));
  float tuft=smoothstep(.35,.75,sqNoise(p*7.)+.35*sqNoise(p*19.)-.1);
  return mix(color,green,weeds*mix(.4,tuft,1.-smoothstep(.05,.3,px))*.7);
}

/** Colour of the square and how much of the ground it covers. */
vec4 squareGround(vec2 p,float px) {
  vec2 r=p-vec2(90.,45.);
  if (dot(r,r)>1300.) return vec4(0.);
  const vec2 edge[${yt.length}]=${Fa(yt)};
  bool hit=false;
  for (int i=0;i<${yt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${yt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,io="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",ro=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Me("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{ro(t),t.fragmentShader=`varying vec3 vSpot;
`+ra+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+io)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Me("piazza-lastre",e=>{e.onBeforeCompile=t=>{ro(t),t.fragmentShader=`varying vec3 vSpot;
`+ra+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=squareFrame(vSpot.xz);
      float px=clamp(.55*max(length(dFdx(vSpot)),length(dFdy(vSpot))),.001,.7);
      bool flat_=abs(normalize(cross(dFdx(vSpot),dFdy(vSpot))).y)>.6;
      float row=floor(flat_?at.y/.5:vSpot.y/.157), fine=1.-smoothstep(.02,.12,px);
      float joint=(abs(fract(at.x/1.15+.37*row)-.5)-.5)*1.15;
      float tone=sqHash(vec2(floor(at.x/1.15+.37*row),row));
      float broad=sqNoise(vSpot.xz*.5+vSpot.y*.7), spots=sqNoise(vec2(at.x*13.,(flat_?at.y:vSpot.y)*15.)+3.);
      diffuseColor.rgb*=.8+.16*tone+.3*broad;
      diffuseColor.rgb*=1.-.55*fine*sqBand(joint,.012,px);
      if (!flat_) diffuseColor.rgb*=.62+.38*smoothstep(0.,.09,mod(vSpot.y-.03,.157));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.42),smoothstep(.45,.85,sqNoise(vSpot.xz*1.3+vSpot.y*2.)*.7+.3*spots)*(flat_?.25:.7));
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Me("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(o,n)=>{t.call(e,o,n),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${ve(st)},${ve(ct)});
        float h=vSpot.y-${ve(an)}, x=dot(vSpot.xz,vec2(${ve(Yt-st)},${ve(Zt-ct)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${ve(Zt-ct)},${ve(st-Yt)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+"-colature"});Me("terreno",(e,t,a,o)=>{e.customProgramCacheKey=()=>`terrain-${a.length}-${o}`,e.onBeforeCompile=n=>{n.uniforms.sheet={value:new la(t.x,t.z,t.width,t.depth)},n.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+n.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),n.uniforms.soil=he("soil"),o&&Object.assign(n.uniforms,{streetIndex:he("strade-indice"),streetData:he("strade-dati"),asphaltMap:he("asphalt")});const r=a.map(({photo:s,area:f,opacity:c},l)=>(n.uniforms[`overlayMap${l}`]=he(s),n.uniforms[`overlayArea${l}`]={value:new la(f.x,f.z,f.width,f.depth)},n.uniforms[`overlayOpacity${l}`]=c?he(c):{value:1},`if (overlayOpacity${l}>0.) {
        vec4 r=overlayArea${l};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${l},uv).rgb,overlayOpacity${l}*smoothstep(0.,30.,edge));
        }
      }`)).join(`
`);n.fragmentShader=`varying vec2 vGround;
      uniform sampler2D soil;
      ${a.map((s,f)=>`uniform sampler2D overlayMap${f}; uniform vec4 overlayArea${f}; uniform float overlayOpacity${f};`).join(`
`)}
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      ${o?nr:""}
      ${o?ra:""}
      `+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${r}
      {
        float dist=length(vViewPosition);
        float luma=dot(diffuseColor.rgb,vec3(.3,.55,.15));
        float woody=1.-smoothstep(.07,.16,luma);
        float near=1.-smoothstep(80.,490.,dist);
        float grass=smoothstep(.15,.43,1.-diffuseColor.b/max(.02,diffuseColor.g));
        float paving=(1.-grass)*smoothstep(.26,.41,luma);
        float grain=dot(texture2D(soil,vGround/6.).rgb,vec3(1.,1.95,1.3))-1.;
        grain+=.45*(texture2D(soil,mat2(.032,.024,-.024,.032)*vGround).g*4.2-1.);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.91,1.02),grass);
        vec2 block=vGround*vec2(1.82,2.7);
        block.x+=.5*mod(floor(block.y),2.);
        vec2 seam=abs(fract(block)-.5);
        float joint=smoothstep(.441,.493,max(seam.x,seam.y));
        diffuseColor.rgb*=1.+paving*(1.-smoothstep(20.,95.,dist))*((h21(floor(block))-.5)*.15-joint*.22);
        float blot=n2(vGround*.075+4.2)-.5;
        float crowns=(n2(vGround*.16+1.7)-.5)*.5+(n2(vGround*.42+8.3)-.5)*.35;
        float far=smoothstep(120.,900.,dist)*(1.-smoothstep(3000.,7000.,dist));
        diffuseColor.rgb*=1.+grain*near*(.19+.57*grass)+blot*.26*near+crowns*(woody+.33*grass)*(.45+far)*(.4+.6*near+far);
        float green=clamp((diffuseColor.g-diffuseColor.b)*4.,0.,1.)*(1.-woody);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.1,.72),smoothstep(.05,.3,n2(vGround*.06+11.)-.35)*green*near*.8);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.92,.8),smoothstep(.55,.8,n2(vGround*.11+5.))*green*near*.6);
        ${o?`diffuseColor.rgb=streets(diffuseColor.rgb,vGround,dist);
        vec4 square=squareGround(vGround,clamp(.55*max(length(dFdx(vGround)),length(dFdy(vGround))),.001,.7));
        diffuseColor.rgb=mix(diffuseColor.rgb,square.rgb,square.a);`:""}
      }`),o&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+io))}});Me("acqua",(e,t)=>{const a=o=>({value:new _t(o)});e.onBeforeCompile=o=>{Object.assign(o.uniforms,{seconds:he("secondi"),lips:{value:Array.from({length:64},(n,r)=>new at(...t[r]??[-1,0]))},deep:a("#424637"),shallow:a("#958264"),horizon:a("#deebef"),zenith:a("#779ac1"),foamColor:a("#e4ebe5")}),o.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      attribute float depth; attribute float lane;
      `+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vDepth = depth; vLane = lane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = (modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`uniform float seconds; uniform vec2 lips[64]; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+o.fragmentShader.replace("#include <color_fragment>",`
        float u=river.x, s=river.y+seconds*1.1;
        float dp=max(vDepth,0.);
        if (dp<.01) discard;
        // A shared wave phase keeps the reflections continuous where the two rivers meet.
        vec2 wp=vWater.xz;
        // Bend the wave fronts, otherwise the sum reads as a woven pattern from above.
        vec2 bent=wp+vec2(n2(wp*.19),n2(wp*.19+13.7))*3.+vec2(n2(wp*1.1+5.),n2(wp*1.1+21.))*.65;
        vec2 g=vec2(0.); float h=0.;
        vec4 k1=vec4(1.7,.6,.7,0.), k2=vec4(-2.9,1.4,1.1,2.), k3=vec4(4.6,-2.1,1.9,4.), k4=vec4(.9,3.8,.8,1.), k5=vec4(-6.3,-3.6,2.4,3.), k6=vec4(8.1,4.4,3.1,5.);
        float ph;
        ph=dot(k1.xy,bent)+k1.w+seconds*k1.z; h+=.5*sin(ph);  g+=.5*k1.xy*cos(ph);
        ph=dot(k2.xy,bent)+k2.w+seconds*k2.z; h+=.4*sin(ph);  g+=.4*k2.xy*cos(ph);
        ph=dot(k3.xy,bent)+k3.w+seconds*k3.z; h+=.25*sin(ph); g+=.25*k3.xy*cos(ph);
        ph=dot(k4.xy,bent)+k4.w+seconds*k4.z; h+=.2*sin(ph);  g+=.2*k4.xy*cos(ph);
        ph=dot(k5.xy,bent)+k5.w+seconds*k5.z; h+=.12*sin(ph); g+=.12*k5.xy*cos(ph);
        ph=dot(k6.xy,bent)+k6.w+seconds*k6.z; h+=.08*sin(ph); g+=.08*k6.xy*cos(ph);
        g*=.6+.8*n2(wp*.35);
        h*=1.-.7*smoothstep(50.,240.,length(vViewPosition));
        float closeUp=1.-smoothstep(25.,170.,length(vViewPosition));
        vec2 q=wp*3.1; float a0=n2(q);
        g+=vec2(n2(q+vec2(.3,0.))-a0,n2(q+vec2(0.,.3))-a0)*(1./.3)*.55*closeUp;
        q=wp*8.3+7.7; a0=n2(q);
        g+=vec2(n2(q+vec2(.3,0.))-a0,n2(q+vec2(0.,.3))-a0)*(1./.3)*.4*closeUp;
        float calm=mix(.45,1.,smoothstep(.1,1.2,dp))*(1.-.75*smoothstep(90.,520.,length(vViewPosition)));
        vec3 wn=normalize(vec3(-g.x*.032*calm,1.,-g.y*.032*calm));
        vec3 V=normalize(cameraPosition-vWater);
        float cosv=clamp(dot(wn,V),0.,1.);
        float fres=.037+.77*pow(1.-cosv,3.55);
        vec3 R=reflect(-V,wn);
        vec3 sky=mix(horizon,zenith,smoothstep(.0,.65,R.y));
        float depthT=smoothstep(.0,1.25,dp);
        vec3 body=mix(shallow,deep,depthT);
        body*=1.+h*.07*depthT+(n2(vec2(u*1.6,s*1.2))-.5)*.16;
        float shore=1.-smoothstep(.0,.45,dp);
        float wobble=n2(vec2(u*3.,s*2.2+seconds*.7));
        diffuseColor.rgb=body;
        // Foam at the weir and thin lines on the shallows.
        float d=-9.;
        for (int i=0;i<64;i++) if (abs(lips[i].x-vLane)<.5) { float t=lips[i].y-river.y; if (t>-.6 && t<14.) d=t; }
        float streak=n2(vec2(u*5.5,s*.7))*.6+n2(vec2(u*13.,s*1.9))*.4;
        float drop=smoothstep(-.2,.35,d)*(1.-smoothstep(.5,1.2,d));
        float foam=smoothstep(.23,.9,d)*(1.-smoothstep(1.1,5.2,d+(streak-.5)*5.5+h*.6));
        float lace=shore*smoothstep(.55,.85,wobble)*.34;
        float fizz=n2(vec2(u*19.,s*6.));
        float whiteness=clamp(drop*(.18+streak*.86)+foam*(.11+streak*.48+fizz*.39)+lace,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,foamColor,whiteness);
        // Keep exposed shallow margins visible through the water, as in the March view of the confluence.
        diffuseColor.a=smoothstep(.0,1.1,dp)*mix(.8,1.,depthT);
        float mirror=fres*(1.-whiteness)*(.6+.4*depthT);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,sky*(.85+.3*smoothstep(.2,.9,h*.5+.5)),clamp(mirror,0.,.85));
        #include <opaque_fragment>`)}});Me("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStyle=style; vStone=uv;`),t.fragmentShader=`varying float vStyle; varying vec2 vStone;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      `+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        bool arcs=vStyle>.5 && vStyle<1.5;
        bool seamless=vStyle>5.5;
        bool setts=arcs || (vStyle>4.5 && !seamless);
        vec2 size=setts?vec2(.1):vStyle>3.5?vec2(1./3.):vStyle>2.5?vec2(.3,.6):vec2(.55,.27);
        vec2 q=vStone/size, pixel=fwidth(q);
        if (arcs) {
          // Circular courses with radial joints, staggered by half a stone.
          float x=mod(vStone.x+.7,1.4)-.7;
          q.y+=sqrt(1.12-x*x)/size.y;
          q.x-=(fract(q.y)-.5)*x;
        }
        if (vStyle<2.5) q.x+=.5*mod(floor(q.y),2.);
        float detail=1.-smoothstep(.32,1.35,max(pixel.x,pixel.y));
        vec2 edge=.5-abs(fract(q)-.5);
        float chip=h21(floor(vStone*96.))-.5;
        float gap=min(edge.x,edge.y)+(setts?.045:.009)*chip;
        float joint=1.-smoothstep(.0,setts?.10:.027,gap);
        float shade=h21(floor(q))-.5, hue=h21(floor(q)+71.)-.5;
        vec3 stone=vec3(shade*(setts?.52:.29))+hue*vec3(.21,.015,-.09);
        if (!setts && (vStyle>2.5 || vStyle<.5)) stone*=.38;
        if (seamless) { stone=vec3(.55*chip*(1.-smoothstep(.004,.03,max(fwidth(vStone.x),fwidth(vStone.y))))); joint=0.; }
        if (vStyle>2.5 && vStyle<3.5)
          stone+=.09*cos(vStone.x*125.664)*(1.-smoothstep(.03,.16,pixel.x));
        diffuseColor.rgb*=1.+detail*(stone+chip*.09+joint*(setts?.32:-.33));
      }`)}});Me("ciottoli-ad-anello",(e,t,a)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 paving;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xz-vec2(`+t+","+a+");"),o.fragmentShader=`varying vec2 paving;
`+o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float row=length(paving)*6.;
      float count=floor((floor(row)+.5)*4.5);
      float col=atan(paving.y,paving.x)*count/6.283185+mod(floor(row),2.)*.5;
      vec2 cell=vec2(col,row);
      vec2 edge=abs(fract(cell)-.5);
      float joint=smoothstep(.39,.5,max(edge.x,edge.y));
      float seed=fract(sin(dot(floor(cell),vec2(65.22,7.597)))*458.4345);
      float detail=1.-smoothstep(.2,1.3,fwidth(row));
      diffuseColor.rgb*=1.+detail*((seed-.5)*.49-joint*.34);
    `)}});Me("auto-semplice",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float painted;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      #ifdef USE_INSTANCING_COLOR
        vColor.xyz=color*color*mix(vec3(1.),instanceColor,painted);
      #endif`)}});Me("stralli",(e,t)=>{e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(o=>o.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const de=new URLSearchParams(location.search),Ie=new Ka,so=50;let Ia=0;function ut(e){const t=Ia=Math.max(Ia,Math.round(e));K("loading-progress").value=t,K("loading-percent").textContent=t+"%"}Ie.onProgress=(e,t,a)=>ut(so*t/a);function Ot(e,t){return ut(e),K("loading-phase").textContent=t,new Promise(a=>requestAnimationFrame(()=>setTimeout(a,0)))}function hr(e){return ut(e),eo()}async function pr(e,t){Ie.itemStart(e);try{const a=await fetch("./"+e);if(!a.ok)throw new Error("Dati mancanti · "+e);return await t(a)}finally{Ie.itemEnd(e)}}function Ea(e,t=!1){return na("./data/"+e+".webp",Ie,t)}async function ur(){const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=e||innerWidth<700,a=K("rotate"),o=matchMedia("(orientation:portrait)");let n=0,r=!0,s=()=>{};function f(){const _=e&&o.matches;_&&!a.open?(s(),a.showModal()):!_&&a.open&&a.close(),n=0}a.addEventListener("cancel",_=>_.preventDefault()),o.addEventListener("change",f),window.addEventListener("resize",f),f();const c=new Vo({canvas:K("view"),alpha:!1,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.shadowMap.type=Uo;const l=new Oo,i=new Ha(59,1,.4,13500),d=de.has("scala")?ee(Number(de.get("scala"))||1,.3,1):void 0,h=d===void 0&&t&&(!de.has("check")||de.has("dinamica"))?Yi():null;let p=d??1;const u=()=>p*Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)));function w(){c.setPixelRatio(u()),c.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,i.fov=ee(59/Math.min(1,i.aspect)**.35,59,80),i.updateProjectionMatrix()}window.addEventListener("resize",w),w();const k=c.domElement;k.addEventListener("webglcontextlost",()=>co("Grafica sospesa. Ricarica la scena per riprendere il volo.")),k.addEventListener("webglcontextrestored",()=>location.reload()),vi();const y=he("secondi");y.value=0;const x=Ci(c,i,t,y),g=Ca(c,Ie,t),b=["city","corso","collegamento","nord","est","valley"],M=Promise.all([...b.map(_=>g.load(_)),g.load("sky",!1)]);M.catch(()=>{});const j="citta/",R=new URL("./"+j,location.href).href,m=zn(R),L=async(_,X)=>{Ie.itemStart(_);try{return await X(_)}finally{Ie.itemEnd(_)}},B=await pr(j+(t?Go:Xo),_=>_.json()),{files:C}=B,I=L(B.blocks[0].file,_=>m.read(_));I.catch(()=>{});let Q=()=>{};const T=new Promise(_=>{Q=_}).then(()=>fetch(R+C.mappa)).then(_=>_.blob()).then(_=>createImageBitmap(_)),[q,J,S,P,G]=await Promise.all([Ea("branches"),jn(B.textures,_=>Ea(_,t&&_==="asphalt"),_=>na(R+_,Ie)),L(C.collisioni,m.plain),L(C.piante,m.read),L(C.strade,m.read)]);await Ot(so,"Preparazione del terreno…"),q.wrapS=q.wrapT=jt;const E=await M,z=E.pop();g.dispose();const W=new Map(b.map((_,X)=>[_,E[X]]));for(const[_,X]of W)X.colorSpace=nt,X.anisotropy=4,he(_).value=X;z.colorSpace=nt,z.wrapS=jt,await Pa(c,[q,...J.filter(_=>_!==null),...W.values(),z]);const V=he("ovest"),N=he("ovest-opacita");V.value=W.get("valley"),N.value=0;let U,A;function F(_,X){const ye=Math.max(0,Math.abs(_-vt.x)-vt.width/2),Ae=Math.max(0,Math.abs(X-vt.z)-vt.depth/2);if(A||Math.hypot(ye,Ae)<=950)return A??=(()=>{const ce=Ca(c,new Ka,t);return ce.load("ovest").finally(ce.dispose)})().then(async ce=>(ce.colorSpace=nt,ce.anisotropy=4,await Pa(c,[ce]),V.value=ce,U=performance.now(),!0)).catch(ce=>(console.error("Impossibile caricare l’ortofoto ovest",ce),!1))}ir({offsets:Float32Array.from(G.streams["long:4"]),segments:G.streams["float:32"]});const v=Cn(B,J,_=>W.get(_),B.textures),{hour:D,day:H}=wi(de),{sky:Z,light:O,setTime:Y,lit:ie}=Si(l,t,z,D,H);l.add(...Tn(B)),dr(l,P.streams["float:40"],t,q),await Ot(60,"Preparazione degli edifici…");const be=li(S),$=new Ei(be.floor,[],Le);Object.assign($.airspace,be);const oe=new _n(l,B,v,m.read,t?{ask:150,drop:350}:{ask:300,drop:600});await oe.open(I);const Be=x.compile(qn(B,v),l);function se(_,X="centro"){$.reset(_,X),c.shadowMap.needsUpdate=!0,n=0}const fe=Xi($,i,Ri(T),se,D,Y),ge=de.get("view")?.split(",").map(Number),ue=Number(de.get("t")),je=de.get("luogo"),ae=je==="piazza-bilotti"?Ee.find(_=>_.name==="Piazza Bilotti"):[...Oe,...Ne,...He].find(_=>_.id===je),re=de.has("corso")?"corso":"centro",xe=de.has("piedi");if(xe&&(de.has("tour")||!ge&&!ae&&re==="centro")){const _=pt.find(X=>X.id===de.get("piedi"))??pt[0];$.land(ht(_.at)),de.has("tour")&&$.walker&&($.walker.guided=_.at)}else if(de.has("tour"))se(0,re),$.elapsed=0;else if(ge?.length===5&&ge.every(Number.isFinite)){const[_,X,ye,Ae,ce]=ge,[et,Lt]=Ii(Le,_,ye);se({x:et,y:ee(X,180,550),z:Lt,heading:Ae,pitch:ee(ce,-90,90)}),xe&&$.land()&&($.pose.pitch=ee(ce,-88,75))}else ae?(se(ae.pose),xe&&$.land(ae.walk)):xe&&re==="corso"?(se(0,"corso"),$.land(Ee[0].walk)):Number.isFinite(ue)&&se(ee(ue,0,_e),re);async function Ce(_,X){se(_,X),await Pe()}async function Pe(_,X){const{x:ye,y:Ae,z:ce}=$.pose;O(ye,ce,c.shadowMap,performance.now(),oe),oe.update(new ne(ye,Ae,ce)),await oe.settled(_,X),c.shadowMap.needsUpdate=!0}de.has("check")&&Object.assign(window,{sim:{flight:$,renderer:c,scene:l,camera:i,blocks:oe,downloaded:()=>m.total.bytes,visit:Ce,settle:Pe,walkAt:ht,setTime:Y,resolution:()=>({scale:p,level:h?.level}),waitForWest:()=>F($.pose.x,$.pose.z)??Promise.resolve(!1),westOpacity:()=>N.value}}),s=fe.input.clear,await Pe(de.has("check")?void 0:120,_=>ut(62+30*_)),await Ot(94,"Preparazione della vista…"),await Be,await hr(98),document.addEventListener("visibilitychange",()=>{fe.input.clear(),n=0});let Re=$.walker,Ze=-1/0,$e=!1;c.setAnimationLoop(_=>{const X=n?(_-n)*.001:0;if(n=_,a.open||fe.paused()||document.hidden){n=0;return}if(h){X===0&&h.interrupt();const sa=X>0?h.frame(X*1e3):h.scale;sa!==p&&(p=sa,w())}X>0&&$.step($.elapsed===null?Math.min(X,.1):X,fe.input.read());const ye=$.walker?.12:.4;i.near!==ye&&(i.near=ye,i.updateProjectionMatrix());const{x:Ae,y:ce,z:et,heading:Lt,pitch:lo}=$.pose;F(Ae,et),U!==void 0&&(N.value=ee((_-U)/420,0,1),N.value===1&&(U=void 0));const fo=$.walker&&$.walker===Re&&X>0;i.position.set(Ae,fo?ce+(i.position.y-ce)*Math.exp(-X*17):ce,et),Re=$.walker,i.rotation.set(lo*pe,-Lt*pe,0,"YXZ"),Z.position.copy(i.position),O(Ae,et,c.shadowMap,_,oe),_-Ze>120&&(oe.update(i.position),Ze=_,oe.failures>=12&&!$e&&fe.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),$e=oe.failures>=12),oe.stale(_,$.speed<1)&&(c.shadowMap.needsUpdate=!0),y.value+=Math.min(.1,X),x(l,oe,ie),r&&(r=!1,ut(100),K("loading").hidden=!c.getContext().isContextLost(),K("hud").hidden=de.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),Q(),n=0),fe.update(_,X)})}function co(e){const t=K("loading");if(t.hidden=!1,K("loading-meter").hidden=!0,K("loading-phase").textContent=e,!t.querySelector("button")){const a=document.createElement("button");a.className="primary",a.textContent="Riprova",a.onclick=()=>location.reload(),t.appendChild(a);const o=document.createElement("a");o.href="./index.html?sito",o.textContent="Torna al sito",t.appendChild(o)}}ur().catch(e=>{console.error(e),co("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});
