/* 控制标签，修改内容 */
    list=['img/1.jpg','img/2.jpg','img/3.jpg']
    list2=['一、造化钟神秀，阴阳割分晓','二、长风卷云絮，残阳染金瓯','三、暮霞沉紫岫，静水卧银绸']
    let rel=document.querySelectorAll('button')  //获取所有button标签内的内容
    let image=document.querySelector('img')
    let content=document.querySelector('p')

    let i=0
    let b=0
     rel[0].addEventListener('click',function(){
     i-=1
     b=1
        if (i<0)
        {
            i=2
        }
        image.src=list[i]
        content.innerHTML=list2[i]
     }) //左移

     rel[1].addEventListener('click',function(){
     i+=1
     b=1
         if (i>2)
         {
             i=0
         }
         image.src=list[i]
         content.innerHTML=list2[i]
     })  //右移

/* 定时器触发，自动换页 */
      let a1=setInterval(function(){
          i+=1
          if (i>2)
         {
             i=0
         }
          image.src=list[i]
          content.innerHTML=list2[i]
          }
      ,3000)

/* 按一次关闭自动翻页，但仍会再触发一次
       let a1=setInterval(function(){
          i+=1
          if(b===1)
         {
          clearInterval(a1)
         }
          if (i>2)
         {
             i=0
         }
          image.src=list[i]
          content.innerHTML=list2[i]
          }
      ,3000)
*/

/*
函数.onmouseenter=function(){}  鼠标移入
函数.onmouseleave=function(){}  鼠标移开
*/
