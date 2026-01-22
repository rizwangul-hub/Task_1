let width= prompt("give your image width");
let hieght= prompt("give your image hieght");
confirm("are you sure")
let img=document.getElementById("imge");
img.style.width= width;
 img=document.getElementById("imge");
img.style.height= hieght;

function remove(img){
        document.getElementById("imge").style.display="none";
}
function add(img){
    document.getElementById("imge").setAttribute("src", "imge/db92a0567ba0f09956b654bf360b892d.jpg")
}
function change(img){
    document.getElementById("imge").setAttribute("src", "imge/ccb24b1a65dce47f3e813fa4ca76d979.jpg")}
function show(img){
        document.getElementById("imge").style.display="inline";

}






