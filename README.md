# Jai Shree Homes website

Plain PHP, HTML, CSS and vanilla JavaScript. No build step, no Node.js.

## Deploy (Hostinger or any Apache/PHP 8 host)

1. Upload the **contents** of `public_html/` (including the hidden `.htaccess` files) to the host's `public_html/`.
2. Create the mailbox set as `form_from` in `public_html/data/site.php`, then send yourself a test enquiry.
3. Do not upload the PDFs, the WhatsApp images, `dev-router.php` or `.claude/`.

Preview locally: `php -S localhost:8000 -t public_html dev-router.php`

## Editing

| To change | Edit |
|---|---|
| Phone, email, address, social links | `public_html/data/site.php` |
| Projects (text, order, featured) | `public_html/data/projects.php` |
| Services | `public_html/data/services.php` |
| Team and clients | `public_html/data/people.php` |
| Estimate rates and WhatsApp number | top of `public_html/assets/features/features.js` |
| Look of the 3D and estimate sections | first lines of `public_html/assets/features/features.css` |
| Text of those sections | `public_html/includes/house3d.php`, `estimate.php` |
| Scroll story text; its speed | `public_html/includes/story.php`; `height: 620vh` in `public_html/assets/story/scroll-story.css` |
| WhatsApp button: number, questions, options, wording | settings block at the top of `public_html/assets/whatsapp/wa-builder.js` |
| Photographs | `public_html/assets/images/projects/<slug>/<slug>-01.webp` and so on; 01 is the cover |

New photographs appear automatically. Export them about 2560px wide so they stay sharp on big screens. Smaller `<name>-800.webp` and `<name>-1600.webp` copies beside each one are optional, but make phones and laptops load faster.

## Content inventory

| Source | Used for |
|---|---|
| `Jai_Shree_Homes_Final.pdf` | Logo, cut out on transparent backgrounds, with a white version for dark areas |
| `JSH_Visiting_Card_HD(1).pdf` | Main phone, email, postcode, website address |
| `Updated portfolio Of JSH Company.pdf` p. 1-4, 26, 45 | About, approach, services, team |
| p. 5-21 | Architecture and planning projects, drawings |
| p. 27-44 | Interior projects |
| p. 46-53 | Construction photographs |
| p. 55-56 | Client relationships |
| p. 58 | Second phone number, office address |
| WhatsApp images (7) | Clients page, "Moments" |

### Left out on purpose

- **p. 24-25, "BK Rudra Rao, Amravati"**: the drawings are titled "Gauribidanur Residence", a published project by Cadence Architects.
- **p. 22-23, "Sarabha Nagar Society, Ludhiana"**: the gate sign in the photographs reads "The Nest". Needs confirmation.
- **p. 4 pictures**: stock photographs.
- Client names beside the Mumbai flats, and one client's house number.

### Names taken from nameplates

These portfolio pages have no project title, so the name comes from the sign in the image:
Chandrakar, Thakur, Yadav, Rai, Sharma and Saraogi Residences, Saraswati Kunj, CS Tower, Wings Complex, 4546 Crest Greens.
