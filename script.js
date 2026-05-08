const images = ['images/11.jpg', 'images/car.jpg', 'images/mot.jpg'];

const slides = document.querySelectorAll('.hero .slide');
let currentIndex = 0;
let currentLayer = 0;

// Инициализация
slides[currentLayer].style.backgroundImage = 'url(' + images[currentIndex] + ')';
slides[currentLayer].classList.add('active');

// Смена фона
function changeBackground() {
  var nextIndex = (currentIndex + 1) % images.length;
  var nextLayer = (currentLayer + 1) % slides.length;

  // Подгружаем фон на скрытый слой
  slides[nextLayer].style.backgroundImage = 'url(' + images[nextIndex] + ')';

  // Перекрываем слои (плавный фейд из CSS)
  slides[nextLayer].classList.add('active');
  slides[currentLayer].classList.remove('active');

  currentLayer = nextLayer;
  currentIndex = nextIndex;
}

// каждые 7 секунд
setInterval(changeBackground, 7000);


let scrollLinks = document.querySelectorAll('.scroll');
scrollLinks.forEach(function(link){
  link.addEventListener('click', function(event){
    event.preventDefault();
    let href = link.getAttribute('href');
    document.querySelector(href).scrollIntoView({
      behavior: "smooth", // плавность
      block: "start" // концовка прокрутки. Как только появится объект
    });
  });
});