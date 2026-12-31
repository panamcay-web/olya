const QUESTIONS=[
  [
    "Сколько виноградин по традиции съедают испанцы в полночь 31 декабря?",
    [
      "7",
      "10",
      "12",
      "24"
    ],
    2
  ],
  [
    "В каком финском городе находится знаменитая деревня Санта-Клауса?",
    [
      "Рованиеми",
      "Турку",
      "Тампере",
      "Оулу"
    ],
    0
  ],
  [
    "В какой стране принято в полночь символически прыгать со стула в Новый год?",
    [
      "Италия",
      "Япония",
      "Франция",
      "Дания"
    ],
    3
  ],
  [
    "В какой стране буддийские храмы встречают Новый год 108 ударами колокола?",
    [
      "Индия",
      "Япония",
      "Китай",
      "Таиланд"
    ],
    1
  ],
  [
    "В каком городе есть традиция встречать Новый год спуском огромного светящегося шара?",
    [
      "Лондон",
      "Чикаго",
      "Нью-Йорк",
      "Торонто"
    ],
    2
  ],
  [
    "В каком городе находится главная резиденция российского Деда Мороза?",
    [
      "Великий Устюг",
      "Великий Новгород",
      "Суздаль",
      "Кострома"
    ],
    0
  ],
  [
    "Как называют празднование Нового года в Шотландии?",
    [
      "Самайн",
      "Хогманай",
      "Белтейн",
      "Йоль"
    ],
    1
  ],
  [
    "Где находится резиденция белорусского Деда Мороза?",
    [
      "Несвиж",
      "Мир",
      "Нарочь",
      "Беловежская пуща"
    ],
    3
  ],
  [
    "В какой из столиц Новый год приходится на лето?",
    [
      "Оттава",
      "Канберра",
      "Осло",
      "Хельсинки"
    ],
    1
  ],
  [
    "В какую ночь отмечают Старый Новый год?",
    [
      "6–7 января",
      "12–13 января",
      "13–14 января",
      "14–15 января"
    ],
    2
  ],
  [
    "В какой город случайно улетел герой «Иронии судьбы»?",
    [
      "Киев",
      "Казань",
      "Минск",
      "Ленинград"
    ],
    3
  ],
  [
    "Как зовут главного героя фильма «Один дома»?",
    [
      "Кевин",
      "Гарри",
      "Майкл",
      "Том"
    ],
    0
  ],
  [
    "Какого цвета Гринч?",
    [
      "Красного",
      "Синего",
      "Зелёного",
      "Фиолетового"
    ],
    2
  ],
  [
    "В каком фильме впервые прозвучала песня «Пять минут»?",
    [
      "Чародеи",
      "Карнавальная ночь",
      "Морозко",
      "Зигзаг удачи"
    ],
    1
  ],
  [
    "Кого сыграл Юрий Никулин в «Бриллиантовой руке»?",
    [
      "Семёна Горбункова",
      "Гешу Козодоева",
      "Лёлика",
      "Шефа"
    ],
    0
  ],
  [
    "Как зовут снеговика из «Холодного сердца»?",
    [
      "Свен",
      "Кристофф",
      "Ханс",
      "Олаф"
    ],
    3
  ],
  [
    "Куда отправилась семья Кевина в первой части «Один дома»?",
    [
      "Рим",
      "Париж",
      "Берлин",
      "Лондон"
    ],
    1
  ],
  [
    "Кто снял «Иронию судьбы»?",
    [
      "Леонид Гайдай",
      "Георгий Данелия",
      "Эльдар Рязанов",
      "Владимир Меньшов"
    ],
    2
  ],
  [
    "Как звали падчерицу, которую Морозко наградил за доброту?",
    [
      "Настенька",
      "Алёнушка",
      "Василиса",
      "Марфушка"
    ],
    0
  ],
  [
    "Какой автомобиль служил машиной времени в фильме «Назад в будущее»?",
    [
      "Porsche",
      "Ferrari",
      "Lamborghini",
      "DeLorean"
    ],
    3
  ],
  [
    "Сколько месяцев в году имеют 28 дней?",
    [
      "1",
      "2",
      "6",
      "12"
    ],
    3
  ],
  [
    "Ты обогнал бегуна, занимавшего второе место. На каком ты месте?",
    [
      "Первом",
      "Втором",
      "Третьем",
      "Четвёртом"
    ],
    1
  ],
  [
    "Что становится мокрее, пока сушит что-то другое?",
    [
      "Полотенце",
      "Фен",
      "Батарея",
      "Зонт"
    ],
    0
  ],
  [
    "В семье пять сыновей, и у каждого есть сестра. Сколько минимум детей в семье?",
    [
      "5",
      "10",
      "6",
      "7"
    ],
    2
  ],
  [
    "Горели пять свечей. Две погасили. Остальные догорели полностью. Сколько свечей сохранилось?",
    [
      "2",
      "3",
      "5",
      "0"
    ],
    0
  ],
  [
    "Что принадлежит тебе, но окружающие используют чаще, чем ты?",
    [
      "Телефон",
      "Имя",
      "Кошелёк",
      "Ключи"
    ],
    1
  ],
  [
    "Что тяжелее: килограмм снега или килограмм железа?",
    [
      "Снег",
      "Железо",
      "Одинаково",
      "Зависит от температуры"
    ],
    2
  ],
  [
    "Кирпич весит 1 кг и ещё половину собственного веса. Сколько весит кирпич?",
    [
      "1 кг",
      "1,5 кг",
      "3 кг",
      "2 кг"
    ],
    3
  ],
  [
    "Что увеличивается с каждым прожитым годом и никогда не уменьшается?",
    [
      "Вес",
      "Возраст",
      "Рост",
      "Доход"
    ],
    1
  ],
  [
    "Три курицы за три дня снесли три яйца. Сколько яиц снесут девять куриц за девять дней при той же скорости?",
    [
      "27",
      "9",
      "18",
      "81"
    ],
    0
  ],
  [
    "Какой салат во многих странах называют русским салатом?",
    [
      "Винегрет",
      "Мимоза",
      "Селёдка под шубой",
      "Оливье"
    ],
    3
  ],
  [
    "Какой напиток традиционно готовят из горячего вина с пряностями?",
    [
      "Сидр",
      "Эггног",
      "Глинтвейн",
      "Сангрия"
    ],
    2
  ],
  [
    "Сколько основных лучей у классической симметричной снежинки?",
    [
      "4",
      "6",
      "8",
      "12"
    ],
    1
  ],
  [
    "Какое креплёное вино происходит из долины реки Дору в Португалии?",
    [
      "Портвейн",
      "Херес",
      "Марсала",
      "Вермут"
    ],
    0
  ],
  [
    "Какое кондитерское изделие готовят из взбитых яичных белков и сахара, подсушивая в духовке?",
    [
      "Марципан",
      "Пахлава",
      "Карамель",
      "Безе"
    ],
    3
  ],
  [
    "При какой температуре чистая вода замерзает при нормальном атмосферном давлении?",
    [
      "−5 °C",
      "0 °C",
      "−10 °C",
      "+4 °C"
    ],
    1
  ],
  [
    "Какое из этих животных зимой обычно меняет окраску шерсти с бурой на белую?",
    [
      "Лось",
      "Кабан",
      "Заяц-беляк",
      "Волк"
    ],
    2
  ],
  [
    "Как называется зимний спорт, сочетающий лыжную гонку и стрельбу?",
    [
      "Биатлон",
      "Кёрлинг",
      "Бобслей",
      "Скелетон"
    ],
    0
  ],
  [
    "Какой орех является основой классического марципана?",
    [
      "Фундук",
      "Миндаль",
      "Кешью",
      "Грецкий орех"
    ],
    1
  ],
  [
    "Как называется астрономическое событие, соответствующее самому короткому световому дню в Северном полушарии?",
    [
      "Осеннее равноденствие",
      "Весеннее равноденствие",
      "Летнее солнцестояние",
      "Зимнее солнцестояние"
    ],
    3
  ],
  [
    "Какая группа исполняет песню «Happy New Year», выпущенную в 1980 году?",
    [
      "Queen",
      "Boney M.",
      "ABBA",
      "The Beatles"
    ],
    2
  ],
  [
    "Кто работает почтальоном в «Простоквашино»?",
    [
      "Шарик",
      "Матроскин",
      "Дядя Фёдор",
      "Печкин"
    ],
    3
  ],
  [
    "Кто написал музыку к балету «Щелкунчик»?",
    [
      "Чайковский",
      "Моцарт",
      "Бетховен",
      "Шостакович"
    ],
    0
  ],
  [
    "Кто сыграл главную роль в фильме «Один дома»?",
    [
      "Элайджа Вуд",
      "Хейли Джоэл Осмент",
      "Маколей Калкин",
      "Джонатан Липники"
    ],
    2
  ],
  [
    "Как называлась группа, в которой пел Фредди Меркьюри?",
    [
      "Scorpions",
      "Queen",
      "Pink Floyd",
      "The Rolling Stones"
    ],
    1
  ],
  [
    "Кто написал сказку «Снежная королева»?",
    [
      "Братья Гримм",
      "Александр Пушкин",
      "Шарль Перро",
      "Ганс Христиан Андерсен"
    ],
    3
  ],
  [
    "Сколько клавиш у стандартного современного фортепиано?",
    [
      "88",
      "76",
      "84",
      "92"
    ],
    0
  ],
  [
    "Какое животное стало главным преследуемым персонажем в мультфильме «Ну, погоди!»?",
    [
      "Лиса",
      "Медведь",
      "Заяц",
      "Кот"
    ],
    2
  ],
  [
    "На какой башне Московского Кремля расположены знаменитые куранты?",
    [
      "Никольской",
      "Спасской",
      "Троицкой",
      "Боровицкой"
    ],
    1
  ],
  [
    "Сколько лет исполняется 1 января 2027 года человеку, родившемуся 1 января 2000 года?",
    [
      "25",
      "26",
      "28",
      "27"
    ],
    3
  ],
  [
    "В какой стране на Новый год Дед Мороз известен как Йоулупукки?",
    [
      "Швеция",
      "Финляндия",
      "Норвегия",
      "Исландия"
    ],
    1
  ],
  [
    "В каком месяце обычно наступает китайский Новый год?",
    [
      "В январе или феврале",
      "В марте или апреле",
      "В октябре или ноябре",
      "Всегда в декабре"
    ],
    0
  ],
  [
    "В каком городе в полночь на Новый год звучит знаменитый колокол Биг-Бен?",
    [
      "Эдинбург",
      "Дублин",
      "Лондон",
      "Кардифф"
    ],
    2
  ],
  [
    "Как называется последний день календарного года в Германии?",
    [
      "Карнавал",
      "Октоберфест",
      "Адвент",
      "Сильвестр"
    ],
    3
  ],
  [
    "Откуда родом традиционный рождественский кекс штоллен?",
    [
      "Германия",
      "Испания",
      "Греция",
      "Ирландия"
    ],
    0
  ],
  [
    "Какой город встречает Новый год фейерверками у знаменитого моста Харбор-Бридж?",
    [
      "Окленд",
      "Сидней",
      "Сингапур",
      "Ванкувер"
    ],
    1
  ],
  [
    "В какой стране принято есть чечевицу в новогоднюю ночь как символ достатка?",
    [
      "Канада",
      "Исландия",
      "Вьетнам",
      "Италия"
    ],
    3
  ],
  [
    "Сколько дней в високосном году?",
    [
      "364",
      "365",
      "366",
      "367"
    ],
    2
  ],
  [
    "Какое животное в китайском зодиаке следует сразу за Кроликом?",
    [
      "Змея",
      "Лошадь",
      "Дракон",
      "Обезьяна"
    ],
    2
  ],
  [
    "На каком языке выражение «Пэр Ноэль» означает Дед Мороз?",
    [
      "Французском",
      "Итальянском",
      "Немецком",
      "Датском"
    ],
    0
  ],
  [
    "Кто сыграл Надю в фильме «Ирония судьбы»?",
    [
      "Алиса Фрейндлих",
      "Лия Ахеджакова",
      "Барбара Брыльска",
      "Наталья Варлей"
    ],
    2
  ],
  [
    "В каком городе происходит основное действие фильма «Один дома 2»?",
    [
      "Бостон",
      "Нью-Йорк",
      "Лос-Анджелес",
      "Чикаго"
    ],
    1
  ],
  [
    "Кого сыграл Евгений Леонов в фильме «Джентльмены удачи»?",
    [
      "Хмыря",
      "Косого",
      "Василия Алибабаевича",
      "Трошкина"
    ],
    3
  ],
  [
    "Как зовут сестру Эльзы из мультфильма «Холодное сердце»?",
    [
      "Анна",
      "Ариэль",
      "Белль",
      "Мерида"
    ],
    0
  ],
  [
    "Сколько новелл в комедии «Операция Ы и другие приключения Шурика»?",
    [
      "Три",
      "Две",
      "Четыре",
      "Пять"
    ],
    0
  ],
  [
    "Как зовут пса из мультфильма «Трое из Простоквашино»?",
    [
      "Бобик",
      "Тузик",
      "Шарик",
      "Рекс"
    ],
    2
  ],
  [
    "Как называется фильм, в котором главная героиня Катерина работает на заводе, а позже становится его директором?",
    [
      "Любовь и голуби",
      "Москва слезам не верит",
      "Карнавальная ночь",
      "Служебный роман"
    ],
    1
  ],
  [
    "Кем работает Иван Васильевич Бунша до путешествия в прошлое?",
    [
      "Инженером",
      "Врачом",
      "Управдомом",
      "Полицейским"
    ],
    2
  ],
  [
    "Как зовут домработницу, которая присматривала за Малышом в мультфильме про Карлсона?",
    [
      "Фрёкен Юлия",
      "Фрёкен Бок",
      "Фрёкен Анна",
      "Фрёкен Мари"
    ],
    1
  ],
  [
    "Какое животное сопровождает Кристоффа в «Холодном сердце»?",
    [
      "Лошадь",
      "Олень",
      "Медведь",
      "Волк"
    ],
    1
  ],
  [
    "На столе лежали четыре яблока. Ты взял два. Сколько яблок у тебя?",
    [
      "Одно",
      "Два",
      "Четыре",
      "Шесть"
    ],
    1
  ],
  [
    "В аквариуме десять рыб. Три спрятались за камень. Сколько рыб осталось в аквариуме?",
    [
      "Семь",
      "Три",
      "Тринадцать",
      "Десять"
    ],
    3
  ],
  [
    "Сколько концов у трёх целых палок и одной половинки палки?",
    [
      "Шесть",
      "Семь",
      "Восемь",
      "Девять"
    ],
    2
  ],
  [
    "Что можно увидеть с закрытыми глазами, когда спишь?",
    [
      "Сон",
      "Тень",
      "Отражение",
      "Горизонт"
    ],
    0
  ],
  [
    "У квадратной столешницы отпилили один угол по прямой линии между двумя соседними сторонами. Сколько углов стало?",
    [
      "Три",
      "Четыре",
      "Пять",
      "Шесть"
    ],
    2
  ],
  [
    "В автобусе ехали пять пассажиров. Двое вышли, трое вошли. Сколько пассажиров стало?",
    [
      "Пять",
      "Шесть",
      "Семь",
      "Восемь"
    ],
    1
  ],
  [
    "На часах три часа дня. Какой угол между часовой и минутной стрелками?",
    [
      "45 градусов",
      "90 градусов",
      "120 градусов",
      "180 градусов"
    ],
    1
  ],
  [
    "Два отца и два сына разделили три мандарина так, что каждому досталось по одному. Сколько было людей?",
    [
      "Двое",
      "Четверо",
      "Пятеро",
      "Трое"
    ],
    3
  ],
  [
    "Какое слово одинаково читается слева направо и справа налево?",
    [
      "Шалаш",
      "Мороз",
      "Снежок",
      "Ёлка"
    ],
    0
  ],
  [
    "На одной руке пять пальцев. Сколько пальцев на десяти руках?",
    [
      "Десять",
      "Пятьдесят",
      "Сто",
      "Сорок"
    ],
    1
  ],
  [
    "Как называется традиционная итальянская рождественская выпечка с изюмом и цукатами?",
    [
      "Тирамису",
      "Панеттоне",
      "Профитроль",
      "Панна-котта"
    ],
    1
  ],
  [
    "Какую часть растения мы едим, когда едим мандарин?",
    [
      "Корень",
      "Стебель",
      "Плод",
      "Лист"
    ],
    2
  ],
  [
    "Какой овощ придаёт классическому винегрету красноватый цвет?",
    [
      "Свёкла",
      "Морковь",
      "Капуста",
      "Картофель"
    ],
    0
  ],
  [
    "Из чего традиционно делают японское блюдо моти?",
    [
      "Из пшеничной муки",
      "Из картофеля",
      "Из гречневой крупы",
      "Из клейкого риса"
    ],
    3
  ],
  [
    "Какой цитрус отличается особенно толстой кожурой и крупным размером?",
    [
      "Лайм",
      "Помело",
      "Кумкват",
      "Мандарин"
    ],
    1
  ],
  [
    "Кто из этих животных ежегодно сбрасывает костяные рога, после чего у него вырастают новые?",
    [
      "Козёл",
      "Слон",
      "Олень",
      "Носорог"
    ],
    2
  ],
  [
    "Какой газ выдыхает человек в заметно большем количестве, чем вдыхает?",
    [
      "Кислород",
      "Азот",
      "Гелий",
      "Углекислый газ"
    ],
    3
  ],
  [
    "Как называется состояние воды в виде кристаллического льда?",
    [
      "Твёрдое",
      "Жидкое",
      "Газообразное",
      "Плазменное"
    ],
    0
  ],
  [
    "Сколько игроков одной хоккейной команды обычно находится на льду, включая вратаря?",
    [
      "Пять",
      "Шесть",
      "Семь",
      "Восемь"
    ],
    1
  ],
  [
    "Какую пряность получают из коры дерева?",
    [
      "Перец",
      "Имбирь",
      "Корицу",
      "Гвоздику"
    ],
    2
  ],
  [
    "Кто сыграл Людмилу Прокофьевну Калугину в «Служебном романе»?",
    [
      "Людмила Гурченко",
      "Наталья Гундарева",
      "Алиса Фрейндлих",
      "Вера Алентова"
    ],
    2
  ],
  [
    "Как называется музыкальный инструмент, на котором играют, нажимая клавиши и растягивая меха?",
    [
      "Кларнет",
      "Арфа",
      "Тромбон",
      "Аккордеон"
    ],
    3
  ],
  [
    "Кто написал сказку «Двенадцать месяцев» в виде пьесы?",
    [
      "Самуил Маршак",
      "Корней Чуковский",
      "Александр Волков",
      "Павел Бажов"
    ],
    0
  ],
  [
    "Как зовут персонажа, который потерял хрустальную туфельку?",
    [
      "Белоснежка",
      "Золушка",
      "Рапунцель",
      "Русалочка"
    ],
    1
  ],
  [
    "Сколько цветов обычно выделяют в радуге?",
    [
      "Пять",
      "Шесть",
      "Семь",
      "Восемь"
    ],
    2
  ],
  [
    "Какой месяц современного календаря назван в честь римского бога Януса?",
    [
      "Март",
      "Апрель",
      "Июнь",
      "Январь"
    ],
    3
  ],
  [
    "Сколько струн у стандартной классической гитары?",
    [
      "Шесть",
      "Четыре",
      "Семь",
      "Восемь"
    ],
    0
  ],
  [
    "В какой стране родился композитор Вольфганг Амадей Моцарт?",
    [
      "Германия",
      "Австрия",
      "Италия",
      "Франция"
    ],
    1
  ],
  [
    "Кто из этих персонажей живёт на крыше?",
    [
      "Чебурашка",
      "Незнайка",
      "Карлсон",
      "Буратино"
    ],
    2
  ],
  [
    "Как называется финальная часть музыкального произведения, завершающая его?",
    [
      "Увертюра",
      "Интермедия",
      "Прелюдия",
      "Кода"
    ],
    3
  ]
];
const CATEGORIES=["🌍 Новый год в мире","🎬 Кино и мультфильмы","🧠 Логика и подвохи","❄️ Зима и праздничный стол","🎶 Музыка и развлечения","🌍 Новый год в мире","🎬 Кино и мультфильмы","🧠 Логика и подвохи","❄️ Зима и праздничный стол","🎶 Музыка и развлечения"];
const NARRATION=[
  "Сколько виноградин по традиции съедают испанцы в полночь тридцать первого декабря?",
  "В каком финском городе находится знаменитая деревня Санта-Клауса?",
  "В какой стране принято в полночь символически прыгать со стула в Новый год?",
  "В какой стране в новогоднюю ночь буддийские колокола бьют сто восемь раз?",
  "В каком городе есть традиция встречать Новый год спуском огромного светящегося шара?",
  "В каком городе находится главная резиденция российского Деда Мороза?",
  "Как называют празднование Нового года в Шотландии?",
  "Где находится резиденция белорусского Деда Мороза?",
  "В какой из столиц Новый год приходится на лето?",
  "В какую ночь отмечают Старый Новый год?",
  "В какой город случайно улетел герой Иронии судьбы?",
  "Как зовут главного героя фильма Один дома?",
  "Какого цвета Гринч?",
  "В каком фильме впервые прозвучала песня Пять минут?",
  "Кого сыграл Юрий Никулин в Бриллиантовой руке?",
  "Как зовут снеговика из Холодного сердца?",
  "Куда отправилась семья Кевина в первой части Один дома?",
  "Кто снял Иронию судьбы?",
  "Как звали падчерицу, которую Морозко наградил за доброту?",
  "Какой автомобиль служил машиной времени в фильме Назад в будущее?",
  "Сколько месяцев в году имеют двадцать восемь дней?",
  "Ты обогнал бегуна, занимавшего второе место. На каком ты месте?",
  "Что становится мокрее, пока сушит что-то другое?",
  "В семье пять сыновей, и у каждого есть сестра. Сколько минимум детей в семье?",
  "Горели пять свечей. Две погасили. Остальные догорели полностью. Сколько свечей сохранилось?",
  "Что принадлежит тебе, но окружающие используют чаще, чем ты?",
  "Что тяжелее: килограмм снега или килограмм железа?",
  "Кирпич весит один килограмм и ещё половину собственного веса. Сколько весит кирпич?",
  "Что увеличивается с каждым прожитым годом и никогда не уменьшается?",
  "Три курицы за три дня снесли три яйца. Сколько яиц снесут девять куриц за девять дней при той же скорости?",
  "Какой салат во многих странах называют русским салатом?",
  "Какой напиток традиционно готовят из горячего вина с пряностями?",
  "Сколько основных лучей у классической симметричной снежинки?",
  "Какое креплёное вино происходит из долины реки Дору в Португалии?",
  "Какое кондитерское изделие готовят из взбитых яичных белков и сахара, подсушивая в духовке?",
  "При какой температуре чистая вода замерзает при нормальном атмосферном давлении?",
  "Какое из этих животных зимой обычно меняет окраску шерсти с бурой на белую?",
  "Как называется зимний спорт, сочетающий лыжную гонку и стрельбу?",
  "Какой орех является основой классического марципана?",
  "Как называется астрономическое событие, соответствующее самому короткому световому дню в Северном полушарии?",
  "Какая группа исполняет песню Хэппи нью йир, выпущенную в тысяча девятьсот восьмидесятом году?",
  "Кто работает почтальоном в Простоквашино?",
  "Кто написал музыку к балету Щелкунчик?",
  "Кто сыграл главную роль в фильме Один дома?",
  "Как называлась группа, в которой пел Фредди Меркьюри?",
  "Кто написал сказку Снежная королева?",
  "Сколько клавиш у стандартного современного фортепиано?",
  "Какое животное стало главным преследуемым персонажем в мультфильме Ну, погоди!?",
  "На какой башне Московского Кремля расположены знаменитые куранты?",
  "Сколько лет исполнится первого января две тысячи двадцать седьмого года человеку, родившемуся первого января двухтысячного года?",
  "В какой стране на Новый год Дед Мороз известен как Йоулупукки?",
  "В каком месяце обычно наступает китайский Новый год?",
  "В каком городе в полночь на Новый год звучит знаменитый колокол Биг-Бен?",
  "Как в Германии называют последний день календарного года?",
  "Откуда родом традиционный рождественский кекс штоллен?",
  "Какой город встречает Новый год фейерверками у знаменитого моста Харбор Бридж?",
  "В какой стране принято есть чечевицу в новогоднюю ночь как символ достатка?",
  "Сколько дней в високосном году?",
  "Какое животное в китайском зодиаке следует сразу за Кроликом?",
  "На каком языке выражение Пэр Ноэль означает Дед Мороз?",
  "Кто сыграл Надю в фильме Ирония судьбы?",
  "В каком городе происходит основное действие второй части фильма Один дома?",
  "Кого сыграл Евгений Леонов в фильме Джентльмены удачи?",
  "Как зовут сестру Эльзы из мультфильма Холодное сердце?",
  "Сколько новелл в комедии Операция Ы и другие приключения Шурика?",
  "Как зовут пса из мультфильма Трое из Простоквашино?",
  "Как называется фильм, в котором главная героиня Катерина работает на заводе, а позже становится его директором?",
  "Кем работает Иван Васильевич Бунша до путешествия в прошлое?",
  "Как зовут домработницу, которая присматривала за Малышом в мультфильме про Карлсона?",
  "Какое животное сопровождает Кристоффа в Холодном сердце?",
  "На столе лежали четыре яблока. Ты взял два. Сколько яблок у тебя?",
  "В аквариуме десять рыб. Три спрятались за камень. Сколько рыб осталось в аквариуме?",
  "Сколько концов у трёх целых палок и одной половинки палки?",
  "Что можно увидеть с закрытыми глазами, когда спишь?",
  "У квадратной столешницы отпилили один угол по прямой линии между двумя соседними сторонами. Сколько углов стало?",
  "В автобусе ехали пять пассажиров. Двое вышли, трое вошли. Сколько пассажиров стало?",
  "На часах три часа дня. Какой угол между часовой и минутной стрелками?",
  "Два отца и два сына разделили три мандарина так, что каждому досталось по одному. Сколько было людей?",
  "Какое слово одинаково читается слева направо и справа налево?",
  "На одной руке пять пальцев. Сколько пальцев на десяти руках?",
  "Как называется традиционная итальянская рождественская выпечка с изюмом и цукатами?",
  "Какую часть растения мы едим, когда едим мандарин?",
  "Какой овощ придаёт классическому винегрету красноватый цвет?",
  "Из чего традиционно делают японское блюдо моти?",
  "Какой цитрус отличается особенно толстой кожурой и крупным размером?",
  "Кто из этих животных ежегодно сбрасывает костяные рога, после чего у него вырастают новые?",
  "Какой газ выдыхает человек в заметно большем количестве, чем вдыхает?",
  "Как называется состояние воды в виде кристаллического льда?",
  "Сколько игроков одной хоккейной команды обычно находится на льду, включая вратаря?",
  "Какую пряность получают из коры дерева?",
  "Кто сыграл Людмилу Прокофьевну Калугину в Служебном романе?",
  "Как называется музыкальный инструмент, на котором играют, нажимая клавиши и растягивая меха?",
  "Кто написал сказку Двенадцать месяцев в виде пьесы?",
  "Как зовут персонажа, который потерял хрустальную туфельку?",
  "Сколько цветов обычно выделяют в радуге?",
  "Какой месяц современного календаря назван в честь римского бога Януса?",
  "Сколько струн у стандартной классической гитары?",
  "В какой стране родился композитор Вольфганг Амадей Моцарт?",
  "Кто из этих персонажей живёт на крыше?",
  "Как называется финальная часть музыкального произведения, завершающая его?"
];

