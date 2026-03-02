let day = document.querySelector('.day')
let month = document.querySelector('.month')
let year = document.querySelector('.year')
let btn = document.querySelector('button')
let y = document.querySelector('#Y')
let m = document.querySelector('#M')
let d = document.querySelector('#D')
let spd = document.querySelector('.a')
let spm = document.querySelector('.b')
let spy = document.querySelector('.c')

let calculatedDay; 
let calculatedMonth; 
let calculatedYear; 
btn.addEventListener('click', ()=>{
	let present = new Date()
let daya = present.getDate()
let montha = present.getMonth() + 1
let yeara = present.getFullYear()
let value = true
    if(day.value > 31 || day.value === ""){
        	spd.classList.remove('hidden')
        	value = false
        } if(month.value > 12 || month.value === ""){
        	spm.classList.remove('hidden')
        	value = false
        }
        if(year.value >= yeara || year.value === ""){
        	spy.classList.remove('hidden')
        	value = false
        }
	if(value){

         if(daya < day.value){
             let previous = new Date(yeara, montha - 1, 0).getDate()
             daya += previous
    
             montha -= 1
         } if(montha < month.value){
         	montha += 12
         	yeara -= 1
         }
        calculatedDay = daya - day.value
        calculatedMonth = montha - month.value
        calculatedYear = yeara - year.value

      

        y.textContent = calculatedYear
        m.textContent = calculatedMonth
        d.textContent = calculatedDay
	} 

		


 })