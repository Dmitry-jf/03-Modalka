// import axios from "axios";
// import { useState, useEffect } from "react";
// import Timer from "./Timer";

// export default function App() {
//   // const [user, setUser] = useState(null);
//   // const [count, setCount] = useState(1);
//   // const [date, setDate] = useState(Date.now())

//   const [isTimerVisible, setIsTimerVisible] = useState(false);

//   // useEffect(() => {
//   //   const fetchUser = async () => {
//   //     const res = await axios
//   //       .get(`https://swapi.info/api/people/${count}`)
//   //       .then((res) => setUser(res.data));
//   //   };
//   //   fetchUser();
//   // }, [count]);

//   return (
//     <>
//       <h1>Side effects </h1>
//       <button onClick={() => setIsTimerVisible(!isTimerVisible)}>
//         Toggle timer
//       </button>
//       {isTimerVisible && <Timer />}
//       {/* <button onClick={() => setCount(count + 1)}>Count: {count}</button>
//       {user && <pre>{JSON.stringify(user, null, 2)}</pre>} */}
//     </>
//   );
// }

// src/components/App.tsx
import { useState } from "react";
import Modal from "./Modal";

export default function App() {
  const [isModalOpen, setIsModelOpen] = useState(false);

  const openModal = () => setIsModelOpen(true);
  const closeModal = () => setIsModelOpen(false);

  return (
    <div>
      <h1>Main content of the page</h1>
      <button onClick={openModal}>Open modal</button>
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <h2>Modal Title</h2>
          <p>This is some content inside the modal.</p>
        </Modal>
      )}
    </div>
  );
}
