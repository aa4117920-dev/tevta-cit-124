// console.log("hiii/...")	
let imp_label=document.getElementsByClassName("imp_inp");
let ProcessBtn=document.getElementById("process-btn");
// console.log(imp_label)  //chece	ker

// label click animation
var clicked_btn=imp_label[0];

for(let i=0;i<imp_label.length;i++){
	imp_label[i].addEventListener('click',()=>{
			// clicked
			clicked_btn.style.animation="";
			imp_label[i].childNodes[1].style.animation="rotates 2s cubic-bezier(.33,.38,.83,-0.09)";
			clicked_btn=imp_label[i];
			setTimeout(()=>{imp_label[i].childNodes[1].style.animation="";},2200)
			// Not clicked

	})

}



//process btn animation

ProcessBtn.addEventListener("click",()=>{
	setTimeout(()=>{ProcessBtn.innerHTML="Generating";setTimeout(()=>{ProcessBtn.innerHTML+=".";setTimeout(()=>{ProcessBtn.innerHTML+=".";setTimeout(()=>{ProcessBtn.innerHTML+="."; wrapping();},500)},500)},500)},500)
})
function wrapping(){
	// login page wrapping
let imp_label=document.getElementsByClassName("main_controls")[0];
imp_label.innerHTML=`<textarea placeholder="Prompt" id="output_prompt"></textarea>`;
// console.log("wrapping")
// console.log(imp_label)
}



