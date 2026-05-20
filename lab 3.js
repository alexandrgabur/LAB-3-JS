/**
 * Массив транзакций
 * Каждая транзакция содержит информацию:
 * id, дату, сумму, тип, описание, магазин и тип карты
 */
const transactions = [
  {
    transaction_id: 1,
    transaction_date: "2024-03-15",
    transaction_amount: 100,
    transaction_type: "debit",
    transaction_description: "Продукты",
    merchant_name: "Linella",
    card_type: "debit"
  },
  {
    transaction_id: 2,
    transaction_date: "2024-03-16",
    transaction_amount: 200,
    transaction_type: "credit",
    transaction_description: "Зарплата",
    merchant_name: "Company",
    card_type: "credit"
  },
  {
    transaction_id: 3,
    transaction_date: "2024-04-01",
    transaction_amount: 50,
    transaction_type: "debit",
    transaction_description: "Кофе",
    merchant_name: "Starbucks",
    card_type: "debit"
  }
];

/**
 * Получить уникальные типы транзакций
 * Например: ["debit", "credit"]
 */
function getUniqueTransactionTypes(transactions) {

  // Создаем Set для хранения уникальных значений
  const types = new Set();

  // Перебираем все транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Добавляем тип транзакции в Set
    // Set автоматически убирает дубликаты
    types.add(transactions[i].transaction_type);
  }

  // Преобразуем Set обратно в массив
  return Array.from(types);
}

/**
 * Посчитать общую сумму всех транзакций
 */
function calculateTotalAmount(transactions) {

  // Переменная для хранения суммы
  let sum = 0;

  // Проходим по всем транзакциям
  for (let i = 0; i < transactions.length; i++) {

    // Прибавляем сумму транзакции
    sum += transactions[i].transaction_amount;
  }

  // Возвращаем итоговую сумму
  return sum;
}

/**
 * Посчитать сумму транзакций по дате
 * Можно фильтровать по году, месяцу и дню
 */
function calculateTotalAmountByDate(transactions, year, month, day) {

  // Переменная для хранения суммы
  let sum = 0;

  // Перебираем все транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Преобразуем строку даты в объект Date
    const date = new Date(transactions[i].transaction_date);

    // Проверяем совпадение года, месяца и дня
    // Если параметр не передан — условие считается true
    if (
      (!year || date.getFullYear() === year) &&
      (!month || date.getMonth() + 1 === month) &&
      (!day || date.getDate() === day)
    ) {

      // Добавляем сумму транзакции
      sum += transactions[i].transaction_amount;
    }
  }

  // Возвращаем сумму
  return sum;
}

/**
 * Получить транзакции по типу
 * Например только "debit" или только "credit"
 */
function getTransactionByType(transactions, type) {

  // Массив для результата
  const result = [];

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Проверяем тип транзакции
    if (transactions[i].transaction_type === type) {

      // Добавляем подходящую транзакцию
      result.push(transactions[i]);
    }
  }

  // Возвращаем найденные транзакции
  return result;
}

/**
 * Получить транзакции в диапазоне дат
 */
function getTransactionsInDateRange(transactions, startDate, endDate) {

  // Массив для результата
  const result = [];

  // Преобразуем даты в объекты Date
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Получаем дату текущей транзакции
    const date = new Date(transactions[i].transaction_date);

    // Проверяем входит ли дата в диапазон
    if (date >= start && date <= end) {

      // Добавляем транзакцию в результат
      result.push(transactions[i]);
    }
  }

  // Возвращаем результат
  return result;
}

/**
 * Найти транзакции по названию магазина
 */
function getTransactionsByMerchant(transactions, merchantName) {

  // Массив результата
  const result = [];

  // Перебираем все транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Проверяем совпадает ли магазин
    if (transactions[i].merchant_name === merchantName) {

      // Добавляем найденную транзакцию
      result.push(transactions[i]);
    }
  }

  // Возвращаем найденные транзакции
  return result;
}

/**
 * Посчитать среднюю сумму транзакций
 */
function calculateAverageTransactionAmount(transactions) {

  // Если массив пустой — возвращаем 0
  if (transactions.length === 0) return 0;

  // Общая сумма / количество транзакций
  return calculateTotalAmount(transactions) / transactions.length;
}

/**
 * Получить транзакции в диапазоне суммы
 */
function getTransactionsByAmountRange(transactions, min, max) {

  // Массив результата
  const result = [];

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Получаем сумму транзакции
    const amount = transactions[i].transaction_amount;

    // Проверяем входит ли сумма в диапазон
    if (amount >= min && amount <= max) {

      // Добавляем транзакцию
      result.push(transactions[i]);
    }
  }

  // Возвращаем результат
  return result;
}

