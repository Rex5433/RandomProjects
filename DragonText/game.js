const find = selector => document.querySelector(selector);
const form = find("form");
let hero, hp, initialHP, enemy, potions, booster;

function show(place,title,story,actions) {
  find("#place").textContent = place;
  find("h2").textContent = title;
  find("p").textContent = story;
  form.replaceChildren();
  for (const [label,target] of Object.entries(actions)) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = () => go(target);
    form.append(button);
  }
  form.firstChild.focus({preventScroll:true});
}

function go(scene) {
  drawScene(scene);
  find("#pages").textContent = "Pages  " + (scene === "won" ? 1 : 0) + " / 5";
  if (scene === "start") {
    hp = 100;
    show("Chapter I  /  Earth", "The soldier’s wish",
      "Five dragons guard the scattered pages of a book that grants one wish. What name is stitched inside your cloak?", {"Begin quest":"dream"});
    const name = document.createElement("input");
    name.placeholder = "Soldier’s name";
    name.setAttribute("aria-label",name.placeholder);
    name.maxLength = 18;
    form.prepend(name);
    form.lastChild.type = "submit";
    form.lastChild.onclick = null;
    form.onsubmit = event => {
      event.preventDefault();
      hero = name.value.trim() || "Soldier";
      form.onsubmit = null;
      go("dream");
    };
    return;
  }
  if (scene === "rush") hp -= 35;
  if (scene === "fight" || scene === "retry") {
    if (scene === "fight") initialHP = hp;
    hp = initialHP;
    enemy = 20;
    potions = 3;
    booster = true;
    return battle("The dragon braces against the stone. A potion restores 40 HP and uses a turn.");
  }
  if (["strike","boost","heal"].includes(scene)) {
    let report;
    if (scene === "heal") {
      potions--;
      const gain = Math.min(40,100-hp);
      hp += gain;
      report = "You recover " + gain + " HP.";
    } else {
      const damage = 2 + Math.floor(Math.random()*5) + (scene === "boost" ? 5 : 0);
      if (scene === "boost") booster = false;
      enemy -= damage;
      if (enemy <= 0) return go("won");
      report = "You deal " + damage + " damage.";
    }
    const hit = 10 + Math.floor(Math.random()*21);
    hp -= hit;
    if (hp <= 0) return go("lost");
    return battle(report + " The dragon hits back for " + hit + ".");
  }
  show(...earth[scene]);
}

function battle(report) {
  const actions = {Strike:"strike"};
  if (booster) actions["Boosted strike"] = "boost";
  if (potions && hp < 100) actions["Potion × " + potions] = "heal";
  show("Earth Dragon  ·  " + enemy + " / 20 HP", hero + "  ·  " + hp + " / 100 HP", report, actions);
}

go("start");
