(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    $$(".rv").forEach(function(el){io.observe(el)});
  } else { $$(".rv").forEach(function(el){el.classList.add("in")}) }

  /* меню */
  var bg=$(".bg"), mnav=$(".mnav");
  if(bg&&mnav){ bg.addEventListener("click",function(){ mnav.classList.toggle("on"); }); }

  /* генератор этикетки */
  var view=$("#labelView");
  if(view){
    var SIZES={"58x40":[232,160],"43x25":[258,150],"70x50":[280,200],"100x75":[300,225]};
    var st={name:"Печенье овсяное",price:"4,99",size:"58x40"};
    var setT=function(id,t){var e=document.getElementById(id); if(e) e.textContent=t;};
    var draw=function(){
      var s=SIZES[st.size]||SIZES["58x40"];
      view.style.width=s[0]+"px"; view.style.height=s[1]+"px";
      setT("lvName", st.name||"Название товара");
      setT("lvPrice", (st.price? st.price+" BYN":""));
      setT("lvCode", "4810"+String(Math.abs(st.name.length*137+ (st.price||"").length*29)).slice(0,8));
      $$(".sizes button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-s")===st.size); });
    };
    var ni=$("#genName"), pi=$("#genPrice");
    if(ni) ni.addEventListener("input",function(){ st.name=ni.value; draw(); });
    if(pi) pi.addEventListener("input",function(){ st.price=pi.value; draw(); });
    $$(".sizes button").forEach(function(b){
      b.addEventListener("click",function(){ st.size=b.getAttribute("data-s"); draw(); });
    });
    draw();
    var go=$("#genGo");
    if(go) go.addEventListener("click",function(){
      var t=["Заявка с сайта — Грейс Лейбл, термоэтикетка.",
        "Товар: "+(st.name||"—"),
        "Формат этикетки: "+st.size.replace("x","×")+" мм",
        "Тираж: ",
        "Нужен расчёт печати."].join("\n");
      window.open("https://wa.me/375295566397?text="+encodeURIComponent(t),"_blank");
    });
  }

  /* чек-лист */
  $$(".chi").forEach(function(el){
    el.addEventListener("click",function(){ el.classList.toggle("on"); });
  });

  /* формы */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var d=new FormData(f), lines=["Заявка с сайта — Грейс Лейбл, термоэтикетка."];
      d.forEach(function(v,k){ if(String(v).trim()) lines.push(fieldName(k)+": "+v); });
      window.open("https://wa.me/375295566397?text="+encodeURIComponent(lines.join("\n")),"_blank");
      var ok=$(".form__ok",f); if(ok){ ok.hidden=false; }
    });
  });
  function fieldName(k){
    return ({name:"Имя",phone:"Телефон",qty:"Тираж",format:"Формат",task:"Что нужно",msg:"Комментарий"})[k]||k;
  }
})();
