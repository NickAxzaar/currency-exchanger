var from = document.getElementById("from");
var to = document.getElementById("to");
var amount = document.getElementById("amount");
var convert = document.getElementById("convert");
var result = document.getElementById("result");

convert.addEventListener("click", function () {
    var amt = amount.value;
    var fcurrency = from.value;
    var tcurrency = to.value;
    // console.log(amt);
    // console.log(fcurrency);

    fetch(`https://open.er-api.com/v6/latest/${fcurrency}`)
        .then(res => { return res.json(); })
        .then(data => {
            var rate = data.rates[tcurrency];
            var total = rate * amt;
            //console.log(total);
            result.innerHTML = "The converted amount is:" + total;
        })
})