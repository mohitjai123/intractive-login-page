import React, { useEffect, useRef } from "react";

function NormalPage() {
  const myVideo = useRef();
  const myCanvas = useRef();
  async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480 },
    });
    myVideo.current.srcObject = stream;
    return new Promise((resolve) => {
      myVideo.current.onloadedmetadata = () => resolve(myVideo);
    });
  }

  return (
    <section>
        <button onClick={()=>startCamera()}>Start Camera</button>
      {/* <video className='h-96 w-96 border m-auto' autoPlay ref={myVideo}></video> */}
      <video ref={myVideo} autoPlay muted playsInline></video>
      <canvas ref={myCanvas}></canvas>
    </section>
  );
}

export default NormalPage;
