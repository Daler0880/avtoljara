const photo = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`

const createCar = (id, brand, name, category, price, year, transmission, fuel, seats, image) => ({
  id, brand, name, category, price, year, transmission, fuel, seats, status: 'Доступен',
  image,
  gallery: [
    image,
    photo('photo-1549317661-bd32c8ce0db2'),
    photo('photo-1555215695-3004980ad54e'),
  ],
  description: `${name} ${year} года — комфортный и надежный автомобиль для городских поездок и дальних путешествий. Автомобиль проходит регулярное техническое обслуживание и готов к аренде.`,
  features: ['Кожаный салон', 'Климат-контроль', 'Навигация', 'Камера заднего вида', 'Bluetooth'],
  conditions: ['Возраст водителя от 21 года', 'Опыт вождения от 2 лет', 'Залог при получении', 'Полная страховка'],
})

const cars = [
  createCar('mercedes-s', 'Mercedes-Benz', 'Mercedes-Benz S-Class', 'Седан', 12500, 2025, 'Автомат', 'Бензин', 5, photo('photo-1618843479313-40f8afb4b4d8')),
  createCar('mercedes-e', 'Mercedes-Benz', 'Mercedes-Benz E-Class', 'Седан', 6500, 2025, 'Автомат', 'Бензин', 5, photo('photo-1563720223185-11003d516935')),
  createCar('mercedes-c', 'Mercedes-Benz', 'Mercedes-Benz C-Class', 'Седан', 5200, 2024, 'Автомат', 'Бензин', 5, photo('photo-1606664515524-ed2f786a0bd6')),
  createCar('bmw-7', 'BMW', 'BMW 7 Series', 'Седан', 11800, 2025, 'Автомат', 'Бензин', 5, photo('photo-1556189250-72ba954cfc2b')),
  createCar('bmw-5', 'BMW', 'BMW 5 Series', 'Седан', 5800, 2025, 'Автомат', 'Бензин', 5, photo('photo-1555215695-3004980ad54e')),
  createCar('bmw-3', 'BMW', 'BMW 3 Series', 'Седан', 4600, 2024, 'Автомат', 'Бензин', 5, photo('photo-1523983302122-73e5f0f7a166')),
  createCar('audi-a8', 'Audi', 'Audi A8', 'Седан', 10800, 2025, 'Автомат', 'Гибрид', 5, photo('photo-1606664515524-ed2f786a0bd6')),
  createCar('audi-a6', 'Audi', 'Audi A6', 'Седан', 6200, 2024, 'Автомат', 'Гибрид', 5, photo('photo-1542282088-72c9c27ed0cd')),
  createCar('audi-q7', 'Audi', 'Audi Q7', 'Внедорожник', 8200, 2025, 'Автомат', 'Бензин', 7, photo('photo-1549317661-bd32c8ce0db2')),
  createCar('toyota-camry', 'Toyota', 'Toyota Camry', 'Седан', 2800, 2024, 'Автомат', 'Бензин', 5, photo('photo-1621007947382-bb3c3994e3fb')),
  createCar('toyota-land-cruiser', 'Toyota', 'Toyota Land Cruiser', 'Внедорожник', 9500, 2025, 'Автомат', 'Дизель', 7, photo('photo-1533473359331-0135ef1b58bf')),
  createCar('toyota-prado', 'Toyota', 'Toyota Prado', 'Внедорожник', 7200, 2025, 'Автомат', 'Дизель', 7, photo('photo-1519641471654-76ce0107ad1b')),
  createCar('hyundai-sonata', 'Hyundai', 'Hyundai Sonata', 'Седан', 3200, 2024, 'Автомат', 'Бензин', 5, photo('photo-1580274455191-1c62238fa333')),
  createCar('hyundai-elantra', 'Hyundai', 'Hyundai Elantra', 'Седан', 2400, 2024, 'Робот', 'Бензин', 5, photo('photo-1590362891991-f776e747a588')),
  createCar('kia-k5', 'Kia', 'Kia K5', 'Седан', 2600, 2024, 'Робот', 'Бензин', 5, photo('photo-1616789915433-4baf7d5f7a36')),
  createCar('kia-k8', 'Kia', 'Kia K8', 'Седан', 3800, 2025, 'Автомат', 'Бензин', 5, photo('photo-1550355191-aa8a80b41353')),
  createCar('chevrolet-malibu', 'Chevrolet', 'Chevrolet Malibu', 'Седан', 2300, 2023, 'Автомат', 'Бензин', 5, photo('photo-1494976388531-d1058494cdd8')),
  createCar('chevrolet-cobalt', 'Chevrolet', 'Chevrolet Cobalt', 'Седан', 1500, 2024, 'Механика', 'Бензин', 5, photo('photo-1504215680853-026ed2a45def')),
  createCar('porsche-cayenne', 'Porsche', 'Porsche Cayenne', 'Внедорожник', 10500, 2024, 'Робот', 'Бензин', 5, photo('photo-1503376780353-7e6692767b70')),
  createCar('range-rover-sport', 'Range Rover', 'Range Rover Sport', 'Внедорожник', 9800, 2025, 'Автомат', 'Гибрид', 5, photo('photo-1606220945770-b5b6c2c55bf1')),
]

export default cars
