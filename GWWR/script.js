const goldPriceText =
    document.getElementById("goldPrice");

const silverPriceText =
    document.getElementById("silverPrice");

const goldPrediction =
    document.getElementById("goldPrediction");

const silverPrediction =
    document.getElementById("silverPrediction");


// REALISTIC KARACHI STARTING PRICES
let goldPrice = 41409;
let silverPrice = 716;


// MARKET DIRECTION
let goldTrend = 1;
let silverTrend = 1;


// CHART DATA
const candleData = [];


// CHART
const ctx =
    document.getElementById(
        "candlestickChart"
    );

const chart =
    new Chart(ctx, {

        type: "candlestick",

        data: {

            datasets: [{

                label: "KGS Karachi Market",

                data: candleData

            }]

        },

        options: {

            responsive: true,

            animation: {
                duration: 500
            }

        }

    });




// MARKET ENGINE
function updateMarket() {


    // GOLD VOLATILITY
    let goldMove =

        (Math.random() - 0.5)

    *

    180;


    // SILVER VOLATILITY
    let silverMove =

        (Math.random() - 0.5)

    *

    8;


    // APPLY MOVEMENT
    goldPrice +=
        goldMove * goldTrend;

    silverPrice +=
        silverMove * silverTrend;


    // MARKET LIMITS
    if (goldPrice < 40500) {

        goldTrend = 1;

    }

    if (goldPrice > 42500) {

        goldTrend = -1;

    }

    if (silverPrice < 680) {

        silverTrend = 1;

    }

    if (silverPrice > 760) {

        silverTrend = -1;

    }


    // RANDOM TREND SWITCH
    if (Math.random() > 0.96) {

        goldTrend *= -1;

    }

    if (Math.random() > 0.96) {

        silverTrend *= -1;

    }


    // UPDATE UI

    // GOLD
    goldPriceText.innerHTML = `
PKR ${goldPrice.toLocaleString()}
/ g (24K Karachi)

<br>
<span style="
color:#ff5555;
font-size:20px;
font-weight:bold;
">
↓ -0.31%
</span>
`;


    // SILVER
    silverPriceText.innerHTML = `
PKR ${silverPrice.toFixed(2)}
/ g Karachi

<br>

<span style="
color:#00ff99;
font-size:20px;
font-weight:bold;
">
↑ +2.99%
</span>
`;


    // AI SIGNALS
    generatePrediction();


    // CHART
    updateCandlestick();

}




// AI PREDICTION
function generatePrediction() {


    // GOLD
    if (goldTrend === 1) {

        goldPrediction.innerHTML =

            "AI Prediction: Bullish ↑";

        goldPrediction.style.color =

            "#00ff99";

    } else {

        goldPrediction.innerHTML =

            "AI Prediction: Bearish ↓";

        goldPrediction.style.color =

            "#ff5555";

    }



    // SILVER
    if (silverTrend === 1) {

        silverPrediction.innerHTML =

            "AI Prediction: Bullish ↑";

        silverPrediction.style.color =

            "#00ff99";

    } else {

        silverPrediction.innerHTML =

            "AI Prediction: Bearish ↓";

        silverPrediction.style.color =

            "#ff5555";

    }

}




// LIVE CANDLESTICKS
function updateCandlestick() {


    const now =
        new Date();


    candleData.push({

        x: now,


        o: goldPrice -
            Math.random() * 100,


        h: goldPrice +
            Math.random() * 180,


        l: goldPrice -
            Math.random() * 180,


        c: goldPrice

    });


    if (candleData.length > 60) {

        candleData.shift();

    }


    chart.update();

}




// GOLD CALCULATOR
function calculateGold() {

    const grams =

        parseFloat(
            document.getElementById(
                "goldWeight"
            ).value
        );


    const karat =

        parseFloat(
            document.getElementById(
                "goldKarat"
            ).value
        );


    if (!grams) {

        return;

    }


    const worth =

        grams *
        goldPrice *
        karat;


    document.getElementById(
            "goldWorth"
        ).innerHTML =

        `Worth:
   PKR ${worth.toLocaleString()}`;

}




// SILVER CALCULATOR
function calculateSilver() {

    const grams =

        parseFloat(
            document.getElementById(
                "silverWeight"
            ).value
        );


    if (!grams) {

        return;

    }


    const worth =

        grams *
        silverPrice;


    document.getElementById(
            "silverWorth"
        ).innerHTML =

        `Worth:
    PKR ${worth.toLocaleString()}`;

}




// START
updateMarket();


// LIVE EVERY 2 SECONDS
setInterval(updateMarket, 2000);