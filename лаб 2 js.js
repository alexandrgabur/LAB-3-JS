//выводит элементы массива в формате указанном ниже 
function printArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError("Ожидается массив");
  }

  for (let i = 0; i < array.length; i++) {
    console.log(`Element ${i}: value ${array[i]}`);
  }
}
//выводит элементы массива в формате тоже самое что и выше 
function printArray1(array) {
  if (!Array.isArray(array)) {
    throw new TypeError("Ожидается массив");                                                                
  }

  for (let i = 0; i < array.length; i++) {
    console.log(`${i}: ${array[i]}`);
  }
}
// проходит по массиву и выполняет функцию (callback) для каждого элемента, но ничего не возращает
//функция выполняет переданный колбэк  для каждого элемента массива 
function forEach(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}
//создает новый масив где каждый элемент-это результат фукции
//функция создает новый массив содержащий результаты вызова колбэка для каждого элемента исходного массива
//преобразует каждый элемент массива в новый элемент на основе логики в поределенном колбэке
function map(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }

  return result;
}
//создает новый массив толькт с теми элементами которые подходят под условия
//формулирует новый массив из элементов удовлетворяющих условию
//заданному колбэку, позволяет отфильтровать элементы массива на основе логики определенной в колбэке
function filter(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}
//находит первый элемент,который подходит под условия
//возвращает первый элемент массива удовлетворяющий условию
//например если есть массив чисел и я хочу найти пепрвое четное число могу использовать эту функцию
function find(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return array[i];
    }
  }

  return undefined;
}
//проверяет есть ли хотябы один элемент который подходит под условие 
//например есть ли у меня массив числе и я хочу проверить есть ли в нем хотя ы одно четное число я могу использовать some для этого
function some(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return true;
    }
  }

  return false;
}
//проверяет все ли элементы подходят под условия 
//например если у вас есть массив чисел и вы хотите проверить все ли числа четные вы можетеиспользовать every для этого
function every(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      return false;
    }
  }

  return true;
}
//сжимает массив в одно значение
//например если есть массив чисел и я хочу к примеру получить их сумму могу использовать reduce для этого.
function reduce(array, callback, initialValue) {
  if (!Array.isArray(array)) {
    throw new TypeError("Первый аргумент должен быть массивом");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Второй аргумент должен быть функцией");
  }

  let accumulator;
  let startIndex;

  if (initialValue !== undefined) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    if (array.length === 0) {
      return undefined;
    }
    accumulator = array[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }

  return accumulator;
}
const arr = [1, 2, 3, 4, 5];

// map
console.log(map(arr, x => x * 2)); 
// [2, 4, 6, 8, 10]

// filter
console.log(filter(arr, x => x % 2 === 0)); 
// [2, 4]

// find
console.log(find(arr, x => x > 3)); 
// 4

// some
console.log(some(arr, x => x > 4)); 
// true

// every
console.log(every(arr, x => x > 0)); 
// true

// reduce
console.log(reduce(arr, (acc, x) => acc + x, 0)); 
// 15