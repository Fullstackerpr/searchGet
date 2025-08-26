import { useState, type FormEvent } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState<string | number>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <>
      <div>
        <form action="" onSubmit={handleSubmit}>
          <input
            type="number"
            name=""
            id=""
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
        </form>
      </div>
      <button onClick={() => setCount((prev) => prev + Number(value))}>
        count is {count}
      </button>
    </>
  );
}

export default Counter;
