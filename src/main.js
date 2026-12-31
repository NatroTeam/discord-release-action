import fetch from "node-fetch";
import core from "@actions/core";

export function sendMessage(baseURL, channel, message, headers) {
    return fetch(`${baseURL}/channels/${channel}/messages`, {method: 'POST', body: JSON.stringify(message), headers: headers})
        .then(response => response.json())
        .then(message => {
            return fetch(`${baseURL}/channels/${channel}/messages/${message.id}/crosspost`, {
                method: 'POST',
                headers: headers
            })
        })
}

export function createMessage(color, name, author, title, url, download, timestamp) {
    return {
        content: '@everyone',
        embeds: [{
            color: color,
            author: {
                name: name,
                icon_url: author
            },
            title: title,
            url: url,
            fields: [
                {
                    name: '<:github:1157673461997641808>  GitHub Repo',
                    value: '[View (give us a <a:staricon:1163633093794615406>!)](https://github.com/NatroTeam/NatroMacro)'
                },
                {
                    name: '<:patch_notes:1157673458172440696>  Patch Notes & Changes',
                    value: `[See what's new](${url})`
                },
                {
                    name: '<:download:1157673459602702357>  Direct Download',
                    value: `[Click here to download](${download})` //('assets' in release && release.assets.length > 0) ? `[Click here to download](${download})`
                }
            ],
            timestamp: timestamp
        }]
    }
}