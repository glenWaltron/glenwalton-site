/* Things I like. Add new entries here; the home page shows six at random, one from each category first,
   likes.html lists everything by category in alphabetical order.
   type: arting, watching, listening, reading or living (shown as Lifeing)
   img (optional): path to a cover or picture in images/likes/
   links (optional): extra links shown under the blurb, each with a label and url
   fit (optional): "contain" shows the whole image, good for book and album covers */
var LIKES = [
  {type:"arting", title:"GRAV", note:"Participatory art in Paris in the 1960s", url:"https://en.wikipedia.org/wiki/Groupe_de_Recherche_d%27Art_Visuel", img:"images/likes/grav.jpg"},
  {type:"arting", title:"Bloomshed", note:"Naarm based theatre company adapting classics in a perfectly twisted way", img:"images/likes/bloomshed.jpg"},
  {type:"reading", title:"The Trees by Percival Everett", note:"This was a book that connected the present to the past. In the most entertaining and terrifying way possible.", img:"images/likes/the-trees.jpg", fit:"contain"},
  {type:"listening", title:"Tropic of Capricorn by The Grand Magoozi", note:"Ten years was worth the wait for this new album", img:"images/likes/tropic-of-capricorn.jpg", fit:"contain"},
  {type:"listening", title:"PS AD 2026 Playlist", note:"14 songs to see out the year", url:"https://open.spotify.com/playlist/5IXAU5OQuSjQJ6vlDhmSOk", links:[{label:"Spotify", url:"https://open.spotify.com/playlist/5IXAU5OQuSjQJ6vlDhmSOk"}, {label:"Apple Music", url:"https://music.apple.com/au/playlist/ps-ad-2026-end-of-year-playlist/pl.u-8aAV9LaTo367La"}], img:"images/likes/ps-ad-2026-playlist.jpg", fit:"contain"},
  {type:"listening", title:"PS AD 2024 Playlist", note:"My yearly wrap playlist, instead of Play School favourites", url:"https://open.spotify.com/playlist/14zQ36VE8pjra7cvOgbVhJ", links:[{label:"Spotify", url:"https://open.spotify.com/playlist/14zQ36VE8pjra7cvOgbVhJ"}, {label:"Apple Music", url:"https://music.apple.com/au/playlist/ps-ad-2024-playlist/pl.u-gxblRyGI5dJE0M"}], img:"images/likes/ps-ad-2024-playlist.jpg", fit:"contain"},
  {type:"listening", title:"A History of Rock Music in 500 Songs", note:"An epically ambitious podcast!", url:"https://500songs.com", img:"images/likes/500-songs.jpg", fit:"contain"},
  {type:"living", title:"Little Rebel Coffee", note:"Best batch brew coffee in Dromana", img:"images/likes/little-rebel.jpg"},
  {type:"arting", title:"Agnes Denes", note:"Planted a wheatfield on a Manhattan landfill in 1982", url:"https://edition.cnn.com/2024/06/17/style/wheatfield-ny-montana-agnes-denes/index.html", img:"images/likes/agnes-denes.jpg"},
  {type:"arting", title:"Amanda Parer", note:"Huge inflatable creatures and worlds about how we live with nature", url:"https://amandaparer.com/", img:"images/likes/amanda-parer.jpg"},
  {type:"arting", title:"Amigo and Amigo", note:"Sydney studio making big public artworks that catch people's imaginations", url:"https://www.amigoandamigo.com/", img:"images/likes/amigo-and-amigo.jpg"},
  {type:"arting", title:"ART+COM Studios", note:"Berlin studio making media sculptures", url:"https://artcom.de/en/", img:"images/likes/art-com.jpg"},
  {type:"arting", title:"Dismaland", note:"Banksy's bemusement park in an old seaside lido, 2015", url:"https://www.thisiscolossal.com/2015/08/dismaland/", img:"images/likes/dismaland.jpg"},
  {type:"arting", title:"Ei Wada", note:"Turns old TVs and electronics into musical instruments", url:"http://eiwada.com/", img:"images/likes/ei-wada.jpg"},
  {type:"arting", title:"ENESS", note:"Large outdoor works in Naarm, with inflatables and light", url:"https://www.eness.com/", img:"images/likes/eness.jpg"},
  {type:"arting", title:"Foldhaus", note:"Folding light sculptures that open like flowers, like Blumen Lumen", url:"https://www.foldhaus.com/blumen-lumen", img:"images/likes/foldhaus.jpg"},
  {type:"arting", title:"Caitlind r.c. Brown and Wayne Garrett", note:"Cloud, made of thousands of light bulbs people switch on and off with pull strings", url:"https://incandescentcloud.com/", img:"images/likes/incandescent-cloud.jpg"},
  {type:"arting", title:"Jen Lewin Studio", note:"Interactive light sculptures you play by moving", url:"https://www.jenlewinstudio.com/", img:"images/likes/jen-lewin.jpg"},
  {type:"arting", title:"Kit Webster", note:"Naarm artist working with light, sound and sculpture", url:"https://www.kitwebster.com/", img:"images/likes/kit-webster.jpg"},
  {type:"arting", title:"Pulsing Heart", note:"Glowing interactive installations", url:"https://pulsingheart.com.au/", img:"images/likes/pulsing-heart.jpg"},
  {type:"arting", title:"SOFTlab", note:"New York studio making colourful public installations", url:"https://soft-lab.com/", img:"images/likes/softlab.jpg"},
  {type:"arting", title:"Spare Parts Puppet Theatre", note:"Puppetry for all ages from Walyalup Fremantle", url:"https://sppt.com.au/", img:"images/likes/spare-parts.jpg"},
  {type:"arting", title:"Squonk", note:"Pittsburgh troupe making giant outdoor spectacles", url:"https://squonk.org/", img:"images/likes/squonk.jpg"},
  {type:"arting", title:"The Urban Conga", note:"New York studio sparking play in public space with open ended installations", url:"https://www.theurbanconga.com/", img:"images/likes/urban-conga.jpg"},
  {type:"arting", title:"Yomeci Play", note:"Uyen Nguyen's experimental public works, full of music and play", url:"http://www.uyenng.com/", img:"images/likes/yomeci-play.jpg"},
  {type:"arting", title:"Sal the Snail by Chris Daniel", note:"A giant glowing snail", url:"https://csd.design/projects/sal-the-snail/", img:"images/likes/sal-the-snail.jpg"},
  {type:"arting", title:"Bruce Munro", note:"Light installations at landscape scale, like Field of Light", url:"https://www.brucemunro.co.uk/", img:"images/likes/bruce-munro.jpg"},
  {type:"arting", title:"Strange Cargo", note:"Participatory arts company in Folkestone, Kent", url:"https://www.strangecargo.org.uk/", img:"images/likes/strange-cargo.jpg"},
  {type:"arting", title:"Greyworld", note:"Playful public art you can touch and hear", url:"https://greyworld.org/", img:"images/likes/greyworld.jpg"},
  {type:"arting", title:"Rafael Lozano-Hemmer", note:"Light and projection works that respond to the people in front of them", url:"http://www.lozano-hemmer.com/", img:"images/likes/lozano-hemmer.jpg"},
  {type:"arting", title:"Steve Lambert", note:"Cofounder of the Center for Artistic Activism", url:"https://visitsteve.com/", img:"images/likes/steve-lambert.jpg", fit:"contain"}
];
var LIKE_TYPES = [
  {key:"arting", label:"Arting"},
  {key:"watching", label:"Watching"},
  {key:"listening", label:"Listening"},
  {key:"reading", label:"Reading"},
  {key:"living", label:"Lifeing"}
];
function likeType(l){ return LIKE_TYPES.filter(function(x){return x.key===l.type})[0]; }
function likePic(l, cls){
  var d = document.createElement("div");
  d.className = cls + (l.fit === "contain" ? " contain" : "");
  if (l.img){ d.style.backgroundImage = "url(" + l.img + ")"; d.setAttribute("role","img"); d.setAttribute("aria-label", l.title); }
  return d;
}
/* Row of extra links, for things that live in more than one place */
function likeLinks(l){
  var p = document.createElement("p");
  p.className = "like-links";
  l.links.forEach(function(x, i){
    if (i) p.appendChild(document.createTextNode(" · "));
    var a = document.createElement("a"); a.href = x.url; a.textContent = x.label; p.appendChild(a);
  });
  return p;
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
  if (l.links) el.appendChild(likeLinks(l));
  return el;
}