// QR Model 2, Version 5-L, byte mode, mask 0. ISO/IEC 18004 layout.
function qrMatrix(text) {
 const bytes=Array.from(new TextEncoder().encode(text)), n=37, capacity=108;
 if(bytes.length>106) throw Error("QR content too long");
 const bits=[];const append=(v,k)=>{for(let i=k-1;i>=0;i--)bits.push((v>>>i)&1)};
 append(4,4);append(bytes.length,8);for(const b of bytes)append(b,8);
 append(0,Math.min(4,capacity*8-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
 for(let pad=0;data.length<capacity;pad++)data.push(pad%2?17:236);
 const mul=(a,b)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((b>>>i)&1)*a;}return z;};
 const div=Array(26).fill(0);div[25]=1;let root=1;
 for(let i=0;i<26;i++){for(let j=0;j<26;j++){div[j]=mul(div[j],root);if(j<25)div[j]^=div[j+1];}root=mul(root,2);}
 const rem=Array(26).fill(0);for(const b of data){const f=b^rem.shift();rem.push(0);for(let j=0;j<26;j++)rem[j]^=mul(div[j],f);}
 const code=data.concat(rem),m=Array.from({length:n},()=>Array(n).fill(false)),fn=Array.from({length:n},()=>Array(n).fill(false));
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=!!v;fn[y][x]=true;}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
 const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x+dx,y+dy,d!==2&&d!==4);}};
 finder(3,3);finder(n-4,3);finder(3,n-4);
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 const format=0x77c4,bit=i=>((format>>>i)&1)!==0;
 for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));
 for(let i=9;i<15;i++)set(14-i,8,bit(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,true);
 let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++){const y=((right+1)&2)===0?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(!fn[y][x]){let b=i<code.length*8?((code[i>>>3]>>>(7-(i&7)))&1):0;m[y][x]=Boolean(b)^((x+y)%2===0);i++;}}}}
 return m;
}
function qrSvg(text){const m=qrMatrix(text),n=m.length;let path='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h45v45H0z"/><path fill="#101c21" d="'+path+'"/></svg>';
}

