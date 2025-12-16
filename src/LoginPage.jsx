import { useEffect, useRef, useState } from "react";

function LoginPage() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const movingDiv = useRef();
  const [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });
  useEffect(() => {
    addEventListener("online", () => {
      alert("You are back online!");
    });
    addEventListener("offline", () => {
      alert("You are offline. Please check your internet connection.");
    });
    document.addEventListener("mousemove", (e) => {
      const eyes = document.querySelectorAll(".eye");
      movingDiv.current.style.left = (e.clientX+10) + "px";
      movingDiv.current.style.top = (e.clientY+5) + "px";
      eyes.forEach((eye) => {
        const clientRect = eye.getBoundingClientRect();
        const x = clientRect.width / 2 + clientRect.left;
        const y = clientRect.height / 2 + clientRect.top;
        const fun = Math.atan2(e.clientX - x, e.clientY - y);
        const sin = Math.sin(fun) * 5;
        const cos = Math.cos(fun) * 5;
        const pipol = eye.querySelector("div");
        pipol.style.transform = `translate(${sin}px, ${cos}px)`;
      });
    });

    document.addEventListener("mousedown", (e) => {
      movingDiv.current.style.scale = "1.2";
      const eyes = document.querySelectorAll(".eye");
      document.querySelector(".message-box").style.opacity = "1";
      if (e.target.tagName === "INPUT") {
        const name = e.target.getAttribute("name");
        if (name === "email") {
          setMessage("Email daal bhai, warna dekhte hain...");
        } else if (name === "password") {
          setMessage("Password daal bhai, warna tounge nikalenge...");
        }
      } else if (e.target.tagName === "BUTTON") {
        setMessage("Button click kar raha hai bhai?");
      } else {
        setMessage("Idahr Udhar kya dekh raha hai bhai?");
      }
      eyes.forEach((eye) => {
        const pipol = eye.querySelector("div");
        pipol.style.scale = `0.8`;
      });
      document.querySelector(".tounge").style.height = "20px";
      document.querySelectorAll(".teath").forEach((teath) => {
        teath.style.height = "0.6rem";
      });
      document.querySelectorAll(".mounth").forEach((mounth) => {
        mounth.style.bottom = "12px";
      });
    });
    document.addEventListener("mouseup", () => {
      const eyes = document.querySelectorAll(".eye");
      eyes.forEach((eye) => {
        const pipol = eye.querySelector("div");
        pipol.style.scale = `1`;
      });
      movingDiv.current.style.scale = "1.0";
      document.querySelector(".message-box").style.opacity = "0";
      document.querySelectorAll(".teath").forEach((teath) => {
        teath.style.height = "0rem";
      });
      document.querySelectorAll(".mounth").forEach((mounth) => {
        mounth.style.bottom = "5px";
      });
      document.querySelector(".tounge").style.height = "0rem";
    });
    return () => {
      document.removeEventListener("mousemove", () => {}),
        document.removeEventListener("mousedown", () => {}),
        document.removeEventListener("mouseup", () => {}),
        removeEventListener("online", () => {}),
        removeEventListener("offline", () => {});
    };
  }, []);

  return (
    <div className=" bg-gray-100 lg:p-10 p-5 h-screen">
      <div
        ref={movingDiv}
        className="z-30 rounded-full grid grid-cols-2 duration-100 h-6 w-6 bg-linear-to-tl drop-shadow-2xl fixed from-orange-500 to-blue-500 via-green-600"
      >
        <div className=" bg-pink-500 rounded-tl-none rounded-full h-3 w-3"></div>
        <div className=" h-3 w-3"></div>
        <div className=" h-3 w-3"></div>
        <div className=" bg-pink-500 rounded-full flex justify-end items-end h-5 w-5">
          <div className=" bg-amber-500 rounded-full flex justify-end items-end h-4 w-4">
            <div className=" bg-green-500 rounded-full rounded-br-none flex justify-end items-end h-3 w-3">
              <div className=" bg-blue-500 rounded-full rounded-br-none flex justify-end items-end h-2 w-2"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:flex w-full lg:h-full bg-white drop-shadow-xl rounded-xl">
        <div className="lg:w-1/2 rounded-l-xl relative bg-linear-to-tl from-blue-100 from-50% via-white via-0% to-50% to-red-100 grid place-items-center h-full">
          <div className="flex max-lg:scale-80 bg-pink-300 h-96 w-96 justify-center rounded-full items-center">
            <div className="h-28 w-20 px-1 py-3 mt-12 bg-blue-500 rounded-t-full rounded-l-full">
              <div className="flex gap-2.5 justify-center">
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 right-0 bg-black rounded-full"></div>
                </div>
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 bg-black rounded-full"></div>
                </div>
              </div>
              <div className="relative -skew-x-12">
                <div className="bg-blue-500 w-10 flex h-5 animate-mounth mounth duration-300 rounded-b-full absolute bottom-1 -translate-x-1/2 left-[48%]">
                  <div className="rounded-b-full duration-150 w-2 teath ml-1.5 mt-3 bg-blue-500"></div>
                  <div className="rounded-b-full duration-150 w-2 teath ml-0.5 mt-3.5 bg-blue-500"></div>
                  <div className="rounded-b-full duration-150 w-2 teath ml-0.5 mt-3 bg-blue-500"></div>
                </div>
                <div className="bg-white mx-auto items-end flex mt-2 w-10 h-5 rounded-b-full"></div>
              </div>
            </div>

            <div className="h-40 w-10 py-3 bg-red-500 rounded-t-full">
              <div className="flex justify-center gap-2">
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 right-0 bg-black rounded-full"></div>
                </div>
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 bg-black rounded-full"></div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-red-500 rounded-b-full duration-200 mounth animate-mounth h-4 w-9/10 absolute bottom-1.5 left-0.5 "></div>
                <div className="h-4 mx-auto mt-2 w-9/12 rounded-b-4xl bg-white"></div>
                <div className="bg-yellow-400 duration-200 tounge w-4 absolute rounded-b-full top-3 left-1/2 -translate-x-1/2"></div>
              </div>
            </div>

            <div className="h-28 w-20 px-1 py-3 mt-12 bg-green-500 rounded-t-full rounded-r-full">
              <div className="flex gap-2.5 justify-center">
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 right-0 bg-black rounded-full"></div>
                </div>
                <div className="h-3 w-3 eye rounded-full bg-white">
                  <div className="h-2 w-2 duration-200 bg-black rounded-full"></div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-green-500 w-10 flex h-5 animate-mounth mounth duration-300 rounded-b-full absolute bottom-1 -translate-x-1/2 left-1/2">
                  <div className="rounded-b-full duration-150 w-2 teath ml-1.5 mt-3 bg-green-500"></div>
                  <div className="rounded-b-full duration-150 w-2 teath ml-0.5 mt-3.5 bg-green-500"></div>
                  <div className="rounded-b-full duration-150 w-2 teath ml-0.5 mt-3 bg-green-500"></div>
                </div>
                <div className="bg-white mx-auto items-end flex mt-2 w-10 h-5 rounded-b-full"></div>
              </div>
            </div>
          </div>
          <div className="absolute max-lg:scale-90">
            <div className="bg-amber-900 rounded-t-full relative left-10 h-36 w-5">
              <div className="bg-green-500 h-20 w-10 rounded-t-[100%] -top-[58px] right-9 absolute -rotate-55 rounded-b-[90%]"></div>
              <div className="bg-amber-900 h-10 w-2 rounded-t-full -rotate-55 absolute bottom-[85%] right-6"></div>
              <div className="bg-green-500 h-20 w-10 rounded-t-[100%] -top-[58px] left-9 absolute rotate-55 rounded-b-[90%]"></div>
              <div className="bg-amber-900 h-10 w-2 rounded-t-full rotate-55 absolute bottom-[85%] left-6"></div>
              <div className="bg-green-500 h-20 w-14 rounded-t-[100%] -top-24 -right-[17px] absolute rounded-b-[90%]"></div>
              <div className="bg-amber-900 h-10 w-2 rounded-t-full absolute bottom-[93%] left-1.5"></div>
            </div>
            <div className="bg-linear-to-br relative from-yellow-500 to-red-500  h-4 rounded-full w-96"></div>
          </div>
          <div className="bg-white p-4 text-center duration-200 grid place-items-center rounded-full absolute top-20 message-box right-20 opacity-0 h-32 w-48 rounded-bl-none">
            <p>{message}</p>
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-col justify-center px-4 max-lg:py-6 lg:px-28">
          <h1 className="text-3xl text-center font-bold mb-4">
            Interactive Eyes
          </h1>
          <p className="mb-4 text-center text-gray-500">
            Move your mouse around to see the eyes follow your cursor. Click and
            hold to see them react!
          </p>
          <div className="">
            <label htmlFor="">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border border-gray-300 rounded-md p-2 mt-1 mb-4"
              placeholder="Enter your email"
              onChange={(e) =>
                setFormdata((prev) => ({ ...prev, email: e.target.value }))
              }
            />
          </div>
          <div className="relative">
            <label htmlFor="">Password</label>
            <input
              type={show ? "text" : "password"}
              name="password"
              className="w-full border border-gray-300 rounded-md p-2 mt-1"
              placeholder="Enter your password"
              onChange={(e) =>
                setFormdata((prev) => ({ ...prev, password: e.target.value }))
              }
            />
            <button
              onClick={() => setShow(!show)}
              className="absolute right-3 bottom-3"
            >
              {show ? "hide" : "show"}
            </button>
          </div>
          <button className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
