// SimpleRSA - simple RSA encryption and decryption, written by hand with BigInt.
//
//   const keys   = SimpleRSA.generateKeys();
//   const cipher = SimpleRSA.encrypt("hello", keys.publicKey);
//   const text   = SimpleRSA.decrypt(cipher, keys.privateKey);

const SimpleRSA = (() => {
  // (base ^ exp) % mod
  function modPow(base, exp, mod) {
    let result = 1n;
    base %= mod;
    while (exp > 0n) {
      if (exp & 1n) result = (result * base) % mod;
      base = (base * base) % mod;
      exp >>= 1n;
    }
    return result;
  }

  // finds d so that (e * d) % m === 1
  function modInverse(e, m) {
    let [a, b, x, y] = [e, m, 1n, 0n];
    while (b) {
      const q = a / b;
      [a, b] = [b, a - q * b];
      [x, y] = [y, x - q * y];
    }
    return ((x % m) + m) % m;
  }

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  // random odd number with the given number of bits
  function randomNumber(bits) {
    const bytes = crypto.getRandomValues(new Uint8Array(bits / 8));
    bytes[0] |= 0xc0;                // make sure it is big enough
    bytes[bytes.length - 1] |= 1;    // make it odd
    return toBigInt(bytes);
  }

  // Miller-Rabin prime test
  function isPrime(n) {
    for (const p of [3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
      if (n % p === 0n) return n === p;
    }
    let d = n - 1n, s = 0;
    while (!(d & 1n)) { d >>= 1n; s++; }
    for (let i = 0; i < 20; i++) {
      const a = (randomNumber(64) % (n - 3n)) + 2n;
      let x = modPow(a, d, n);
      if (x === 1n || x === n - 1n) continue;
      let composite = true;
      for (let j = 1; j < s && composite; j++) {
        x = (x * x) % n;
        if (x === n - 1n) composite = false;
      }
      if (composite) return false;
    }
    return true;
  }

  function randomPrime(bits) {
    while (true) {
      const n = randomNumber(bits);
      if (isPrime(n)) return n;
    }
  }

  function toBigInt(bytes) {
    let hex = "";
    for (const b of bytes) hex += b.toString(16).padStart(2, "0");
    return BigInt("0x" + hex);
  }

  function toBytes(number) {
    let hex = number.toString(16);
    if (hex.length % 2) hex = "0" + hex;
    return Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16));
  }

  // bits = key size (1024, 2048, ...)
  function generateKeys(bits = 2048) {
    const e = 65537n;
    while (true) {
      const p = randomPrime(bits / 2);
      const q = randomPrime(bits / 2);
      const phi = (p - 1n) * (q - 1n);
      if (p === q || gcd(e, phi) !== 1n) continue;
      const n = (p * q).toString(16);
      return {
        publicKey: { n, e: e.toString(16) },
        privateKey: { n, d: modInverse(e, phi).toString(16) },
      };
    }
  }

  // text -> "hex.hex.hex" (one part per block of text)
  function encrypt(text, publicKey) {
    const n = BigInt("0x" + publicKey.n);
    const e = BigInt("0x" + publicKey.e);
    const bytes = new TextEncoder().encode(text);
    const blockSize = Math.floor(publicKey.n.length / 2) - 2;
    const parts = [];
    for (let i = 0; i < bytes.length || i === 0; i += blockSize) {
      // the leading 1 keeps the block's exact length
      const block = [1, ...bytes.slice(i, i + blockSize)];
      parts.push(modPow(toBigInt(block), e, n).toString(16));
    }
    return parts.join(".");
  }

  function decrypt(cipher, privateKey) {
    const n = BigInt("0x" + privateKey.n);
    const d = BigInt("0x" + privateKey.d);
    const bytes = [];
    for (const part of cipher.split(".")) {
      const block = toBytes(modPow(BigInt("0x" + part), d, n));
      bytes.push(...block.slice(1)); // drop the leading 1
    }
    return new TextDecoder().decode(new Uint8Array(bytes));
  }

  return { generateKeys, encrypt, decrypt };
})();

if (typeof module !== "undefined") module.exports = SimpleRSA;
