import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://open.er-api.com/v6/latest/${currency}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.rates);
      })
      .catch((err) => {
        console.error("API Error:", err);
      });
  }, [currency]);

  return data;
}

export default useCurrencyInfo;


/*import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        fetch(`https://open.er-api.com/v6/latest/${currency}`)
            .then((res) => res.json())
            .then((res) => {
                setData(res.rates);
            })
            .catch((err) => {
                console.error("API Error:", err);
            });
    }, [currency]);

    return data;
}

export default useCurrencyInfo;*/




/*import  { useEffect, useState } from "react" 
function useCurrencyinfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
       // fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
       fetch(`https://open.er-api.com/v6/latest/${currency}`)
        .then((res) => res.json())
        .then((res) => {
               setData(res.rates);
      }); 
      .catch((err) => console.error("API Error:", err);
      }); 
  }, [currency]);
  //console.log("DATA:", data); 
    
    //console.log(data);
    
    return data; 
}
export default useCurrencyInfo;*/  