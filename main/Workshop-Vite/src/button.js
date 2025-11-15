function remove() {
  var x = document.getElementById("removeBtn");
   const list = document.getElementById("order");
  list.removeChild(list.lastElementChild);
}

function add() {
var list = document.getElementById('order');
    var item1 = window.prompt("Enter a new item:");
      if (item1 != null) {
          var entry = document.createElement('li');
          entry.appendChild(document.createTextNode(item1));
          list.appendChild(entry);       
    }

}