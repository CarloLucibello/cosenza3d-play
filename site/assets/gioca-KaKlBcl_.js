const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KTX2Loader-BwoqGTW0.js","./three-Bm4IWsdK.js","./pagine-LIFI9Wns.js","./preload-helper-DMGCcr4D.js","./links-CkiA4KwG.js","./gps-Dx3sRe6y.js"])))=>i.map(i=>d[i]);
import{_ as Va}from"./preload-helper-DMGCcr4D.js";import{C as Lt,D as Ua,T as Oa,L as yo,M as wo,a as ko,b as Na,V as ot,P as Mo,G as Ha,B as Ka,c as ta,I as aa,d as Ga,e as mt,f as Kt,S as Gt,g as ne,h as Xa,i as zo,j as nt,k as So,l as jo,W as fa,m as Co,n as Po,o as it,H as Ao,U as To,p as qo,R as Qa,q as _o,r as Ja,s as Lo,t as Fo,u as Ct,v as Io,w as Ya,x as Eo,y as Bo,F as Ro,z as Do,A as Wo,E as Vo,J as Uo,K as Oo,N as da,O as No,Q as Ho,X as vt,Y as ha,Z as Za,_ as Ko,$ as Go,a0 as Xo}from"./three-Bm4IWsdK.js";import{c as Me,b as Fe,o as Je,d as Ge,e as Ye,f as oa,n as ft,h as dt,a as Qo,p as Jo,i as Ze,j as bt}from"./links-CkiA4KwG.js";import{d as Yo}from"./gps-Dx3sRe6y.js";const Zo="indice-6fc4ddf4c37f62.json",$o="indice-14b62147428cc8.json",en=({zone:e,at:t})=>[t,...e].join(),tn=1,an=2,on=4,nn=8,Xt=new Map,It=new Map;function pe(e){return It.has(e)||It.set(e,{value:null}),It.get(e)}function Se(e,t){if(Xt.has(e))throw new Error("Ricetta già presente · "+e);return Xt.set(e,t),(o,...a)=>((o.userData.recipe??=[]).push([e,...a]),t(o,...a),o)}function rn(e,t){for(const[o,...a]of t){const n=Xt.get(o);if(!n)throw new Error("Ricetta sconosciuta · "+o);n(e,...a)}return e.userData.recipe=t,e}const pa=[130.4,70.7],$a=57.1194*Math.PI/180,ua=Math.cos($a),ga=Math.sin($a),sn=(e,t)=>[pa[0]+ua*e+ga*t,pa[1]-ga*e+ua*t],Pt={u:-.085,v:-30.325,turn:Math.atan2(1.67,23.37)},cn=251.65,ma=Math.cos(Pt.turn),va=Math.sin(Pt.turn),na=(e,t)=>sn(Pt.u+ma*e+va*t,Pt.v+va*e-ma*t),ln={x:58,z:4,cols:65,rows:87,base:240,digits:"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_"},fn=["9K9L9L9M9N9P9Q9S9T9T9T9T9T9T9U9W9Y9-a1a5a9adahamarawaBaGaMaRaWa-b3b8bcbhbmbqbvbAbFbLbQbWc0c7ceclcscAcHcOcVd0d7dddidndrdvdydBdDdEdF","9K9K9L9M9N9O9Q9S9T9T9T9S9S9T9U9V9X9-a1a5a9adaiamarawaBaHaMaRaWa_b3b8bdbhbmbrbvbAbFbLbQbWc1c7ceclcscAcHcOcVd0d7dddidndrdvdydBdDdEdF","9I9J9J9K9M9N9Q9T9W9U9S9R9R9S9T9V9X9-a1a5a9adaianasaxaCaHaMaRaWa_b4b9bdbibmbrbwbBbGbLbRbXc1c7ceclcscAcHcOcVd0d7dddidndsdvdydBdDdEdF","9G9H9H9I9K9M9O9U9Z9V9R9Q9Q9Q9S9T9W9Za0a4a9adaianasaxaCaIaNaSaXb0b5b9bebibnbsbwbBbGbMbRbXc1c8cfcmctcAcHcOcWd0d7dddidndsdvdydBdDdEdF","9E9E9F9F9H9J9L9P9T9R9O9N9N9O9Q9S9V9Ya0a4a9adaianatayaDaIaOaTaYb1b5babfbjbobsbxbCbHbMbSbYc2c8cfcmctcAcIcPcWd0d7dddidndsdvdzdBdDdEdF","9B9B9B9C9D9F9H9K9M9M9K9K9K9M9O9R9U9Xa0a4a9aeajaoatazaEaKaPaUaZb2b7bbbgbkbpbtbybDbIbNbTbYc2c9cgcmctcBcIcPcWd1d7dddidndsdvdzdBdDdEdF","9y9y9y9y9y9A9C9G9L9I9F9F9H9J9L9P9T9X9_a4a9aeajapauaAaFaLaQaVa-b3b8bdbhbmbqbvbzbEbJbObUbZc3cacgcncucBcIcPcWd1d7dddjdodsdwdzdBdDdEdF","9u9u9u9u9t9u9v9z9F9B9z9A9C9F9J9N9R9W9_a4a9afakaqawaBaHaMaSaXb0b5babebjbnbsbwbBbFbKbPbVb-c4cachcocvcCcJcQcXd1d8dddjdodsdwdzdBdDdEdF","9r9r9q9p9o9n9l9l9m9n9p9t9x9C9H9L9Q9W9_a4aaagalaraxaDaIaOaTaZb2b7bcbgblbpbubybCbHbMbRbWc0c5cccicpcvcCcJcQcXd2d8dedjdodsdwdzdBdDdFdF","9o9n9m9l9j9g9c958_979g9m9t9z9F9K9Q9W9_a5abahanatazaFaKaQaWa_b49h9b938W8N8D8s8j897_7S7I7y7n7b6_6N6y6i615L5r564L4n3Y3y382L2r2b1_1V1T","9m9l9j9h9e9a948W8M8X979g9p9w9D9J9Q9Wa0a6acajapavaBaHaNaSaYb1b69m9f978-8P8E8t8i89807T7K7A7q7f736S6D6n665R5y5e4S4r3-3w312B2d1X1M1I1H","9k9j9h9f9b958-8P8F8O909c9m9u9C9J9Q9Xa1a8aealaraxaDaJaPaVa-b49w9r9l9d938S8F8s8i89817U7L7D7u7l7a6Y6J6s6c5Y5I5o4_4z423u2W2o1Y1C1s1t1x","9j9j9h9e99938V8J8C8H8X9a9l9u9D9K9S9Za3aaahanauaAaGaMaSaYb1b69C9v9s9n9b8V8A8i8c867_7V7K7B7x7t7i736O6v6d625X5I504N443n2H1-1h130m1j1r","9k9j9h9e9a938W8M8H8K8Y9a9l9v9E9M9U9_a6adajaqawaDaJaPaVa-b4b99K9E9B9y9n978P8w8r8l8e867Y7O7K7H7x7i736L6u6h695Y5C5r4D3I302k1E1q0J1n1w","9m9l9j9g9c968_8T8P8R909d9o9y9H9P9Xa2a9aganataAaGaMaSaYb2b7bc9S9O9K9H9A9l928L8F8z8t8j897_7V7R7M7y7j706K6w6n6b5X5N534l3F2-2i241n1F1L","9p9o9n9k9g9b958Z8V8X969i9s9C9K9S9-a6adakaqaxaDaKaQaVa_b5babg9_9X9U9Q9K9y9g8Z8T8N8H8x8m8d86827-7N7z7h6-6L6D6s6f665p4J403k2E2q1J2226","9t9s9r9p9m9i9c9691939d9o9x9G9P9Xa3aaahaoavaBaHaNaTaZb3b8bebjaaa9a5a29Y9M9v9b95908U8K8A8q8j8f8b7_7P7x7f6-6U6J6y6p5K524l3F2Z2L292v2z","9y9y9x9v9t9q9m9i9d9b9k9u9E9M9Ua0a8afamatazaFaLaRaXb0b6bbbhbmakaqakaiab9_9N9w9o9j9b918S8E8w8s8p8e827O7w7e796Z6N6F635n4H3-3q3g2T3233","9E9E9D9C9A9y9w9v9r9l9s9C9L9T9-a6adakarayaEaKaQaVa_b4b9bfbkbqauaBauaralaea79U9J9F9y9n9c8W8P8L8H8y8o8b7S7v7q7c6_6V6p5I514t413S3D3C3C","9L9L9K9J9I9H9G9H9G9x9C9K9S9-a5acajaqaxaDaJaPaVa-b3b8bcbibnbtaCaNaDaAauanafa59V9Q9J9y9q9h98938_8T8J8w8c7P7L7x7f796J635v574N4n4c4b49","9S9S9S9R9R9Q9Q9P9O9J9M9T9-a5acajaqawaDaJaPaVa-b3b7bbbfbkbqbwaJaYaKaHaEauaia99V9P9N9C9y9q9e97928W8K8x8h86827Q7u7k716x695S5v4U4M4J4F","9-9-9-9-9Z9Z9Z9Z9X9V9V9_a6adajaqawaDaJaPaVa_b4b8bbbebhblbsbAaMaWaLaHaDaraga79V9T9Q9D9q9m9a948Z8P8F8u8c827-7P7z7k7f6-6L6r5_5y5w5d57","a6a6a6a6a6a6a7a7a8a7a2a7aeakaraxaDaKaQaWb0b5babebgbibibkbtbDaNaTaIaEaBaraga59X9P9J9A9q9k98908V8N8D8s8g857W7L7y7m796_6M6v6h64625A5u","afafafafafagagaialapagahanasayaEaKaQaXb1b7bcbhblbmblbkblbwbHaNaUaHaBazapafa59W9S9L9B9r9g938Z8U8L8B8r8g857W7K7y7m7a6-6M6y6k675O5P5L","anananaoaoapaparatavararavazaFaLaRaXb2b8bebkbpbrbqbobmbobBbNaMaYaGazazaqaga69W9S9N9E9r9j9c918U8L8B8r8g857W7K7z7n7b6_6O6C6q6f655_5X","awawawawaxaxayazaAaBaAayaBaGaMaSaYb2b9bfbkbobrbtbubvbubwbJbWaJaIaEayasalada59Z9R9K9C9t9l9i938V8L8BctcKdhdBdJdQ7n7c706Q6F6v6l6d6865","aFaFaFaFaGaGaHaIaJaJaIaDaGaMaSaYb3b8beblbobqbtbxbDbIbKbNbXc4ccaEaAavapajaca49Y9R9J9B9t9l9c938V8L8Bc_dhdEdMdPdVdXdWdTdSdSdSdTdT6f6d","aOaOaOaPaPaPaQaQaRaSaSaLaLaSaYb2b9bebkbqbrbsbxbHbRbZc3c6cccgclaCayatanahaaa39Y9Q9J9B9t9l9c938V8MdhdtdIdRdQdQdTdWdWdUdUdUdUdUdVdVdV","aXaXaYaYaYaZaZaZa-a-aZaVaUa-b4babebjbpbvbybBbHbTc3ccchckcocrcvczcHcQcVcZd1d5d79Q9J9B9t9l9c938W8MdydFdNdRdPdPdSdVdVdVdVdWdWdWdXdXdX","b5b5b5b5b6b6b6b6b6b6b5b3b1b5babfbjbobvbDbMbSbYc4cdclcrcvcycDcIcNcTcYd0d3d7dbdgdhdcdedodydCdEdEdEdGdJdMdOdPdPdSdUdVdWdXdXdYdYdZdZdZ","bfbfbfbfbgbgbgbgbgbfbebdb9bdbgbjbobubCbMbWc1c9cicrczcGcLcPcTcYd1d5d8dadadddidndtdsdtdzdFdIdJdJdJdLdNdOdRdUdUdTdUdVdXdZdZd-d_d_d_d_","bpbpbpbqbqbqbqbqbpbobnbkbhbkbnbpbtbBbJbTc2cbcmcycHcQcXd0d5d9dddhdkdndodpdrdvdzdBdBdCdHdLdMdMdMdOdPdSdTdWdYdXdWdWdXdZd_e0e1e1e1e2e2","bAbAbAbAbAbAbAbAbAbzbxbubqbsbwbybDbKbSc0cdcpcCcOcZd6dddidndqdudxdAdCdEdFdHdJdMdOdPdRdTdVdTdSdTdVdXdYdYdZdZdZdZdYdZe0e2e3e3e4e4e4e4","bLbLbLbLbLbLbLbLbLbKbIbFbCbBbEbIbNbUc1cdcqcFcTd4dgdqdxdCdFdJdLdOdQdSdTdUdVdXd-e1e3e4e5e5e1d_d_e0e1e2e3e3e2e2e2e1e1e3e5e6e7e7e7e7e7","bWbWbWbWbXbXbXbXbWbVbUbSbPbLbMbQbVc2cccpcDcTd8dodCdMdSdVdXdZd_e2e4e6e7e6e6e8ebegejejeiefeae6e6e6e6e7e9e9e8e9eae9e8e9eaeaebebebebeb","c6c6c6c6c6c7c7c7c6c6c5c3c0bYbWb-c4cccmczcPd6drdJdVe0e2e4e5e7e9ecefefegegeiekenesewexewesekeeedecebedeeeeeeefefefefefefefefefefefef","cicicicicicjcjcjcjcjcichcecac5c9cecjcscGcYdidHdWe4e8e9ebeceeehekemememepetevexeCeHeJeKeHeyereoekeiejekekekelelelelelekekekejejejej","cucucucucvcvcvcwcwcxcxcwcvcqchciclcncucKd1dndLd_e8ecefeiejeleneqeteueveyeDeFeHeMeQeTeVeUeKeEeAeweueteserereresesesereqepepeoeoeoeo","cGcGcGcGcHcHcIcJcJcKcLcMcOcOcLcFcDcBcBcNd3dndHdZe9efejemeoeqeseueyeCeEeHeKeMeQeVeZe_f0eZeSeOeKeJeJeMeMeJeFeBeAeAezexeweveueuetetet","cScScScTcTcUcUcVcWcYc-d0d5dgdxdmd8cYcNcPd4dmdDdTe6efeleoeretevexeCeIeLeNePeReWe_f4f6f6f1eZeWeUeUeWf3fffcf0eQeLeIeGeEeDeBeAezezeyey","d2d2d2d3d3d4d5d6d7d9dbdfdkdtdzddcYcScOcTd5dmdCdRe3efeoetewexeyeBeGeMePeSeUeWe-f5f9f9f8f5f2f1f0f0f3f8fffef6eZeUeQeNeLeJeIeHeGeFeEeE","dddedededfdfdgdidjdldodrdwdBdyd4cOcMcPcWd7dndCdRe4eieseyeAeCeCeFeJeOeTeWeZe_f2f8fbfbfaf9f7f6f6f7f9fbfdfcf8f3e_eXeUeSeQePeNeMeLeLeL","dpdpdpdpdqdrdsdtdvdxdzdDdHdMdJdecWcTcUc_dadodDdRe3eieteAeDeFeFeIeMeReXe_f1f3f5fafcfdfdfcfcfcfcfdfefffffefcf8f5f2f0eZeYeWeVeTeTeSeS","dzdzdAdAdBdBdCdEdFdHdKdNdRdYdZdvdad4d2d7dgdrdDdRe3egeseAeFeHeIeLeQeVe-f1f2f4f7fbfdfffgfgfhfhfhfifjfjfjfifhfefcf9f7f5f3f2f0e_e_e-e-","dJdKdKdKdLdLdMdNdPdRdTdWd_e6ebdOdtdldgdhdmdudFdSe3efeqeAeGeKeMePeUeZf0f2f3f6fafdfgfifjflflfmfnfnfofofofofmflfjfhfffdfcfaf9f8f7f7f6","dTdTdTdTdUdUdVdWdYdZe0e2e6eaece1dNdFdydsdtdAdKdUe4efepezeHeNePeSeXe_f2f4f6fafdfhfkfmfofpfqfsftftfufufufuftfsfqfpfnfmfkfjfifhfgfgfg","d_e0e0e0e0e1e2e2e4e5e7e9ecefehefe1dZdTdHdDdJdTe0e7egepeyeGeNeReVeZf2f4f7fafefhflfofqfsfufwfxfzfAfAfBfBfBfBfAfzfyfwfvfuftfsfrfrfqfq","e7e7e7e8e8e8e9eaebecedefeieleqesefebe8dWdOdRd-e4e8egepeyeFeMeSeXf0f4f7fafefifmfpfsfvfyfAfCfEfFfHfIfIfJfJfJfJfIfHfGfFfEfDfDfCfCfBfB","eeeeeeefefefefegeheiejekenepeveAepeiece1dWdZe3e8ebeieqeyeFeMeSeXf0f6fafdfifmfqfufxfBfDfGfIfKfMfOfPfQfRfSfSfSfSfRfRfQfPfPfOfOfNfNfN","elelelelelelelememeneoepeqesevewerelefe7e3e6eaedegelerezeGeNeTeYf1f7fefifmfrfvfzfDfGfKfNfPfSfUfWfYfZf-f_g0g0g0g0g0g0f_f_f_f-f-f-f-","eqeqeqeqeqeqeqeqerereseseteueveueseoekegeeegejenepereveBeIePeVe_f5fbfhfmfrfwfBfFfJfNfQfUfXf-g0g2g4g6g8g9gagbgbgcgcgcgcgcgcgbgbgbgb","eveveveveveveveveveveveveweweweveuerepeneneoerevexeyeAeFeMeSeYf2f9ffflfrfwfCfHfLfQfUfYf_g3g6g9gbgegggigkglgmgngogogpgpgpgpgpgpgpgp","ezezezezeyeyeyeyeyeyeyeyeyeyeyexeweveuetetevexeAeCeDeFeLeReWe-f3fbfjfpfwfCfIfNfSfXf_g3g7gbgegiglgogqgtgvgwgygzgAgBgCgDgDgEgEgEgEgE","eCeCeCeCeCeCeBeBeBeBeBeBeAeAeAeAezeyeyeyezeAeCeFeHeJeMeQeVe-f2f7fffnfufBfIfOfUfZg2g7gbgfgjgngrgugygBgDgGgIgKgMgNgPgQgRgSgSgTgTgTgT","eFeFeFeFeEeEeEeEeEeDeDeDeDeCeCeCeCeCeCeDeEeGeIeKeNeQeTeWeZf2f6fafifrfzfHfOfVf_g4gagfgjgogsgwgBgEgIgLgPgRgUgXgZg_h0h2h3h4h5h6h6h7h7","eHeHeHeHeHeHeGeGeGeFeFeFeFeFeFeFeFeFeGeHeJeLeNeQeTeWeZf1f4f7fbfhfnfwfFfOfWg0g7gcgigngsgxgBgGgKgOgSgWg-h1h4h7hahchehghihjhkhlhmhmhm","eJeJeJeJeJeIeIeIeHeHeHeHeHeHeHeHeIeJeKeLeNePeSeVeZf0f4f8fcfgfmfsfwfBfLfWg2g9gfgkgqgvgAgFgKgPgUgYh1h5h9hdhghkhnhphshuhwhyhzhAhBhChC","eLeLeLeKeKeKeKeJeJeJeJeJeJeJeJeKeLeMeNePeReUeXe_f2f6fbfffkfpfvfBfGfKfTg3gbghgngtgygEgJgOgUgZh2h6hbhghkhohshwhzhChFhIhKhMhOhPhQhRhR","eMeMeMeMeLeLeLeLeLeKeKeKeLeLeMeMeOePeReTeWeZf0f4f8fdfhfmfrfxfDfJfPfUg1gcglgrgwgCgHgMgSgXh1h6hbhghlhqhvhzhEhIhMhPhShVhYh-i0i1i2i3i4","eNeNeNeNeNeMeMeMeMeMeMeMeMeNeOePeReTeVeXe-f2f6fafefjfoftfzfFfLfRfXg1g9gigsgzgFgKgQgVg-h4h9hfhkhqhvhAhFhKhPhThXh_i3i6i9ibidifigihii","eOeOeOeOeNeNeNeNeNeNeNeOeOePeReSeUeWeZf0f3f7fbfgfkfpfvfAfGfMfSfZg3gaghgogygIgPgTgYh1h7hchihohthzhFhKhPhVh-i2i7ibifiiilioiqisiuiviv","ePePeOeOeOeOeOeOeOePePeQeReSeTeVeXe-f1f4f8fcfhflfqfwfBfHfNfUf-g4gbgigpgwgFgNgVg-h4hahfhlhrhwhChIhOhThZi3i8idiiimiqiuixiAiCiEiGiHiI","ePePePePePePePePeQeQeReSeTeUeWeYe_f2f5f9fdfhfmfrfxfCfIfOfVf_g6gcgjgqgxgEgLgSgZh4hchhhnhthzhEhKhQhWi0i6icihinisiwiBiFiIiLiOiQiSiTiT","eQeQeQeQeQeQeQeReReSeTeUeVeXeZf0f2f6fafefifnfsfyfDfJfPfWg0g7gdgkgrgygFgMgTg_h4h9hghnhvhChHhMhShYi3i9ifiliriwiBiGiLiPiSiWiYi_j0j2j2","eQeQeQeReReReReSeSeTeVeWeYe-f0f3f7fafefjfoftfyfEfKfQfWg1g7geglgsgzgGgNgUh0h8hdhghmhuhEhLhOhThZi4ibihinitiziFiKiPiUiYj0j3j6j9jajcjc","eReReReReSeSeTeTeUeVeXeZe_f1f4f7fbfffjfoftfzfEfKfRfXg1g8gfgmgsgzgGgNgUh0h7hfhkhohvhBhJhQhThZi4ibiiipiwiCiIiNiTiYj0j5j9jcjfjijkjljl","eSeSeSeSeTeTeUeVeWeXeZe_f2f5f8fbfffkfpfufzfFfLfRfXg2g9gfgmgtgAgHgOgVh0h7hehlhrhwhChHhNhThWi1iaiiiqixiEiKiPiVi-j4j8jdjhjljojqjsjtju","eSeTeTeTeUeVeVeXeYe-f0f2f5f8fcfgfkfpfufAfFfLfRfYg2g9gggngugAgHgOgVh0h7hehlhshyhFhKhPhThXh_i5ieioixiGiMiRiXj0j6jbjgjljpjsjwjyjAjBjC","eTeUeUeUeVeWeXeZe-f0f3f6f9fcfgflfpfvfAfGfMfSfYg3g9gggngugBgIgPgWh1h8hfhmhthAhHhOhWi2i6i7i8ibihiriFiRiUiYj2j7jdjijnjsjwjAjDjFjHjJjJ","eUeVeVeWeXeYeZe_f1f3f6f9fdfhflfqfvfAfGfMfSfZg3gaghgngugBgIgPgWh1h8hfhmhthAhHhOhWi2ibiiipiriqiqiwiKiUiYj1j8jejkjpjujzjDjHjKjNjPjQjR","eWeWeWeXeYe-e_f1f4f6fafdfhflfqfvfBfGfMfSfZg3gaghgogvgCgIgPgWh1h8hfhmhthAhIhPhWi2i9iiiqiBiLiLiIiIiOiTiXj4jfjljqjwjBjGjKjOjRjTjVjXjX","eXeXeYeZe-f0f2f4f7fafdfhfmfqfvfBfGfMfTfZg4gaghgogvgCgJgQgWh1h8hfhmhthAhHhPhWi1i9ihipixiHiQiXj0i_iYiYi-j5jfjpjyjEjIjMjRjUjYj-k0k1k2","eZeZe-e_f0f2f4f7fafefhfmfqfvfBfGfMfTfZg4gaghgogvgCgJgQgWh1h8hfhmhthAhHhOhVi1i8iginiviEiMiUj0jajhjaj6j5j8jgjrjFjLjOjTjXj_k3k5k7k8k9","e_e_f0f1f3f5f7fafefhfmfqfvfBfGfMfSfZg3gaghgogvgCgJgPgWh1h8hfhmhthAhHhOhVi0i7ifimiuiCiJiRiZj5jdjkjkjmjkjjjmjujHjNjSjZk3k7kakckekfkg","f1f1f2f3f5f8fafefhflfqfvfAfGfMfSfZg3gaghgogugBgIgPgWh1h8hfhlhshzhGhNhUh_i6ieilisiAiHiPiXj2jajgjmjrjyjEjCjCjCjIjMjSk1kakekikkklkmkm","f3f3f4f6f8fafefhflfqfvfAfFfLfSfYg3g9gggngugBgIgPgWh0h7hehlhshyhFhMhTh-i5icikiriyiGiNiVj0j7jejljrjxjEjLjRjYjUjQjQjVk2kbkjkrksksktkt","f5f5f7f8fbfdfhflfpfufzfFfLfRfXg2g9gfgmgtgAgHgOgVh0h6hdhkhrhxhEhLhShZi4ibiiipiwiEiLiSi-j5jcjjjqjwjCjJjQjXk4k9k2j_j-k5kekmkukykAkAkA","f7f8f9fbfdfgfkfoftfyfEfJfQfWg1g8geglgsgzgGgNgUg_h5hchjhphwhDhKhQhXi2i9iginiuiCiJiQiXj3jajhjojujBjHjOjUj_k6kckekhkfkhklkpkvkBkHkIkH","f9fafcfefgfkfnfsfxfCfIfOfVf_g6gdgkgrgygFgMgTgZh4hbhhhohvhBhIhOhVi0i7ieilisiziHiOiVj0j7jejljsjzjFjMjSjZk3k9kfklkskykAkDkBkBkGkNkOkO","fcfcfefgfjfnfrfvfBfGfMfTfZg4gbgigpgwgDgKgRgYh2h9hghmhthzhGhMhTh-i5iciiiqixiEiLiSiZj4jcjijpjwjDjJjQjWk1k7kdkjkqkxkFkNkWkVkNkMkSkUkU","fefffgfjfmfpfufzfEfKfQfXg2g9gggngugBgIgPgVh0h7hdhkhqhxhDhKhQhXi2i9iginiuiBiIiPiWj1j8jfjmjtjAjHjNjUj-k4kbkhknktkAkIkQl0l8l0kWkYk-k-","fgfhfiflfofsfxfCfHfNfUf_g5gdgkgrgygFgMgTg-h4hbhhhohuhBhHhNhUh_i5icijiqixiEiLiSi-j5jcjjjqjxjDjKjQjXk1k7kekkkqkxkDkKkSk-l5l5l6l8l6l5","fifjfkfnfqfufzfEfKfQfXg2g9gggngugCgJgQgWh1h8hehlhrhxhEhKhRhXi2i8ifimitiAiHiOiVj1j8jfjmjtjzjGjNjTj-k4kakgknktkzkFkMkSkZl2l6lcljldl9","fjfkfmfpfsfwfBfHfMfTf-g5gcgjgqgxgFgMgSgZh4hahhhnhuhAhGhNhTh-i4ibiiioiviCiKiRiYj3jajhjojvjCjIjPjWk0k6kdkjkpkvkBkHkNkTkYl1l6lblfldlc","flflfnfqftfyfDfIfOfVg0g7geglgsgAgHgOgVg_h6hdhjhphwhChIhPhVh_i6idijiqixiEiLiTi-j5jcjjjqjxjEjKjRjXk2k8kekkkqkwkCkIkOkTkYl1l5l9lblclc","flfmfofrfufzfEfJfQfWg1g8gfgngugBgIgPgWh1h8hehkhrhxhDhKhQhWi1i7ieilisiziGiNiUi_j6jdjkjrjyjFjLjSjZk3k9kfklkrkxkDkJkOkUkYl1l5l8lalblc","fmfnfpfrfvfzfEfKfQfXg2g9gggngvgCgJgQgXh2h8hfhlhrhyhEhKhQhXi1i8ifilisiziGiNiUj0j7jejljsjzjFjMjTjZk4kakgkmkskykEkJkPkUkYl1l4l7l9lblb"],ba=e=>Math.min(1,Math.max(0,e)),Oe=(e,t,o)=>e+(t-e)*o,dn=e=>ba(e)**2*(3-2*ba(e)),hn=(e,t)=>250.2408-.009*e-.0471*t-1e-4*t*t-.012*Math.max(0,Math.min(e,12)-5)**2*dn((t-9.6)/3),Et=7,xt=[[10.3,15.2],[4.3,23.9],[.3,28.2],[-4.1,29.7],[-5.6,27.2],[-8.2,19.4],[-8.9,12.1]],pn=[[11.2,15.9],[6.4,25.6],[1.4,31],[-4.45,33],[-7.4,28],[-10.1,19.8],[-10.7,12.3]],xa=4.2,{x:un,z:gn,cols:eo,rows:mn,base:vn,digits:Bt}=ln,bn=(e,t)=>(Bt.indexOf(e[2*t])*Bt.length+Bt.indexOf(e[2*t+1]))/100+vn,yt=fn.map(e=>Float32Array.from({length:eo},(t,o)=>bn(e,o)));function xn(e,t){const o=Math.min(eo-1.001,Math.max(0,e-un)),a=Math.min(mn-1.001,Math.max(0,t-gn)),n=Math.floor(o),r=Math.floor(a);return Oe(Oe(yt[r][n],yt[r][n+1],o-n),Oe(yt[r+1][n],yt[r+1][n+1],o-n),a-r)}function ya(e,t){return e.flatMap((o,a)=>a===e.length-1?[o]:Array.from({length:t[a]},(n,r)=>[Oe(o[0],e[a+1][0],r/t[a]),Oe(o[1],e[a+1][1],r/t[a])]))}(()=>{const e=xt.slice(1).map((a,n)=>Math.ceil(Math.hypot(a[0]-xt[n][0],a[1]-xt[n][1])/1.6)),t=ya(xt,e),o=ya(pn,e);return t.map((a,n)=>{const r=o[n],s=Math.hypot(r[0]-a[0],r[1]-a[1]),f=[(r[0]-a[0])/s,(r[1]-a[1])/s],c=[r[0]+.6*f[0],r[1]+.6*f[1]];return{inner:[a[0]-xa*f[0],a[1]-xa*f[1]],outer:c,top:hn(...a),street:xn(...na(...c)),edges:Array.from({length:Et},(l,i)=>[Oe(a[0],r[0],i/(Et-1)),Oe(a[1],r[1],i/(Et-1))])}})})();const wt=[[63.8,10.2],[61.5,21.7],[62.9,26.3],[64.8,25.8],[68.04,37.46],[69.35,37.7],[70.79,53],[80.05,56.45],[89.85,62.9],[94.2,70.4],[94.9,71.2],[109.4,80.9],[113.2,73.6],[98.4,64.3],[111.2,44.7],[111.78,44.72],[113,42.2],[115.5,37.7],[117.3,27.9],[104.8,26.4],[104.3,30.8],[95,30.2],[86.8,29.4],[87.03,23.22],[70.45,29.14],[68.7,21],[68.3,10.2]],Rt=[[66.8,8],[65.7,16],[65.6,23],[67.4,29.5],[70.4,34.8],[72.6,40.2],[76.8,46.8],[81,51],[84.7,55.2],[90.5,60.8],[96.6,66.6],[104,72],[114,79]],ee=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),ce=(e,t,o)=>e+(t-e)*o,ht=e=>ee(e)**2*(3-2*ee(e));function Qt(e,{x:t,z:o,cols:a,rows:n,step:r}){return(s,f)=>{const c=ee((s-t)/r,0,a-1),l=ee((f-o)/r,0,n-1),i=Math.min(Math.floor(c),a-2),d=Math.min(Math.floor(l),n-2),h=d*a+i,p=c-i,u=l-d;return p+u<=1?e[h]*(1-p-u)+e[h+1]*p+e[h+a]*u:e[h+a+1]*(p+u-1)+e[h+1]*(1-u)+e[h+a]*(1-p)}}const wa=e=>ee(e*.52-.52,-1.2,4.2);function yn(e,t,o,a){let n=1/0,r;for(let s=Math.max(1,t-4);s<=Math.min(e.length-1,t+5);s++){const f=e[s-1],c=e[s],l=c.x-f.x,i=c.z-f.z,d=ee(((o-f.x)*l+(a-f.z)*i)/Math.max(.001,l*l+i*i)),h=o-f.x-d*l,p=a-f.z-d*i,u=Math.hypot(h,p);if(u>=n)continue;n=u;const y=p*l-h*i>0?1:0,M=e.at(-1).along===0?1:0,k=ce(f.along,c.along,d),w=y===M&&k>-11&&k<40,g=f.walls?.[y],m=c.walls?.[y];r={from:u,side:y,y:ce(f.y,c.y,d),half:ce(f.half,c.half,d),wall:!w&&g&&m?[ce(g[0],m[0],d),ce(g[1],m[1],d)]:void 0}}return r}function wn(e,t,o,a){const n=[];for(const[r,s]of t){const{from:f,y:c,half:l,wall:i}=yn(r,s,o,a),d=f-l,h=i?f-i[0]-1.5:-1;i&&h>=0?e=Math.max(e,ce(i[1]-.27,e,ht((h-1)/3))):n.push(i?Math.min(e,c+wa(d)):ce(Math.min(e,c+wa(d)),e,ht((d-3)/4)))}return Math.min(e,...n)}function kn(e,t,o){const{x:a,z:n,cols:r,rows:s,step:f,heights:c,waterAbove:l,banks:i,channels:d,owner:h,index:p}=e,u=Qt(c,e),y=Qt(l,e),M=(m,x)=>Math.min(s-2,Math.floor((x-n)/f))*r+Math.min(r-2,Math.floor((m-a)/f)),k=(m,x)=>i[M(m,x)]===1;return{ground:(m,x)=>{if(!o(m,x))return t(m,x);const S=u(m,x);if(!k(m,x))return S;const L=new Map,v=M(m,x);for(const F of[v,v+1,v+r,v+r+1])h[F]&&L.set(d[h[F]-1],p[F]);return wn(S,L,m,x)},floor:(m,x)=>{if(!o(m,x))return-1/0;const S=y(m,x);return S>0?u(m,x)+S:-1/0},bank:k}}const ge=Math.PI/180,Mn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function zn(e,t){if(!(e>=0&&e<=84&&t>=12&&t<=18))return null;const o=1/298.257223563,a=Math.sqrt(o*(2-o)),n=o/(2-o),r=.9996*6378137/(1+n)*(1+n**2/4+n**4/64),s=[n/2-2*n**2/3+5*n**3/16+41*n**4/180,13*n**2/48-3*n**3/5+557*n**4/1440,61*n**3/240-103*n**4/140,49561*n**4/161280],f=e*ge,c=(t-15)*ge,l=Math.asinh(Math.tan(f))-a*Math.atanh(a*Math.sin(f)),i=Math.atan(Math.sinh(l)),d=Math.atanh(Math.cos(i)*Math.sin(c)),h=Math.asin(Math.sin(i)*Math.cosh(d));let p=d,u=h;for(let k=0;k<s.length;k++){const w=2*(k+1);p+=s[k]*Math.cos(w*h)*Math.sinh(w*d),u+=s[k]*Math.sin(w*h)*Math.cosh(w*d)}const y=5e5+r*p-608550,M=4349660-r*u;return Me(Fe,y,M)?{x:y,z:M}:null}function Sn(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}const jn=new Map,ka=32,Cn=`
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
`,jt={tiles:`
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
    #endif`};new Lt(.5,.37,.28);Se("intemperie",(e,t)=>{e.onBeforeCompile=o=>{o.vertexShader=`varying vec3 vSpot;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`),t==="plaster"&&(o.uniforms.patina=pe("patina")),o.fragmentShader=`uniform sampler2D patina;
`+Cn+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+jt[t])},e.customProgramCacheKey=()=>"weather-"+t});const Dt=64;Se("celle",(e,t)=>{const o=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{o.call(e,n,r),t&&(n.uniforms.historic=pe("plaster"),n.uniforms.patina=pe("patina"),n.fragmentShader=`uniform sampler2D historic;
`+n.fragmentShader.replace(jt.render,`if (vMapUv.y<4.) { ${jt.plaster}
        } else { ${jt.render} }`)),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        ${t?`if (vMapUv.y<4.) {
          vec2 plasterUv=vMapUv;
          if (plasterUv.x<0.) {
            float firstPlain=floor(-plasterUv.x/${ka}.)-1.;
            plasterUv.x=mod(-plasterUv.x,${ka}.)-.5;
            vec2 wall=vec2(.02,.895)+.085*fract(8.*plasterUv);
            vec2 texel=8.*(1.-plasterUv.y)>=firstPlain?wall:plasterUv;
            diffuseColor*=textureGrad(historic,texel,dFdx(plasterUv),dFdy(plasterUv));
          } else diffuseColor*=texture2D(historic,plasterUv);
        } else`:""} {
        float atlasRow=floor(vMapUv.y/32.), down=vMapUv.y-atlasRow*32., u=vMapUv.x;
        // Negative u carries the distance to the threshold, in fractions of a storey.
        float code=u<0. ? ceil(-u/${Dt}.) : 0.;
        u+=code*${Dt}.;
        float column=u+floor(down)*4., scaleV=1.;
        float entrance=floor(atlasRow/8.);
        atlasRow=mod(atlasRow,8.);
        if (entrance>.5 && down>=24.) {
          atlasRow=7.;
          column=entrance<1.5?mod(u,4.):2.*entrance+mod(u,2.);
          down-=24.;
          float foot=code>0.?(code-1.)/${Dt}.:1., head=max(0.,foot-1.);
          if (foot==0. || down<head || down>foot) {
            atlasRow=6.;
            column=.5;
            down=.5;
          } else {
            scaleV=1./(foot-head);
            down=(down-head)*scaleV;
          }
          down=min(down,.985);
        }
        vec2 cell=vec2(column/8.,1.-(atlasRow+fract(down))/8.);
        vec2 per=vec2(.125,-.125*scaleV);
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
      }`)};const a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+(t?"-mixed-cells":"-cells")});function Pn(e,t){return jn.set(e,t),pe(e).value=t,t}function An(e){const t=new Worker(new URL(""+new URL("lettore-D_7YJnVe.js",import.meta.url).href,import.meta.url),{type:"module"}),o=new Map,a={bytes:0};let n=0;t.onmessage=({data:{id:s,content:f,bytes:c,error:l}})=>{const{resolve:i,reject:d}=o.get(s);o.delete(s),a.bytes+=c??0,f?i(f):d(new Error(l))},t.onerror=s=>{for(const{reject:f}of o.values())f(new Error("Lettura dei blocchi interrotta · "+s.message));o.clear()};const r=(s,f)=>new Promise((c,l)=>{const i=++n;o.set(i,{resolve:c,reject:l}),t.postMessage({id:i,url:e+s,plain:f})});return{total:a,read:s=>r(s),plain:s=>r(s,!0)}}const Tn={MeshLambertMaterial:Na,MeshPhongMaterial:ko,MeshBasicMaterial:wo,LineBasicMaterial:yo};async function qn(e,t,o){return Promise.all(e.map(async({picture:a,photo:n,file:r,raw:s,name:f,settings:c,repeat:l})=>{const i=a?await t(a):r?await o(r):s?new Ua(Uint8Array.from(atob(s.data),d=>d.charCodeAt(0)),s.width,s.height):new Oa;return Object.assign(i,c),l&&i.repeat.set(...l),s&&(i.needsUpdate=!0),f&&Pn(f,i),n?null:i}))}function _n({materials:e},t,o,a){return e.map(({type:n,params:r,maps:s,recipe:f})=>{const c=new Tn[n];for(const[l,i]of Object.entries(r)){const d=c[l];d instanceof Lt||d instanceof ot?d.fromArray(i):c[l]=i}for(const[l,i]of Object.entries(s))c[l]=t[i]??o(a[i].photo);return f?rn(c,f):c})}const rt=e=>(e.onUpload(()=>{e.array=null}),e);function Ln({streams:e},t,o){const a={};for(const[n,r]of Object.entries(t)){const[s,f]=n.split(":"),c=e[n],l=Number(f)/c.BYTES_PER_ELEMENT,i=c.subarray(r*l,(r+o)*l);if(c instanceof Float32Array)a[s]=rt(new ta(i,l));else{const d=rt(new zo(i,l));a[s]=new nt(d,3,0,!0),s==="position"&&(a.fine=new nt(d,2,2,!0))}}return a}function Fn(e,t,o){const{header:{materials:a,geometries:n,meshes:r,common:s=[]},streams:f}=e,c=new Map,l=({geometry:i,index:[d,h,p]})=>{const{at:u,count:y,sphere:M}=n[i],k=JSON.stringify(u),w=new Ka;c.has(k)||c.set(k,Ln(e,u,y));for(const[g,m]of Object.entries(c.get(k)))w.setAttribute(g,m);return w.setIndex(rt(new ta(f[d].subarray(h,h+p),1))),w.boundingSphere=new Gt(new ne(...M),M[3]),w};return o.push(...s.map(l)),r.map(i=>{const{name:d,material:h,matrix:p,flags:u,order:y,instances:M}=i,k=i.shared?o[i.geometry]:l(i),w=t.get(a[h]);let g;if(M){const m=new aa(k,w,0),{count:x,at:S,tint:L,sphere:v,box:F}=M;m.count=x,m.instanceMatrix=rt(new Kt(f["instances:64"].subarray(16*S,16*(S+x)),16)),L!==void 0&&(m.instanceColor=rt(new Kt(f["tints:12"].subarray(3*L,3*(L+x)),3))),m.boundingSphere=new Gt(new ne(...v),v[3]),m.boundingBox=new Xa(new ne(...F),new ne(...F.slice(3))),g=m}else g=u&on?new Ga(k,w):new mt(k,w);return d&&(g.name=d),g.castShadow=!!(u&tn),g.receiveShadow=!!(u&an),g.renderOrder=y??0,p.length===4?g.matrix.makeScale(p[3],p[3],p[3]).setPosition(p[0],p[1],p[2]):g.matrix.fromArray(p),g.matrixAutoUpdate=!1,g.matrixWorld.copy(g.matrix),g.visible=!1,g})}const In=({lights:e})=>e.map(({color:t,intensity:o,distance:a,decay:n,at:r})=>{const s=new Mo(new Lt(...t),o,a,n);return s.position.set(...r),s});function En({programs:e},t){const o=new Ha;for(const{material:a,attributes:n,instanced:r,tinted:s,shaded:f,casts:c}of e){const l=new Ka;for(const[d,h]of n)l.setAttribute(d,new ta(new Float32Array(3*h),h));const i=r?new aa(l,t[a],1):t[a].type.startsWith("Line")?new Ga(l,t[a]):new mt(l,t[a]);s&&(i.instanceColor=new Kt(new Float32Array(3),3)),i.receiveShadow=!!f,i.castShadow=!!c,i.frustumCulled=!1,o.add(i)}return o}const Wt=e=>new Xa(new ne(e[0],e[1],e[2]),new ne(e[3],e[4],e[5]));class Bn{failures=0;bytes=0;pages;present;state;retry;missed;away;slack;zones;near;common=[];boxes;lit=new Set;arrivals=0;partial=!1;drawn=-1/0;coming=0;eye=new ne(1/0,0,0);scene;index;materials;gates;read;reach;constructor(t,o,a,n,r){this.scene=t,this.index=o,this.read=n,this.reach=r;const{blocks:s,gates:f}=o;this.materials=new Map(o.materials.map(({id:c},l)=>[c,a[l]])),this.gates=new Map(f.map((c,l)=>[en(c),l])),this.present=s.map(()=>[]),this.state=s.map(()=>"absent"),this.retry=s.map(()=>0),this.missed=s.map(()=>0),this.away=new Float32Array(s.length),this.slack=new Float32Array(s.length),this.near=new Uint8Array(f.length),this.zones=f.map(({zone:c})=>c.length===4?new Gt(new ne(...c),c[3]):Wt(c)),this.boxes=s.map(c=>c.cast?Wt(c.box):null)}async open(t){this.state[0]="coming",this.place(0,await t)}get loaded(){return this.state.filter(t=>t==="here").length}get pending(){return this.missing(1/0)+(this.pages?.pending??0)}missing(t){return this.wanted().filter(o=>this.state[o]!=="here"&&!this.retry[o]&&(t===1/0||this.slack[o]<0&&this.away[o]<t)).length}wanted(){const t=[];for(let o=1;o<this.state.length;o++)(this.lit.has(o)||this.slack[o]<this.reach.ask)&&t.push(o);return t}update(t){this.eye.copy(t),this.slack.fill(1/0),this.away.fill(1/0);const{gates:o}=this.index;for(let a=0;a<o.length;a++){const n=this.zones[a].distanceToPoint(t),{at:r,blocks:s}=o[a];for(const f of s)this.away[f]=Math.min(this.away[f],n),this.slack[f]=Math.min(this.slack[f],n-r)}this.fetch();for(let a=1;a<this.state.length;a++)this.state[a]==="here"&&this.slack[a]>this.reach.drop&&!this.lit.has(a)&&this.drop(a);this.pages?.update(t,a=>this.state[a]==="here")}fetch(){const t=performance.now(),o=this.wanted().filter(n=>this.state[n]==="absent"&&this.retry[n]<=t),a=n=>this.slack[n]<0?this.away[n]:this.slack[n]<this.reach.ask?1e4+this.slack[n]:1e5;o.sort((n,r)=>a(n)-a(r));for(const n of o){if(this.coming>=10)break;this.ask(n)}}async ask(t){this.state[t]="coming",this.coming++;try{const o=await this.read(this.index.blocks[t].file);this.place(t,o),this.retry[t]=this.missed[t]=this.failures=0}catch(o){console.warn(o instanceof Error?o.message:o),this.failures++,this.state[t]="absent",this.retry[t]=performance.now()+15e3*2**Math.min(this.missed[t]++,4)}finally{this.coming--}this.fetch()}place(t,o){const a=Fn(o,this.materials,this.common),n=o.header.gates.map(r=>this.gates.get(r)+1);this.present[t]=a.map((r,s)=>{const{gates:f,flags:c,box:l}=o.header.meshes[s];return this.scene.add(r),{mesh:r,gates:f.map(i=>Math.sign(i)*n[Math.abs(i)-1]),hidden:!!(c&nn),box:r.castShadow&&l?Wt(l):void 0}}),this.state[t]="here",this.bytes+=this.index.blocks[t].bytes,this.present[t].some(r=>r.box)&&this.arrivals++}drop(t){const o=new Set(this.common);for(const{mesh:a}of this.present[t]){a.removeFromParent();const{geometry:n}=a;o.has(n)||n.dispose(),a instanceof aa&&a.dispose()}this.present[t]=[],this.state[t]="absent",this.bytes-=this.index.blocks[t].bytes}shine(t){this.lit.clear(),this.boxes.forEach((o,a)=>{o&&t.intersectsBox(o)&&this.lit.add(a)}),this.eye.x<1/0&&this.update(this.eye)}lacking(){return[...this.lit].some(t=>this.state[t]!=="here"&&!this.retry[t])}stale(t,o){return!this.arrivals||this.lacking()?!1:this.partial||t-this.drawn>(o?500:5e3)}cast(t){this.arrivals=0,this.partial=this.lacking(),this.drawn=performance.now();for(const o of this.present)for(const{mesh:a,box:n}of o)a.visible=a.castShadow=!!n&&t.intersectsBox(n)}seen(t){const{gates:o}=this.index;for(let a=0;a<o.length;a++)this.near[a]=Number(this.zones[a].distanceToPoint(t)<o[a].at&&o[a].blocks.every(n=>this.state[n]==="here"));for(const a of this.present)for(const{mesh:n,gates:r,hidden:s}of a)n.visible=!s&&r.every(f=>f>0?this.near[f-1]===1:this.near[-f-1]===0)}async settled(t=1/0,o){const a=this.missing(t);for(let n=a;n>0;n=this.missing(t))o?.(1-n/a),await new Promise(r=>setTimeout(r,15));this.pages?.update(this.eye,n=>this.state[n]==="here")}}const Ma=-1353.9,za=-2248.4,to=106,Sa=110,ao=Math.PI/180,ja=Math.sin(to*ao),Ca=Math.cos(to*ao),Rn=[252.97,252.54,251.71,250.7,249.53,248.35,247.18,246,244.71,243.77],oo=[253.02,252.88,252.68,252.28,251.8,251.25,250.65,250.1,249.6,249.12,248.5],Dn=[256.6,257,257.7,257.6,257.55,257.35,256.4],Xe=13,no=68,At=(e,t)=>{const o=Math.max(0,Math.min(t/12,e.length-1.0001)),a=Math.floor(o);return ce(e[a],e[a+1],o-a)},Wn=e=>At(Rn,e),io=(e,t)=>[(e-Ma)*ja-(t-za)*Ca,(e-Ma)*Ca+(t-za)*ja],kt=(e,t,o,a)=>ht(Math.min(1,Math.max(0,Math.min(e-t,o-e)/a)));function Vn(e){return(t,o)=>{const[a,n]=io(t,o);if(a<-8||a>124||n<-17||n>22)return e(t,o);const r=e(t,o);return n<Xe?ce(r,At(oo,a),kt(a,-8,124,8)*kt(n,-17,Xe+4,4)):ce(r,At(Dn,a),kt(a,-8,no+6,6)*kt(n,Xe-5,22,5))}}function Un(e){const t=Wn,o=(r,s,f)=>{const[c,l]=io(r,s);return c>=0&&c<=(f?Sa+6:Sa)&&Math.abs(l)<(f?10:4)?t(c)-(f?.45:0):f&&c>-6&&c<no+4&&l>=Xe-1&&l<Xe+4?l<Xe+2.4?Math.min(e(r,s),At(oo,c)-.3):e(r,s)-.3:e(r,s)};return{terrain:(r,s)=>o(r,s,!0),floor:(r,s)=>o(r,s,!1),bed:t}}function On(e){return t=>{if(t<=e[0][0])return e[0][1];for(let o=1;o<e.length;o++){if(t>e[o][0])continue;const[a,n]=e[o-1],[r,s]=e[o];return n+(s-n)*(t-a)/(r-a)}return e[e.length-1][1]}}function Nn(e,t,o){let a=0,n=1/0,r=0,s=0;for(let f=1;f<e.length;f++){const c=e[f-1],l=Math.hypot(e[f][0]-c[0],e[f][1]-c[1]),i=(e[f][0]-c[0])/l,d=(e[f][1]-c[1])/l,h=(t-c[0])*i+(o-c[1])*d,p=(o-c[1])*i-(t-c[0])*d,u=Math.max(f>1?-h:0,f<e.length-1?h-l:0,0),y=Math.hypot(p,u);y<n&&(n=y,r=a+Math.max(f>1?0:h,Math.min(f<e.length-1?l:h,h)),s=p),a+=l}return{s:r,t:s}}function Hn({axis:e,w:t,length:o,start:a,end:n,ya:r,yb:s,ha:f,hb:c,profile:l},i,d){const{s:h,t:p}=Nn(e,i,d);return h<-a||h>o+n||Math.abs(p)>t/2-.45?-1/0:h<0?r+(f-r)*(-h/a):h>o?s+(c-s)*((h-o)/n):l(h)}function Kn(e){return(t,o)=>{let a=-1/0;for(const n of e)a=Math.max(a,Hn(n,t,o));return a}}function Gn({inside:e,blocked:t,deck:o,floor:a,ground:n,banks:r,trunk:s,steps:f,sidewalk:c}){return(l,i)=>{if(!e(l,i)||t(l,i)>-1/0)return-1/0;const d=o(l,i);if(d>-1/0)return d;const h=a(l,i);if(r(l,i)>-1/0||h>n(l,i)+.01||s(l,i))return-1/0;const p=f(l,i);return p<=h&&Math.hypot(a(l+.2,i)-h,a(l,i+.2)-h)>.16?-1/0:Math.max(h,p,c(l,i))}}const Xn=1,Ee=["plain","overhead","tread","barrier","furniture","posts"],Pa=[3,1,5,9,2,2],Qn=["terrain","riverbed","water",...Ee,"holes","rasters","trunks","pavements","decks"],Jn=[!1,!1,!1,!0,!0,!0],Yn=[1,2,3,4,6,8,10,13,17,22,30,40,60,90],Zn=Uint8Array.from({length:1021},(e,t)=>1+Yn.filter(o=>t>=o).length),qe=-32768,ia=[32,8,8],$n=32767,ei=.25,ti=.01;class te{constructor(t){this.b=t}p=0;get done(){return this.p>=this.b.length}byte(){return this.b[this.p++]}varint(){let t=0,o=1,a;for(;(a=this.b[this.p++])>127;)t+=(a&127)*o,o*=128;return t+a*o}zig(){const t=this.varint();return t%2?-(t+1)/2:t/2}}function Aa(e){const t=new te(e),o=t.varint(),a=Array.from({length:o},()=>t.varint());let n=t.p;return a.map(r=>e.subarray(n,n+=r))}class ze{constructor(t,o,a){this.lo=t,this.hi=o,this.overflow=a}static of(t,o,a){return new ze(new te(t),new te(o),a)}next(){const t=this.lo.byte()|this.hi.byte()<<8,o=t>=65280?this.overflow.varint():t;return o%2?-(o+1)/2:o/2}}const Vt=18,Ut=20;function ai(e,t,o,a){const{cols:n,rows:r}=e,s=n+4,f=new te(a[0]),c=a[1],l=new Int16Array(s*(r+2)).fill(qe),i=new Uint8Array(s*(r+2)),d=new Float32Array(n*r),h=new te(a[2]),p=new te(a[3]),[u,y,M,k,w]=t,g=[],m=[];let x=0,S=-1,L=0,v=h.done?-1:h.varint(),F=0,B=0,A=0;for(let T=0;T<r;T++){x+=f.zig(),S+=f.zig(),g.push(x),m.push(S);const _=(T+2)*s+2;for(let Q=x;Q<=S;Q++){const j=_+Q,q=l[j-1],G=l[j-s],R=l[j-s-1],z=l[j-s+1],W=l[j-2],V=l[j-2*s];let H=0,U;for(q>qe&&G>qe&&R>qe&&z>qe&&W>qe&&V>qe?(H=Zn[i[j-1]+i[j-s]+i[j-s+1]+i[j-2]],U=q+(u*(G-q)+y*(R-q)+M*(z-q)+k*(W-q)+w*(V-q)+32>>6)):U=q>qe?q:G>qe?G:0;A<=24;)B|=c[F++]<<24-A,A+=8;const P=Math.clz32(~B);let I;if(P<Vt){const N=o[H];B<<=P+1,I=P<<N|(N?B>>>32-N:0),B<<=N,A-=P+1+N}else{for(B<<=Vt,A-=Vt;A<=24;)B|=c[F++]<<24-A,A+=8;I=B>>>32-Ut,B<<=Ut,A-=Ut}const b=I>>>1^-(I&1);l[j]=U+b,i[j]=Math.min(255,Math.abs(b));let D=0;L++===v&&(D=p.zig(),v=h.done?-1:v+1+h.varint()),d[T*n+Q]=(l[j]*100+D)/1e3}}const E=g.map((T,_)=>T<=m[_]),X=T=>{for(let _=0;;_++){if(T-_>=0&&E[T-_])return T-_;if(T+_<r&&E[T+_])return T+_}};for(let T=0;T<r;T++){const _=X(T);_!==T?d.copyWithin(T*n,_*n,_*n+n):(d.fill(d[T*n+g[T]],T*n,T*n+g[T]),d.fill(d[T*n+m[T]],T*n+m[T]+1,T*n+n))}return d}function oi(e,t){const o=Int32Array.from(e.flatMap(n=>[n,n+1,n+t,n+t+1])).sort(),a=[];for(const n of o)n!==a.at(-1)&&a.push(n);return a}function ni(e,t){const{cols:o,rows:a}=e,n=new te(t[0]),r=new te(t[1]),s=new te(t[2]),f=new Uint8Array(o*a),c=new Uint8Array(o*a),l=new Uint16Array(o*a),i=[];let d=-1;for(;!n.done;)d+=1+n.varint(),f[d]=1,i.push(d);let h=0;for(const L of oi(i,o)){const v=r.varint();c[L]=v,v&&(l[L]=h=h+s.zig())}const[p,u,y,M,k,w,g,m,x]=t.slice(3).map(L=>new te(L)),S=[];for(let L=p.varint();L>0;L--){const v=p.varint(),F=p.zig()/1e3,B=Object.assign(new Array(v),{weirs:[]});let A=0,E=0,X=0,T=0,_=0,Q=0,j=0,q=0,G=0,R=0;for(let z=p.varint();z>0;z--){const W=R+p.varint(),V=p.varint();R=W+V;for(let H=W;H<R;H++){A+=u.zig(),E+=y.zig(),X+=M.zig(),T+=k.zig(),_+=w.zig();const U=g.varint(),P=[void 0,void 0];U&1&&(Q+=m.zig(),j+=x.zig(),P[0]=[Q/1e3,j/1e3]),U&2&&(q+=m.zig(),G+=x.zig(),P[1]=[q/1e3,G/1e3]),B[H]={x:A/1e3,z:E/1e3,y:X/1e3,half:T/1e3,along:_/1e3,walls:P}}}B[v-1]||(B[v-1]={x:0,z:0,y:0,half:0,along:F}),S.push(B)}return{banks:f,owner:c,index:l,channels:S}}function ii(e,t){const o=new Float32Array(e.cols*e.rows),a=new te(t[0]),n=new te(t[1]);let r=-1,s=0;for(;!a.done;)r+=1+a.varint(),s+=n.zig(),o[r]=s/1e3;return o}function ri(e,t){const{grid:o}=e,a=ai(o,e.weights,e.rice,t[0]),n={...o,heights:a,waterAbove:ii(o,t[2]),...ni(o,t[1])},r=o.x+(o.cols-1)*o.step,s=o.z+(o.rows-1)*o.step,f=kn(n,(l,i)=>f.ground(ee(l,o.x,r),ee(i,o.z,s)),(l,i)=>l>=o.x&&l<=r&&i>=o.z&&i<=s),c=Un(Vn(f.ground)).floor;return{lattice:n,survey:f,ground:c,floor:((l,i)=>Math.max(c(l,i),f.floor(l,i)))}}function Ta(e,t,o){const a=new te(e[0]),n=new te(e[1]),r=new te(e[6]),s=ze.of(e[2],e[3],r),f=ze.of(e[4],e[5],r),c=new Int32Array(t+1);let l=new Int32Array(1024),i=new Int32Array(1024),d=0,h=0,p=0,u=0;for(let y=0;y<t;y++){const M=a.varint();if(c[y]=d,d+M>l.length){const k=new Int32Array(Math.max(l.length*2,d+M)),w=new Int32Array(k.length);k.set(l),w.set(i),l=k,i=w}for(let k=0;k<M;k++,d++){const w=n.varint();if(w){l[d]=l[d-w],i[d]=i[d-w];continue}const g=k===0?s:f,m=g.next(),x=g.next();k===0?(l[d]=h+m,i[d]=p+x):o&&k===3?(l[d]=l[d-3]+l[d-1]-l[d-2]+m,i[d]=i[d-3]+i[d-1]-i[d-2]+x):o&&k<3&&c[y]-u>k?(l[d]=l[d-1]+l[u+k]-l[u+k-1]+m,i[d]=i[d-1]+i[u+k]-i[u+k-1]+x):(l[d]=l[d-1]+m,i[d]=i[d-1]+x)}u=c[y],h=l[u],p=i[u]}return c[t]=d,{start:c,xs:l.subarray(0,d),zs:i.subarray(0,d)}}function si({x:e,z:t,r:o,cols:a,rows:n,nearest:r,heights:s},f,c){const l=ee((f-e)/o,0,a-1),i=ee((c-t)/o,0,n-1);if(r){const k=s[Math.round(i)*a+Math.round(l)];return k===k?k:-1/0}const d=Math.min(Math.floor(l),a-2),h=Math.min(Math.floor(i),n-2),p=h*a+d,u=l-d,y=i-h,M=u+y<=1?s[p]*(1-u-y)+s[p+1]*u+s[p+a]*y:s[p+a+1]*(u+y-1)+s[p+1]*(1-y)+s[p+a]*(1-u);return M===M?M:-1/0}function ci(e,t){const o=t-1&7,a=t-1>>3===1,n=2**o/32,r=e[0]/100,s=e[1]/100;return{x:r,z:s,r:n,nearest:a,cols:Math.ceil((e[2]/100-r)/n)+1,rows:Math.ceil((e[3]/100-s)/n)+1}}function li(e,t){const o=Ee.map(j=>e.counts[j]),a=o.reduce((j,q)=>j+q,0),n=new Float64Array(a),r=new Uint8Array(a),s=new Float64Array(4*a),f=new Int32Array(a+1),c=new Uint8Array(a),l=Ee.map((j,q)=>Ta(t[q],o[q],Jn[q])),i=Ta(t[Ee.length],e.counts.holes,!1),d=l.reduce((j,q)=>j+q.xs.length,0),h=new Float64Array(d+i.xs.length),p=new Float64Array(h.length);for(let j=0;j<i.xs.length;j++)h[d+j]=i.xs[j]/100,p[d+j]=i.zs[j]/100;const u=new Map;let y=0,M=0,k=0;Ee.forEach((j,q)=>{const{xs:G,zs:R,start:z}=l[q],W=t[q],V=ze.of(W[7],W[8],new te(W[9])),H=new te(W[10]),U=new te(W[11]);let P=0;for(let I=0;I<o[q];I++,y++){f[y]=M;let b=G[z[I]],D=R[z[I]],N=b,$=D;for(let O=z[I];O<z[I+1];O++,M++){const Y=G[O],ae=R[O];h[M]=Y/100,p[M]=ae/100,Y<b?b=Y:Y>N&&(N=Y),ae<D?D=ae:ae>$&&($=ae)}s[4*y]=b/100,s[4*y+1]=D/100,s[4*y+2]=N/100,s[4*y+3]=$/100,Pa[q]&5&&(n[y]=(P+=V.next())/100),r[y]=Pa[q];for(let O=H.varint();O>0;O--,k++){const Y=u.get(y)??[];Y.push([d+i.start[k],d+i.start[k+1]]),u.set(y,Y)}q===2&&(c[y]=U.varint())}}),f[a]=M;let w;const g=()=>{const j=new Array(a),q=t[Ee.length+1][0],G=new te(t[Ee.length+1][1]);let R=0;for(let z=0;z<a;z++){if(!c[z])continue;const W=ci([0,1,2,3].map(b=>Math.round(s[4*z+b]*100)),c[z]),{cols:V,rows:H}=W,U=new Float32Array(V*H),P=new Int32Array(U.length),I=n[z];for(let b=0,D=0;b<H;b++)for(let N=0;N<V;N++,D++){let $=q[R++];$===255&&($=G.varint()),P[D]=(N>0&&b>0?P[D-1]+P[D-V]-P[D-V-1]:N>0?P[D-1]:b>0?P[D-V]:0)+($>>>1^-($&1)),U[D]=P[D]===$n?NaN:I-P[D]/100}j[z]={...W,heights:U}}return w=j},{x:m,z:x,cols:S,rows:L,step:v}=e.grid,F=ia[0],B=Math.ceil((S-1)*v/F)+1,A=Math.ceil((L-1)*v/F)+1,E=new Int32Array(B*A+1),X=j=>{for(let q=0;q<a;q++){const G=Math.max(0,Math.floor((s[4*q]-1.3-m)/F)),R=Math.min(B-1,Math.floor((s[4*q+2]+1.3-m)/F)),z=Math.max(0,Math.floor((s[4*q+1]-1.3-x)/F)),W=Math.min(A-1,Math.floor((s[4*q+3]+1.3-x)/F));for(let V=z;V<=W;V++)for(let H=G;H<=R;H++)j(q,V*B+H)}};X((j,q)=>E[q+1]++);for(let j=0;j<B*A;j++)E[j+1]+=E[j];const T=new Int32Array(E[B*A]),_=E.slice(0,B*A);X((j,q)=>{T[_[q]++]=j});function Q(j,q,G,R,z){let W=!1;for(let V=j,H=q-1;V<q;H=V++){const U=h[H],P=p[H],I=h[V],b=p[V];P>R!=b>R&&G<(I-U)*(R-P)/(b-P)+U&&(W=!W);const D=I-U,N=b-P,$=ee(((G-U)*D+(R-P)*N)/(D*D+N*N||1));if((G-U-$*D)**2+(R-P-$*N)**2<z**2)return z>0}return W}return(j,q,G,R,z=!1)=>{const W=Math.floor((j-m)/F),V=Math.floor((q-x)/F);if(W<0||V<0||W>=B||V>=A)return-1/0;const H=z?w??g():void 0;let U=-1/0;for(let P=E[V*B+W];P<E[V*B+W+1];P++){const I=T[P];if(!(r[I]&G)||j<s[4*I]-R||j>s[4*I+2]+R||q<s[4*I+1]-R||q>s[4*I+3]+R)continue;const b=H?.[I],D=b?si(b,j,q):n[I];D>U&&Q(f[I],f[I+1],j,q,R)&&!u.get(I)?.some(([N,$])=>Q(N,$,j,q,-R))&&(U=D)}return U}}function fi(e,t){const o=e.counts.trunks,a=new Float64Array(o),n=new Float64Array(o),r=new Float64Array(o),s=new te(t[2]),f=ze.of(t[0],t[1],s),c=ze.of(t[3],t[4],s),l=new te(t[5]),i=new te(t[6]),d=new te(t[7]);let h=0,p=0,u=0,y=i.done?-1:i.varint();for(let E=0;E<o;E++){h+=f.next(),p+=c.next(),u+=l.zig();let X=0,T=0;E===y&&(X=d.zig(),T=d.zig(),y=i.done?-1:y+1+i.varint()),a[E]=(h*10+X)/100,n[E]=(p*10+T)/100,r[E]=u/2}const{x:M,z:k,cols:w,rows:g,step:m}=e.grid,x=ia[1],S=Math.ceil((w-1)*m/x)+1,L=Math.ceil((g-1)*m/x)+1,v=new Int32Array(S*L+1),F=new Int32Array(o);for(let E=0;E<o;E++)F[E]=Math.floor((n[E]-k)/x)*S+Math.floor((a[E]-M)/x),v[F[E]+1]++;for(let E=0;E<S*L;E++)v[E+1]+=v[E];const B=new Int32Array(o),A=v.slice(0,S*L);for(let E=0;E<o;E++)B[A[F[E]]++]=E;return(E,X)=>{const T=Math.floor((E-M)/x),_=Math.floor((X-k)/x);for(let Q=Math.max(0,_-1);Q<=Math.min(L-1,_+1);Q++)for(let j=Math.max(0,T-1);j<=Math.min(S-1,T+1);j++)for(let q=v[Q*S+j];q<v[Q*S+j+1];q++){const G=B[q];if((E-a[G])**2+(X-n[G])**2<(.29+.024*r[G])**2)return!0}return!1}}function di(e,t,o){const a=e.counts.sections,{x:n,z:r,cols:s,rows:f,step:c}=e.grid,l=Qt(t,e.grid),i=new te(o[0]),d=new te(o[3]),h=new te(o[8]),p=ze.of(o[1],o[2],d),u=ze.of(o[4],o[5],d),y=ze.of(o[6],o[7],h),M=ze.of(o[9],o[10],h),k=[new te(o[11]),new te(o[12]),new te(o[13])],w=new Float64Array(2*a),g=new Float64Array(2*a),m=new Float64Array(2*a),x=new Float64Array(3*a),S=new Uint8Array(a);let L=0,v=0,F=0,B=0,A=0;for(;A<a;)for(let R=i.varint(),z=0;z<R;z++,A++){L+=p.next(),v+=u.next(),F+=y.next(),B+=M.next(),S[A]=z>0?1:0;const W=L/100,V=v/100,H=(L+F)/100,U=(v+B)/100,P=Math.min(ei/Math.hypot(H-W,U-V),.5),I=ce(W,H,P),b=ce(V,U,P);w[2*A]=W,w[2*A+1]=V,g[2*A]=I,g[2*A+1]=b,m[2*A]=H,m[2*A+1]=U,x[3*A]=l(W,V)+k[0].zig()/100,x[3*A+1]=l(I,b)+k[1].zig()/100,x[3*A+2]=l(H,U)+k[2].zig()/100}const E=ia[2],X=Math.ceil((s-1)*c/E)+1,T=Math.ceil((f-1)*c/E)+1,_=new Int32Array(X*T+1),Q=R=>{for(let z=1;z<a;z++){if(!S[z])continue;const W=Math.floor((Math.min(w[2*z-2],g[2*z-2],m[2*z-2],w[2*z],g[2*z],m[2*z])-n)/E),V=Math.floor((Math.max(w[2*z-2],g[2*z-2],m[2*z-2],w[2*z],g[2*z],m[2*z])-n)/E),H=Math.floor((Math.min(w[2*z-1],g[2*z-1],m[2*z-1],w[2*z+1],g[2*z+1],m[2*z+1])-r)/E),U=Math.floor((Math.max(w[2*z-1],g[2*z-1],m[2*z-1],w[2*z+1],g[2*z+1],m[2*z+1])-r)/E);for(let P=H;P<=U;P++)for(let I=W;I<=V;I++)R(z,P*X+I)}};Q((R,z)=>_[z+1]++);for(let R=0;R<X*T;R++)_[R+1]+=_[R];const j=new Int32Array(_[X*T]),q=_.slice(0,X*T);Q((R,z)=>{j[q[z]++]=R});const G=(R,z,W,V,H,U,P,I,b,D,N)=>{const $=(I-N)*(W-b)+(b-U)*(H-N);if(!$)return-1/0;const O=((I-N)*(R-b)+(b-U)*(z-N))/$,Y=((N-H)*(R-b)+(W-b)*(z-N))/$;return O>=-1e-6&&Y>=-1e-6&&O+Y<=1+1e-6?O*V+Y*P+(1-O-Y)*D:-1/0};return(R,z)=>{const W=Math.floor((R-n)/E),V=Math.floor((z-r)/E);if(W<0||V<0||W>=X||V>=T)return-1/0;let H=-1/0;for(let U=_[V*X+W];U<_[V*X+W+1];U++){const P=j[U],I=P-1;H=Math.max(H,G(R,z,w[2*I],x[3*I],w[2*I+1],g[2*I],x[3*I+1],g[2*I+1],w[2*P],x[3*P],w[2*P+1]),G(R,z,w[2*P],x[3*P],w[2*P+1],g[2*I],x[3*I+1],g[2*I+1],g[2*P],x[3*P+1],g[2*P+1]),G(R,z,g[2*I],x[3*I+1],g[2*I+1],m[2*I],x[3*I+2],m[2*I+1],g[2*P],x[3*P+1],g[2*P+1]),G(R,z,g[2*P],x[3*P+1],g[2*P+1],m[2*I],x[3*I+2],m[2*I+1],m[2*P],x[3*P+2],m[2*P+1]))}return H}}function hi(e){const t=new te(e[0]),o=[];for(let a=t.varint();a>0;a--){const n=[];let r=0,s=0;for(let w=t.varint();w>0;w--)r+=t.zig(),s+=t.zig(),n.push([r/100,s/100]);const[f,c,l,i,d,h,p]=Array.from({length:7},()=>t.zig()/100),u=[];let y=0,M=0;for(let w=t.varint();w>0;w--)y+=t.zig(),M+=t.zig(),u.push([y/1e3,M/1e3]);let k=0;for(let w=1;w<n.length;w++)k+=Math.hypot(n[w][0]-n[w-1][0],n[w][1]-n[w-1][1]);o.push({axis:n,w:f,length:k,start:c,end:l,ya:i,yb:d,ha:h,hb:p,profile:On(u)})}return o}const pi=e=>{let t;return()=>t??=e()};function ui(e){const[t,...o]=Aa(e),a=JSON.parse(new TextDecoder().decode(t));if(a.version!==Xn)throw new Error("Collisioni scritte in un altro formato: "+a.version);const n=o.map(Aa),r=h=>n[Qn.indexOf(h)],{ground:s,floor:f,lattice:c}=ri(a,[r("terrain"),r("riverbed"),r("water")]),l=li(a,[...Ee.map(r),r("holes"),r("rasters")]),i=pi(()=>({trunk:fi(a,r("trunks")),sidewalk:di(a,c.heights,r("pavements")),deck:Kn(hi(r("decks")))}));return{ground:s,floor:f,obstacle:(h,p)=>l(h,p,1,1.3),footway:Gn({inside:(h,p)=>a.area.some(([u,y,M,k])=>Math.min(M/2-Math.abs(h-u),k/2-Math.abs(p-y))>=0),blocked:(h,p)=>l(h,p,2,.45),deck:(h,p)=>i().deck(h,p),floor:f,ground:s,banks:(h,p)=>l(h,p,8,.35),trunk:(h,p)=>i().trunk(h,p),steps:(h,p)=>l(h,p,4,ti,!0),sidewalk:(h,p)=>i().sidewalk(h,p)})}}const Jt={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};let gi;async function mi(){if(typeof createImageBitmap!="function")return!1;try{const e=new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),t=document.createElement("canvas");t.width=1,t.height=2,t.getContext("2d").putImageData(e,0,0);const o=await new Promise(r=>t.toBlob(r)),a=await createImageBitmap(o,Jt),n=t.getContext("2d");return n.clearRect(0,0,1,2),n.drawImage(a,0,0),a.close(),n.getImageData(0,0,1,1).data[2]===255}catch{return!1}}async function vi(e,t){if(!await(gi??=mi()))return new So().loadAsync(e);const o=await fetch(e);if(!o.ok)throw new Error("Dati mancanti · "+e);let a=await createImageBitmap(await o.blob(),Jt);if(t){const r=await createImageBitmap(a,{...Jt,imageOrientation:"from-image",resizeWidth:a.width+1>>1,resizeHeight:a.height+1>>1,resizeQuality:"high"});a.close(),a=r}const n=new Oa(a);return n.flipY=!1,n.needsUpdate=!0,n}async function ra(e,t,o=!1){t.itemStart(e);try{return await vi(e,o)}finally{t.itemEnd(e)}}function bi(e,t){let o;return Promise.race([t,new Promise((a,n)=>{o=setTimeout(n,e,new Error("Trascodifica senza risposta"))})]).finally(()=>clearTimeout(o))}async function xi(e,t,o=3){try{if(typeof WebAssembly!="object")throw new Error("WebAssembly non disponibile");const{KTX2Loader:a}=await Va(async()=>{const{KTX2Loader:l}=await import("./KTX2Loader-BwoqGTW0.js");return{KTX2Loader:l}},__vite__mapDeps([0,1]),import.meta.url),n=new a(t).setTranscoderPath("./basis/").setWorkerLimit(o).detectSupport(e),{astcHDRSupported:r,...s}=n.workerConfig;if(!Object.values(s).some(Boolean))throw new Error("Nessun formato di texture compressa supportato");const f=n.init();return f.catch(()=>{}),{loader:n,decode:async l=>(await f,new Promise((i,d)=>n.parse(l,i,d)))}}catch(a){console.warn("Texture compresse non disponibili · "+(a instanceof Error?a.message:a))}}function qa(e,t,o){const a="./data/";let n=o?xi(e,t):void 0;async function r(s,f){const c=a+"telefono/"+s+".ktx2";t.itemStart(c);let l;try{const i=await fetch(c);if(!i.ok)throw new Error("Dati mancanti · "+c);l=await i.arrayBuffer()}finally{t.itemEnd(c)}return bi(2e4,f.decode(l))}return{async load(s,f=!0){const c=await n;if(c)try{return await r(s,c)}catch(l){console.warn("Uso l’immagine WebP al posto della texture compressa · "+s+" · "+(l instanceof Error?l.message:l))}return ra(a+s+".webp",t,o&&f)},dispose(){n?.then(s=>s?.loader.dispose()),n=void 0}}}function ro(){const{scheduler:e}=globalThis;return e?.yield?e.yield():new Promise(t=>{const{port1:o,port2:a}=new MessageChannel;o.onmessage=()=>{o.close(),t()},a.postMessage(null)})}async function _a(e,t){for(const o of t)e.initTexture(o),o.image.close?.(),o.isCompressedTexture&&(o.mipmaps=[]),await ro()}const yi=65535,wi=32;function ki(){const e=jo;e.color_vertex.includes("color.rgb")||(e.color_vertex=e.color_vertex.replace("vColor *= color;",`vColor *= color;
 vColor.rgb *= color.rgb;`),e.morphtarget_pars_vertex+=`
#define COMPACT_POSITIONS
attribute vec2 fine;
`,e.begin_vertex=e.begin_vertex.replace("vec3 transformed = vec3( position );",`vec3 transformed = vec3( position );
    #ifdef COMPACT_POSITIONS
      uint bits = uint( fine.y * 65535. + .5 );
      transformed += vec3( float( bits & 31u ), float( ( bits >> 5u ) & 31u ), float( ( bits >> 10u ) & 31u ) ) / ${wi*yi}.;
    #endif`))}const Qe={from:8,to:18,step:.25,start:9},so="2026-04-22",Mt=39.292*ge,Mi=16.26,zi=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",hour:"2-digit",hourCycle:"h23"});function Si(e){const t=Math.round(e*60);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function ji(e){const[,t,o="0"]=e.get("ora")?.match(/^(\d{1,2})(?::([0-5]\d))?$/)??[],a=e.get("giorno")??"";return{hour:t===void 0?Qe.start:ee(Number(t)+Number(o)/60,Qe.from,Qe.to),day:/^\d{4}-\d{2}-\d{2}$/.test(a)&&Number.isFinite(Date.parse(a))?a:so}}function Ci(e,t=so){const o=Date.parse(t),a=Number(zi.format(o+12*36e5))-12,n=(o+(e-a)*36e5-Date.UTC(2e3,0,1,12))/864e5,r=(357.529+.98560028*n)*ge,s=(280.459+.98564736*n+1.915*Math.sin(r)+.02*Math.sin(2*r))*ge,f=23.436*ge,c=Math.atan2(Math.cos(f)*Math.sin(s),Math.cos(s)),l=Math.asin(Math.sin(f)*Math.sin(s)),i=(280.46062+360.98564737*n+Mi)*ge-c,d=Math.asin(Math.sin(Mt)*Math.sin(l)+Math.cos(Mt)*Math.cos(l)*Math.cos(i)),h=Math.atan2(-Math.sin(i),Math.tan(l)*Math.cos(Mt)-Math.sin(Mt)*Math.cos(i));return{altitude:Math.max(d,8*ge),bearing:(h+2*Math.PI)%(2*Math.PI)}}const Ve=new ne,Pi=[.1,.16,.28],Ai=1.41;function Ti(e,t,o,a,n){const r=new Lo(16772046),s=r.color.toArray(),f=new Fo(12836605,15912109);r.castShadow=!0;const c=t?1536:4096;r.shadow.mapSize.set(c,c),r.shadow.normalBias=t?.38:.19,r.shadow.bias=-47e-6,e.add(r,r.target,f);const l=[Je,Ge,Ye],i=t?350:120;let d=1/0,h=1/0,p=!1,u=-1/0;function y(m,x,S,L,v){const F=l.filter(V=>Me(V,m,x)).at(-1),B=F?.x??Math.round(m/500)*500,A=F?.z??Math.round(x/500)*500;if(B===d&&A===h&&!(p&&L-u>i))return;d=B,h=A,p=!1,u=L;const{x:E,y:X,z:T}=Ve,_=Math.hypot(E,T),Q=t?635:685,j=(F?.width??1e3)/2,q=(F?.depth??1e3)/2,G=Math.max(Q,(j*Math.abs(T)+q*Math.abs(E))/_+40),R=Math.max(Q,(j*Math.abs(E)+q*Math.abs(T))/_+40),z=R*X+(F===Ge?50:115)*_,W=Math.max(1100,R*1.35);r.target.position.set(B,F===Ge?233:276,A),r.position.copy(r.target.position).addScaledVector(Ve,W),r.target.updateMatrixWorld(),Object.assign(r.shadow.camera,{near:40,far:W*2,left:-G,right:G,top:z,bottom:-z}),r.shadow.camera.updateProjectionMatrix(),r.updateMatrixWorld(),r.shadow.updateMatrices(r),v?.shine(r.shadow.getFrustum()),S.needsUpdate=!0}o.wrapS=Ct,o.colorSpace=it;const M={value:0},k=Math.PI*110/180,w=new mt(new Io(9400,48,31,0,2*Math.PI,0,k),new Ya({side:Eo,depthWrite:!1,uniforms:{clouds:{value:o},offset:M,sun:{value:Ve}},vertexShader:`
      varying vec3 ray;
      varying vec2 coord;
      uniform float offset;
      void main(){
        ray=position;
        coord=vec2(offset-uv.x,1.-${(2*k/Math.PI).toFixed(6)}*(1.-uv.y));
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
      }`}));w.renderOrder=-5,w.frustumCulled=!1,e.add(w);function g(m){const{altitude:x,bearing:S}=Ci(m,n);Ve.set(Math.sin(S)*Math.cos(x),Math.sin(x),-Math.cos(S)*Math.cos(x)),M.value=.59509+.5-Math.atan2(Ve.z,Ve.x)/(2*Math.PI);const L=1/Math.sin(x)-Ai;r.color.setRGB(...Pi.map((F,B)=>s[B]*Math.exp(-F*L)));const v=(.714/Math.sin(x))**.3;r.intensity=4.3*v,f.intensity=2.2*v,p=!0}return g(a),{sky:w,light:y,setTime:g,lit:r.shadow.getFrustum()}}const co=`
  uniform sampler2D depths;
  uniform vec2 inverseLens, clip, pixel;

  float grain() {
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  }
  float viewDepth(vec2 uv) {
    float z=texture2D(depths,uv).r;
    return clip.x/(1.-z+z*clip.x/clip.y);
  }
  vec3 pointAt(vec2 uv) {
    return vec3((2.*uv-1.)*inverseLens,-1.)*viewDepth(uv);
  }
  float metresPerPixel(vec3 p) {
    return -2.*p.z*inverseLens.y*pixel.y;
  }
`,lo=`
  vec3 slope(vec2 uv,vec2 stepUV,vec3 p) {
    vec3 a=p-pointAt(uv-stepUV), b=pointAt(uv+stepUV)-p;
    return abs(a.z)<abs(b.z)?a:b;
  }

  // Reconstruct from the nearer neighbour on each axis to keep silhouettes sharp.
  float occlusion(vec2 uv,vec3 p) {
    vec3 dx=slope(uv,vec2(pixel.x,0.),p), dy=slope(uv,vec2(0.,pixel.y),p);
    vec3 n=normalize(cross(dx,dy));
    float metres=metresPerPixel(p);
    float radius=clamp(7.5/metres,3.,56.);
    float a=6.2831853*grain();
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
`,qi=`
  ${co}
  ${lo}
  void main() {
    vec2 uv=gl_FragCoord.xy*pixel;
    vec3 p=pointAt(uv);
    float ao=length(p)<1200.?occlusion(uv,p):1.;
    gl_FragColor=vec4(ao,0.,0.,1.);
  }
`,_i=`
  uniform sampler2D mask;

  // On a slope the two depth changes cancel. Shorten the filter at a discontinuity.
  vec2 reach(vec2 uv,vec2 axis,float depth,float metres) {
    vec2 dz=vec2(viewDepth(uv-axis),viewDepth(uv+axis))-depth;
    vec2 gap=min(abs(dz),vec2(abs(dz.x+dz.y)));
    return .6*(1.-smoothstep(.25*metres,1.25*metres,gap));
  }

  // Four bilinear reads cover the 3x3 neighbourhood without blurring the colour.
  float occlusion(vec2 uv,vec3 p) {
    float metres=metresPerPixel(p);
    vec2 u=reach(uv,vec2(pixel.x,0.),-p.z,metres)*pixel.x;
    vec2 v=reach(uv,vec2(0.,pixel.y),-p.z,metres)*pixel.y;
    return .25*(texture2D(mask,uv+vec2(-u.x,-v.x)).r+texture2D(mask,uv+vec2(u.y,-v.x)).r
               +texture2D(mask,uv+vec2(-u.x, v.y)).r+texture2D(mask,uv+vec2(u.y, v.y)).r);
  }
`,Li=`
  ${co}
  #ifdef FILTER_AO
    ${_i}
  #else
    ${lo}
  #endif
  uniform sampler2D frame;
  uniform mat4 viewToWorld;
  uniform vec3 sun;
  uniform float seconds;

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
    if(d<1200.) {
      float ao=occlusion(uv,p);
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
    gl_FragColor.rgb+=(grain()-.5)/255.;
  }
`;function Fi(e,t,o,a){const n=!o&&e.extensions.has("EXT_color_buffer_float"),r=e.getContext(),s=r.getInternalformatParameter(r.RENDERBUFFER,n?r.RGBA16F:r.SRGB8_ALPHA8,r.SAMPLES),f=new fa(1,1,{type:n?Ao:To,colorSpace:n?Po:it,depthTexture:new Co(1,1),samples:o?0:Math.max(0,...s.filter(m=>m<=4))}),c=new ot,l=new ot,i=new ot(t.near,t.far),d={depths:{value:f.depthTexture},clip:{value:i},pixel:{value:c},inverseLens:{value:l}},h=new qo(2,2);function p(m,x,S={}){const L=new mt(h,new Ya({depthWrite:!1,depthTest:!1,uniforms:{...d,...S},defines:x,fragmentShader:m,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return L.frustumCulled=!1,L}const u=o?{target:new fa(1,1,{format:Qa,depthBuffer:!1}),quad:p(qi,{TAPS:6})}:null,y=p(Li,u?{FILTER_AO:1}:{TAPS:24,REFLECTIONS:1},{frame:{value:f.texture},mask:{value:u?.target.texture},viewToWorld:{value:t.matrixWorld},sun:{value:Ve},seconds:a}),M=new _o,k=new Ja(1,1,.01,.02);e.info.autoReset=!1;const w=(m,x,S)=>{e.getDrawingBufferSize(c),f.setSize(c.x,c.y),u?.target.setSize(c.x,c.y),c.set(1/c.x,1/c.y);const L=t.projectionMatrix.elements;i.set(t.near,t.far),l.set(1/L[0],1/L[5]),e.info.reset(),e.setRenderTarget(f),e.shadowMap.needsUpdate&&(x.cast(S),k.position.copy(t.position),e.render(m,k)),x.seen(t.position),e.render(m,t),u&&(e.setRenderTarget(u.target),e.render(u.quad,M)),e.setRenderTarget(null),e.render(y,M)};async function g(m,x){e.setRenderTarget(f);const S=[e.compileAsync(m,t,x),e.compileAsync(x,t)];u&&(e.setRenderTarget(u.target),S.push(e.compileAsync(u.quad,M))),e.setRenderTarget(null),await Promise.all([...S,e.compileAsync(y,M)])}return Object.assign(w,{compile:g})}const Ii=[[-78,-203.5],[-45,-194.5],[-32.6,-191.1],[-26.2,-188.7],[-9,-175],[4,-163],[17.1,-151.9],[23.4,-143.8],[29,-136.9],[41.7,-117.2],[53.7,-95.2],[64.4,-72.9],[72.5,-55.1],[75.5,-42.4],[75.6,-36.5],[71.1,-13.7],[65.8,11.3],[65.6,20],[67.6,29.5],[70.8,35],[73.6,40],[77.6,46.4],[81.6,50.8],[86.6,56.6],[94.6,64.6],[99.8,68.8],[148.5,104.1],[167.3,122.1],[179.8,146.7],[189.7,164],[220,204],[252,247],[283.8,288.3]],Ei=[[32.9,-282.7],[26.7,-281.3],[24.3,-277.3],[19.6,-272],[8.7,-262.1],[-4,-254.4],[-17.1,-244.6],[-34,-235],[-38.3,-232.5],[-47,-227.5],[-64.4,-217.1],[-73.2,-213],[-78,-209]],Ce=[...Ei,...Ii,[284,301],[281,309],[274,318]],_e=[0];for(let e=1;e<Ce.length;e++)_e.push(_e[e-1]+Mn(Ce[e-1],Ce[e]));const je=_e.at(-1);function Ot(e){e=ee(e,0,je);let t=1;for(;_e[t]<e;)t++;const o=(e-_e[t-1])/(_e[t]-_e[t-1]),a=Ce[t-1],n=Ce[t];return[ce(a[0],n[0],o),ce(a[1],n[1],o)]}function pt(e){const[t,o]=Ot(e),a=Ot(e-4),n=Ot(e+4),r=Math.atan2(n[0]-a[0],a[1]-n[1])/ge,s=ht(1-Math.hypot(t-80,o-48)/23),f=ht((e-je+26)/26),c=l=>(l-r+540)%360-180;return{x:t,z:o,heading:r+s*c(111)+f*c(210),pitch:4+s*12+f*15}}function Tt(e,t){let o=1/0,a=0;for(let n=1;n<Ce.length;n++){const[r,s]=Ce[n-1],f=Ce[n][0]-r,c=Ce[n][1]-s,l=ee(((e-r)*f+(t-s)*c)/(f*f+c*c)),i=Math.hypot(e-r-l*f,t-s-l*c);i<o&&(a=ce(_e[n-1],_e[n],l),o=i)}return{distance:o,along:a}}const ut=[{id:"confluenza",name:"Confluenza",at:0},{id:"telesio",name:"Corso Telesio",at:Tt(-44,-194).along},{id:"duomo",name:"Piazza Duomo",at:Tt(77,48).along},{id:"rendano",name:"Teatro Rendano",at:je}],Yt=1.7;function Bi(e,t){const{x:o,z:a,heading:n,pitch:r}=t,s=(c,l,i)=>({x:c,z:l,heading:n,pitch:ee(r,-15,25),y:i+Yt}),f=e(o,a);if(Number.isFinite(f))return s(o,a,f);for(let c=1;c<=45;c++)for(let l=0;l<8*c;l++){const i=l*Math.PI/(4*c),d=o+c*Math.sin(i),h=a-c*Math.cos(i),p=e(d,h);if(Number.isFinite(p)&&[e(d+.6,h),e(d-.6,h),e(d,h+.6),e(d,h-.6)].every(u=>Math.abs(u-p)<.34))return s(d,h,p)}}class Ri{surface;guided=null;distance=0;constructor(t){this.surface=t}step(t,o,a){(o.forward||o.right||o.turn||o.tilt)&&(this.guided=null);const n=(o.boost?30:20)/3.6;if(this.guided!==null){const u=Math.min(je,this.guided+n*t),y=pt(u),M=this.surface(y.x,y.z)+Yt;return Number.isFinite(M)&&Math.abs(M-a.y)<.5?(this.distance+=u-this.guided,this.guided=u===je?null:u,Object.assign(a,y,{y:M}),this.guided===null?0:n):(this.guided=null,0)}if(a.heading+=o.turn*t*87,a.pitch=ee(a.pitch+o.tilt*t*64,-88,75),!o.forward&&!o.right)return 0;const r=a.heading*ge,s=n*t/Math.max(1,Math.hypot(o.forward,o.right)),f=s*(o.forward*Math.sin(r)+o.right*Math.cos(r)),c=s*(-o.forward*Math.cos(r)+o.right*Math.sin(r)),l=Math.ceil(Math.hypot(f,c)/.14),{x:i,z:d}=a,h=(u,y)=>{const M=this.surface(u,y)+Yt;return!Number.isFinite(M)||Math.abs(M-a.y)>.36?!1:(a.x=u,a.z=y,a.y=M,!0)};for(let u=0;u<l;u++){const y=a.x+f/l,M=a.z+c/l;h(y,M)||(f&&h(y,a.z),c&&h(a.x,M))}const p=Math.hypot(a.x-i,a.z-d);return this.distance+=p,p/t}}const Di=()=>({forward:0,right:0,climb:0,turn:0,tilt:0,boost:!1}),Le=90,Wi={centro:[[0,9,311,-484,179,-14],[9,21,297,-371,173,-16],[18,30,291,-241,161,-17],[26,56,287,-131,158,-13],[34,79,284,-25,148,-14],[41,79,278,28,128,-18],[46,72,299,64,149,-22],[52,66,346,129,210,-3],[60,-29,384,218,202,-8],[63,-49,391,256,200,-16],[68,-14,404,321,249,-28],[75,-12,424,408,313,-29],[82,-96,431,447,369,-26],[90,-161,435,375,352,-14]],corso:[[0,-206,290,-372,337,-20],[8,-232,271,-442,338,-15],[16,-268,254,-530,338,-9],[25,-312,249,-640,338,-6],[34,-354,249,-750,339,-5],[43,-396,250,-865,340,-5],[51,-425,255,-962,343,-9],[59,-453,250,-1066,345,-6],[67,-480,251,-1166,342,-6],[75,-515,261,-1265,333,-13],[82,-560,285,-1350,285,-23],[90,-608,322,-1432,165,-21]]};function st(e,t="centro"){const o=ee(e,0,Le),a=Wi[t];let n=0;for(;n<a.length-2&&o>a[n+1][0];)n++;const r=a[Math.max(n-1,0)],s=a[n],f=a[n+1],c=a[Math.min(n+2,a.length-1)],l=f[0]-s[0],i=(o-s[0])/l,d=h=>{const p=n===0?0:l*(f[h]-r[h])/(f[0]-r[0]),u=n===a.length-2?0:l*(c[h]-s[h])/(c[0]-s[0]);return ce(s[h],f[h],i*i*(3-2*i))+p*i*(1-i)**2-u*i*i*(1-i)};return{x:d(1),y:d(2),z:d(3),heading:d(4),pitch:d(5)}}function La(e,t,o,a){let n=!1;for(let r=0,s=o.length-1;r<o.length;s=r++){const[f,c]=o[s],[l,i]=o[r];c>t!=i>t&&e<(l-f)*(t-c)/(i-c)+f&&(n=!n);const d=l-f,h=i-c,p=ee(((e-f)*d+(t-c)*h)/(d*d+h*h||1));if((e-f-p*d)**2+(t-c-p*h)**2<a**2)return a>0}return n}function Vi(e,t=1.3){const o=new Map,a=n=>Math.floor(n/32);for(const n of e){const r=n.ring.map(f=>f[0]),s=n.ring.map(f=>f[1]);for(let f=a(Math.min(...r)-t);f<=a(Math.max(...r)+t);f++)for(let c=a(Math.min(...s)-t);c<=a(Math.max(...s)+t);c++){const l=f+4096*c;o.has(l)||o.set(l,[]),o.get(l).push(n)}}return(n,r)=>{let s=-1/0;const f=o.get(a(n)+4096*a(r));if(f)for(const{ring:c,top:l,holes:i}of f){const d=typeof l=="number"?l:l(n,r);d>s&&La(n,r,c,t)&&!i?.some(h=>La(n,r,h,-t))&&(s=d)}return s}}function Fa(e,t,o){const n=(e.parts??[e]).map(({x:r,z:s,width:f,depth:c})=>[[r,f/2],[s,c/2]]).filter(r=>Math.abs(o-r[1-t][0])<=r[1-t][1]).map(r=>r[t]);return[Math.min(...n.map(([r,s])=>r-s)),Math.max(...n.map(([r,s])=>r+s))]}function Ui(e,t,o){return Me(e,t,o)?[t,o]:(e.parts??[e]).map(n=>[ee(t,n.x-n.width/2,n.x+n.width/2),ee(o,n.z-n.depth/2,n.z+n.depth/2)]).sort((n,r)=>Math.hypot(n[0]-t,n[1]-o)-Math.hypot(r[0]-t,r[1]-o))[0]}class Oi{pose=st(0);speed=0;elapsed=null;route="centro";completed=!1;warning="";vx=0;vy=0;vz=0;airspace;walker=null;constructor(t,o,a=oa){this.airspace={area:a,floor:t,obstacle:Vi(o)}}get area(){return this.airspace.area}get floor(){return this.airspace.floor}get obstacle(){return this.airspace.obstacle}reset(t=0,o="centro"){this.walker=null,this.route=o,this.pose=typeof t=="number"?st(t,o):{...t};const a=this.pose;a.y=Math.max(a.y,this.floor(a.x,a.z)+3,this.obstacle(a.x,a.z)+2),this.stop()}stop(){this.speed=this.vx=this.vy=this.vz=0,this.elapsed=null,this.completed=!1,this.warning=""}land(t=this.pose){const o=this.airspace.footway,a=o&&Bi(o,t);return a?(this.stop(),this.pose=a,this.walker=new Ri(o),!0):!1}look(t,o){this.elapsed=null,this.walker&&(this.walker.guided=null),this.pose.heading+=t,this.pose.pitch=ee(this.pose.pitch+o,-88,75)}step(t,o){if(this.warning="",this.completed=!1,this.walker){this.speed=this.walker.step(t,o,this.pose);return}if((o.forward||o.right||o.climb||o.turn||o.tilt)&&(this.elapsed=null),this.elapsed!==null){this.elapsed=Math.min(Le,this.elapsed+t);const d=st(this.elapsed,this.route);d.y=Math.max(d.y,this.floor(d.x,d.z)+3,this.obstacle(d.x,d.z)+2),this.speed=Math.hypot(d.x-this.pose.x,d.z-this.pose.z,d.y-this.pose.y)/t,this.pose=d,this.elapsed>=Le&&(this.completed=!0,this.elapsed=null);return}this.look(o.turn*t*78,o.tilt*t*57);const a=this.pose,n=a.heading*ge,r=(o.boost?35:18)/Math.max(1,Math.hypot(o.forward,o.right)),s=r*(o.forward*Math.sin(n)+o.right*Math.cos(n)),f=r*(-o.forward*Math.cos(n)+o.right*Math.sin(n)),c=1-Math.exp(-t*5.6);this.vx=ce(this.vx,s,c),this.vz=ce(this.vz,f,c),this.vy=ce(this.vy,o.climb*(o.boost?21:11),c);const l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),i=t/l;for(let d=0;d<l;d++){let h=a.x+this.vx*i,p=a.z+this.vz*i;const[u,y]=Fa(this.area,0,a.z);(h<u||h>y)&&(this.warning="Limite dell’area di volo",this.vx=0,h=ee(h,u,y));const M=(x,S)=>this.obstacle(x,S)+1.5<=a.y+.001;M(h,a.z)?a.x=h:(this.vx=0,this.warning="Ostacolo · Prendi quota");const[k,w]=Fa(this.area,1,a.x);(p<k||p>w)&&(this.warning="Limite dell’area di volo",this.vz=0,p=ee(p,k,w)),M(a.x,p)?a.z=p:(this.vz=0,this.warning="Ostacolo · Prendi quota");const g=Math.max(this.floor(a.x,a.z)+2.5,this.obstacle(a.x,a.z)+1.5),m=a.y+this.vy*i;a.y=ee(m,g,550),(m<g||m>550)&&(this.vy=0,o.climb&&(this.warning=m>550?"Quota massima":"Quota minima"))}this.speed=Math.hypot(this.vx,this.vy,this.vz)}}function Ni(e,t,o){const a=new Set,n=[{x:0,y:0},{x:0,y:0}],r="KeyW KeyS KeyA KeyD KeyQ KeyE ArrowLeft ArrowRight ArrowUp ArrowDown ShiftLeft ShiftRight Space KeyC".split(" ");let s;window.addEventListener("keydown",i=>{i.altKey||i.ctrlKey||i.metaKey||o()||!r.includes(i.code)||i.code==="Space"&&i.target instanceof HTMLButtonElement||i.code.startsWith("Arrow")&&i.target instanceof HTMLInputElement||(i.preventDefault(),a.add(i.code))}),window.addEventListener("keyup",i=>a.delete(i.code));const f=[...document.querySelectorAll(".stick")];function c(){a.clear(),s=void 0,f.forEach((i,d)=>{n[d].x=n[d].y=0,i.querySelector(".knob").style.transform="",delete i.dataset.active})}window.addEventListener("blur",c),f.forEach((i,d)=>{const h=i.querySelector(".knob");function p(u){if(i.dataset.active!==String(u.pointerId))return;const y=i.getBoundingClientRect(),M=y.width*.31,k=u.clientX-y.x-y.width*.5,w=u.clientY-y.y-y.height*.5,g=Math.max(M,Math.hypot(k,w));n[d].x=k/g,n[d].y=w/g,h.style.transform="translate("+k*M/g+"px,"+w*M/g+"px)"}i.onpointerdown=u=>{i.dataset.active||o()||(i.dataset.active=String(u.pointerId),i.setPointerCapture(u.pointerId),p(u))},i.onpointermove=p,i.onlostpointercapture=i.onpointercancel=i.onpointerup=u=>{i.dataset.active===String(u.pointerId)&&(delete i.dataset.active,n[d].x=n[d].y=0,h.style.transform="")}});for(const i of[e,...f])i.addEventListener("touchstart",d=>{d.cancelable&&d.preventDefault()},{passive:!1});e.onpointerdown=i=>{s||o()||i.button!==0||(e.setPointerCapture(i.pointerId),s={id:i.pointerId,x:i.clientX,y:i.clientY})},e.onpointermove=i=>{if(o()||!s||s.id!==i.pointerId)return;const d=i.pointerType==="touch"?.21:.145;t.look((i.clientX-s.x)*d,(s.y-i.clientY)*d),s.x=i.clientX,s.y=i.clientY},e.onlostpointercapture=e.onpointerup=e.onpointercancel=i=>{s?.id===i.pointerId&&(s=void 0)},e.addEventListener("wheel",i=>{o()||i.ctrlKey||(i.preventDefault(),t.look(0,-i.deltaY*.052))},{passive:!1});const l=(...i)=>Number(i.some(d=>a.has(d)));return{clear:c,read:()=>o()?Di():{forward:l("KeyW")-l("KeyS")-n[0].y,right:l("KeyD")-l("KeyA")+n[0].x,climb:t.walker?0:l("KeyE","Space")-l("KeyQ","KeyC")-n[1].y,turn:l("ArrowRight")-l("ArrowLeft")+n[1].x,tilt:l("ArrowUp")-l("ArrowDown")-(t.walker?n[1].y:0),boost:!!l("ShiftLeft","ShiftRight")}}}const zt=300,qt=[{name:"Confluenza",x:30,z:-344,lift:2,t:0,label:["Confluenza",0,-36]},{name:"Duomo",x:130,z:71,lift:26,t:37,label:["Duomo",0,-24]},{name:"Castello normanno-svevo",x:-77,z:346,lift:20,t:63,label:["Castello",0,-24]}],_t=[{name:"San Domenico",x:-61,z:-313,pose:{x:-135,y:265,z:-280,heading:71,pitch:-16},label:["San Domenico",-28,36,"right"]},{name:"San Francesco di Paola",x:100,z:-339,pose:{x:76,y:269,z:-264,heading:21,pitch:-20},label:["S. Francesco di Paola",26,-10,"left"]},{name:"Palazzo Arnone",x:275,z:-143,pose:{x:226,y:288,z:-80,heading:38,pitch:-14},label:["Arnone",26,14,"left"]},{name:"Teatro Rendano",x:239,z:362,pose:{x:295,y:285,z:313,heading:232,pitch:-16},label:["Rendano",0,-24]}],Re=[{name:"Piazza dei Bruzi",x:-222,z:-425,pose:{x:-205,y:262,z:-478,heading:190,pitch:-24},walk:{x:-225,z:-458,heading:170,pitch:6},label:["Piazza dei Bruzi",22,14,"left"]},{name:"Corso Mazzini",x:-333,z:-690,pose:{x:-262,y:266,z:-512,heading:338,pitch:-17},walk:{x:-310,z:-642,heading:338,pitch:6},label:["Corso Mazzini",24,12,"left"]},{name:"Piazza XI Settembre",x:-440,z:-922,pose:{x:-398,y:262,z:-850,heading:330,pitch:-22},walk:{x:-412,z:-891,heading:320,pitch:10},label:["XI Settembre",24,12,"left"]},{name:"Piazza Kennedy",x:-506,z:-1205,pose:{x:-489,y:255,z:-1172,heading:343,pitch:-19},walk:{x:-490,z:-1176,heading:331,pitch:6},label:["Piazza Kennedy",24,12,"left"]},{name:"Piazza Bilotti",x:-592,z:-1420,pose:{x:-545,y:270,z:-1350,heading:322,pitch:-22},walk:{x:-578,z:-1405,heading:330,pitch:6},label:["Piazza Bilotti",26,12,"left"]}],fo=e=>!Me(Je,e.x,e.z)&&Me(oa,e.x,e.z)||Math.hypot(e.x+222,e.z+425)<66,Ne=[{id:"citta-2000",name:"Città 2000",x:-1381,z:-2259,lift:9,pose:{x:-1404,y:271,z:-2271,heading:117,pitch:-34},walk:{x:-1404,z:-2268,heading:104,pitch:4},label:["Città 2000",0,-65]},{id:"via-degli-stadi",name:"Via degli Stadi",x:-2100,z:-2225,lift:6,pose:{x:-2125,y:278,z:-2214,heading:249,pitch:-15},walk:{x:-2122,z:-2210,heading:249,pitch:3},label:["Via degli Stadi",40,78,"left"]},{id:"marulla",name:"Stadio San Vito-Gigi Marulla",x:-2429,z:-2239,lift:15,pose:{x:-2260,y:368,z:-2037,heading:313,pitch:-25},walk:{x:-2430.62,z:-2243.5,heading:78,pitch:3},label:["Marulla",0,-76]},{id:"campo-scuola",name:"Campo Scuola",x:-2600,z:-2114,lift:3,pose:{x:-2718,y:319,z:-2022,heading:55,pitch:-28},walk:{x:-2644,z:-2128,heading:49,pitch:1},label:["Campo Scuola",0,108]}],He=[{id:"vaglio-lise",name:"Stazione di Vaglio Lise",x:26,z:-3162,lift:16,pose:{x:-118,y:248,z:-3150,heading:52,pitch:-17},walk:{x:12,z:-3215.8,heading:91,pitch:8},label:["Vaglio Lise",0,-24]},{id:"torre-alta",name:"Torre Alta",x:-937,z:-3355,lift:20,pose:{x:-860,y:300,z:-3220,heading:325,pitch:-20},walk:{x:-900,z:-3300,heading:325,pitch:4},label:["Torre Alta",0,-24]},{id:"parco-green",name:"Parco Nicholas Green",x:-938,z:-3793,lift:6,pose:{x:-780,y:240,z:-3745,heading:321,pitch:-34},walk:{x:-808,z:-3783,heading:315,pitch:0},label:["Parco Green",0,-24]},{id:"piscina",name:"Piscina comunale",x:-1325,z:-3507,lift:8,pose:{x:-1215,y:265,z:-3425,heading:320,pitch:-34},walk:{x:-1252.6,z:-3454,heading:348,pitch:2},label:["Piscina",0,-24]}],Ke=[{id:"cimitero",name:"Cimitero di Cosenza",x:1300,z:-520,lift:10,pose:{x:1390,y:420,z:-600,heading:225,pitch:-25},walk:{x:1335,z:-540,heading:260,pitch:2},label:["Cimitero",20,-24,"right"]},{id:"palasport",name:"Palasport di Casali",x:879,z:169,lift:14,pose:{x:823,y:297,z:225,heading:45,pitch:-27},walk:{x:913,z:168,heading:269,pitch:4},label:["Palasport",30,-40,"left"]},{id:"stazione-casali",name:"Stazione di Casali",x:649,z:153,lift:12,pose:{x:600,y:285,z:215,heading:38,pitch:-23},walk:{x:634,z:157.6,heading:98,pitch:3},label:["Stazione",0,60]}];function St(e,t=!1){if(t&&Me(oa,e.x,e.z)){const{along:a,distance:n}=Tt(e.x,e.z);if(n<18)return a<139?"Confluenza":Math.abs(a-ut[2].at)<34?"Piazza Duomo":a>790?"Piazza XV Marzo":"Corso Telesio"}if(Me(Ye,e.x,e.z)){const a=Ne.find(n=>Math.hypot(e.x-n.pose.x,e.z-n.pose.z)<45);return a?a.id==="marulla"?"Stadio Marulla":a.name:Math.hypot(e.x+2429,e.z+2239)<145?"Stadio Marulla":Math.hypot(e.x+2600,e.z+2114)<130?"Campo Scuola":e.x>-1660&&e.x<-1140&&e.z<-2e3?"Città 2000":"Via degli Stadi"}if(Me(ft,e.x,e.z)){const a=He.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<170);return a?a.id==="vaglio-lise"?"Vaglio Lise":a.name:e.x>-420?"Via Popilia":"Torre Alta"}if(Me(dt,e.x,e.z)){const a=Ke.find(n=>Math.hypot(e.x-n.x,e.z-n.z)<(n.id==="cimitero"?130:80));return a?a.name:e.z>-60?"Casali":e.z>-240?"Vallone di Rovito":e.z<-580?"SS107 Silana":e.x>790?"Cimitero di Cosenza":"Via Gravina"}if(fo(e)){const[a]=Re.filter(n=>n.name!=="Corso Mazzini").map(n=>({name:n.name,d:Math.hypot(e.x-n.x,e.z-n.z)})).sort((n,r)=>n.d-r.d);return a.d<90?a.name:Math.abs(e.x+240-.35*(e.z+450))<60&&e.z>-1380?"Corso Mazzini":"Città nuova"}const o=_t.find(a=>Math.hypot(e.x-a.x,e.z-a.z)<85);return o?o.name:Math.hypot(e.x-30,e.z+344)<175?"Confluenza":Math.hypot(e.x+77,e.z-346)<174?"Castello":Math.hypot(e.x-130,e.z-71)<125?"Piazza Duomo":Me(Je,e.x,e.z)?"Centro storico":"Cosenza"}function Hi(e){let t,o;e.then(g=>{t=g,o?.()},()=>{});const{x:a,z:n,width:r,depth:s}=Fe,f=a-r/2,c=n-s/2,l=new Path2D;for(const g of["centro","corso"])for(let m=0;m<=Le;m++){const x=st(m,g);m===0?l.moveTo(x.x,x.z):l.lineTo(x.x,x.z)}const i=new Path2D;for(const[g,m]of Ce)i.lineTo(g,m);const d=ut.map(({at:g,name:m})=>({...pt(g),label:[m,0,-28]})),h=Re.map(({walk:g,label:m})=>({...g,label:m})),p=Ne.map(({walk:g,label:m})=>({...g,label:m})),u=He.map(({walk:g,label:m})=>({...g,label:m})),y=Ke.map(({walk:g,label:m})=>({...g,label:m})),M=[...d,...h,...p,...u,...y],k=[...qt,..._t,...Re,...Ne,...He,...Ke],w=new Set(["Confluenza","Duomo","Castello","Corso Mazzini","Piazza Bilotti","Città 2000","Marulla","Campo Scuola","Vaglio Lise","Torre Alta","Cimitero","Stazione"]);return function g(m,x,S,L=!1){S&&!t&&(o=()=>g(m,x,S,L));const v=m.getContext("2d"),F=m.width,B=m.height,A=S?Math.min(F/(S.width+120),B/(S.depth+120)):F/(L?142:544),E=S?S.x:ee(x.x,f+20,f+r-20),X=S?S.z:ee(x.z+(L?6:24),c+20,c+s-20),T=S===Fe,_=T?1/A:S?Math.max(S.width,S.depth)/1e3:L?.28:1;if(v.save(),v.translate(F/2-E*A,B/2-X*A),v.scale(A,A),v.fillStyle="#243b41",v.fillRect(E-F/A,X-B/A,2*F/A,2*B/A),t&&v.drawImage(t,f-zt,c-zt,r+2*zt,s+2*zt),[Ye,ft,dt].includes(S)||(v.save(),v.strokeStyle=L?"#9df4c8":"#ffda65",v.lineWidth=T?1.5*_:(L?5:3.6)*_,v.lineCap="round",L||v.setLineDash([6,9]),v.stroke(L?i:l),v.restore()),S){v.lineWidth=2,v.strokeStyle="#a1b5b69a";const R=S.parts??[S],z=({x:W,z:V,width:H,depth:U},P=0)=>[W-H/2-P,V-U/2-P,H+2*P,U+2*P];for(const W of R){const V=new Path2D;V.rect(...z(S,100));for(const H of R)H!==W&&V.rect(...z(H,2));v.save(),v.clip(V,"evenodd"),v.strokeRect(...z(W)),v.restore()}}const Q=S===Ge?L?h:Re:S===Ye?L?p:Ne:S===ft?L?u:He:S===dt?L?y:Ke:S===Je?L?d:[...qt,..._t]:L?M:k;for(const{x:R,z,label:[W,V,H,U]}of Q)if(v.beginPath(),v.arc(R,z,(T?4.5:S?10:8)*_,0,Math.PI*2),v.fillStyle="#ffcf54",v.fill(),v.lineWidth=(T?1.5:S?4:3)*_,v.strokeStyle="#192e36",v.stroke(),S&&(!T||w.has(W))){const P=T&&U==="left",I=T?_*.45:1,b=R+(P?-V:V)*I,D=z+H*I;v.font="800 "+(T?24:38)*_+"px Manrope",v.textAlign=P?"right":U??"center",v.strokeStyle="#16252f",v.lineWidth=(T?4:8)*_,v.strokeText(W,b,D),v.fillStyle="#fff",v.fillText(W,b,D)}if(!Me(S??Fe,x.x,x.z)){v.restore();return}v.translate(x.x,x.z),v.scale(_,_),v.rotate(x.heading*ge);const j=v.createRadialGradient(0,0,1,0,0,112);j.addColorStop(0,"#ffdc76a6"),j.addColorStop(1,"#ffdc7600"),v.fillStyle=j,v.beginPath(),v.moveTo(0,0),v.arc(0,0,T?46:112,-2.16,-.98),v.fill(),v.beginPath();const q=T?11:24,G=T?7:17;v.moveTo(0,-q),v.lineTo(G,q*.7),v.lineTo(0,q*.38),v.lineTo(-G,q*.7),v.closePath(),v.fillStyle="#ffcb40",v.strokeStyle="#fff",v.lineWidth=T?2:4,v.shadowColor="#12212b",v.shadowBlur=6,v.fill(),v.stroke(),v.restore()}}const at="Non disponibile";function Ki(e,t){for(const a of["Microsoft Edge","Google Chrome","Opera","Samsung Internet","Chromium"]){const n=t?.find(r=>r.brand===a);if(n?.version)return a.replace("Google ","").replace("Microsoft ","")+" "+n.version}const o=[["Edge",/Edg(?:A|iOS)?\/([\d.]+)/],["Opera",/OPR\/([\d.]+)/],["Samsung Internet",/SamsungBrowser\/([\d.]+)/],["Firefox",/(?:FxiOS|Firefox)\/([\d.]+)/],["Chrome",/(?:Chrome|CriOS)\/([\d.]+)/],["Safari",/Version\/([\d.]+).*Safari\//]];for(const[a,n]of o){const r=e.match(n)?.[1];if(r)return a+" "+r.replace(/\.0\.0\.0$/,"")}return at}async function Gi(e=navigator){const{userAgent:t,userAgentData:o}=e;let a={};try{o&&(a=await o.getHighEntropyValues(["model","platformVersion","fullVersionList"]))}catch{}const n=Ki(t,a.fullVersionList),r=t.match(/\b(iPhone|iPad|iPod)\b/)?.[1]||(/Macintosh/.test(t)&&e.maxTouchPoints>1?"iPad":"");if(r){const c=t.match(/OS ([\d_]+)/)?.[1].replaceAll("_",".");return{model:r,system:[r==="iPad"?"iPadOS":"iOS",c].join(" ").trim(),browser:n}}if(o?.platform==="Android"||/Android/.test(t)){const c=t.match(/Android ([\d.]+); ([^;)]+?) Build\//),l=a.model?.trim()||c?.[2]||at,i=a.platformVersion?.replace(/\.0\.0$/,"")||c?.[1];return{model:l,system:["Android",i].join(" ").trim(),browser:n}}const s=o?.platform||(/Macintosh/.test(t)?"macOS":t.match(/Windows|Linux/)?.[0])||at;return{model:a.model?.trim()||(s==="macOS"?"Mac":s===at?at:"Computer"),system:s,browser:n}}function Xi(e,t,o,a){t.sort((M,k)=>M-k);const n=M=>t[Math.ceil(M*t.length)-1],r=M=>M.toFixed(1).replace(".",","),s=r(n(.95))+" ms",[f,...c]=[...o].sort((M,k)=>k[1]-M[1]).map(([M])=>M),l=document.createElement("dl");function i(M,k){const w=document.createElement("div");w.className="line";const g=document.createElement("dt"),m=document.createElement("dd");return g.textContent=M,m.textContent=k,w.append(g,m),l.append(w),m}i("FPS mediani",r(1e3/n(.5))),i("Tempo per fotogramma · p95",s),i("Fotogrammi oltre 100 ms",String(t.filter(M=>M>100).length)),i(c.length?"Risoluzione più frequente":"Risoluzione",f);const d=i("Dispositivo","…"),h=i("Sistema","…"),p=i("Browser","…");i("Commit","5c944be");const u=document.createElement("p");u.textContent=t.length+" fotogrammi in "+a+" secondi di volo. Il 95% ha richiesto al massimo "+s+".",c.length&&u.append(document.createElement("br"),"Altre risoluzioni · "+c.join(", "));const y=document.createElement("button");y.textContent="Copia risultati",y.setAttribute("aria-live","polite"),y.disabled=!0,e.append(l,u,y),Gi().then(M=>{d.textContent=M.model,h.textContent=M.system,p.textContent=M.browser,y.disabled=!1}),y.onclick=async()=>{const M=[...l.children].map(k=>[...k.children].map(w=>w.textContent).join(" · "));try{await navigator.clipboard.writeText(["Cosenza3d · Prestazioni in volo",...M,u.innerText].join(`
`)),y.textContent="Risultati copiati"}catch{y.textContent="Copia non disponibile"}}}const K=e=>document.getElementById(e),We=e=>'<svg><use href="#i-'+e+'"/></svg>',Ia="Nessun punto libero qui vicino",Qi=e=>Math.floor(e/60)+":"+String(Math.floor(e%60)).padStart(2,"0");function ve(e,t){const o=K(e);o.textContent!==t&&(o.textContent=t)}function Ji(e){const t=(e%360+360)%360,o=["N","NE","E","SE","S","SO","O","NO"],a=K("compass").getContext("2d");a.clearRect(0,0,720,104),a.textAlign="center",a.font="bold 25px Plex, monospace";for(let n=Math.floor((t-56)/5)*5;n<=t+56;n+=5){const r=360+(n-t)*6.8;a.fillStyle=n%90===0?"#ffda6f":"#fff",n%45===0&&a.fillText(o[(n/45+8)%8],r,27);const s=n%15===0;a.fillRect(r-1,39,s?3:2,s?15:8)}ve("heading",(Math.round(t)%360).toString().padStart(3,"0")+"°")}const Yi=[["Avanti e indietro","W S"],["Spostamento laterale","A D"],["Sali e scendi in volo","E Q"],["Gira e inclina la vista","← → ↑ ↓"],["Accelera o corri","Maiusc"],["Ritorna al punto di partenza","R"],["Passa a piedi o in volo","T"],["Mappa e punti di partenza","M"],["Etichette in volo","L"],["Cambia l’ora del giorno","O ← →"],["Segui o interrompi il percorso","G"],["Pausa","P"]],ho="<p>Scegli <b>A piedi</b> per scendere a terra. Segui la linea verde sulla mappa o avvia <b>Passeggiata</b> per percorrere Corso Telesio fino al Rendano. Muoviti per riprendere i comandi. Con <b>Vola</b> riparti dal punto in cui sei.</p><p>Se sei a Cosenza, apri la mappa e scegli <b>Localizzami a piedi</b> per partire da dove sei. Il gioco legge la posizione una sola volta. Per allegare una foto, scegli <b>Pausa → Segnala qui</b>.</p>",Zi="<p>Muoviti con la leva sinistra. Con la destra ruoti e regoli la quota in volo o inclini lo sguardo a piedi. Puoi anche trascinare un dito sul paesaggio.</p>"+ho+"<p>Tocca la mappa per cambiare partenza o la casa per tornare alla confluenza. Con il sole in alto scegli l’ora del giorno.</p>",$i="<p>Trascina sulla scena per guardarti intorno. Usa la rotella per inclinare la camera.</p>"+ho+Yi.map(([e,t])=>'<div class="line"><span>'+e+"</span><span>"+t.split(" ").map(o=>"<kbd>"+o+"</kbd>").join("")+"</span></div>").join(""),er=`
  <p>Circa 11,8 km² da esplorare in volo e a piedi, dal centro storico a via degli Stadi. Terreno, altezze e tetti derivano da un rilievo laser del 2009–2014. Colori e finestre di molte case sono verosimili. Alcune botteghe di Corso Telesio sono ricostruite dalle foto. Altre botteghe e gli arredi sono indicativi.</p>
  <p>Strade, corsi d’acqua e luoghi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Edifici <a href="https://docs.eubucco.com/latest/license/">EUBUCCO v0.2</a>, Calabria. Ritagli ed elaborazioni distribuiti con licenza <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p>
  <p>Rilievo laser a 1 m del <a href="https://sim.mase.gov.it/pst">Ministero dell’Ambiente e della Sicurezza Energetica</a>, Piano Straordinario di Telerilevamento, riproiettato e ricampionato · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Per i monti intorno, Tarquini S., I. Isola, M. Favalli, A. Battistini, G. Dotta (2023). <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1)</a>. INGV · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p><a href="./data/README.txt">Fonti e dati scaricabili</a> · Three.js · Manrope · IBM Plex Mono</p>`;function tr(e,t,o,a,n,r){const s=K("panel"),f=K("hud"),c=K("rotate"),l=Ni(K("view"),e,()=>s.open||c.open),i=K("reticle"),d=K("map");let h=!0,p=!1,u=!1,y=-1/0,M=-1/0,k="",w=0,g=null;const m=new Map,x=K("view"),S=[...qt,...Ne,...He,...Ke,...Re.map(b=>({...b,lift:20}))].map((b,D)=>{const N=document.createElement("button");N.className=D===0?"mark river":"mark",N.innerHTML="<span>"+b.name+"<em></em></span>",N.title="Vai a "+b.name,N.onclick=()=>F("t"in b?b.t:b.pose),K("marks").append(N);const $=new ne(b.x,0,b.z);return{button:N,distance:N.querySelector("em"),target:$,lift:b.lift,width:[152,110,239,135,162,251,153,215,120,205,155,185,182,172,150,145,175,145,130][D],river:D===0}});function L(b,D){k=b,w=performance.now()+D}function v(){l.clear(),g=null,w=0,s.open&&s.close(),M=y=-1/0}function F(b=0,D="centro"){a(b,D),v()}function B(b){return e.land(b)?(v(),!0):(s.open||L(Ia,2400),!1)}function A(b=0,D=!1){F(),B(pt(b)),D&&e.walker&&(e.walker.guided=b)}function E(){e.walker?A():F()}function X(){const b=e.pose,D=st(0);e.walker?F(b):Math.hypot(b.x-D.x,b.z-D.z)<1?A():B({...b,pitch:1})}function T(){if(l.clear(),g=null,e.walker){if(e.walker.guided!==null)e.walker.guided=null;else{const{distance:b,along:D}=Tt(e.pose.x,e.pose.z);b<.01&&D<je-3?e.walker.guided=D:A(b<12&&D<je-3?D:0,!0)}return}e.elapsed===null?(F(0,fo(e.pose)?"corso":"centro"),e.elapsed=0):e.elapsed=null}function _(){F(),e.elapsed=0,g=[],m.clear(),y=-1/0}function Q(){h=!h,K("pins").setAttribute("aria-pressed",String(h)),K("marks").hidden=!h}const j=K("hour"),q=K("daytime");Object.assign(j,{min:Qe.from,max:Qe.to,step:Qe.step,value:n});function G(){const b=Si(Number(j.value));ve("clock",b),j.setAttribute("aria-valuetext",b)}G(),j.oninput=()=>{G(),r(Number(j.value))},j.onpointerup=()=>j.blur();function R(b=q.hidden){q.hidden=!b,K("sun").setAttribute("aria-expanded",String(b)),b?j.focus({preventScroll:!0}):j.blur()}const z=K("full"),W=matchMedia("(pointer:coarse)");z.hidden=!document.fullscreenEnabled||W.matches&&matchMedia("(display-mode: fullscreen)").matches;function V(b){f.hidden||c.open||s.open||b.touches.length||z.contains(b.target)||H("auto")}W.matches&&!z.hidden&&document.addEventListener("touchend",V);async function H(b="toggle"){if(document.removeEventListener("touchend",V),!z.hidden)try{document.fullscreenElement?b==="toggle"&&await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{b==="toggle"&&L("Schermo intero non disponibile.",3e3)}}document.addEventListener("fullscreenchange",()=>{const b=!!document.fullscreenElement,D=b?"Esci dallo schermo intero":"Schermo intero";z.innerHTML=We(b?"small":"full"),z.setAttribute("aria-label",D),z.title=D+" (F)",w=0});function U(b){l.clear();const D={pause:e.walker?"Passeggiata in pausa":"Volo in pausa",help:"Comandi",map:"Mappa e punti di partenza",info:"Fonti e crediti",results:"Prestazioni in volo"};ve("title",D[b]);const N=K("content");s.classList.toggle("atlas",b==="map"),s.classList.toggle("results",b==="results"),N.replaceChildren();let $=N;const O=(Y,ae,ye,we="")=>{const J=document.createElement("button");J.className="link",J.innerHTML=We(Y)+ae+"<small>"+we+"</small>",J.onclick=ye,$.appendChild(J)};if(b==="pause")O("camera","Segnala qui",()=>location.assign(Qo({name:St(e.pose,!!e.walker),view:Jo(e.pose),walking:!!e.walker}))),O("home","Torna alla partenza",E,"R"),O("map","Mappa e punti di partenza",()=>U("map"),"M"),O("keys","Comandi",()=>U("help"),"?"),O("speed","Prova prestazioni",_,Le+" s"),O("info","Fonti e crediti",()=>U("info")),O("info","Torna al sito",()=>location.assign("./index.html?sito"));else if(b==="results"&&g?.length)Xi(N,g,m,Le),O("speed","Ripeti la prova",_);else if(b==="map"){let Y=function(oe){Pe++,ue.disabled=!1,de.textContent="",le=oe,ye.forEach((he,C)=>he.setAttribute("aria-pressed",String(me===(C===1))));const ie=oe===Fe,ke=ie||oe===Je,xe=ie||oe===Ge;re.forEach((he,C)=>ae[C].setAttribute("aria-pressed",String(he===oe))),J.replaceChildren(),J.scrollTop=0;const De=oe.width+120,Ie=oe.depth+120,$e=880/Math.max(De,Ie);we.width=Math.round(De*$e),we.height=Math.round(Ie*$e),o(we,e.pose,oe,me);const et=[...xe?Re:[],...ie||oe===Ye?Ne:[],...ie||oe===ft?He:[],...ie||oe===dt?Ke:[]];if(me){if(ke){for(const{at:he,name:C}of ut)O("walk",C,()=>A(he),"↗");O("play","Passeggiata guidata",()=>A(0,!0),Math.round(je)+" m")}for(const{pose:he,walk:C,name:Z}of et)O("walk",Z,()=>{F(he),B(C)},"↗");return}if(ke){for(const{t:he,name:C}of qt)O("goto",C,()=>F(he),"↗");for(const{pose:he,name:C}of _t)O("goto",C,()=>F(he),"↗");O("goto","Panorama sulla città moderna",()=>F(Le),"↗")}for(const{pose:he,name:C}of et)O("goto",C,()=>F(he),"↗");xe&&O("play","Volo guidato sul Corso",()=>{F(0,"corso"),e.elapsed=0})};N.innerHTML='<div id="locate-status" role="status"></div><div id="areas"><button>Tutta Cosenza</button><button>Centro storico</button><button>Corso Mazzini</button><button>Città 2000 e via degli Stadi</button><button>Torre Alta e Vaglio Lise</button><button>Casali e cimitero</button></div><canvas id="atlas" aria-label="Mappa di Cosenza"></canvas><div id="destinations"><div id="travel"><button>'+We("drone")+"In volo</button><button>"+We("walk")+'A piedi</button></div><div id="locations" aria-live="polite"></div></div>';const ae=N.querySelectorAll("#areas button"),ye=N.querySelectorAll("#travel button"),we=K("atlas"),J=K("locations");$=J;const re=[Fe,Je,Ge,Ye,ft,dt];let me=!!e.walker,le=Fe;const ue=K("locate"),de=K("locate-status");let Pe=0;ue.onclick=async()=>{const oe=++Pe;ue.disabled=!0,de.textContent="Ricerca della posizione…";const{coords:ie,error:ke}=await Yo();if(oe!==Pe||!s.open||!de.isConnected)return;if(ue.disabled=!1,!ie){de.textContent=ke;return}const xe=zn(ie.latitude,ie.longitude);if(!xe){de.textContent="La posizione è fuori dall’area esplorabile di Cosenza.";return}if(!B({...xe,heading:e.pose.heading,pitch:0})){de.textContent=Ia;return}const De=Math.round(Math.hypot(e.pose.x-xe.x,e.pose.z-xe.z)),Ie=De?"Punto libero a "+De+" m":St(e.pose,!0);L(Ie+" · Precisione ±"+Math.ceil(ie.accuracy)+" m",3500)},re.forEach((oe,ie)=>{ae[ie].onclick=()=>Y(oe)}),ye.forEach((oe,ie)=>oe.onclick=()=>{me=ie===1,Y(le)}),Y(le)}else N.innerHTML=b==="help"?W.matches?Zi:$i:er,N.querySelectorAll("a").forEach(Y=>{Y.target="_blank",Y.rel="noopener"});s.open||s.showModal(),s.scrollTop=0}K("pause").onclick=()=>U("pause"),K("help").onclick=()=>U("help"),K("info").onclick=()=>U("info"),K("mini").onclick=()=>U("map"),K("pins").onclick=Q,K("sun").onclick=()=>R(),z.onclick=()=>H(),K("guide").onclick=T,K("walk").onclick=X,K("home").onclick=E,K("close").onclick=K("resume").onclick=()=>s.close(),s.onclick=b=>{b.target===s&&s.close()},s.onclose=()=>document.activeElement?.blur(),document.addEventListener("pointerup",b=>{b.target.closest("button")&&document.activeElement?.blur()}),window.addEventListener("keydown",b=>{if(!(c.open||b.altKey||b.ctrlKey||b.metaKey||b.repeat)){if(s.open){(b.code==="KeyP"||b.code==="KeyM"||b.key==="?")&&s.close();return}if(b.code==="Escape"&&!q.hidden){b.preventDefault(),R(!1);return}b.code==="KeyO"&&R(),(b.code==="KeyP"||b.code==="Escape")&&(b.preventDefault(),U("pause")),b.key==="?"&&U("help"),b.code==="KeyM"&&U("map"),b.code==="KeyL"&&!e.walker&&Q(),b.code==="KeyR"&&E(),b.code==="KeyT"&&X(),b.code==="KeyG"&&T(),b.code==="KeyF"&&H()}});const P=new ne;function I(b,D){if(f.hidden)return;if(g){if(D>0){g.push(D*1e3);const O=x.width+" × "+x.height;m.set(O,(m.get(O)??0)+1)}e.elapsed===null&&(e.completed&&U("results"),g=null)}const N=e.elapsed!==null||e.walker?.guided!=null;if(p!==N||u!==!!e.walker){p=N,u=!!e.walker,f.classList.toggle("guiding",p),f.classList.toggle("walking",u),ve("mode",u?p?"Passeggiata":"A piedi":p?"Volo guidato":"Volo libero"),f.querySelector(".brand use").setAttribute("href",u?"#i-walk":"#i-drone");const O=K("walk"),Y=u?"Passa in volo":"Passa a piedi";O.innerHTML=We(u?"drone":"walk")+"<span>"+(u?"Vola":"A piedi")+"</span>",O.title=Y+" (T)",O.setAttribute("aria-label",Y),ve("meter-title",u?"Percorsi":"Quota"),K("meter-icon").innerHTML='<use href="#i-'+(u?"walk":"height")+'"/>';const ae=K("right-stick"),ye=u?"Guarda intorno":"Quota e rotazione";ae.querySelector("span").textContent=ye,ae.setAttribute("aria-label","Leva · "+ye),K("resume").innerHTML=We("play")+(u?"Riprendi la passeggiata":"Riprendi il volo"),K("guide").innerHTML=We(p?"stop":"play")+"<span>"+(p?"Interrompi":u?"Passeggiata":"Volo guidato")+"</span>",K("route").hidden=!p,K("progress").max=u?je:Le,M=y=-1/0}const $=e.pose;if(!u){const O=(1+Math.tan($.pitch*ge)*t.projectionMatrix.elements[5])*50;i.hidden=O<=0||O>=100,i.hidden||(i.style.top=O+"%")}if(h){const O=[];for(const{button:Y,target:ae,lift:ye,distance:we,width:J,river:re}of S){if(u){Y.hidden=!0;continue}ae.y=e.floor(ae.x,ae.z)+ye,P.copy(ae).project(t);const me=(P.x+1)*innerWidth/2,le=(1-P.y)*innerHeight/2,ue=t.position.distanceTo(ae),de=J*(innerWidth<740?.44:.51);if(Y.hidden=P.z>=1||P.z<=-1||me<de+8||me>innerWidth-de-8||le<(innerWidth<620?180:125)||le>innerHeight-(re?140:100)||ue<(re?45:109)||ue>1500||p&&le<210&&Math.abs(me-innerWidth/2)<185||O.some(([oe,ie,ke])=>Math.abs(me-oe)<ke+de+10&&Math.abs(le-ie)<47),Y.hidden)continue;O.push([me,le,de]),Y.style.left=me.toFixed(1)+"px",Y.style.top=le.toFixed(1)+"px";const Pe=Math.round(ue)+" m";we.textContent!==Pe&&(we.textContent=Pe)}}if(!(b-y<40)){if(y=b,ve("height",String(Math.round(e.walker?.distance??$.y-e.floor($.x,$.z)))),ve("speed",String(Math.round(e.speed*3.6))),ve("notice",b<w?k:e.warning),Ji($.heading),e.walker?.guided!=null){const O=e.walker.guided;ve("leg",O<140?"Lungo il Busento":O<445?"Corso Telesio":O<512?"Piazza Duomo":"Verso il Rendano"),ve("timer",Math.round(O)+" / "+Math.round(je)+" m"),K("progress").value=O}else if(e.elapsed!==null){const O=e.elapsed;ve("leg",g?"Prova prestazioni":e.route==="corso"?St($):O<16?"Crati e Busento":O<46?"Verso il Duomo":O<75?"Salita al Castello":"Panorama sulla valle"),ve("timer",Qi(O)+" / 1:30"),K("progress").value=O}b-M<95||(M=b,ve("location",St($,u)),o(d,$,void 0,u))}}return{update:I,input:l,say:L,paused:()=>s.open}}const ar=[1,.85,.7,.6],or={steps:ar,target:1e3/30,slow:1e3/30*1.2,warmup:6e3,settle:700,pause:1500,frames:40,window:1500,gain:.08,raiseAfter:12e3,probation:2e4,backoff:3,lock:6e4,longest:6e5},Ea=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function nr(e={}){const t={...or,...e},o=t.steps.length-1;let a=0,n=0,r=t.warmup,s=[],f=0,c=null,l=0,i=0,d=0,h=null;function p(k){a=k,s=[],f=0,r=n+t.settle,c=null}const u=()=>Math.min(t.longest,t.raiseAfter*t.backoff**l);function y(k){const w=k.slice().sort((x,S)=>x-S),g=Ea(w,.5),m=g<=t.slow&&Ea(w,.75)<=1.3*g;if(h?.kind==="lower"){const{from:x,before:S}=h;if(h=null,g>S*(1-t.gain))return i++,d=n+Math.min(t.longest,t.lock*2**(i-1)),p(x)}if(g>t.slow){if(h?.kind==="raise"){l++;const{from:x}=h;return h=null,p(x)}if(n>=d&&a<o)return l++,h={kind:"lower",from:a,before:g,until:0},p(Math.min(o,a+(g>2*t.target?2:1)));c=null;return}if(h?.kind==="raise"){if(g>1.25*h.before){l++;const{from:x}=h;return h=null,p(x)}n>=h.until&&(h=null,l=Math.max(0,l-1));return}if(!m){c=null;return}c??=n,a>0&&n-c>=u()&&(h={kind:"raise",from:a,before:g,until:n+t.probation},p(a-1))}function M(){s=[],f=0,r=Math.max(r,n+t.pause)}return{frame(k){if(!(k>0)||k>250)return M(),t.steps[a];if(n+=k,n<r)return t.steps[a];if(s.push(k),f+=k,s.length>=t.frames||f>=t.window&&s.length>=10){const w=s;s=[],f=0,y(w)}return t.steps[a]},interrupt:M,get scale(){return t.steps[a]},get level(){return a}}}const ir=["base","service","street","roundabout","single","avenue","motorway","magna","umberto","stadi","paving","steps","mancini"],sa=16,Zt=1024,rr=Ze.x-Ze.width/2,sr=Ze.z-Ze.depth/2,cr=Math.ceil(Ze.width/sa),lr=Math.ceil(Ze.depth/sa),fr=`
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
`,dr=ir.map((e,t)=>`const int road_${e} = ${t};`).join(`
`)+`
      const int streetStride=${Zt};
      const ivec2 streetGrid=ivec2(${cr},${lr});
      const vec2 streetOrigin=vec2(${rr}.,${sr}.);
      const float streetCell=${sa}.;
      `+fr;function hr({offsets:e,segments:t}){for(const[o,a,n,r]of[["strade-indice",e,1,Qa],["strade-dati",t,4,Bo]]){const s=new Ua(a,Zt,a.length/(Zt*n),r,Ro);s.needsUpdate=!0,pe(o).value=s}}const Ue=10,po=`float hash31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`,pr=`
attribute vec3 offset;
attribute vec4 shape;
attribute vec3 tint;
attribute float part;
varying vec4 vTree;
varying vec3 vLocal;
varying vec3 vTint;
${po}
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
`;function Ba(e,t,o){e.onBeforeCompile=a=>{o&&(a.uniforms.foliageMask={value:o});const n=o?"varying vec2 vMaskUv; varying float vMaskPart;":"",r=o?"vMaskUv=foliageUv; vMaskPart=part;":"",s="float tv; vec3 treeP=treeLocal(position,part,shape,tv);",f="vec3 transformed=treeRotate(treeP,shape.w)+offset;"+r;a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+pr+"attribute vec2 foliageUv;"+n),o&&(a.fragmentShader="uniform sampler2D foliageMask;"+n+`
`+a.fragmentShader.replace("#include <alphamap_fragment>",`
        if (vMaskPart>1.5) {
          vec4 leaf=texture2D(foliageMask,vMaskUv);
          diffuseColor*=vec4(leaf.rgb*2.85,leaf.a);
        }`)),t?a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",s+f):(a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",s+`
          int tk=int(shape.x+.5);
          vec3 objectNormal=treeRotate(normalize(normal+vec3(0.,part<.5?0.:(tk==2||tk==4?.1:.42),0.)),shape.w);`).replace("#include <begin_vertex>",f+"vTree=vec4(tv,shape.w,part,shape.x); vLocal=treeP; vTint=tint;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          varying vec4 vTree;
          varying vec3 vLocal;
          varying vec3 vTint;
          ${po}`).replace("#include <color_fragment>",`
          float tdist=length(vViewPosition);
          float tnear=${o?"1.-smoothstep(50.,190.,tdist)":"0."};
          if (vTree.z<.5) diffuseColor.rgb=vec3(.11,.085,.065)*(.75+.5*vTree.x);
          else {
            float vert=clamp(vTree.x,0.,1.), seed=vTree.y; // multisampling can extrapolate below zero
            float c=vnoise(vLocal*.48+seed*3.), seam=vnoise(vLocal*1.35+seed*7.);
            c=mix(c,seam,.42);
            float ao=mix(.5,1.08,pow(vert,.65));
            float s=ao*(.48+1.14*c)*(.74+.52*seam);
            vec3 warm=vec3(1.05,1.01,.86), cool=vec3(.78,.9,.92);
            diffuseColor.rgb*=vTint*s*mix(cool,warm,smoothstep(.3,.85,vert*.5+c*.6));
            ${o?`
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
          ${o?`if (vTree.z>.5 && tnear>.001) {
            vec3 q=vLocal*1.1+vTree.y*7., q2=vLocal*4.4+vTree.y*3.;
            normal=normalize(normal+(vec3(vnoise(q),vnoise(q+17.1),vnoise(q+31.7))-.5)*1.1*tnear
              +(vec3(vnoise(q2),vnoise(q2+17.1),vnoise(q2+31.7))-.5)*1.5*(1.-smoothstep(30.,110.,length(vViewPosition))));
          }`:""}`))},e.customProgramCacheKey=()=>(t?"d":"l")+(o?"1":"0")}function ur(e){const t=(1+Math.sqrt(5))/2,o=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];let a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let n=0;n<e;n++){const r=new Map,s=[],f=(c,l)=>{const i=c<l?c+"_"+l:l+"_"+c;return r.has(i)||(r.set(i,o.length),o.push(o[c].map((d,h)=>(d+o[l][h])/2))),r.get(i)};for(const[c,l,i]of a){const d=f(c,l),h=f(l,i),p=f(i,c);s.push([c,d,p],[l,h,d],[i,p,h],[d,h,p])}a=s}return{pos:o,faces:a}}const gr=[[0,0,0,.8,1],[.56,.1,.12,.5],[-.52,.12,.36,.5],[.12,.18,-.6,.5],[-.12,.64,.08,.46],[.3,-.22,.5,.4],[-.42,-.12,-.42,.42]],mr={pos:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces:[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]]};function vr(e,t){const o=[],a=[],n=[],r=[],s=[],f=e==="near"?gr:[[0,0,0,1,0]];for(const[d,h,p,u,y]of f){const{pos:M,faces:k}=t<0?mr:ur(e==="near"?y??0:t),w=o.length/3;for(const g of M){const m=Math.hypot(...g),x=[g[0]/m,g[1]/m,g[2]/m],S=[d+x[0]*u,h+x[1]*u,p+x[2]*u],L=Math.hypot(...S)||1;o.push(...S),n.push(0,0);const v=x[0]*.55+S[0]/L*.45,F=x[1]*.55+S[1]/L*.45,B=x[2]*.55+S[2]/L*.45,A=Math.hypot(v,F,B);a.push(v/A,F/A,B/A),r.push(1)}for(const g of k)s.push(g[0]+w,g[1]+w,g[2]+w)}if(e!=="far"){const d=Sn(e==="near"?827:t<1?431:973),h=e==="near"?42:t<1?9:16;for(let p=0;p<h;p++){const u=d()*Math.PI*2,y=(d()-.49)*1.68,M=.86*Math.sqrt(1-y*y),k=[Math.cos(u)*M,y,Math.sin(u)*M],w=new ne(...k).normalize();let g=new ne().crossVectors(w,new ne(0,1,0));g.lengthSq()<.01&&g.set(1,0,0),g.normalize();const m=new ne().crossVectors(w,g).normalize(),x=Math.floor(d()*4),S=x%2,L=Math.floor(x/2),v=o.length/3,F=.21+d()*.1,B=.24+d()*.11;for(let A=0;A<2;A++){const E=A*Math.PI*.56+d()*.35,X=g.clone().multiplyScalar(Math.cos(E)).addScaledVector(m,Math.sin(E)),T=new ne().crossVectors(w,X).addScaledVector(w,A===0?.85:-1.6).normalize(),_=new ne(...k),Q=[_.clone().addScaledVector(X,-F).addScaledVector(T,-B),_.clone().addScaledVector(X,F).addScaledVector(T,-B),_.clone().addScaledVector(X,F).addScaledVector(T,B),_.clone().addScaledVector(X,-F).addScaledVector(T,B)];for(const[j,q]of Q.entries()){o.push(q.x,q.y,q.z),a.push(w.x,w.y,w.z),r.push(2);const G=j===1||j===2?1:0,R=j>=2?1:0;n.push((S+.02+G*.96)/2,(L+.02+R*.96)/2)}s.push(v+4*A,v+4*A+1,v+4*A+2,v+4*A,v+4*A+2,v+4*A+3)}}}const c=o.length/3,l=(d,h,p,u,y)=>{o.push(d,h,p),a.push(u,0,y),n.push(.125,.125),r.push(0)};if(e==="near"){for(const d of[0,1])for(let h=0;h<4;h++){const p=h*Math.PI/2+Math.PI/4;l(Math.cos(p),d,Math.sin(p),Math.cos(p),Math.sin(p))}for(let d=0;d<4;d++){const h=(d+1)%4;s.push(c+d,c+h,c+4+d,c+h,c+4+h,c+4+d)}}else if(e==="mid"){for(const d of[0,Math.PI/2])for(const h of[0,1])for(const p of[-1,1])l(Math.cos(d)*p,h,Math.sin(d)*p,Math.cos(d)*p,Math.sin(d)*p);for(const d of[0,4])s.push(c+d,c+d+1,c+d+3,c+d,c+d+3,c+d+2)}const i=new Ho;return i.setAttribute("position",new vt(o,3)),i.setAttribute("normal",new vt(a,3)),i.setAttribute("foliageUv",new vt(n,2)),i.setAttribute("part",new vt(r,1)),i.setIndex(s),i}function Nt(e,t,o,a){const n=vr(e,o),r=new Vo(new Float32Array(t*Ue),Ue);r.setUsage(Uo),n.setAttribute("offset",new nt(r,3,0)),n.setAttribute("shape",new nt(r,4,3)),n.setAttribute("tint",new nt(r,3,7)),n.instanceCount=0;const s=e==="far"?{FAR:1,VFAR:1}:e==="mid"&&o<1?{FAR:1}:void 0,f=new Na,c=new Oo({depthPacking:No,side:da});if(a)for(const i of[f,c])i.alphaTest=.31,i.side=da;if(s)for(const i of[f,c])Object.assign(i,{defines:s});Ba(f,!1,a),Ba(c,!0,a);const l=new mt(n,f);return l.customDepthMaterial=c,l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,{mesh:l,buffer:r,geometry:n,array:r.array,count:0,capacity:t}}function br(e,t,o,a){a.wrapS=a.wrapT=Ct;const n=t.length/Ue,r=o?0:230,s=o?330:480,f=o?1100:1500,c={near:Nt("near",o?1:4200,0,a),mid:Nt("mid",n,o?0:1,a),far:Nt("far",n,o?-1:0)},l=new Ha;l.name="Alberi",l.userData.sets=c;for(const v of Object.values(c))l.add(v.mesh);e.add(l);const i=new Do,d=new Wo,h=new ne(1/0,0,0),p=new ne,u=new ne,y=new ne;let M=0,k=!0,w=!1;const g=Math.cos((o?3:1.4)*Math.PI/180),m=o?9:4,x=o?.05:.025;function S(v){const F=v.projectionMatrix.elements,B=F[0]+F[5]*7.3;v.getWorldDirection(p);const{x:A,y:E,z:X}=v.getWorldPosition(y);if(!k&&!w&&B===M&&p.dot(u)>g&&(A-h.x)**2+(E-h.y)**2+(X-h.z)**2<m*m)return;h.set(A,E,X),u.copy(p),M=B,i.setFromProjectionMatrix(d.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse));const T=i.planes.map(_=>[_.normal.x,_.normal.y,_.normal.z,_.constant]);for(const _ of Object.values(c))_.count=0;for(let _=0;_<n;_++){const Q=_*Ue,j=t[Q],q=t[Q+1],G=t[Q+2],R=j-A,z=q-E,W=G-X,V=Math.sqrt(R*R+z*z+W*W);if(V>f+350*t[Q+6])continue;let H=c.far;if(!k){const I=Math.max(t[Q+4],t[Q+5])+3+V*x;let b=!0;for(let D=0;D<6;D++){const N=T[D];if(N[0]*j+N[1]*(q+t[Q+4]*.5)+N[2]*G+N[3]<-I){b=!1;break}}if(!b)continue;H=V<r&&c.near.count<c.near.capacity?c.near:V<s?c.mid:c.far}const U=H.count++*Ue,P=H.array;for(let I=0;I<Ue;I++)P[U+I]=t[Q+I]}w=k,k=!1;for(const _ of Object.values(c))_.geometry.instanceCount=_.count,_.buffer.clearUpdateRanges(),_.buffer.addUpdateRange(0,Math.max(1,_.count)*Ue),_.buffer.needsUpdate=!0}const L=e.onBeforeRender;e.onBeforeRender=function(...v){L.apply(this,v),v[0].shadowMap.needsUpdate&&(k=!0),S(v[2])}}const be=e=>{const t=e.toFixed(4);return t.includes(".")?t:t+"."},[ct,lt]=na(0,0),[$t,ea]=na(1,0),Ra=e=>`vec2[${e.length}](${e.map(([t,o])=>`vec2(${be(t)},${be(o)})`).join(",")})`,ca=`
vec2 squareTilt=vec2(0.);
float sqHash(vec2 p) { vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float sqNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(sqHash(i),sqHash(i+vec2(1.,0.)),f.x),mix(sqHash(i+vec2(0.,1.)),sqHash(i+1.),f.x),f.y);
}
vec2 squareFrame(vec2 p) {
  p-=vec2(${be(ct)},${be(lt)});
  vec2 side=vec2(${be($t-ct)},${be(ea-lt)});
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
  const vec2 lane[${Rt.length}]=${Ra(Rt)};
  float off=1e3, along=0., run=0.;
  for (int i=0;i<${Rt.length-1};i++) {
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
  const vec2 edge[${wt.length}]=${Ra(wt)};
  bool hit=false;
  for (int i=0;i<${wt.length};i++) {
    vec2 a=edge[i], b=edge[i==0?${wt.length-1}:i-1];
    if ((a.y>p.y)!=(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) hit=!hit;
  }
  return hit?vec4(squarePaving(p,px),1.):vec4(0.);
}
`,uo="normal=normalize(normal+mat3(viewMatrix)*vec3(squareTilt.x,0.,squareTilt.y));",go=e=>{e.vertexShader=`varying vec3 vSpot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=(modelMatrix*vec4(position,1.)).xyz;`)};Se("piazza-ciottoli",e=>{e.onBeforeCompile=t=>{go(t),t.fragmentShader=`varying vec3 vSpot;
`+ca+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float px=clamp(.55*max(length(dFdx(vSpot.xz)),length(dFdy(vSpot.xz))),.001,.7);
        diffuseColor.rgb*=squarePaving(vSpot.xz,px);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+uo)},e.customProgramCacheKey=()=>"piazza-ciottoli"});Se("piazza-lastre",e=>{e.onBeforeCompile=t=>{go(t),t.fragmentShader=`varying vec3 vSpot;
`+ca+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.rgb+=vec3(.075,.072,.062)*smoothstep(.55,.95,spots)*fine*smoothstep(.3,.8,broad);`)},e.customProgramCacheKey=()=>"piazza-lastre"});Se("colature",e=>{const t=e.onBeforeCompile;e.onBeforeCompile=(a,n)=>{t.call(e,a,n),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 from=vSpot.xz-vec2(${be(ct)},${be(lt)});
        float h=vSpot.y-${be(cn)}, x=dot(vSpot.xz,vec2(${be($t-ct)},${be(ea-lt)}));
        const vec4 ledges=vec4(17.2,9.05,6.92,4.92);
        float stain=0.;
        // Only on the front of the church, not on its sides.
        if (dot(from,vec2(${be(ea-lt)},${be(ct-$t)}))>-.4) for (int i=0;i<4;i++) {
          float below=ledges[i]-h, reach=.5+2.3*patches(vec2(x*2.3,float(i)*7.));
          if (below>0. && below<reach) stain=max(stain,(1.-below/reach)*smoothstep(.45,.8,patches(vec2(x*5.5,h*.25+float(i)*3.))));
        }
        diffuseColor.rgb*=1.-vec3(.36,.38,.4)*stain;
      }`)};const o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-colature"});Se("terreno",(e,t,o,a)=>{e.customProgramCacheKey=()=>`terrain-${o.length}-${a}`,e.onBeforeCompile=n=>{n.uniforms.sheet={value:new ha(t.x,t.z,t.width,t.depth)},n.vertexShader=`uniform vec4 sheet; varying vec2 vGround;
`+n.vertexShader.replace("#include <uv_vertex>","vMapUv = .5+((modelMatrix*vec4(position,1.)).xz-sheet.xy)/vec2(sheet.z,-sheet.w);").replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround = (modelMatrix*vec4(position,1.)).xz;`),n.uniforms.soil=pe("soil"),a&&Object.assign(n.uniforms,{streetIndex:pe("strade-indice"),streetData:pe("strade-dati"),asphaltMap:pe("asphalt")});const r=o.map(({photo:s,area:f,opacity:c},l)=>(n.uniforms[`overlayMap${l}`]=pe(s),n.uniforms[`overlayArea${l}`]={value:new ha(f.x,f.z,f.width,f.depth)},n.uniforms[`overlayOpacity${l}`]=c?pe(c):{value:1},`if (overlayOpacity${l}>0.) {
        vec4 r=overlayArea${l};
        float edge=min(r.z*.5-abs(vGround.x-r.x),r.w*.5-abs(vGround.y-r.y));
        if (edge>0.) {
          vec2 uv=vec2(.5+(vGround.x-r.x)/r.z,.5-(vGround.y-r.y)/r.w);
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(overlayMap${l},uv).rgb,overlayOpacity${l}*smoothstep(0.,30.,edge));
        }
      }`)).join(`
`);n.fragmentShader=`varying vec2 vGround;
      uniform sampler2D soil;
      ${o.map((s,f)=>`uniform sampler2D overlayMap${f}; uniform vec4 overlayArea${f}; uniform float overlayOpacity${f};`).join(`
`)}
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      ${a?dr:""}
      ${a?ca:""}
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
        ${a?`diffuseColor.rgb=streets(diffuseColor.rgb,vGround,dist);
        vec4 square=squareGround(vGround,clamp(.55*max(length(dFdx(vGround)),length(dFdy(vGround))),.001,.7));
        diffuseColor.rgb=mix(diffuseColor.rgb,square.rgb,square.a);`:""}
      }`),a&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+uo))}});Se("acqua",(e,t)=>{const o=a=>({value:new Lt(a)});e.onBeforeCompile=a=>{Object.assign(a.uniforms,{seconds:pe("secondi"),lips:{value:Array.from({length:64},(n,r)=>new ot(...t[r]??[-1,0]))},deep:o("#424637"),shallow:o("#958264"),horizon:o("#deebef"),zenith:o("#779ac1"),foamColor:o("#e4ebe5")}),a.vertexShader=`varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      attribute float depth; attribute float lane;
      `+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 river = uv; vDepth = depth; vLane = lane;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vWater = (modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`uniform float seconds; uniform vec2 lips[64]; uniform vec3 deep, shallow, horizon, zenith, foamColor;
      varying vec2 river; varying float vDepth; varying vec3 vWater; varying float vLane;
      float h21(vec2 p){ vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      `+a.fragmentShader.replace("#include <color_fragment>",`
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
        #include <opaque_fragment>`)}});Se("lastricato",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float style; varying float vStyle; varying vec2 vStone;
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
      }`)}});Se("ciottoli-ad-anello",(e,t,o)=>{e.onBeforeCompile=a=>{a.vertexShader=`varying vec2 paving;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xz-vec2(`+t+","+o+");"),a.fragmentShader=`varying vec2 paving;
`+a.fragmentShader.replace("#include <color_fragment>",`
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
    `)}});Se("auto-semplice",e=>{e.onBeforeCompile=t=>{t.vertexShader=`attribute float painted;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      #ifdef USE_INSTANCING_COLOR
        vColor.xyz=color*color*mix(vec3(1.),instanceColor,painted);
      #endif`)}});Se("stralli",(e,t)=>{e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a*=min(.6,75./distance(cameraPosition,vec3(${t.map(a=>a.toFixed(2))})));`)},e.customProgramCacheKey=()=>"stralli-"+t});const fe=new URLSearchParams(location.search),Be=new Za,mo=50;let Da=0;function gt(e){const t=Da=Math.max(Da,Math.round(e));K("loading-progress").value=t,K("loading-percent").textContent=t+"%"}Be.onProgress=(e,t,o)=>gt(mo*t/o);function Ht(e,t){return gt(e),K("loading-phase").textContent=t,new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0)))}function xr(e){return gt(e),ro()}async function yr(e,t){Be.itemStart(e);try{const o=await fetch("./"+e);if(!o.ok)throw new Error("Dati mancanti · "+e);return await t(o)}finally{Be.itemEnd(e)}}function Wa(e,t=!1){return ra("./data/"+e+".webp",Be,t)}async function wr(){const e=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||/Mobi|Android/i.test(navigator.userAgent),t=e||innerWidth<700,o=K("rotate"),a=matchMedia("(orientation:portrait)");let n=0,r=!0,s=()=>{};function f(){const C=e&&a.matches;C&&!o.open?(s(),o.showModal()):!C&&o.open&&o.close(),n=0}o.addEventListener("cancel",C=>C.preventDefault()),a.addEventListener("change",f),window.addEventListener("resize",f),f();const c=new Ko({canvas:K("view"),alpha:!1,powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.shadowMap.type=Go;const l=new Xo,i=new Ja(59,1,.4,13500),d=fe.has("scala")?ee(Number(fe.get("scala"))||1,.3,1):void 0,h=d===void 0&&t&&(!fe.has("check")||fe.has("dinamica"))?nr():null;let p=d??1;const u=()=>p*Math.min(devicePixelRatio,t?1.35:1.75,Math.sqrt((t?13e5:37e5)/(innerWidth*innerHeight)));function y(){c.setPixelRatio(u()),c.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,i.fov=ee(59/Math.min(1,i.aspect)**.35,59,80),i.updateProjectionMatrix()}window.addEventListener("resize",y),y();const M=c.domElement;M.addEventListener("webglcontextlost",()=>vo("Grafica sospesa. Ricarica la scena per riprendere il volo.")),M.addEventListener("webglcontextrestored",()=>location.reload()),ki();const k=pe("secondi");k.value=0;const w=Fi(c,i,t,k),g=qa(c,Be,t),m=["city","corso","collegamento","nord","est","valley"],x=Promise.all([...m.map(C=>g.load(C)),g.load("sky",!1)]);x.catch(()=>{});const S="citta/",L=new URL("./"+S,location.href).href,v=An(L),F=async(C,Z)=>{Be.itemStart(C);try{return await Z(C)}finally{Be.itemEnd(C)}},B=await yr(S+(t?Zo:$o),C=>C.json()),{files:A}=B,E=!t&&B.pages?.length?Va(()=>import("./pagine-LIFI9Wns.js"),__vite__mapDeps([2,1,3,4,5]),import.meta.url).catch(C=>{console.warn("Uso le anteprime per i dettagli locali",C)}):void 0,X=F(B.blocks[0].file,C=>v.read(C));X.catch(()=>{});let T=()=>{};const _=new Promise(C=>{T=C}).then(()=>fetch(L+A.mappa)).then(C=>C.blob()).then(C=>createImageBitmap(C)),[Q,j,q,G,R]=await Promise.all([Wa("branches"),qn(B.textures,C=>Wa(C,t&&C==="asphalt"),C=>ra(L+C,Be)),F(A.collisioni,v.plain),F(A.piante,v.read),F(A.strade,v.read)]);await Ht(mo,"Preparazione del terreno…"),Q.wrapS=Q.wrapT=Ct;const z=await x,W=z.pop();g.dispose();const V=new Map(m.map((C,Z)=>[C,z[Z]]));for(const[C,Z]of V)Z.colorSpace=it,Z.anisotropy=4,pe(C).value=Z;W.colorSpace=it,W.wrapS=Ct,await _a(c,[Q,...j.filter(C=>C!==null),...V.values(),W]);const H=pe("ovest"),U=pe("ovest-opacita");H.value=V.get("valley"),U.value=0;let P,I;function b(C,Z){const Ae=Math.max(0,Math.abs(C-bt.x)-bt.width/2),Te=Math.max(0,Math.abs(Z-bt.z)-bt.depth/2);if(I||Math.hypot(Ae,Te)<=950)return I??=(()=>{const se=qa(c,new Za,t);return se.load("ovest").finally(se.dispose)})().then(async se=>(se.colorSpace=it,se.anisotropy=4,await _a(c,[se]),H.value=se,P=performance.now(),!0)).catch(se=>(console.error("Impossibile caricare l’ortofoto ovest",se),!1))}hr({offsets:Float32Array.from(R.streams["long:4"]),segments:R.streams["float:32"]});const D=_n(B,j,C=>V.get(C),B.textures),{hour:N,day:$}=ji(fe),{sky:O,light:Y,setTime:ae,lit:ye}=Ti(l,t,W,N,$);l.add(...In(B)),br(l,G.streams["float:40"],t,Q),await Ht(60,"Preparazione degli edifici…");const we=ui(q),J=new Oi(we.floor,[],Fe);Object.assign(J.airspace,we);const re=new Bn(l,B,D,v.read,t?{ask:150,drop:350}:{ask:300,drop:600});E?.then(C=>{C&&(re.pages=new C.Pages(B,D,C.pageSource(c,L),Z=>c.initTexture(Z)))}),await re.open(X);const me=w.compile(En(B,D),l);function le(C,Z="centro"){J.reset(C,Z),c.shadowMap.needsUpdate=!0,n=0}const ue=tr(J,i,Hi(_),le,N,ae),de=fe.get("view")?.split(",").map(Number),Pe=Number(fe.get("t")),oe=fe.get("luogo"),ie=oe==="piazza-bilotti"?Re.find(C=>C.name==="Piazza Bilotti"):[...Ne,...He,...Ke].find(C=>C.id===oe),ke=fe.has("corso")?"corso":"centro",xe=fe.has("piedi");if(xe&&(fe.has("tour")||!de&&!ie&&ke==="centro")){const C=ut.find(Z=>Z.id===fe.get("piedi"))??ut[0];J.land(pt(C.at)),fe.has("tour")&&J.walker&&(J.walker.guided=C.at)}else if(fe.has("tour"))le(0,ke),J.elapsed=0;else if(de?.length===5&&de.every(Number.isFinite)){const[C,Z,Ae,Te,se]=de,[tt,Ft]=Ui(Fe,C,Ae);le({x:tt,y:ee(Z,180,550),z:Ft,heading:Te,pitch:ee(se,-90,90)}),xe&&J.land()&&(J.pose.pitch=ee(se,-88,75))}else ie?(le(ie.pose),xe&&J.land(ie.walk)):xe&&ke==="corso"?(le(0,"corso"),J.land(Re[0].walk)):Number.isFinite(Pe)&&le(ee(Pe,0,Le),ke);async function De(C,Z){le(C,Z),await Ie()}async function Ie(C,Z){const{x:Ae,y:Te,z:se}=J.pose;Y(Ae,se,c.shadowMap,performance.now(),re),re.update(new ne(Ae,Te,se)),await re.settled(C,Z),c.shadowMap.needsUpdate=!0}fe.has("check")&&Object.assign(window,{sim:{flight:J,renderer:c,scene:l,camera:i,blocks:re,downloaded:()=>v.total.bytes,visit:De,settle:Ie,walkAt:pt,setTime:ae,resolution:()=>({scale:p,level:h?.level}),waitForWest:()=>b(J.pose.x,J.pose.z)??Promise.resolve(!1),westOpacity:()=>U.value}}),s=ue.input.clear,await Ie(fe.has("check")?void 0:120,C=>gt(62+30*C)),await Ht(94,"Preparazione della vista…"),await me,await xr(98),document.addEventListener("visibilitychange",()=>{ue.input.clear(),n=0});let $e=J.walker,et=-1/0,he=!1;c.setAnimationLoop(C=>{const Z=n?(C-n)*.001:0;if(n=C,o.open||ue.paused()||document.hidden){n=0;return}if(h){Z===0&&h.interrupt();const la=Z>0?h.frame(Z*1e3):h.scale;la!==p&&(p=la,y())}Z>0&&J.step(J.elapsed===null?Math.min(Z,.1):Z,ue.input.read());const Ae=J.walker?.12:.4;i.near!==Ae&&(i.near=Ae,i.updateProjectionMatrix());const{x:Te,y:se,z:tt,heading:Ft,pitch:bo}=J.pose;b(Te,tt),P!==void 0&&(U.value=ee((C-P)/420,0,1),U.value===1&&(P=void 0));const xo=J.walker&&J.walker===$e&&Z>0;i.position.set(Te,xo?se+(i.position.y-se)*Math.exp(-Z*17):se,tt),$e=J.walker,i.rotation.set(bo*ge,-Ft*ge,0,"YXZ"),O.position.copy(i.position),Y(Te,tt,c.shadowMap,C,re),C-et>120&&(re.update(i.position),et=C,re.failures>=12&&!he&&ue.say("I dettagli della città non arrivano · Controlla la rete o ricarica la pagina",9e3),he=re.failures>=12),re.stale(C,J.speed<1)&&(c.shadowMap.needsUpdate=!0),r||re.pages?.frame(),k.value+=Math.min(.1,Z),w(l,re,ye),r&&(r=!1,gt(100),K("loading").hidden=!c.getContext().isContextLost(),K("hud").hidden=fe.get("hud")==="0",document.body.dataset.ready="true",performance.mark("flight-ready"),T(),n=0),ue.update(C,Z)})}function vo(e){const t=K("loading");if(t.hidden=!1,K("loading-meter").hidden=!0,K("loading-phase").textContent=e,!t.querySelector("button")){const o=document.createElement("button");o.className="primary",o.textContent="Riprova",o.onclick=()=>location.reload(),t.appendChild(o);const a=document.createElement("a");a.href="./index.html?sito",a.textContent="Torna al sito",t.appendChild(a)}}wr().catch(e=>{console.error(e),vo("Impossibile avviare il volo. Controlla che WebGL 2 sia disponibile e i file del gioco siano raggiungibili.")});export{xi as t,bi as w};
