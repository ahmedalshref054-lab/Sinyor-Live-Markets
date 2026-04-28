const cryptoContainer = document.getElementById('crypto-container');
const forexContainer = document.getElementById('forex-container');

const cryptoList = ['BTCUSDT','ETHUSDT','BNBUSDT','SOLUSDT','ADAUSDT','XRPUSDT','DOTUSDT','DOGEUSDT','AVAXUSDT','MATICUSDT','LTCUSDT','NEARUSDT','LINKUSDT','TRXUSDT','UNIUSDT','BCHUSDT','XLMUSDT','FTMUSDT','SHIBUSDT','ATOMUSDT'];

const fiatList = {
    'USD': {n:'أمريكا', c:'دولار'}, 'EGP': {n:'مصر', c:'جنيه'}, 'SAR': {n:'السعودية', c:'ريال'}, 'AED': {n:'الإمارات', c:'درهم'},
    'KWD': {n:'الكويت', c:'دينار'}, 'QAR': {n:'قطر', c:'ريال'}, 'OMR': {n:'عمان', c:'ريال'},
    'BHD': {n:'البحرين', c:'دينار'}, 'JOD': {n:'الأردن', c:'دينار'}, 'EUR': {n:'أوروبا', c:'يورو'},
    'GBP': {n:'بريطانيا', c:'إسترليني'}, 'JPY': {n:'اليابان', c:'ين'}, 'CAD': {n:'كندا', c:'دولار'},
    'AUD': {n:'أستراليا', c:'دولار'}, 'CHF': {n:'سويسرا', c:'فرنك'}, 'CNY': {n:'الصين', c:'يوان'},
    'TRY': {n:'تركيا', c:'ليرة'}, 'RUB': {n:'روسيا', c:'روبل'}, 'INR': {n:'الهند', c:'روبية'},
    'BRL': {n:'البرازيل', c:'ريال'}
};

async function updateCrypto() {
    try {
        const res = await fetch('https://api.binance.com/api/v3/ticker/24hr');
        const data = await res.json();
        const filtered = data.filter(item => cryptoList.includes(item.symbol));
        cryptoContainer.innerHTML = '';
        filtered.forEach(coin => {
            const name = coin.symbol.replace('USDT', '');
            const price = parseFloat(coin.lastPrice);
            const change = parseFloat(coin.priceChangePercent).toFixed(2);
            const icon = `https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/${name.toLowerCase()}.png`;
            
            cryptoContainer.innerHTML += `
                <div class="coin-card" data-tilt data-tilt-max="10" data-tilt-scale="1.05">
                    <img src="${icon}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/2272/2272825.png'">
                    <h3>${name}</h3>
                    <p class="price">$${price.toLocaleString(undefined, {minimumFractionDigits: price < 1 ? 4 : 2})}</p>
                    <p class="${change>=0?'up':'down'}" style="font-size: 0.75rem">${change}%</p>
                </div>`;
        });
        if(window.innerWidth > 768) VanillaTilt.init(document.querySelectorAll("[data-tilt]"));
    } catch (e) { console.error("Crypto Error"); }
}

async function updateForex() {
    try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        if (!data || !data.rates) return;

        const rates = data.rates;
        forexContainer.innerHTML = '';
        Object.keys(fiatList).forEach(code => {
            const price = rates[code] ? rates[code].toFixed(2) : "0.00";
            const flag = code === 'EUR' ? 'eu' : code.substring(0,2).toLowerCase();
            forexContainer.innerHTML += `
                <div class="coin-card" data-tilt data-tilt-max="10">
                    <img src="https://flagcdn.com/w80/${flag}.png">
                    <h3 style="color:#3b82f6">${fiatList[code].n}</h3>
                    <p class="price">${price}</p>
                    <p style="color:#94a3b8; font-size:0.65rem">${fiatList[code].c}</p>
                </div>`;
        });
    } catch (e) { console.error("Forex Error"); }
}

setInterval(updateCrypto, 3000);
setInterval(updateForex, 60000);
updateCrypto(); updateForex();