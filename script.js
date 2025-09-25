async function fetchData() {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    alldatas = data.products;
    DisplayProduct(alldatas);
    console.log(alldatas);
}

async function DisplayProduct(data) {
    str = ""
    data.map((data, index) => {
        str += `
        <a href="./detail.html?id=${data.id}">
            <div class="box">
                <img src=${data.thumbnail} alt="" class="images">
                <h3>Title:${data.title}</h3>
                <p>Category:${data.category}</p>
                <h3>Price:${data.price}</h3>
            </div>
        </a>`;
    })

    document.getElementById("container").innerHTML = str;
}

function searchitem() {
    const inputval = document.getElementById("input").value.toLowerCase();

    const data = alldatas.filter((val) =>
        val.title.toLowerCase().includes(inputval)
    );

    DisplayProduct(data);
    console.log(data);
}
fetchData();