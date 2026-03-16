import { useEffect, useState } from "react";

export default function Timer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    console.log(new Date());

    setInterval(() => {
      setTime(new Date())
    }, 1000);

      return () => {};
  }, []);
  

  return <p>{time.toLocaleTimeString()}</p>;
}
