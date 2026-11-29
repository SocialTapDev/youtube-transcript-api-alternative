# youtube-transcript-api and youtube-transcript alternative: YouTube data with the SocialTap API

Working code for the SocialTap guides for youtube-transcript-api and youtube-transcript users. Each program calls the published SocialTap SDK, catches the errors the endpoint can return by their classes and, on a list, walks its pages with a page and a credit guard.

Get an API key at https://socialtap.dev/signup/. Every account starts with 100 free credits.

## Python: replacing youtube-transcript-api

youtube-transcript-api works on a laptop and fails on a server, because YouTube blocks most cloud IP addresses. Here is the same transcript from one request that runs anywhere.

The guide: [youtube-transcript-api Alternative That Works on Cloud Servers](https://socialtap.dev/guides/youtube-transcript-api-alternative/)

```sh
cd python
pip install -r requirements.txt
export SOCIALTAP_API_KEY=<your key>
python youtube_transcript.py
```

## Node.js: replacing youtube-transcript

The youtube-transcript npm package works in development and fails in production, where YouTube blocks cloud IP addresses. Here is the same transcript in Node.js, from one request that runs anywhere.

The guide: [YouTube Transcript in Node.js: A youtube-transcript Alternative](https://socialtap.dev/guides/youtube-transcript-node/)

```sh
cd node
npm install
export SOCIALTAP_API_KEY=<your key>
node youtube_transcript.mjs
```

The code here is generated from the SocialTap SDK's own examples, so it matches the published package.
