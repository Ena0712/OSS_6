<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<script>
    function delItem(e)
            {
                e.target.parentElement.remove();
            }

    window.addEventListener("load", function () {
        const btn1 = document.querySelector("#btn1");
        const fruit = document.querySelector("#fruit");
        const list = document.querySelector("#list");
        
        btn1.addEventListener("click", function () {
            const data = fruit.value.split(",");
            for (i = 0; i < data.length; i++) {
                const one = document.createElement("li");
                one.textContent = data[i]+" ";

                const rbtn = document.createElement("button");
                rbtn.textContent = "X";
                rbtn.addEventListener("click",delItem);
                one.appendChild(rbtn);

                list.appendChild(one);
            }
        });
    });
</script>

<body>
    <input type="text" id="fruit" placeholder="과일을 입력하세요">
    <button id="btn1">추가</button>
    <ul id="list">
        <li>사과<button>X</button></li>
    </ul>

</body>

</html>