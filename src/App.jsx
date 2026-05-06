import { useState } from 'react';
import { InputBox } from './components';
import useCurrencyInfo from './hooks/useCurrencyInfo';
import './App.css';

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo || {});

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    if (currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to]);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            onAmountChange={(amount) => setAmount(amount)}
          />

          <button type="button" className="swap-btn" onClick={swap}>
            Swap
          </button>

          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}
            amountDisable={true}
          />

          <button
            type="submit"
            className="convert-btn"
            disabled={!currencyInfo[to]}
          >
            Convert {from.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;


//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
/*import { useState } from 'react';
import {InputBox} from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'
import './App.css'
import bgImage from './assets/image.png'

function App() {
const [amount, setAmount] = useState(0)
const [from, setFrom] = useState("usd") 
const [to, setTo] = useState("inr") 
const [convertedAmount, setConvertedAmount] = useState(0)
const currencyInfo = useCurrencyInfo(from)

 const options = Object.keys(currencyInfo || {})
 //const options = currencyInfo ? Object.keys(currencyInfo) : []

 const swap = () => {
  //setFrom(to)
  //setTo(from)
  //setConvertedAmount(amount)
 // setAmount(convertedAmount)ssss
 // const temp = from
  setFrom(to)
  setTo(from)
  setAmount(convertedAmount);
  setConvertedAmount(amount);
};

 const convert = () => {
  if (currencyInfo && currencyInfo[to]) {
  setConvertedAmount(amount * currencyInfo[to]);
}
 //setConvertedAmount(amount * currencyInfo[to])
 };
  return (
    
    <div 
    className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
    style={{
      backgroundImage: `url("image.png")`
}}> 
<h1 className="text-red-500 text-3xl">Test</h1> 
    
    <div className="w-full">
      <div className="w-full max-w-md mx-auto
       border border-gray-600 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form 
        onSubmit={(e) => {
          e.preventDefault(); 
          convert()
        }}
      >
        <div className="w-full mb-1">
          <InputBox
          label="From"
          amount={amount}
          currencyOptions={options}
          onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            onAmountChange={(amount) => setAmount(amount)}
          />
        
        </div>
        <div className="relative w-full h-0.5">
          <button
          type="button"
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md
          bg-blue-600 text-white px-2 py-0.5"
          onClick={swap}
          >
            swap
          </button>
        </div>
        <div className="w-full mt-1 mb-4">
          <InputBox
          label="To"
          amount={convertedAmount}
          currencyOptions={options}
          onCurrencyChange={(currency) => setTo(currency)} 
            selectCurrency={to}
            amountDisable={true} 
          />
        </div>
        <button 
        type="submit"
        disabled={!currencyInfo[to]} 
        className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
          Convert {from.toUpperCase()}
        </button>
      </form>
       </div>
    </div>
       
      </div>
  
  ); 
}

export default App*/
