// Явная типизация переменных
let id: number = 5; // число
let company: string = "Corporation"; // строка
let isPublished: boolean = true; // логическое значение
let tags: string[] = ["TypeScript", "JavaScript"]; // массив строк

// Тип any позволяет хранить любое значение
let x: any = 10;

// Вывод всех значений в консоль
console.log({ id, company, isPublished, tags, x });


// Интерфейс описывает структуру объекта
interface User {
  id: number; // обязательное поле
  name: string;
  age?: number; // необязательное поле
  greet: (message: string) => void; // метод
}

// Создание объекта по интерфейсу
const user: User = {
  id: 1,
  name: "Anna",
  greet: (message: string) => console.log(message),
};

// Проверка, задано ли необязательное поле age
console.log(user.age === undefined ? "No age of the user" : user.age);

// Вызов метода объекта
user.greet("Hello from User.greet()");


// Функция с типами параметров и возвращаемого значения
function concatValues(a: string, b: string): string {
  return a + " " + b;
}

// Вывод результата функции
console.log(concatValues("hello", "world"));


// Объединённый тип: может быть строкой или числом
type Id = string | number;

// Функция принимает значение разных типов
function printId(value: Id): void {
  console.log(`ID is equal to ${value}`);
}

printId("ID 123");
printId(123);


// Первый интерфейс
interface BusinessPartner {
  name: string;
  creditScore: number;
}

// Второй интерфейс
interface UserIdentity {
  id: number;
  email: string;
}

// Intersection — объединяет оба интерфейса в один тип
type Employee = BusinessPartner & UserIdentity;

// Функция работает с объединённым типом
function signContract(employee: Employee): void {
  console.log(
    `Contract signed by ${employee.name}, email: ${employee.email}, creditScore: ${employee.creditScore}`
  );
}

// Передача объекта, содержащего все поля
signContract({
  name: "Anna",
  creditScore: 800,
  id: 23,
  email: "anna@gmail.com",
});


// Перечисление возможных ошибок
enum LoginError {
  Unauthorized = "unauthorized",
  NoUser = "no_user",
  WrongCredentials = "wrong_credentials",
  Internal = "internal",
}

// Обработка значений enum через switch
function printLoginErrorMessage(error: LoginError): void {
  switch (error) {
    case LoginError.Unauthorized:
      console.log("User not authorized");
      return;
    case LoginError.NoUser:
      console.log("No user was found with that username");
      return;
    case LoginError.WrongCredentials:
      console.log("Wrong credentials");
      return;
    default:
      console.log("Internal error");
      return;
  }
}

// Проверка всех вариантов
printLoginErrorMessage(LoginError.Unauthorized);
printLoginErrorMessage(LoginError.NoUser);
printLoginErrorMessage(LoginError.WrongCredentials);
printLoginErrorMessage(LoginError.Internal);


// Обобщённый класс (Generics)
class StorageContainer<T> {
  private contents: T[] = [];

  // Добавление элемента
  addItem(item: T): void {
    this.contents.push(item);
  }

  // Получение элемента по индексу
  getItem(index: number): T | undefined {
    return this.contents[index];
  }
}

// Использование класса для строк
const usernames = new StorageContainer<string>();
usernames.addItem("Anna");
usernames.addItem("Echo BR");
console.log(usernames.getItem(0));

// Использование класса для чисел
const friendCounts = new StorageContainer<number>();
friendCounts.addItem(23);
friendCounts.addItem(56);
console.log(friendCounts.getItem(1));


// Интерфейс с readonly полями (только для чтения)
interface EmployeeReadOnly {
  readonly employeeId: number; // нельзя изменить
  name: string;
  readonly startDate: Date;
  department: string;
}

// Создание объекта
const emp: EmployeeReadOnly = {
  employeeId: 1,
  name: "Anna",
  startDate: new Date(),
  department: "Finance",
};

emp.name = "Jessica";

console.log(emp);
