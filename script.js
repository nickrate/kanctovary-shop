// Рахує вартість вибраних товарів
document.addEventListener('DOMContentLoaded', function () {
  const inputs = document.querySelectorAll('input[type="number"]');
  const total = document.querySelector('#total');

  function updateTotal() {
    let sum = 0;
    inputs.forEach(function (input) {
      // Не дозволяє замовити більше, ніж є на складі
      if (Number(input.value) > Number(input.max)) {
        input.value = input.max;
      }
      sum += Number(input.dataset.price) * Number(input.value);
    });
    total.textContent = sum;
  }

  inputs.forEach(function (input) {
    input.addEventListener('input', updateTotal);
  });
});
