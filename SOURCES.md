# Источники

Проверено 4 декабря 2026 года.

## Регламент

- [Регламент Forester официального дилера Subaru «У Сервис+»](https://www.subarumoscow.ru/service/to/forester/). В HTML таблицы отметки замены находятся в ячейках `div.check`; заголовки столбцов включают километры и месяцы. Из неё взяты интервалы в `dist/regulations.js`. Строка охлаждающей жидкости явно помечена «до 12МГ». Это опубликованный дилерский регламент; применимость к конкретному рынку поставки окончательно сверяется по сервисной книжке/VIN.
- [Современная общая таблица Subaru](https://subaru.ru/pdf/vehicle_maintenance_1.pdf). Использована для пояснения особого срока Subaru Super Coolant. Строка АКПП этой таблицы относится к 5-ступенчатой трансмиссии и не использована для 4AT владельца.

Заводские интервалы хранятся отдельно от личных. Для масла пользователь указал 5000 км; срок 12 месяцев взят из регламента. Износ тормозных дисков и колодок не подменяется фиксированным сроком замены. Сроки последующих замен в приложении считаются от фактической записи, а не от кратного значения одометра.

## Изображение

`dist/forester-burgundy.png` создано встроенным image_gen. Это реалистичное изображение модели, не фотография автомобиля владельца.

Промпт: «Use case: product-mockup. Asset type: car image for a personal vehicle maintenance PWA. Primary request: a highly realistic photographic studio cutout of a dark burgundy metallic red 2010 Subaru Forester SH generation, 2.0 naturally aspirated EJ204, stock body, no hood scoop, left hand drive. Must faithfully resemble the actual third-generation 2008-2010 Subaru Forester SH: tall boxy cabin, characteristic angular headlamps and original pre-facelift grille, factory silver alloy wheels, roof rails, realistic proportions. Three-quarter FRONT view with front pointing toward the right side of image, entire vehicle and all wheels in frame, camera near headlamp height, 70mm product photography. Deep dark wine red paint with subtle realistic studio reflections, black window trim, silver wheels. Clean authentic automotive photography, crisp details, no cartoon or vector style. Transparent alpha background, no floor or setting, retain only a subtle contact shadow under the car. Wide composition about 3:2, centered vehicle fills frame with generous 8% clear margins. No text, no watermark, no people, blank neutral number plate. This is a representative generated vehicle image, not the owner's actual car.»