/**
 * Посчитать сумму только debit транзакций
 */
function calculateTotalDebitAmount(transactions) {

  // Переменная для суммы
  let sum = 0;

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Проверяем тип транзакции
    if (transactions[i].transaction_type === "debit") {

      // Добавляем сумму debit транзакции
      sum += transactions[i].transaction_amount;
    }
  }

  // Возвращаем сумму
  return sum;
}

/**
 * Найти месяц с наибольшим количеством транзакций
 */
function findMostTransactionsMonth(transactions) {

  // Объект для хранения количества транзакций по месяцам
  const months = {};

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Получаем номер месяца
    const month = new Date(transactions[i].transaction_date).getMonth();

    // Если месяца еще нет — создаем
    if (!months[month]) months[month] = 0;

    // Увеличиваем счетчик
    months[month]++;
  }

  // Переменные для хранения максимального месяца
  let maxMonth = null;
  let maxCount = 0;

  // Перебираем объект months
  for (let key in months) {

    // Если нашли больше транзакций
    if (months[key] > maxCount) {

      // Сохраняем новое максимальное значение
      maxCount = months[key];
      maxMonth = key;
    }
  }

  // Возвращаем месяц
  return maxMonth;
}

/**
 * Найти месяц с наибольшим количеством debit транзакций
 */
function findMostDebitTransactionMonth(transactions) {

  // Объект для подсчета debit транзакций
  const months = {};

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Проверяем тип debit
    if (transactions[i].transaction_type === "debit") {

      // Получаем месяц
      const month = new Date(transactions[i].transaction_date).getMonth();

      // Если месяца нет — создаем
      if (!months[month]) months[month] = 0;

      // Увеличиваем счетчик
      months[month]++;
    }
  }

  // Переменные для максимума
  let maxMonth = null;
  let maxCount = 0;

  // Ищем месяц с максимумом
  for (let key in months) {

    if (months[key] > maxCount) {
      maxCount = months[key];
      maxMonth = key;
    }
  }

  // Возвращаем месяц
  return maxMonth;
}

/**
 * Определить каких транзакций больше:
 * debit или credit
 */
function mostTransactionTypes(transactions) {

  // Счетчики типов транзакций
  let debit = 0;
  let credit = 0;

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Увеличиваем счетчик debit
    if (transactions[i].transaction_type === "debit") debit++;

    // Увеличиваем счетчик credit
    else if (transactions[i].transaction_type === "credit") credit++;
  }

  // Сравниваем количество
  if (debit > credit) return "debit";
  if (credit > debit) return "credit";

  // Если одинаково
  return "equal";
}

/**
 * Получить транзакции до определенной даты
 */
function getTransactionsBeforeDate(transactions, date) {

  // Массив результата
  const result = [];

  // Целевая дата
  const target = new Date(date);

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Получаем дату транзакции
    const current = new Date(transactions[i].transaction_date);

    // Проверяем раньше ли дата
    if (current < target) {

      // Добавляем транзакцию
      result.push(transactions[i]);
    }
  }

  // Возвращаем результат
  return result;
}

/**
 * Найти транзакцию по ID
 */
function findTransactionById(transactions, id) {

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Проверяем совпадение ID
    if (transactions[i].transaction_id === id) {

      // Возвращаем найденную транзакцию
      return transactions[i];
    }
  }

  // Если ничего не найдено
  return null;
}

/**
 * Получить массив описаний транзакций
 */
function mapTransactionDescriptions(transactions) {

  // Массив результата
  const result = [];

  // Перебираем транзакции
  for (let i = 0; i < transactions.length; i++) {

    // Добавляем описание в массив
    result.push(transactions[i].transaction_description);
  }

  // Возвращаем массив описаний
  return result;
}

/**
 * Проверка функций
 * Вывод результатов в консоль
 */

// Уникальные типы транзакций
console.log("Уникальные типы:", getUniqueTransactionTypes(transactions));

// Общая сумма всех транзакций
console.log("Общая сумма:", calculateTotalAmount(transactions));

// Только debit транзакции
console.log("Debit транзакции:", getTransactionByType(transactions, "debit"));

// Средняя сумма транзакций
console.log("Среднее:", calculateAverageTransactionAmount(transactions));

// Транзакции до указанной даты
console.log("До даты:", getTransactionsBeforeDate(transactions, "2024-04-01"));

// Поиск транзакции по ID
console.log("По ID:", findTransactionById(transactions, 2));

// Получение описаний транзакций
console.log("Описание:", mapTransactionDescriptions(transactions));