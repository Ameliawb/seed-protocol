# Seed Protocol — a Payload-powered project page

**Live site:** https://seed-protocol-iota.vercel.app

A living version of Amelia Winger-Bearskin's **Seed Protocol: Dynamical Lunar Indigenous Time (DLITE)** page, built with [Payload](https://payloadcms.com) (open-source headless CMS) on Next.js.

## About the artwork

**Seed Protocol: 7 Generations in Space** (Dynamical Lunar Indigenous Time Edition, DLITE 43:28:22.0004124) is an early-stage project by Amelia Winger-Bearskin (Seneca-Cayuga). It proposes a protocol for sending ancestral seeds to sprout on the moon for NASA's Artemis program. It is also a framework that helps present and future Indigenous space voyages protect seeds from genetic damage and corporate greed.

The seed piles were made for Christiane Paul's *Chain Reaction* exhibition on Feral File. This is Amelia's second project with Christiane Paul, after Paul commissioned her through the Whitney's artport. Each pile renders the same 3D still life of Turtle Island corn seeds under the same lighting. They differ in three ways:

1. hand-drawn materials wrap each seed;
2. each sits on a different 3D material;
3. each has its own DLITE number, a riff on the Dynamical Terrestrial Time that NASA uses to timestamp celestial voyages.

Corn is one of the Three Sisters (corn, beans and squash), and Artemis is the moon, sister of Apollo. The piles imagine seven generations ahead: some descendants look like textiles, ancestral corn and beadwork, and some look like new mutations.

Collectors take part in the protocol. They engage with a local seed bank or heirloom seed society, or donate to the people keeping seeds healthy, resilient, open and sovereign. Then they add that group to the Seed Bank Directory so others can find seed keepers where they live.

**Collaborators:** Anna-Lisa Paul and Rob Ferl of the [UF Space Plants Lab](https://hos.ifas.ufl.edu/spaceplantslab), whose work growing plants in lunar soil inspired the project; curator Christiane Paul; and [Feral File](https://feralfile.com/exhibitions/chain-reaction-tan).

## What this app does

- **Project page** (a Payload *Global*): the intro, three sisters / seven generations, DLITE explainer, links. Editable in the admin panel.
- **Seed Variations** (collection): the 100 hand-colored seed piles, each with its DLITE number, image and pattern notes.
- **Seed Bank Directory** (collection): collectors submit the seed banks and heirloom seed societies they engage with, from a public form on the page. Submissions arrive as *Pending review* and only appear once approved in the admin panel. Access rules enforce this on the API too.

## Run it locally

```bash
cp .env.example .env      # then set PAYLOAD_SECRET to any long random string
npm install
npm run dev               # http://localhost:3000 (page) and /admin (create your login on first visit)
npm run seed              # loads the project text, collaborators and the 100 seed piles
```

## Deploy on Vercel (with your studioamelia.com Squarespace site)

1. Create a free Postgres database (e.g. [Neon](https://neon.tech)) and copy its connection string.
2. Import this repo in Vercel. Set environment variables `DATABASE_URL` (the Postgres string) and `PAYLOAD_SECRET`.
   On first start, Payload runs the migrations in `src/migrations/` automatically (`prodMigrations`): it creates the tables and loads the project text and the title variation. Then visit `/admin` to create your login.
3. In the Vercel project, add a **Blob** store (Storage tab). Vercel sets `BLOB_READ_WRITE_TOKEN`, and Payload stores uploads there.
   Then in `/admin` → Media, bulk-upload the watermarked previews named `sp00-preview.jpg` … `sp99-preview.jpg`. Each one links to its seed pile automatically.
4. Connect it to Squarespace in one of three ways:
   - **Subdomain**: add a CNAME record `seed` → `cname.vercel-dns.com` in Squarespace DNS, then add `seed.studioamelia.com` as a domain in Vercel.
   - **Embed**: add `?embed=1` to the address. Embed mode hides the header, title and intro (the Squarespace page has them) and reports its height so the iframe grows to fit. Squarespace Code Block:
     ```html
     <iframe id="seed-protocol-embed" src="https://seed-protocol-iota.vercel.app/?embed=1" title="Seed Protocol" style="width:100%;height:2400px;border:0;display:block" loading="lazy"></iframe>
     <script>
       window.addEventListener('message', function (e) {
         if (e.origin !== 'https://seed-protocol-iota.vercel.app') return;
         if (e.data && e.data.type === 'seed-protocol:height') {
           document.getElementById('seed-protocol-embed').style.height = e.data.height + 'px';
         }
       });
     </script>
     ```
   - **Link**: a button on the Squarespace Seed Protocol page.

## Artwork rights

The Seed Protocol images are © Amelia Winger-Bearskin, all rights reserved. **They are not in this repository and are not licensed for download or reuse.** The site only shows reduced, watermarked previews. The editions themselves live on [Feral File](https://feralfile.com/exhibitions/chain-reaction-tan). Never commit the original image files here.

## Content model

| Collection / Global | Key fields | Who can write |
| --- | --- | --- |
| `project` (Global) | title, subtitle, intro, threeSisters, dliteExplainer, invitation, support, collaborators, links | Artist (logged in) |
| `variations` | dlite (unique), edition 1–100, image, patternNotes | Artist (logged in) |
| `seed-banks` | name, kind, region, country, website, story, contributedBy, status | Anyone can submit (forced to pending); artist approves |
| `media` | image + alt text | Artist (logged in) |
