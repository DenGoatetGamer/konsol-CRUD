let array = [];



// CreateData("I wish to be a good programmer");
// CreateData("I wish to travel the world");
// CreateData("I wish to learn new languages");

renderStatics("myApp");
renderWishList();
//#region ModelFunction
console.log(array);

// CreateWish
function CreateData(NyWish){
    let data = {wish: NyWish};
    array.push(data);
    return "ok";
}

// ReadWish
function ReadData(index){
    let ViewData = array[index];
    if(ViewData === undefined){
        return "Data not found";
    }
    return ViewData;
}

// UpdateWish
function UpdateData(index, newNyWish){
    let ViewData = array[index];
    if(ViewData === undefined){
        return "Data not found";
    }
    ViewData.wish = newNyWish;
    return "ok";
}

// DeleteWish
function DeleteData(index){
    let ViewData = array[index];
    if(ViewData === undefined){
        return "Data not found";
    }
    array.splice(index, 1);
    return "ok";
}
//#endregion ModelFunction

//#region ViewFunctions
function renderStatics(appId){

  let myAppContainer = document.getElementById(appId);
console.log(myAppContainer);

// laver h1 / overskrift
const myHeadline=document.createElement("h1");
myHeadline.textContent="Min Ønske Sky";
myHeadline.id="myHeadline";
myAppContainer.appendChild(myHeadline);

// sectionen til søg og input knap 
const sectionOne=document.createElement("section");
sectionOne.id="sectionOne";
myAppContainer.appendChild(sectionOne);

// søgefelt
const oenskefelt=document.createElement("input");
oenskefelt.id="oenskefelt";



myAppContainer.appendChild(oenskefelt);

// søgeknappen
const oenskeknap=document.createElement("button");
oenskeknap.textContent="ønske";
oenskeknap.id="oenskeknap";
oenskeknap.addEventListener("click", callback)
myAppContainer.appendChild(oenskeknap);

// p Text/her er dine ønsker
const oenskeTekst=document.createElement("p");
oenskeTekst.id="oenskeTekst";
myAppContainer.appendChild(oenskeTekst);
oenskeTekst.textContent="Her er dine ønsker";


const oenskeListeSection=document.createElement("section");
oenskeListeSection.id="oenskeListeSection";
myAppContainer.appendChild(oenskeListeSection);
}

//ØnskeListen
function renderWishList(){
    const oenskeListeSection=document.getElementById("oenskeListeSection");

    oenskeListeSection.innerHTML="";

    array.forEach((wish, index) => {
        const wishDiv=document.createElement("div");
        //ØnskeListText
        const wishText=document.createElement("p");
        wishText.innerText=wish.wish;
        wishDiv.appendChild(wishText);

        //SletKnap
        const deleteButton=document.createElement("button");
            deleteButton.addEventListener("click", () => (
                deleatcallback(index)
            ))

        deleteButton.innerText="Slet";
        wishDiv.appendChild(deleteButton);
        oenskeListeSection.appendChild(wishDiv);



    })
}
//#endregion ViewFunctions

//#region controllerfunctions
function callback(){
    let userwish = document.getElementById("oenskefelt").value;
    CreateData(userwish);
    renderWishList();
}

function deleatcallback(index){
    DeleteData(index);
    renderWishList();
}
//#endregion controllerfunctions