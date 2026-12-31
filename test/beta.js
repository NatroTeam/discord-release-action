import core from '@actions/core';
import github from '@actions/github';

// import placeholder workflow values from env
import { config } from 'dotenv'

// load sample release response info from json file
import release from './sample-release-response.json' with { type: 'json' }

import {createMessage, sendMessage} from "../src/main.js"

export function testReleaseActions()
{
    config();
    const token = process.env.token;
    const channel = process.env.channel;
    const color = process.env.color;
    const author = process.env.author;
    const baseURL = 'https://discord.com/api/v10';

    const downloadURL = ('assets' in release && release.assets.length > 0) ? release.assets[0].browser_download_url : release.zipball_url

    const prerelease = (release.prerelease !== null && release.prerelease === true)

    const message = createMessage(
        color,
        release.name,
        author,
        'New Natro Macro ' + (prerelease ? 'Pre-Release' : 'Release'),
        release.html_url,
        downloadURL,
        release.timestamp
    )
    const headers = {'Authorization': `Bot ${token}`, 'Content-Type': 'application/json'};

    return sendMessage(baseURL, channel, message, headers);
}