# ЛР № 4. Веб-сервис каталога дисциплин МГТУ им. Н. Э. Баумана
Цугель Арсений Сергеевич, ИБМ3-54Б. Тема продолжает каталог ЛР № 3.

1. Установите Node.js 22 или 24 с npm.
2. Откройте терминал в папке lab4. Выполните npm ci, затем npm start.
3. Откройте http://127.0.0.1:3000/api/subjects — сервер вернёт JSON с шестью дисциплинами.
4. В Postman Desktop выберите Import и файл postman/BMSTU.postman_collection.json. Запустите запросы сверху вниз или нажмите Run collection. Идентификатор созданной записи сохраняется автоматически. После удаления повторный GET возвращает 404. Пустое название даёт 400.
5. Покажите преподавателю src/router.js, функцию addSubject в src/model.js и data/subjects.json. Остановить процесс можно через Ctrl+C. Повторный запуск сохраняет изменения.
6. Сервер печатает метод, путь и статус каждого запроса. Для проверки из второго терминала:

   ```bash
   curl -i http://127.0.0.1:3000/api/subjects/calculus
   curl -i "http://127.0.0.1:3000/api/subjects?title=мат"
   ```

Отчёт: [ЛР № 4](../reports/LR_04_BMSTU.pdf).

Задание: https://github.com/iu5git/JavaScript#лабораторная-работа-4
Методика: https://github.com/iu5git/JavaScript/tree/main/tutorials/backend/example-expressjs