function qrPng(text){
 const m=qrMatrix(text),scale=8,side=45*scale,stride=side/8,raw=new Uint8Array(side*(stride+1));
 for(let y=0;y<side;y++){const row=y*(stride+1);raw[row]=0;for(let x=0;x<side;x++){const mx=(x/scale|0)-4,my=(y/scale|0)-4;const dark=mx>=0&&my>=0&&mx<37&&my<37&&m[my][mx];if(!dark)raw[row+1+(x>>>3)]|=128>>(x&7);}}
 const u32=v=>Uint8Array.of(v>>>24,(v>>>16)&255,(v>>>8)&255,v&255);
 const join=(...parts)=>{let a=new Uint8Array(parts.reduce((n,p)=>n+p.length,0)),i=0;for(const p of parts){a.set(p,i);i+=p.length}return a};
 const crc=bytes=>{let c=0xffffffff;for(const b of bytes){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0};
 const chunk=(name,data)=>{const payload=join(Uint8Array.from(name,c=>c.charCodeAt(0)),data);return join(u32(data.length),payload,u32(crc(payload)))};
 let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521}const len=raw.length;
 const idat=join(Uint8Array.of(0x78,0x01,1,len&255,len>>>8,(~len)&255,((~len)>>>8)&255),raw,u32((b<<16)|a));
 return join(Uint8Array.of(137,80,78,71,13,10,26,10),chunk('IHDR',join(u32(side),u32(side),Uint8Array.of(1,0,0,0,0))),chunk('IDAT',idat),chunk('IEND',new Uint8Array()));
}

