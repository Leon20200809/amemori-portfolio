# 05章「願いの亀」個別原画への差し替え

現行WebP単体で1枚目の下端・右端、2枚目の左端・下端・右端、3枚目の右端に断片を確認。4枚目も同じ手順で原画から出力する。

[支給原画フォルダ](https://drive.google.com/drive/folders/1GfRLVpQEPPBs0QrNHqPx1706oGt3T6oK) の2048px正方形PNGを使用。左から順に src/assets/works/characters/ の以下のファイルを置換。

1. [IMG_1986.PNG](https://drive.google.com/file/d/1QmpISUF3SJQ_gUws8HxLWbuTwO72e7OH/view?usp=drivesdk) → wish-turtle-listening.webp
2. [IMG_2081.PNG](https://drive.google.com/file/d/1mhsuEj8yvHK3u2tqQZiFmbJqs86ep-0n/view?usp=drivesdk) → wish-turtle-sleeping.webp
3. [IMG_2079.PNG](https://drive.google.com/file/d/1XXw-gRoh1kdoQJXnUb8kF-H7vhg4IB1s/view?usp=drivesdk) → wish-turtle-smile.webp
4. [IMG_1987.PNG](https://drive.google.com/file/d/1xvYDuaSGUccb7wPrwZ2aoR8XjSmXWz1h/view?usp=drivesdk) → wish-turtle-seated.webp

- 原画の全画面・透過・色・比率を保ち840px正方形WebPへ。眠る亀の金色の粒と尾を含め原画内の装飾を保持。切り抜き、描き足し、背景合成、CSSでの隠蔽は禁止。
- 既存の順序・alt・本文・レイアウトを維持。台帳のP07-Aは願いの亀4点の受領・配置状況のみ訂正し、ファイル対応を記録。他章・別PR・Drive原本は変更しない。
- git diff --check、npm run build、previewで1280/390/320pxの画像端・透過・順序・横溢れを確認。拡大表示も可能なら確認。比較画像とSHA、未検証事項をPRとSlackに報告。検収までDraft維持、マージ・公開なし。
