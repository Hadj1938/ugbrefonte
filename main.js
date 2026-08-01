document.addEventListener('DOMContentLoaded', function() {
  console.log('Université Gaston Berger - Site Statique Initialisé');
});

function ugbScrollTo(id) {
  var target = document.getElementById(id);
  if (target) {
    var headerOffset = 20;
    var elementPosition = target.getBoundingClientRect().top;
    var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}