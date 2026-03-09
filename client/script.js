const button = document.querySelector("#submit")
const input_path = document.querySelector("#path")
const input_metod = document.querySelector("#metod")
const input_obj = document.querySelector("#obj")
const input_id = document.querySelector("#id")
const content = document.querySelector(".blocks")

const url = "http://localhost:3000"

const eventF = async (metod = null) => {
    if (!metod) metod = input_metod.value
    
    let data
    let obj
    if (input_obj.value) obj = JSON.parse(input_obj.value)

    console.log(url + "/" + input_id.value)
    switch (metod) {
        case "GET": {
            data = await fetch(url + "/" + input_id.value)
        }
            break
        case "PATCH": {
            data = await fetch(url + "/" + input_id.value, {
                method: "PATCH",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(obj)
            })
        }
            break
        case "DELETE": {
            data = await fetch(url + "/" + input_id.value, {
                method: "DELETE",
            })
        }
            break
        case "POST": {
            data = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(obj)
            })
        }
            break
    }
    data = await data.json()
    return data
}

const display = async () => {
    let array = await eventF("GET")

    content.innerHTML = ""

    if (Array.isArray(array.data)) {
        array.data.forEach(element => {
            content.innerHTML += `
        <div class="block">
            <span>id: ${element["_id"]}</span>
            <span>name: ${element.name}</span>
            <span>team: ${element.team}</span>
            <span>rating: ${element.rating}</span>
            <span>wins: ${element.wins}</span>
            <span>losses: ${element.losses}</span>
        </div>
        `
        });
    } else {
        element = array.data
        content.innerHTML += `
        <div class="block">
            <span>id: ${element["_id"]}</span>
            <span>name: ${element.name}</span>
            <span>team: ${element.team}</span>
            <span>rating: ${element.rating}</span>
            <span>wins: ${element.wins}</span>
            <span>losses: ${element.losses}</span>
        </div>
        `
    }
}

button.addEventListener("click", e => {
    eventF();
    display();
})