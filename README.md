# orders

A small orders API for a ceramics shop, with a bug on purpose: it crashes on gift-card orders. It's the example app in [Crash reports that read your code](https://runalf.com/blog/crash-reports-n8n), where an n8n workflow on Alf hands each crash to Claude, and Claude reads the code to work out why.

`GET /orders/1001/total` works. `GET /orders/1003/total` crashes the app.

The workflow is [crash-reports-that-read-your-code.json](crash-reports-that-read-your-code.json). Import it in n8n, then follow the post to put in your repository and credentials.
