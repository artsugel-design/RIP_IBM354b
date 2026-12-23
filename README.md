# Разработка интернет-приложений — МГТУ им. Н. Э. Баумана

Цугель Арсений Сергеевич, ИБМ3-54Б. Тема работ — МГТУ им. Н. Э. Баумана и каталог дисциплин.

| Работа | Исходники | Отчёт |
| --- | --- | --- |
| ЛР №1. HTML/CSS, вариант 18 | [lab1/](lab1/) | [PDF](reports/LR_01_BMSTU.pdf) |
| ЛР №2. JavaScript, вариант 6 (x²) | [lab2/](lab2/) | [PDF](reports/LR_02_BMSTU.pdf) |
| ЛР №3. Каталог дисциплин, вариант 4 | [lab3/](lab3/) | [PDF](reports/LR_03_BMSTU.pdf) |
| ЛР №4. Веб-сервис каталога | [lab4/](lab4/) | [PDF](reports/LR_04_BMSTU.pdf) |
| ЛР №5. AJAX / XMLHttpRequest | [lab5/](lab5/) | [PDF](reports/LR_05_BMSTU.pdf) |
| ЛР №6. Fetch и сборка | [lab6/](lab6/) | [PDF](reports/LR_06_BMSTU.pdf) |
| ДЗ. Функции и 3D-визуализация | [hw/](hw/) | [PDF](reports/DZ_BMSTU.pdf) |

## Запуск

- **ЛР №1–2:** открыть `calculator.html` из соответствующей папки в браузере. В ЛР №1 проверяется вёрстка, в ЛР №2 — вычисления.
- **ЛР №3 и ДЗ:** перейти в нужную папку, выполнить `npm start` и открыть <http://127.0.0.1:8080/>. Обе работы используют один порт, поэтому запускайте их по очереди. Готовые сборки уже в папках.
- **ЛР №4:** в `lab4/` выполнить `npm ci`, затем `npm start`; список доступен по адресу <http://127.0.0.1:3000/api/subjects>. Независимая коллекция для проверки: [Postman](lab4/postman/BMSTU.postman_collection.json).

- **ЛР №5:** запустить API в `lab4/`, затем отдельно `npm start` в `lab5/`. Открыть <http://127.0.0.1:8080/>. По умолчанию CORS запрещён для демонстрации; разрешение только локального origin описано в [инструкции](lab5/README.md).
- **ЛР №6:** остановить старые серверы. В `lab4/` выполнить `npm ci` и `npm start`. Открыть <http://127.0.0.1:3000/>; готовая сборка в `lab4/public/`. Исходники без сборки и API в `lab6/`; пересборка из этой папки: `npm ci`, затем `npm run build -- ../lab4/public`.

Отдельные ветки для защиты: [ЛР1](https://github.com/artsugel-design/RIP_IBM354b/tree/lab1-html-css), [ЛР2](https://github.com/artsugel-design/RIP_IBM354b/tree/lab2-calculator-js), [ЛР3](https://github.com/artsugel-design/RIP_IBM354b/tree/lab3-catalog), [ЛР4](https://github.com/artsugel-design/RIP_IBM354b/tree/lab4-api), [ЛР5](https://github.com/artsugel-design/RIP_IBM354b/tree/lab5-ajax), [ЛР6](https://github.com/artsugel-design/RIP_IBM354b/tree/lab6-fetch), [ДЗ](https://github.com/artsugel-design/RIP_IBM354b/tree/hw-catalog).

Требуется Node.js для работ №3–6 и ДЗ. Подробности и примеры — в README каждой работы. Старые файлы калькулятора в корне оставлены без изменений; актуальные версии находятся в `lab1/` и `lab2/`.
