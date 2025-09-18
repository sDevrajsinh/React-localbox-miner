// Heavy computation simulation
let mining = false;
let hashCount = 0;
let startTime;

onmessage = function (e) {
  if (e.data === "start") {
    mining = true;
    hashCount = 0;
    startTime = Date.now();
    mine();
  } else if (e.data === "stop") {
    mining = false;
  }
};

function mine() {
  if (!mining) return;

  // simulate hashing work
  for (let i = 0; i < 1e6; i++) {
    Math.sqrt(Math.random() * i);
    hashCount++;
  }

  let elapsed = (Date.now() - startTime) / 1000; // in seconds
  let speed = (hashCount / elapsed).toFixed(2);

  postMessage({ hashCount, speed, elapsed });

  setTimeout(mine, 100); // keep mining
}
