// Filtro da biblioteca. Sem JavaScript, a lista completa continua visível.
(function () {
  var busca = document.getElementById("busca");
  var area = document.getElementById("area");
  var tipo = document.getElementById("tipo");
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
    var tv = tipo ? tipo.value : "";
    var n = 0;
    itens.forEach(function (li, i) {
      var okArea = !area.value || li.dataset.areas.split(" ").indexOf(area.value) > -1;
      var okTipo = !tv || (tv === "__oa__" ? li.dataset.oa === "1" : li.dataset.tipo === tv);
      var okTxt = palavras.every(function (p) {
        return textos[i].indexOf(p) > -1;
      });
      var ok = okArea && okTipo && okTxt;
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
  if (tipo) tipo.addEventListener("change", filtrar);
  document.querySelector(".filtros").hidden = false;
  filtrar();
})();
