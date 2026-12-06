/* Things I like. Add new entries here; the home page shows six at random,
   likes.html lists everything by category in alphabetical order.
   type: arting, watching, listening, reading or miscellaneous
   img (optional): path to a cover or picture in images/likes/
   fit (optional): "contain" shows the whole image, good for book and album covers */
var LIKES = [
  {type:"arting", title:"GRAV", note:"Participatory art in Paris in the 1960s", url:"https://en.wikipedia.org/wiki/Groupe_de_Recherche_d%27Art_Visuel", img:"images/likes/grav.jpg"},
  {type:"arting", title:"Bloomshed", note:"Naarm based theatre company adapting classics in a perfectly twisted way"},
  {type:"reading", title:"The Trees by Percival Everett", img:"images/likes/the-trees.jpg", fit:"contain"},
  {type:"listening", title:"Tropic of Capricorn by The Grand Magoozi", note:"Ten years was worth the wait for this new album", img:"images/likes/tropic-of-capricorn.jpg", fit:"contain"},
  {type:"listening", title:"A History of Rock Music in 500 Songs", note:"An epically ambitious podcast!", url:"https://500songs.com"},
  {type:"miscellaneous", title:"Little Rebel Coffee", note:"Best batch brew coffee in Dromana"}
];
var LIKE_TYPES = [
  {key:"arting", label:"Arting", tone:"t-moss"},
  {key:"watching", label:"Watching", tone:"t-slate"},
  {key:"listening", label:"Listening", tone:"t-stone"},
  {key:"reading", label:"Reading", tone:"t-clay"},
  {key:"miscellaneous", label:"Miscellaneous", tone:"t-moss"}
];
function likeCard(l){
  var t = LIKE_TYPES.filter(function(x){return x.key===l.type})[0];
  var el = document.createElement("div");
  el.className = "card like";
  var cat = '<a class="cat" href="likes.html#' + t.key + '">' + t.label + '</a>';
  el.innerHTML = (l.img
    ? '<div class="tile cover' + (l.fit === "contain" ? " contain" : "") + '" role="img" aria-label="' + l.title.replace(/"/g, "&quot;") + '" style="background-image:url(' + l.img + ')">' + cat + '</div>'
    : '<div class="tile ' + t.tone + '">' + cat + '</div>') + '<h3></h3>' + (l.note ? '<p></p>' : '');
  var h = el.querySelector("h3");
  if (l.url) { var a = document.createElement("a"); a.href = l.url; a.textContent = l.title; h.appendChild(a); }
  else h.textContent = l.title;
  if (l.note) el.querySelector("p").textContent = l.note;
  return el;
}
