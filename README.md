# Astrovaha

A responsive, static landing page for personalised astrology and free date-of-birth reading requests.

## Local development

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. The site needs no build step or environment variables. Publish the repository root on a static web host to make the site public.

The contact links use the phone number supplied in the Astrovaha artwork. The WhatsApp link prefills a request and the optional topic, and the visitor chooses whether to send it. The page does not collect birth dates or submit information to a server. Confirm the number accepts WhatsApp messages before publishing it.
