// Filtro da biblioteca. Sem JavaScript, a lista completa continua visível.
(function () {
  var busca = document.getElementById("busca");
  var area = document.getElementById("area");
  if (!busca || !area) return;
  var itens = Array.prototype.slice.call(document.querySelectorAll(".artigos > li"));
  var total = document.getElementById("total");
  function limpar(t) {
    return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  var textos = itens.map(function (li) {
    // data-termos traz palavras em português para títulos em inglês
    return limpar(li.textContent + " " + (li.dataset.termos || ""));
  });
  function filtrar() {
    var palavras = limpar(busca.value).split(/\s+/).filter(Boolean);
    var n = 0;
    itens.forEach(function (li, i) {
      var ok =
        (!area.value || li.dataset.areas.split(" ").indexOf(area.value) > -1) &&
        palavras.every(function (p) {
          return textos[i].indexOf(p) > -1;
        });
      li.hidden = !ok;
      if (ok) n++;
    });
    total.textContent =
      n === 0
        ? "Nenhuma fonte encontrada. Tente outra palavra, em português ou inglês."
        : n + (n === 1 ? " fonte" : " fontes");
  }
  busca.addEventListener("input", filtrar);
  area.addEventListener("change", filtrar);
  document.querySelector(".filtros").hidden = false;
  filtrar();
})();
