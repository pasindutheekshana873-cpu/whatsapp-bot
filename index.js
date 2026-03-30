const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const axios = require('axios');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot ready!');
});

client.on('message', async msg => {
    try {
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: "gpt-4o-mini",
                messages: [
                    { role: "user", content: msg.body }
                ]
            },
            {
                headers: {
                    "Authorization": "Bearer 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",
                    "Content-Type": "application/json"
                }
            }
        );

        msg.reply(response.data.choices[0].message.content);

    } catch (err) {
        msg.reply("Error!");
    }
});

client.initialize();