let data = []; 
const colors=['bg-Orange300','bg-Blue300','bg-Pink400','bg-Green400','bg-Purple700','bg-Yellow300']
async function loadDatas() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("Failed to load JSON");

    data = await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
async function loadData(){
  await loadDatas()
  let count = 0
  data.forEach((data)=>{
    const timeFrame=data.timeframes
    const weekly=timeFrame.weekly
    const name = data.title.toLowerCase()
    const fileName=name.replace(/\s+/g,"-");

    document.querySelector('.layout').innerHTML+=`
       <div data-card-id="${data.title}" class="cards w-full grid ${colors[count]} rounded-[1rem]">
          <div class="w-full flex space-x-4 ${colors[count]} rounded-t-[1rem] p-6 relative md:p-6">
            <img src="images/icon-${fileName}.svg" class="absolute right-10 top-0" alt="">
          </div>
          <div class="flex justify-between space-x-6 rounded-[1rem] shadow-xl bg-Navy900 p-8 z-20 md:flex-col md:items-start md:relative md:space-x-1 md:p-6 hover:bg-Purple500">
            <div class="flex justify-center">
              <div class="grid gap-3 md:gap-5">
                <span class="text-white text-2xl">${data.title}</span>
                <h1 class="hour text-5xl text-white font-thin font-rubik">${weekly.current}hrs</h1>
              </div>
            </div>
            <div class="grid gap-4 items-center">
              <div class="flex justify-end space-x-1 md:absolute md:top-10 md:right-5 md:z-40">
                <svg viewBox="0 0 21 5" width="21" height="5" xmlns="http://www.w3.org/2000/svg" class="text-Navy200">
                  <path d="M2.5 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"
                  fill="currentColor" fill-rule="evenodd"/>
                </svg>
              </div>
              <h2 class="prev text-Navy200 text-md font-medium font-rubik md:mt-5"> Last Week - ${weekly.previous}hrs</h2>
            </div>
          </div>
        </div>
    `
    if(count < colors.length){
      count++
    }
  })
const cards=document.querySelectorAll('.cards')
const btns=document.querySelectorAll('.btns')
async function getData(){
  await loadDatas();
  btns.forEach((btn)=>{
   const btnId=btn.dataset.btnId
   btn.addEventListener('click',()=>{
    btns.forEach((btn)=>{
      btn.classList.remove("text-white");
    })
    if(btnId){
      btn.classList.add("text-white");
      if(btnId === 'Daily'){
        displayData('daily')
      }else if(btnId === 'Weekly'){
        displayData('weekly')
      }else{
        displayData('monthly')
      }
    }
   }) 
  })

  async function displayData(fun){
  await loadDatas();
  cards.forEach((card)=>{
    const cardId=card.dataset.cardId
    data.forEach(data => {  
      if(data.title === cardId){
        const timeFrame=data.timeframes
        const daily=timeFrame[fun]
        card.querySelector('.hour').innerHTML= `${daily.current}hr`
        card.querySelector('.prev').innerHTML=`Last Week - ${daily.previous}hr`    
      }
    });
  })
}
}
getData()
}

loadData() 


      