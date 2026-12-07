# orders

A small orders API for a ceramics shop, with a bug on purpose: it crashes on gift-card orders. Used to try crash reports with n8n on Alf.

`GET /orders/1001/total` works. `GET /orders/1003/total` crashes the app.
