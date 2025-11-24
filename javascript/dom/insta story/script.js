let arr = [
    {
        dp: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D",
        story: "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bmF0dXJlfGVufDB8MXwwfHx8MA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1435224654926-ecc9f7fa028c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://plus.unsplash.com/premium_photo-1710849581742-f2151607c745?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1528994618239-4d83bbdb7a0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    },

      {
        dp: "https://images.unsplash.com/photo-1528994618239-4d83bbdb7a0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    },
      {
        dp: "https://images.unsplash.com/photo-1528994618239-4d83bbdb7a0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    },
      {
        dp: "https://images.unsplash.com/photo-1528994618239-4d83bbdb7a0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D",
        story: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG5hdHVyZXxlbnwwfDF8MHx8fDA%3D"
    }
];
   let cluter="";
  arr.forEach((val,idx)=>{
          cluter+= `<div class="story">
        <img id="${idx}" src="${val.dp}" alt="story image">
          </div>`
    
    
       
  })
 let storyia= document.querySelector(".storyia");
   storyia.innerHTML=cluter;

       storyia.addEventListener("click",(dets)=>{
        document.querySelector("#full-screen").style.display="block"    ; 
        document.querySelector("#full-screen").style.backgroundImage= `url(${arr[dets.target.id].story})`   ;  

           setTimeout(() => {
        document.querySelector("#full-screen").style.display="none" ; 
            
           }, 1000);   
                       
       })