const HTML="<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><title>Семейная битва 2027</title><meta name=\"theme-color\" content=\"#123b31\"><style>\n:root{--bg:#082b24;--gold:#f4d08d;--cream:#fff7e5;--muted:#b7d0c4;--glass:#143d34;--red:#b83a48}\n*{box-sizing:border-box}html,body{min-height:100%;margin:0;font-family:system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:var(--cream);background:radial-gradient(ellipse at 50% 0%,#225c48 0%,#0c3028 48%,#071d1b 100%);font-size:16px}\nbody{overflow-x:hidden}button,input,select{font:inherit}button{cursor:pointer;border:0;color:inherit;border-radius:14px;font-weight:750;min-height:52px;transition:transform .18s,background .18s;touch-action:manipulation}button:hover:not(:disabled){transform:translateY(-2px)}button:active:not(:disabled){transform:scale(.98)}button:disabled{opacity:.5;cursor:not-allowed}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid white;outline-offset:3px}\nbutton.primary{background:linear-gradient(135deg,#ffd991,#e8b85d);color:#123528;border:1px solid #ffe7b4;box-shadow:0 7px 18px #0003;padding:14px 26px}button.secondary{background:#ffffff12;border:1px solid #fff3;color:var(--cream);padding:14px 22px}\ninput,select{display:block;width:100%;padding:15px 16px;color:var(--cream);background:#092a24;border:1px solid #bfd7bf55;border-radius:12px;font-size:18px;min-height:52px}input::placeholder{color:#b5c8bd}label{display:block;margin-bottom:8px;font-weight:650;color:var(--muted);font-size:15px}\n#snow{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}.flake{position:absolute;top:-30px;color:#fff9;font-size:14px;animation:fall 15s linear infinite}@keyframes fall{to{transform:translate(35px,110vh);opacity:.18}}\n.garland{position:fixed;top:4px;left:0;right:0;display:flex;justify-content:space-around;pointer-events:none;z-index:0;border-top:2px solid #b9d4ae55}.bulb{border-radius:0 0 50% 50%;width:10px;height:18px;margin-top:4px;background:#f8c677;box-shadow:0 0 16px #ffc174;animation:glow 2.8s ease-in-out infinite alternate}.bulb:nth-child(3n){background:#e95f68;box-shadow:0 0 15px #f26874}.bulb:nth-child(3n+1){background:#a3ead0;box-shadow:0 0 15px #7debc3}@keyframes glow{to{opacity:.5}}\n#app{position:relative;z-index:1;max-width:1280px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;padding:clamp(30px,4vw,58px) clamp(16px,4vw,52px) 30px}\n.brand{text-align:center;font-weight:850;letter-spacing:.12em;color:var(--gold);font-size:clamp(14px,2vw,18px);text-transform:uppercase}.hero{display:grid;place-items:center;flex:1;text-align:center;padding:25px 0}.tree{font-size:clamp(55px,10vw,110px);filter:drop-shadow(0 8px 25px #f5ce8566);line-height:1.15}.title{font-size:clamp(40px,7vw,102px);line-height:.98;letter-spacing:-.05em;margin:16px 0 10px;font-weight:900;text-shadow:0 3px 0 #091c15}.gold{color:var(--gold)}.year{font-size:clamp(30px,5vw,60px);letter-spacing:.18em;color:var(--gold);font-weight:850;margin:7px 0 22px}.subtitle{font-size:clamp(17px,2vw,23px);color:var(--muted);max-width:720px;line-height:1.5;margin:0 auto 22px}\n.panel{background:linear-gradient(145deg,#1d4d40d9,#103429e8);border:1px solid #ecd39b55;border-radius:26px;padding:clamp(18px,3vw,34px);box-shadow:0 15px 48px #02150f66;backdrop-filter:blur(8px)}.setup{width:min(650px,100%);margin:0 auto}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}.actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:22px 0 0}.actions button{font-size:18px;flex:1}.hint{color:var(--muted);font-size:15px;line-height:1.5;text-align:center;margin:16px 0 0}.err{color:#ffd6d7;background:#8d293e60;border:1px solid #ef9aa2;border-radius:12px;padding:12px;margin-top:12px;display:none}.err:not(:empty){display:block}\n.statusline{display:flex;justify-content:space-between;align-items:center;gap:12px;color:var(--gold);font-weight:750;font-size:clamp(14px,2vw,20px);margin:0 0 18px}.roomtag{border:1px solid #e8c88b86;border-radius:999px;padding:8px 14px;font-size:.9em;white-space:nowrap}.lobby{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;flex:1;align-items:stretch}.lobby h1{margin:0 0 12px;font-size:clamp(28px,4vw,54px);line-height:1.12}.qrbox{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;gap:12px}.qrbox img{width:min(310px,90%);aspect-ratio:1;border-radius:15px;border:8px solid #fff;box-shadow:0 12px 30px #0005;background:#fff}.roomcode{font-size:clamp(25px,4vw,48px);letter-spacing:.14em;color:var(--gold);font-weight:900;line-height:1.1}.url{word-break:break-all;font-size:14px;color:var(--muted);max-width:100%}.players-head{display:flex;justify-content:space-between;align-items:center;gap:10px}.players-head h2{font-size:clamp(22px,3vw,35px);margin:0}.list{display:grid;gap:10px;margin:18px 0;max-height:48vh;overflow:auto}.person{background:#ffffff11;border:1px solid #ffffff19;padding:16px;display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:12px;border-radius:13px;font-size:clamp(16px,2vw,22px);font-weight:700}.avatar{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#d2a658;color:#17362b}.person span:nth-child(2){overflow-wrap:anywhere}.ok{color:#8af5c1}.neutral{color:var(--muted)}.score{color:var(--gold);white-space:nowrap;font-weight:850}\n.qpanel{text-align:center;padding:clamp(20px,4vw,50px);flex:1;display:flex;flex-direction:column;justify-content:center}.round{color:var(--gold);font-weight:800;font-size:clamp(17px,2vw,24px);letter-spacing:.02em}.question{font-size:clamp(28px,4.2vw,59px);line-height:1.16;margin:18px auto 22px;font-weight:850;max-width:1100px}.bar{height:9px;background:#ffffff1d;border-radius:99px;overflow:hidden;margin:0 0 18px}.bar>i{display:block;height:100%;background:linear-gradient(90deg,#f2b95d,#fff4c3);transition:width .25s linear; border-radius:99px}.timer{font-weight:950;font-variant-numeric:tabular-nums;font-size:clamp(28px,4vw,50px);color:var(--gold);white-space:nowrap}\n.options{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:14px 0}.option{display:flex;align-items:center;gap:14px;min-height:105px;padding:18px;border-radius:18px;border:2px solid #fff2;text-align:left;font-weight:800;font-size:clamp(19px,2.7vw,34px);overflow-wrap:anywhere}.option .letter{border-radius:12px;display:grid;place-items:center;flex:0 0 52px;height:52px;background:#0003;color:#fff;font-size:26px}.opt0{background:#9c3044}.opt1{background:#335c96}.opt2{background:#8a6527}.opt3{background:#27704f}.option.dim{opacity:.43}.option.correct{border-color:#b4ffd5;background:#246540;box-shadow:0 0 25px #50ea8c36}.option.wrong{border-color:#fc9d9e}.option.selected{border-color:#ffdc97;box-shadow:0 0 0 3px #ffd38044}\n.reveal-label{font-size:clamp(18px,2vw,24px);color:#b6ffd4;font-weight:800;margin:12px 0}.played{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;font-size:clamp(14px,1.8vw,19px);color:var(--muted);margin-top:18px}.chip{padding:7px 12px;border-radius:99px;background:#ffffff15}.chip.done{color:#a8ffd0;border:1px solid #96f8bf70}.footerbuttons{display:flex;justify-content:center;gap:12px;margin-top:18px}.footerbuttons button{font-size:22px;padding:14px 26px}.results{max-width:800px;margin:0 auto;width:100%;text-align:center}.trophy{font-size:clamp(60px,12vw,115px)}.winner{font-weight:900;font-size:clamp(30px,5vw,60px);color:var(--gold);margin:10px 0}\n.mobile #app{max-width:650px}.mobile .title{font-size:42px}.mobile .hero{padding:12px 0}.mobile .panel{border-radius:20px}.mobile .options{grid-template-columns:1fr;gap:12px}.mobile .option{min-height:76px;font-size:21px;padding:12px}.mobile .letter{flex-basis:42px;height:42px;font-size:22px;border-radius:9px}.mobile .question{font-size:23px}.mobile .timer{font-size:35px}.mobile .qpanel{justify-content:flex-start;text-align:left}.mobile .round{font-size:15px}.mobile .statusline{font-size:14px;margin-bottom:12px}.mobile .hint{text-align:center}.mobile .actions{flex-direction:column}.mobile .person{font-size:17px}.mobile .list{max-height:unset}.mobile .winner{font-size:36px}\n.waiting{text-align:center;padding:25px 8px}.waiting .tree{font-size:75px}.waiting h1{font-size:32px;margin:12px 0}.big-check{font-size:64px;line-height:1}.connection{position:fixed;bottom:7px;left:50%;transform:translateX(-50%);border-radius:999px;background:#182b27;color:#f8dfaa;padding:6px 13px;font-size:13px;z-index:5;white-space:nowrap;display:none}\n@media(max-width:700px){.lobby,.grid2,.options{grid-template-columns:1fr}.option{min-height:76px;font-size:22px}.actions button{flex:1 0 100%}.list{max-height:unset}.lobby h1{font-size:28px}.qrbox img{max-width:230px}.question{font-size:28px}.statusline{flex-wrap:wrap}.roomtag{font-size:14px}}\n@media(prefers-reduced-motion:reduce){.flake,.bulb{animation:none}button{transition:none}}\n\n.reveal-screen .question{font-size:clamp(24px,3.1vw,45px);margin:7px auto 12px}\n.reveal-banner{display:flex;align-items:center;justify-content:center;gap:16px;background:linear-gradient(110deg,#0a613e,#128449);border:3px solid #aefbd2;box-shadow:0 0 24px #54ff9950;border-radius:18px;padding:12px 20px;margin:0 0 12px;animation:answer-in .55s ease-out both;text-align:left}\n.reveal-banner .checkmark{display:grid;place-items:center;width:54px;height:54px;flex:0 0 54px;background:white;border-radius:50%;color:#07623b;font-size:38px;font-weight:1000}\n.reveal-banner .reveal-caption{display:block;color:#dcffeb;font-size:clamp(14px,1.5vw,19px);letter-spacing:.09em;font-weight:900;text-transform:uppercase}\n.reveal-banner .reveal-answer{display:block;color:#fff;font-size:clamp(23px,3vw,42px);font-weight:950;line-height:1.15;overflow-wrap:anywhere}\n.reveal-screen .option{min-height:82px;padding:14px 16px}\n.option.correct,.option.correct:disabled{opacity:1;background:linear-gradient(130deg,#067b46,#17ad63);border:4px solid #c9ffe0;box-shadow:0 0 0 2px #126b42,0 0 28px #39ff8b72;color:#fff;animation:answer-in .55s ease-out both}\n.option.correct .letter{background:#edfff3;color:#075b35}\n.option .answer-check{margin-left:auto;font-size:clamp(28px,4vw,48px);line-height:1;flex-shrink:0}\n.option.dim,.option.dim:disabled{opacity:.48;background:#243a31;border-color:#688174;color:#e0e9e3;box-shadow:none}\n.option.wrong,.option.wrong:disabled{opacity:.78;background:#632b38;border:3px solid #ffacb5}\n.mobile .reveal-banner{padding:12px;gap:11px}.mobile .reveal-banner .checkmark{width:40px;height:40px;flex-basis:40px;font-size:28px}\n.mobile .reveal-banner .reveal-answer{font-size:23px}.mobile .reveal-screen .question{font-size:21px}\n.reveal-screen .list{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:8px 0;max-height:none}.reveal-screen .person{font-size:clamp(16px,1.65vw,21px);padding:8px 12px}\n.player-result{border:2px solid #a8ffd0;background:#1a6b43;padding:14px;border-radius:14px;font-size:20px;text-align:center;color:white;font-weight:850;margin:14px 0}.player-result.bad{background:#682a38;border-color:#f9a5ae}.player-result.noanswer{background:#374940;border-color:#8fa89d}\n@keyframes answer-in{from{transform:scale(.975);filter:brightness(.87)}to{transform:scale(1);filter:brightness(1)}}@media(prefers-reduced-motion:reduce){.reveal-banner,.option.correct{animation:none}}@media(max-width:700px){.reveal-screen .list{grid-template-columns:1fr}}\n\n.option .answer-body{flex:1;min-width:0}.option .answer-text{display:block;line-height:1.2}\n.voters{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;line-height:1.2}\n.voter-chip{display:inline-block;border-radius:8px;padding:5px 9px;font-size:clamp(14px,1.55vw,20px);font-weight:800;color:#e9f1eb;background:#0e211b;border:1px solid #96b2a47a;overflow-wrap:anywhere}\n.option.correct .voter-chip{background:#effff4;color:#075b35;border-color:#c5ffe0}\n.option.dim,.option.dim:disabled{opacity:1;background:#20382e;border-color:#4d6559;color:#a9bab1}\n.option.dim .letter{opacity:.65}.option.dim .voter-chip{color:#f4f7f4;background:#304b3e;border-color:#779b83}\n.voters-empty{font-size:clamp(13px,1.4vw,17px);color:#a8bcb0;font-weight:600}.option.correct .voters-empty{color:#e0ffed}\n.mobile .voter-chip{font-size:15px}.mobile .voters{margin-top:7px}\n.no-votes{text-align:center;font-size:clamp(14px,1.6vw,18px);color:#d1dcd5;margin:5px 0;font-weight:650}\n\n/* Reveal: one unmistakable winner, all other options explicitly marked. */\n.reveal-screen .reveal-banner{background:#baffcf;color:#06391f;border:4px solid #fff;box-shadow:0 0 32px #71ff9d90;padding:10px 18px;gap:14px;text-align:left}\n.reveal-banner .reveal-caption{color:#145331;font-size:clamp(16px,1.9vw,24px);letter-spacing:.08em}\n.reveal-banner .reveal-answer{color:#082f1d;font-size:clamp(29px,4.1vw,56px);line-height:1.08}\n.reveal-banner .checkmark{background:#075a2f;color:#fff;width:64px;height:64px;flex-basis:64px;font-size:46px}\n.reveal-screen .options{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 8px}\n.reveal-screen .option.correct{grid-column:1/-1;order:-1;border:3px solid #d0ffe1;background:#096a3b;min-height:68px}\n.reveal-screen .option.dim,.reveal-screen .option.dim:disabled{background:#332b2f;color:#f0e6e7;border:2px solid #86616b;opacity:1;min-height:76px;gap:9px;font-size:clamp(16px,1.8vw,25px)}\n.reveal-screen .option.dim .letter{background:#62434d;color:white;opacity:1;flex-basis:37px;height:37px;font-size:22px}\n.reveal-screen .option .answer-body{min-width:0}\n.answer-verdict{display:block;font-size:clamp(13px,1.35vw,18px);font-weight:900;letter-spacing:.04em;line-height:1.25;margin:0 0 5px}\n.option.correct .answer-verdict{color:#e4ffed}\n.option.dim .answer-verdict{color:#ffbec6}\n.option.dim .voter-chip{background:#5c3c48;border-color:#a67d89;color:#fff}\n.option.dim .voters-empty{color:#d6c6ca}\n.reveal-screen .option.wrong,.reveal-screen .option.wrong:disabled{border:3px solid #ff8b99;background:#722c3a}\n.reveal-screen .option .answer-check{color:#fff}\n.reveal-screen .statusline{margin-bottom:5px}\n.reveal-screen .timer{font-size:clamp(16px,1.8vw,23px);color:#caffda}\n.mobile .reveal-screen .options{grid-template-columns:1fr}\n.mobile .reveal-banner .reveal-answer{font-size:28px}\n.mobile .reveal-banner .reveal-caption{font-size:15px;color:#145331}\n.mobile .reveal-banner .checkmark{width:42px;height:42px;flex-basis:42px;font-size:30px}\n.mobile .reveal-screen .option.dim{font-size:19px}\n.mobile .reveal-screen .player-result{margin:0 0 10px}\n@media(max-width:700px){.reveal-screen .options{grid-template-columns:1fr}.reveal-screen .option.correct{grid-column:1}}\n</style></head><body>\n<div class=\"garland\" id=\"garland\" aria-hidden=\"true\"></div><div id=\"snow\" aria-hidden=\"true\"></div><main id=\"app\"></main><div class=\"connection\" id=\"connection\">Переподключаемся...</div>\n<script>\n(function(){\n'use strict';\nvar app=document.getElementById('app'), $=function(id){return document.getElementById(id)}, letters=['А','Б','В','Г'];\nvar mode=location.pathname.replace(/\\/$/,'')==='/play'?'player':'host', params=new URLSearchParams(location.search), code=(params.get('room')||'').toUpperCase(), token='', s=null, busy=false, error='', last='', offset=0, polling=false, active=false, playerId='';\nif(mode==='player')document.body.classList.add('mobile');\nvar voiceAudio=mode==='host'?new Audio():null,voiceEnabled=true,spoken='',voiceUnavailable=false;\nif(voiceAudio){voiceAudio.preload='auto';voiceAudio.setAttribute('playsinline','');voiceEnabled=read('newyear27:voice')!=='off';}\nfunction sayFallback(q){if(!q||!('speechSynthesis' in window))return;try{var u=new SpeechSynthesisUtterance((q.speech||q.text||'').replace(/[«»“”„\"\\\\]/g,''));u.lang='ru-RU';var voices=speechSynthesis.getVoices(),v=voices.find(function(x){return /^ru/i.test(x.lang)});if(v)u.voice=v;u.rate=0.91;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}\nfunction playVoice(q,manual){if(!voiceAudio||!voiceEnabled||!q)return;try{voiceAudio.pause();voiceAudio.src=q.audio;var p=voiceAudio.play();if(p&&p.catch)p.catch(function(){if(manual)sayFallback(q);else{voiceUnavailable=true;var el=$('voice');if(el)el.textContent='🔊 Нажмите, чтобы включить звук'}})}catch(e){if(manual)sayFallback(q)}}\nfunction voiceIntro(){if(!voiceAudio||!voiceEnabled)return;playVoice({audio:'/voice-v2/intro.m4a',text:'Озвучивание вопросов включено.'},true)}\nfunction voiceControls(q){return '<div class=\"footerbuttons\"><button class=\"secondary\" id=\"voice\">'+(voiceEnabled?(voiceUnavailable?'🔊 Включить звук':q?'🔊 Повторить вопрос':'🔊 Проверить звук'):'🔇 Включить озвучку')+'</button>'+(voiceEnabled?'<button class=\"secondary\" id=\"mutevoice\">🔇 Выключить звук</button>':'')+'</div>'}\nfunction attachVoice(q){if(!voiceAudio)return;if($('voice'))$('voice').onclick=function(){voiceEnabled=true;voiceUnavailable=false;store('newyear27:voice','on');if(q&&s.phase==='question')playVoice(q,true);else voiceIntro();this.textContent=q?'🔊 Повторить вопрос':'🔊 Проверить звук';if(!$('mutevoice')){last='';refresh(true)}};if($('mutevoice'))$('mutevoice').onclick=function(){voiceEnabled=false;voiceAudio.pause();if('speechSynthesis' in window)speechSynthesis.cancel();store('newyear27:voice','off');last='';refresh(true)};if(q&&s.phase==='question'){var stamp=s.code+':'+s.number;if(stamp!==spoken){spoken=stamp;playVoice(q,false)}}}\nfunction adminButton(s,id,label){return s.me&&s.me.isAdmin?'<div class=\"footerbuttons\"><button id=\"'+id+'\" class=\"primary\" style=\"width:100%\">'+label+'</button></div>':''}\n\nfor(var i=0;i<22;i++){var bulb=document.createElement('i');bulb.className='bulb';bulb.style.animationDelay=(i%6)*.36+'s';$('garland').appendChild(bulb)}\nfor(var i=0;i<28;i++){var f=document.createElement('i');f.className='flake';f.textContent=i%3===0?'❄':'•';f.style.left=(i*37%100)+'%';f.style.animationDelay=-(i*1.7)+'s';f.style.animationDuration=(12+i%9)+'s';f.style.fontSize=(10+i%11)+'px';$('snow').appendChild(f)}\nfunction esc(v){return String(v==null?'':v).replace(/[&<>\"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[ch]})}\nfunction store(k,v){try{localStorage.setItem(k,v)}catch(e){}}\nfunction read(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}\nfunction key(c){return 'newyear27:'+mode+':'+c}\nfunction save(c,t){code=c;token=t;store(key(c),t);if(mode==='host')store('newyear27:lastHost',c);try{history.replaceState(null,'',(mode==='host'?'/host':'/play')+'?room='+c)}catch(e){}}\nfunction api(path,data){var opt={headers:{'x-game-token':token}};if(data!==undefined){opt.method='POST';opt.headers['Content-Type']='application/json';opt.body=JSON.stringify(data)}return fetch('/api/'+path,opt).then(function(r){return r.json().then(function(v){if(!r.ok){var e=new Error(v.error||'Ошибка соединения');e.status=r.status;throw e}return v})})}\nfunction showError(msg){error=msg;var box=$('err');if(box)box.textContent=msg}\nfunction brand(){return '<div class=\"brand\">🎄 &nbsp; Новогоднее телешоу &nbsp; 🎄</div>'}\nfunction errbox(){return '<div id=\"err\" class=\"err\" role=\"alert\">'+esc(error)+'</div>'}\nfunction home(){active=false;var saved=read('newyear27:lastHost');app.innerHTML=brand()+'<div class=\"hero\"><div><div class=\"tree\">🎄</div><h1 class=\"title\">Семейная<br><span class=\"gold\">битва</span></h1><div class=\"year\">2027</div><p class=\"subtitle\">Два набора вопросов, праздничное настроение и настоящий семейный турнир. Телевизор — сцена. Телефоны — пульты.</p></div><div class=\"panel setup\"><div class=\"grid2\"><div><label for=\"count\">Количество вопросов</label><select id=\"count\"><option value=\"51\">50 · Новый набор</option><option value=\"50\">50 · Первый набор</option><option value=\"100\">100 · Все вопросы</option><option value=\"20\">20 · Быстрая игра</option><option value=\"10\">10 · Разминка</option></select></div><div><label for=\"seconds\">Время на ответ</label><select id=\"seconds\"><option value=\"30\">30 секунд</option><option value=\"15\">15 секунд</option><option value=\"20\">20 секунд</option><option value=\"45\">45 секунд</option><option value=\"60\">60 секунд</option></select></div></div><div class=\"actions\"><button class=\"primary\" id=\"create\">Создать игру</button><button class=\"secondary\" id=\"joinlink\">Я игрок</button></div>'+(saved?'<button class=\"secondary\" id=\"resume\" style=\"width:100%;margin-top:12px\">Вернуться в комнату '+esc(saved)+'</button>':'')+errbox()+'<p class=\"hint\">Никаких аккаунтов. До 12 игроков. Доступ по коду комнаты.</p></div></div>';\n $('create').onclick=function(){if(busy)return;busy=true;voiceIntro();this.disabled=true;this.textContent='Создаём комнату…';api('create',{count:Number($('count').value),seconds:Number($('seconds').value)}).then(function(v){save(v.code,v.token);active=true;error='';return refresh(true)}).catch(function(e){showError(e.message);$('create').disabled=false;$('create').textContent='Создать игру'}).finally(function(){busy=false})};$('joinlink').onclick=function(){location.href='/play'};if(saved)$('resume').onclick=function(){save(saved,read(key(saved)));active=true;refresh(true)};\n}\nfunction join(){active=false;app.innerHTML=brand()+'<div class=\"hero\"><div class=\"tree\">🎁</div><h1 class=\"title\">Вступай<br><span class=\"gold\">в игру!</span></h1><p class=\"subtitle\">Придумай имя, которое появится на телевизоре.</p><div class=\"panel setup\"><form id=\"joinform\"><label for=\"room\">Код комнаты</label><input id=\"room\" name=\"room\" value=\"'+esc(code)+'\" maxlength=\"8\" autocomplete=\"off\" autocapitalize=\"characters\" placeholder=\"Например, ABCD2345\" required><label for=\"name\" style=\"margin-top:16px\">Твоё имя</label><input id=\"name\" maxlength=\"24\" autocomplete=\"nickname\" placeholder=\"Например, Саша\" required><div class=\"actions\"><button id=\"joinbtn\" type=\"submit\" class=\"primary\">Войти в игру</button></div></form>'+errbox()+'</div></div>';\n $('joinform').onsubmit=function(e){e.preventDefault();if(busy)return;var c=$('room').value.trim().toUpperCase(),name=$('name').value.trim();if(!/^[A-Z2-9]{8}$/.test(c)){showError('Введите 8 символов кода с телевизора.');return}if(!name){showError('Введите имя.');return}busy=true;$('joinbtn').disabled=true;var existing=read(key(c));if(existing){save(c,existing);active=true;refresh(true).finally(function(){busy=false});return}api('join',{room:c,name:name}).then(function(v){save(c,v.token);playerId=v.id;error='';active=true;return refresh(true)}).catch(function(e){showError(e.message);$('joinbtn').disabled=false}).finally(function(){busy=false})};\n}\nfunction status(s){return '<div class=\"statusline\"><span>🎄 Семейная битва 2027</span><span class=\"roomtag\">Комната '+esc(s.code)+'</span></div>'}\nfunction list(s,rank){var out='';if(!s.players.length)return '<p class=\"hint\">Пока никого нет. Пусть участники отсканируют QR.</p>';s.players.forEach(function(p,i){out+='<div class=\"person\"><span class=\"avatar\">'+(rank?i===0?'👑':(i+1):esc(p.name.charAt(0).toUpperCase()))+'</span><span>'+esc(p.name)+(s.me&&p.id===s.me.id?' · ты':'')+'</span><span class=\"'+(rank?'score':'ok')+'\">'+(rank?p.score+' балл.':'✓')+'</span></div>'});return '<div class=\"list\">'+out+'</div>'}\nfunction hostLobby(s){var link=location.origin+'/play?room='+s.code;app.innerHTML=status(s)+'<div class=\"lobby\"><div class=\"panel qrbox\"><h1>Подключайтесь! 🎁</h1><img alt=\"QR-код для входа с телефона\" src=\"/qr?room='+s.code+'&amp;format=png\" width=\"360\" height=\"360\"><div class=\"roomcode\">'+esc(s.code)+'</div><span>Камера телефона → QR-код → имя</span><div class=\"url\">'+esc(link)+'</div></div><section class=\"panel\"><div class=\"players-head\"><h2>Участники</h2><span class=\"roomtag\">'+s.players.length+' / 12</span></div>'+list(s,false)+'<p class=\"hint\">'+s.total+' вопросов · '+s.seconds+' секунд на ответ</p><div class=\"actions\"><button id=\"start\" class=\"primary\" '+(!s.players.length?'disabled':'')+'>Начать викторину</button></div>'+voiceControls(null)+errbox()+'<p class=\"hint\">Саша входит с телефона под именем Саша и управляет переходами между вопросами.</p></section></div>';attachVoice(null);if($('start'))$('start').onclick=function(){voiceIntro();control('start')}}\nfunction playerLobby(s){app.innerHTML=status(s)+'<div class=\"hero\"><div class=\"panel setup waiting\"><div class=\"tree\">🎄</div><h1>Ты в игре, <span class=\"gold\">'+esc(s.me.name)+'!</span></h1><p class=\"subtitle\">'+(s.me.isAdmin?'Ты администратор. Начинай, когда все подключатся.':'Ждём, пока ведущий начнёт викторину.')+'</p>'+list(s,false)+adminButton(s,'start','▶ Начать викторину')+errbox()+'</div></div>';if($('start'))$('start').onclick=function(){control('start')}}\nfunction chips(s){return '<div class=\"played\"><b>Ответили '+s.players.filter(function(p){return p.answered}).length+' из '+s.players.length+'</b>'+s.players.map(function(p){return '<span class=\"chip '+(p.answered?'done':'')+'\">'+esc(p.name)+(p.answered?' ✓':' …')+'</span>'}).join('')+'</div>'}\nfunction options(s,phone){return '<div class=\"options\">'+s.question.options.map(function(v,i){var reveal=s.phase==='reveal', selected=phone&&s.me.choice===i, cl='option opt'+i+(selected?' selected':'')+(reveal?(i===s.question.correct?' correct':' dim'):'')+(reveal&&selected&&i!==s.question.correct?' wrong':'');var right=reveal&&i===s.question.correct;var people=reveal&&s.question.voters?s.question.voters[i]:[];var names=reveal?'<span class=\"voters\">'+(people.length?people.map(function(name){return '<span class=\"voter-chip\">'+esc(name)+'</span>'}).join(''):'<span class=\"voters-empty\">Никто не выбрал</span>')+'</span>':'';var label='<span class=\"letter\">'+letters[i]+'</span><span class=\"answer-body\">'+(reveal?'<span class=\"answer-verdict\">'+(right?'✓ ВЕРНО':'✕ НЕВЕРНО')+'</span>':'')+'<span class=\"answer-text\">'+esc(v)+'</span>'+names+'</span>'+(right?'<span class=\"answer-check\" aria-label=\"Правильный ответ\">✓</span>':'');return phone?'<button class=\"'+cl+'\" data-choice=\"'+i+'\" '+(s.me.choice!==null||reveal||busy?'disabled':'')+'>'+label+'</button>':'<div class=\"'+cl+'\">'+label+'</div>'}).join('')+'</div>'}\nfunction question(s){var phone=mode==='player',reveal=s.phase==='reveal',head=status(s),t=reveal?'<span class=\"timer\">Результат</span>':'<span class=\"timer\" id=\"timer\">'+s.seconds+'</span>';var display='<div class=\"panel qpanel'+(reveal?' reveal-screen':'')+'\"><div class=\"statusline\"><span class=\"round\">'+esc(s.category)+' · '+s.number+' / '+s.total+'</span>'+t+'</div>'+(!reveal?'<div class=\"bar\"><i id=\"progress\"></i></div>':'')+'<h1 class=\"question\">'+esc(s.question.text)+'</h1>'+(reveal?'<div class=\"reveal-banner\" role=\"status\" aria-live=\"polite\"><span class=\"checkmark\" aria-hidden=\"true\">✓</span><div><span class=\"reveal-caption\">ПРАВИЛЬНЫЙ ОТВЕТ · '+letters[s.question.correct]+'</span><strong class=\"reveal-answer\">'+esc(s.question.options[s.question.correct])+'</strong></div></div>':'');\n if(phone){if(!reveal)display+=options(s,phone);if(reveal)display+='<div class=\"player-result '+(s.me.choice===null?'noanswer':s.me.correct?'':'bad')+'\">'+(s.me.choice===null?'Время вышло · +0':s.me.correct?'🎉 Верно! · +1 балл':'✕ Неверно · +0')+'<br><small>Всего: '+s.me.score+' балл.</small></div>'+options(s,phone)+(s.me.isAdmin?adminButton(s,'next',s.number===s.total?'🏆 Показать победителей':'Далее → Следующий вопрос'):'<p class=\"hint\">Ждём, когда Саша откроет следующий вопрос.</p>');else if(s.me.choice!==null)display+='<div class=\"reveal-label\">✓ Ответ принят</div><p class=\"hint\">Ждём остальных игроков.</p>';else display+='<p class=\"hint\">Выбери один ответ. Изменить его нельзя.</p>';}\n else{display+=options(s,phone);var missed=reveal?s.players.filter(function(p){return !p.answered}):[];display+=reveal?(missed.length?'<div class=\"no-votes\">Не ответили: '+missed.map(function(p){return esc(p.name)}).join(', ')+'</div>':'')+list(s,true)+'<p class=\"hint\" style=\"text-align:center\">📱 Саша открывает '+(s.number===s.total?'итоги игры':'следующий вопрос')+' со своего телефона</p>':chips(s)+'<div class=\"footerbuttons\"><button class=\"secondary\" id=\"reveal\">Открыть ответ</button></div>'+voiceControls(s.question);}\n app.innerHTML=head+display+errbox()+'</div>';\n if(phone&&!reveal&&s.me.choice===null){document.querySelectorAll('[data-choice]').forEach(function(b){b.onclick=function(){answer(Number(b.dataset.choice))}})}\n if($('next'))$('next').onclick=function(){control('next')};if($('reveal'))$('reveal').onclick=function(){control('reveal')};if(!phone&&!reveal)attachVoice(s.question);if(!phone&&reveal&&voiceAudio)voiceAudio.pause();tick()\n}\nfunction finale(s){var winner=s.players[0],tied=winner?s.players.filter(function(p){return p.score===winner.score}):[];app.innerHTML=status(s)+'<div class=\"hero\"><div class=\"panel results\"><div class=\"trophy\">🏆</div><div class=\"round\">С Новым годом!</div><h1 class=\"winner\">'+(winner?(tied.length>1?'Лидеры: '+tied.map(function(p){return esc(p.name)}).join(', '):'Победитель: '+esc(winner.name)):'Игра окончена')+'</h1><p class=\"subtitle\">Итоги семейной битвы 2027</p>'+list(s,true)+(mode==='host'?'<button id=\"again\" class=\"primary\">Новая игра</button>':'<p class=\"hint\">Спасибо за игру!</p>')+'</div></div>';if($('again'))$('again').onclick=function(){location.href='/'}}\nfunction render(s){if(mode==='host'&&!s.isHost){active=false;error='У этой комнаты другой ведущий. Создайте новую игру.';home();return}if(mode==='player'&&!s.me){active=false;error='Войдите в комнату под своим именем.';join();return}if(s.phase==='lobby'){mode==='host'?hostLobby(s):playerLobby(s)}else if(s.phase==='finished'){if(voiceAudio)voiceAudio.pause();finale(s)}else question(s)}\nfunction refresh(force){if(!active||polling&&!force)return Promise.resolve();polling=true;return api('state?room='+encodeURIComponent(code)).then(function(v){s=v;offset=v.serverTime-Date.now();$('connection').style.display='none';var copy=Object.assign({},v);delete copy.serverTime;var sig=JSON.stringify(copy);if(force||sig!==last){last=sig;render(v)}tick()}).catch(function(e){if(e.status===404){active=false;error=e.message;mode==='host'?home():join()}else{$('connection').style.display='block';if(force)showError(e.message)}}).finally(function(){polling=false})}\nfunction control(action){if(busy)return;busy=true;error='';var b=$('start')||$('next')||$('reveal');if(b)b.disabled=true;api('control',{room:code,action:action}).then(function(v){s=v;offset=v.serverTime-Date.now();last='';render(v)}).catch(function(e){showError(e.message);if(b)b.disabled=false}).finally(function(){busy=false})}\nfunction answer(choice){if(busy||!s||s.phase!=='question'||s.me.choice!==null)return;busy=true;document.querySelectorAll('[data-choice]').forEach(function(b){b.disabled=true});api('answer',{room:code,number:s.number,choice:choice}).then(function(){error='';busy=false;return refresh(true)}).catch(function(e){busy=false;showError(e.message);return refresh(true)})}\nfunction tick(){if(!s||s.phase!=='question')return;var remain=Math.max(0,s.deadline-(Date.now()+offset)), timer=$('timer'),progress=$('progress');if(timer)timer.textContent=Math.ceil(remain/1000)+' c';if(progress)progress.style.width=(100*remain/(s.seconds*1000))+'%';if(remain===0&&mode==='player')document.querySelectorAll('[data-choice]').forEach(function(b){b.disabled=true})}\nif(code){token=read(key(code));if(token){active=true;app.innerHTML=brand()+'<div class=\"hero\"><div class=\"waiting\">Подключение к игре…</div></div>';refresh(true)}else if(mode==='player')join();else home()}else mode==='player'?join():home();\nsetInterval(function(){if(active&&!busy)refresh(false)},1100);setInterval(tick,180);window.addEventListener('online',function(){if(active)refresh(true)});\n})();\n</script></body></html>\n";
const J=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
const err=(message,status=400)=>J({error:message},status);
const now=()=>Date.now();
const rand=()=>crypto.randomUUID().replace(/-/g,'');
const roomcode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[v%31]).join("");
const first=(db,s,...v)=>db.prepare(s).bind(...v).first();
const all=async(db,s,...v)=>(await db.prepare(s).bind(...v).all()).results;
const run=(db,s,...v)=>db.prepare(s).bind(...v).run();
const adminName=n=>typeof n==="string"&&n.trim().toLocaleLowerCase("ru")==="саша";
const codeOk=c=>typeof c==="string"&&/^[A-Z2-9]{8}$/.test(c);
const getRoom=async(db,code)=>codeOk(code)?await first(db,"SELECT * FROM rooms WHERE code=? AND created_at>?",code,now()-86400000):null;
async function advanceIfNeeded(db,r){
 if(r.phase!=="question")return r;
 const tally=await first(db,"SELECT (SELECT COUNT(*) FROM players WHERE room=?) AS players,(SELECT COUNT(*) FROM answers WHERE room=? AND qidx=?) AS answers",r.code,r.code,r.qidx);
 if(now()>=r.deadline||(tally.players>0&&tally.answers>=tally.players)){
  await run(db,"UPDATE rooms SET phase='reveal' WHERE code=? AND qidx=? AND phase='question'",r.code,r.qidx);
  return await getRoom(db,r.code);
 }return r;
}
function totalCount(r){return r.count===51?50:r.count;}
function realIndex(r){return r.count===51?50+r.qidx:r.count===10?Math.floor(r.qidx/2)*10+(r.qidx%2):r.count===20?Math.floor(r.qidx/4)*10+(r.qidx%4):r.qidx;}
async function state(db,r,token){
 r=await advanceIfNeeded(db,r);
 const show=r.phase==="reveal"||r.phase==="finished", idx=realIndex(r), q=QUESTIONS[idx];
 const players=await all(db,"SELECT p.id,p.name,COALESCE(SUM(CASE WHEN a.qidx<? OR (?=1 AND a.qidx=?) THEN a.correct ELSE 0 END),0) AS score,COALESCE(SUM(CASE WHEN (a.qidx<? OR (?=1 AND a.qidx=?)) AND a.correct=1 THEN a.elapsed ELSE 0 END),0) AS speed,MAX(CASE WHEN a.qidx=? THEN 1 ELSE 0 END) AS answered FROM players p LEFT JOIN answers a ON a.player=p.id AND a.room=p.room WHERE p.room=? GROUP BY p.id,p.name ORDER BY score DESC,speed ASC,p.created_at ASC",r.qidx,show?1:0,r.qidx,r.qidx,show?1:0,r.qidx,r.qidx,r.code);
 let me=null;if(token&&token!==r.host_token){const p=await first(db,"SELECT id,name FROM players WHERE room=? AND token=?",r.code,token);if(p){const a=await first(db,"SELECT choice,correct FROM answers WHERE room=? AND player=? AND qidx=?",r.code,p.id,r.qidx);me={id:p.id,name:p.name,isAdmin:adminName(p.name),choice:a?a.choice:null,correct:show&&a?!!a.correct:null,score:players.find(x=>x.id===p.id)?.score??0};}}
 let counts=null,voters=null;if(show&&q){voters=[[],[],[],[]];for(const a of await all(db,"SELECT a.choice,p.name FROM answers a JOIN players p ON p.id=a.player AND p.room=a.room WHERE a.room=? AND a.qidx=? ORDER BY p.created_at,p.id",r.code,r.qidx))voters[a.choice].push(a.name);counts=voters.map(v=>v.length);}
 return {code:r.code,phase:r.phase,number:r.qidx+1,total:totalCount(r),deadline:r.deadline,seconds:r.seconds,serverTime:now(),category:CATEGORIES[Math.floor(idx/10)],question:r.phase==="question"||r.phase==="reveal"?{text:q[0],audio:"/voice-v2/"+idx+".m4a",speech:NARRATION[idx],options:q[1],correct:show?q[2]:null,counts,voters}:null,players:players.map(({id,name,score,answered})=>({id,name,score,answered:!!answered})),me,isHost:token===r.host_token};
}
async function api(request,env,url){
 const db=env.DB,p=url.pathname;
 if(!db)return err("База игры ещё не подключена.",503);
 if(p==="/api/state"&&request.method==="GET"){const r=await getRoom(db,url.searchParams.get("room"));if(!r)return err("Комната не найдена или закончилась.",404);return J(await state(db,r,request.headers.get("x-game-token")));}
 if(request.method!=="POST")return err("Метод не поддерживается.",405);
 if(Number(request.headers.get("content-length")||0)>8192)return err("Слишком длинный запрос.",413);
 let b;try{b=await request.json();}catch{return err("Некорректный запрос.");}if(!b||typeof b!=="object")return err("Некорректный запрос.");
 if(p==="/api/create"){
  const count=[10,20,50,51,100].includes(Number(b.count))?Number(b.count):50, seconds=[15,20,30,45,60].includes(Number(b.seconds))?Number(b.seconds):30;
  const code=roomcode(), token=rand();await run(db,"INSERT INTO rooms(code,host_token,created_at,count,seconds) VALUES(?,?,?,?,?)",code,token,now(),count,seconds);
  return J({code,token});
 }
 let r=await getRoom(db,b.room);if(!r)return err("Комната не найдена или закончилась.",404);
 if(p==="/api/join"){
  let name=String(b.name??"").trim().replace(/\s+/g," ").slice(0,24);if(adminName(name))name="Саша";
  if(!name)return err("Введите имя игрока.");
  if(r.phase!=="lobby")return err("Игра уже началась. Можно вернуться со своего телефона.",409);
  const id=rand().slice(0,12),token=rand();
  const result=await run(db,"INSERT INTO players(id,room,token,name,created_at) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM rooms WHERE code=? AND phase='lobby') AND (SELECT COUNT(*) FROM players WHERE room=?)<12 AND NOT EXISTS(SELECT 1 FROM players WHERE room=? AND lower(name)=lower(?))",id,r.code,token,name,now(),r.code,r.code,r.code,name);
  if(!result.meta.changes)return err("Имя уже занято, комната заполнена или игра началась.",409);
  return J({token,id});
 }
 if(p==="/api/answer"){
  const choice=Number(b.choice);if(!Number.isInteger(choice)||choice<0||choice>3||!Number.isInteger(b.number))return err("Выберите один ответ.");
  const player=await first(db,"SELECT id FROM players WHERE room=? AND token=?",r.code,request.headers.get("x-game-token")||"");if(!player)return err("Сначала войдите в игру.",403);
  r=await advanceIfNeeded(db,r);if(r.phase!=="question"||r.qidx+1!==b.number||now()>=r.deadline)return err("Время ответа закончилось.",409);
  const correct=Number(choice===QUESTIONS[realIndex(r)][2]), elapsed=Math.max(0,Math.min(r.seconds*1000,now()-(r.deadline-r.seconds*1000)));
  const result=await run(db,"INSERT OR IGNORE INTO answers(room,qidx,player,choice,correct,elapsed) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM rooms WHERE code=? AND phase='question' AND qidx=? AND deadline>?)",r.code,r.qidx,player.id,choice,correct,elapsed,r.code,r.qidx,now());
  if(!result.meta.changes)return err("Ответ уже принят или время вышло.",409);
  return J({accepted:true});
 }
 if(p==="/api/control"){
  const token=request.headers.get("x-game-token"),host=token===r.host_token;
  const who=token&&!host?await first(db,"SELECT name FROM players WHERE room=? AND token=?",r.code,token):null;
  const admin=!!who&&adminName(who.name);
  if(b.action==="next"&&!admin)return err("Следующий вопрос открывает Саша со своего телефона.",403);
  if(!host&&!admin)return err("Управлять может только ведущий или Саша.",403);
  r=await advanceIfNeeded(db,r);
  if(b.action==="start"&&r.phase==="lobby"){
   const c=await first(db,"SELECT COUNT(*) AS n FROM players WHERE room=?",r.code);if(c.n<1)return err("Дождитесь хотя бы одного игрока.");
   await run(db,"UPDATE rooms SET phase='question',deadline=? WHERE code=? AND phase='lobby'",now()+r.seconds*1000,r.code);
  }else if(b.action==="reveal"&&r.phase==="question"){await run(db,"UPDATE rooms SET phase='reveal' WHERE code=? AND qidx=? AND phase='question'",r.code,r.qidx);}
  else if(b.action==="next"&&r.phase==="reveal"){
   if(r.qidx+1>=totalCount(r))await run(db,"UPDATE rooms SET phase='finished' WHERE code=? AND phase='reveal' AND qidx=?",r.code,r.qidx);
   else await run(db,"UPDATE rooms SET phase='question',qidx=qidx+1,deadline=? WHERE code=? AND phase='reveal' AND qidx=?",now()+r.seconds*1000,r.code,r.qidx);
  }else return err("Действие недоступно на этом этапе.",409);
  return J(await state(db,await getRoom(db,r.code),token));
 }
 return err("Не найдено.",404);
}
export default {async fetch(request,env){
 const url=new URL(request.url);
 try{
 if(url.pathname.startsWith("/api/"))return await api(request,env,url);
 if(url.pathname==="/qr"){const room=url.searchParams.get("room");if(!codeOk(room))return err("Неверный код.");const svg=url.searchParams.get("format")==="svg";return new Response(svg?qrSvg(url.origin+"/play?room="+room):qrPng(url.origin+"/play?room="+room),{headers:{"content-type":svg?"image/svg+xml":"image/png","cache-control":"public, max-age=3600"}});}
 if(url.pathname==="/"||url.pathname==="/play"||url.pathname==="/host")return new Response(HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer","content-security-policy":"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'"}});
 return new Response("Не найдено",{status:404});
 }catch(e){console.error("Quiz request failed",String(e));return err("Не удалось выполнить запрос. Попробуйте ещё раз.",500);}
}};
