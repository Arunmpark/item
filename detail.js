const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

async function fetchdata() {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();

    console.log(data);

    document.getElementById("container").innerHTML = `
    <div class="box">
        <div class="left">
            <img src="${data.thumbnail}" alt="" id="mainimg">
            <div class="box1">
                            ${
                                data.images.map((val)=>(
          `  <img src="${val}" alt="" id="img1"  onmouseenter="changeurl('${val}')">`

                                )).join("")
                            }

            </div>
        </div>
        <div class="right">
            <h1>${data.title}</h1>
            <p>category: ${data.category}</p>
            <p>description: ${data.description}</p>
            <span>price: ${data.price}</span><span> rating: ${data.rating}</span>
        </div>
    </div>`;
    
}



fetchdata();


async function changeurl(url) {
    document.getElementById("mainimg").src=`${url}`

    
}







