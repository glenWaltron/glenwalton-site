/* Things I like. Add new entries here; the home page shows six at random,
   likes.html lists everything by category in alphabetical order.
   type: arting, watching, listening, reading or miscellaneous
   img (optional): path to a cover or picture in images/likes/
   fit (optional): "contain" shows the whole image, good for book and album covers */
var LIKES = [
  {type:"arting", title:"GRAV", note:"Participatory art in Paris in the 1960s", url:"https://en.wikipedia.org/wiki/Groupe_de_Recherche_d%27Art_Visuel", img:"images/likes/grav.jpg"},
  {type:"arting", title:"Bloomshed", note:"Naarm based theatre company adapting classics in a perfectly twisted way", img:"images/likes/bloomshed.jpg"},
  {type:"reading", title:"The Trees by Percival Everett", note:"This was a book that connected the present to the past. In the most entertaining and terrifying way possible.", img:"images/likes/the-trees.jpg", fit:"contain"},
  {type:"listening", title:"Tropic of Capricorn by The Grand Magoozi", note:"Ten years was worth the wait for this new album", img:"images/likes/tropic-of-capricorn.jpg", fit:"contain"},
  {type:"listening", title:"A History of Rock Music in 500 Songs", note:"An epically ambitious podcast!", url:"https://500songs.com", img:"images/likes/500-songs.jpg", fit:"contain"},
  {type:"miscellaneous", title:"Little Rebel Coffee", note:"Best batch brew coffee in Dromana", img:"images/likes/little-rebel.jpg"}
];
var LIKE_TYPES = [
  {key:"arting", label:"Arting"},
  {key:"watching", label:"Watching"},
  {key:"listening", label:"Listening"},
  {key:"reading", label:"Reading"},
  {key:"miscellaneous", label:"Miscellaneous"}
];
function likeType(l){ return LIKE_TYPES.filter(function(x){return x.key===l.type})[0]; }
function likePic(l, cls){
  var d = document.createElement("div");
  d.className = cls + (l.fit === "contain" ? " contain" : "");
  if (l.img){ d.style.backgroundImage = "url(" + l.img + ")"; d.setAttribute("role","img"); d.setAttribute("aria-label", l.title); }
  return d;
}
/* Home page card: picture with its category, title, blurb */
function likeCard(l){
  var t = likeType(l), el = document.createElement("div");
  el.className = "like";
  var pic = likePic(l, "pic");
  var cat = document.createElement("a"); cat.className = "cat"; cat.href = "likes.html#" + t.key; cat.textContent = t.label;
  pic.appendChild(cat); el.appendChild(pic);
  var h = document.createElement("h3");
  if (l.url){ var a = document.createElement("a"); a.href = l.url; a.textContent = l.title; h.appendChild(a); } else h.textContent = l.title;
  el.appendChild(h);
  if (l.note){ var p = document.createElement("p"); p.textContent = l.note; el.appendChild(p); }
  return el;
}
