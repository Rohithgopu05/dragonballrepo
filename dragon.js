console.log("first");
let box = document.getElementById("box");

const dbapi = async () => {
  const character = await fetch("https://dragonball-api.com/api/characters");
  const res = await character.json();
  dbimages = res.items;
  return dbimages;
};

const dbcharimages = async () => {
  const dbcharacter = await dbapi();

  dbcharacter.map((eachobject) => {
    const card = document.createElement("div");
    card.classList.add("details_style");
    //appending image
    const imgEle = document.createElement("img");
    imgEle.src = eachobject.image;
    imgEle.classList.add("image_styles");
    //appending name
    const name = document.createElement("h2");
    name.textContent = eachobject.name;

    const race = document.createElement("h3");
    race.textContent = eachobject.race + " - " + eachobject.gender;
    //appending ki
    const power = document.createElement("h3");
    power.textContent = "KI :" + eachobject.ki;
    //appending maxki
    const maxki = document.createElement("h3");
    maxki.textContent = "TotalKI :" + eachobject.maxKi;
    //appending affiliation
    const affiliation = document.createElement("h3");
    affiliation.textContent = eachobject.affiliation;

    box.appendChild(card);
    card.appendChild(imgEle);
    card.appendChild(name);
    card.appendChild(race);
    card.appendChild(power);
    card.appendChild(maxki);
    card.appendChild(affiliation);
  });
};

dbcharimages();
