// Small elliptic curve encryption, by Chelladurai.
// Curve: y^2 = x^3 + 2x + 2 (mod 17), with base point G of order 19.
//
//   privateKey = a whole number from 1 to 18
//   publicKey  = pointMultiply(G, privateKey)
//   data = encryption("hello", publicKey, k)   (k = random number, 1 to 18)
//   text = decryption(data, privateKey)
//
// Changed from the original: the message values use mod CHAR_LIMIT instead of
// mod P. With mod 17 only 17 different values are left, so the letters
// could not be recovered. The curve calculations are not changed.

const P = 17;
const A = 2;

const G = { x: 5, y: 1 };

const N = 19;

const CHAR_LIMIT = 65536; // number of possible character codes


function mod(a, p) {
    return ((a % p) + p) % p;
}


function inverse(a, p) {

    for (let i = 1; i < p; i++) {

        if (mod(a * i, p) === 1) {
            return i;
        }
    }

}


function pointAdd(P1, P2) {

    if (P1 === null) return P2;
    if (P2 === null) return P1;

    if (
        P1.x === P2.x &&
        mod(P1.y + P2.y, P) === 0
    ) {
        return null;
    }

    let slope;

    if (P1.x === P2.x && P1.y === P2.y) {

        slope = mod(
            (3 * P1.x * P1.x + A) *
            inverse(2 * P1.y, P),
            P
        );

    } else {

        slope = mod(
            (P2.y - P1.y) *
            inverse(P2.x - P1.x, P),
            P
        );
    }

    let x = mod(
        slope * slope - P1.x - P2.x,
        P
    );

    let y = mod(
        slope * (P1.x - x) - P1.y,
        P
    );

    return { x: x, y: y };
}


function pointMultiply(point, k) {

    let result = null;

    while (k > 0) {

        if (k % 2 === 1) {
            result = pointAdd(result, point);
        }

        point = pointAdd(point, point);

        k = Math.floor(k / 2);
    }

    return result;
}


function encryption(message, publicKey, k) {

    let C1 = pointMultiply(G, k);

    let sharedPoint = pointMultiply(publicKey, k);

    let encryptedMessage = [];

    for (let i = 0; i < message.length; i++) {

        let encryptedValue = mod(
            message.charCodeAt(i) + sharedPoint.x,
            CHAR_LIMIT
        );

        encryptedMessage.push(encryptedValue);
    }

    return {
        C1: C1,
        encryptedMessage: encryptedMessage
    };
}


function decryption(encryptedData, privateKey) {

    let sharedPoint = pointMultiply(
        encryptedData.C1,
        privateKey
    );

    let decryptedMessage = "";

    for (let i = 0; i < encryptedData.encryptedMessage.length; i++) {

        let originalValue = mod(
            encryptedData.encryptedMessage[i] -
            sharedPoint.x,
            CHAR_LIMIT
        );

        decryptedMessage += String.fromCharCode(
            originalValue
        );
    }

    return decryptedMessage;
}
